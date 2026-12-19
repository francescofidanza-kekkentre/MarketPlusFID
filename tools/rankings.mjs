#!/usr/bin/env node
/**
 * Classifiche "Migliori 10" calcolate di notte su GitHub Actions (.github/workflows/classifiche.yml).
 *
 * Uso:  node tools/rankings.mjs <file di uscita>   calcola e scrive il JSON
 *       node tools/rankings.mjs --check            controlla elenco e codice condiviso, senza rete
 *
 * Solo moduli integrati in Node. Il punteggio NON è riscritto qui: si legge da app.js, dai blocchi
 * tra "@ranking-shared-start/end" e "@advanced-metrics-start/end", così app e calcolo notturno coincidono.
 * L'elenco degli strumenti è tools/market_universe.json, unito a MARKET_UNIVERSE di app.js.
 *
 * Fonti: Yahoo (chiusure di 20 titoli per richiesta) e Binance (dominio dei dati pubblici, perché
 * api.binance.com rifiuta gli indirizzi USA dei server di GitHub). CNBC no: blocca l'indirizzo dopo
 * qualche decina di richieste ravvicinate. Se una fonte rifiuta le richieste ci si ferma, non si insiste.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOLS = path.dirname(fileURLToPath(import.meta.url));
const TYPES = ['stock', 'etf', 'bond', 'crypto'];
const TOP_SIZE = 10;
const MIN_COVERAGE = 0.8;       // sotto l'80% di strumenti con dati validi la categoria non si pubblica
const MIN_DAYS = 360;           // serve un anno intero di storico: niente titoli appena quotati
const MIN_BARS = 240;           // e senza buchi (in un anno ci sono circa 250 sedute)
const MAX_STALE_DAYS = 7;       // ultima chiusura più vecchia: sospeso o revocato
const SAME_ASSET_CORR = 0.98;   // due strumenti quasi identici (stesso indice): resta il migliore
const MAX_DAILY_MOVE = { stock: 0.8, etf: 0.4, bond: 0.2, crypto: 2 }; // oltre è quasi sempre un dato errato
const CURRENCIES = ['EUR', 'USD', 'CHF']; // le valute che l'app converte correttamente in euro
const BATCH = 20;
const PAUSE_MS = 600;
const sleep = ms => new Promise(r => setTimeout(r, ms));

export function loadShared() {
  const src = fs.readFileSync(path.join(TOOLS, '..', 'app.js'), 'utf8');
  const blocks = [...src.matchAll(/\/\/ @(ranking-shared|advanced-metrics)-start[^\n]*\n([\s\S]*?)\/\/ @\1-end/g)].map(m => m[2]);
  return new Function(`${blocks.join('\n')}
    return { MARKET_UNIVERSE, pickPlanMetrics, scorePlanMetrics, computeAdvancedAssetMetrics };`)();
}

export function loadUniverse(shared) {
  const big = JSON.parse(fs.readFileSync(path.join(TOOLS, 'market_universe.json'), 'utf8'));
  const out = {};
  for (const type of TYPES) {
    const bySymbol = new Map();
    for (const it of [...shared.MARKET_UNIVERSE[type], ...(big[type] || [])]) {
      if (bySymbol.has(it.symbol)) continue;
      bySymbol.set(it.symbol, type === 'crypto'
        ? { symbol: it.symbol, name: it.name, currency: 'USD', exchange: 'Binance / Global' }
        : { symbol: it.symbol, name: it.name, currency: it.currency, exchange: it.exchange });
    }
    out[type] = [...bySymbol.values()];
  }
  return out;
}

class SourceBlocked extends Error {}

async function getJson(url) {
  for (let attempt = 0; ; attempt++) {
    let status = 0;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
      if (res.ok) return await res.json();
      status = res.status;
    } catch (e) {
      status = 0;
    }
    if ([401, 403, 418, 429, 451].includes(status)) throw new SourceBlocked(`HTTP ${status} da ${new URL(url).host}`);
    if (status === 400 || status === 404 || attempt >= 2) return null; // simbolo sconosciuto: inutile riprovare
    await sleep(3000 * (attempt + 1));
  }
}

const toBars = (times, closes) => times
  .map((t, i) => ({ day: Math.floor(t / 86400000), close: closes[i] }))
  .filter(b => Number.isFinite(b.close) && b.close > 0);

export async function fetchYahoo(symbols) {
  const out = new Map();
  for (let i = 0; i < symbols.length; i += BATCH) {
    const batch = symbols.slice(i, i + BATCH);
    const data = await getJson(`https://query1.finance.yahoo.com/v8/finance/spark?symbols=${batch.map(encodeURIComponent).join(',')}&range=2y&interval=1d`);
    for (const sym of batch) {
      const d = data?.[sym];
      if (Array.isArray(d?.timestamp) && Array.isArray(d?.close)) out.set(sym, toBars(d.timestamp.map(t => t * 1000), d.close));
    }
    await sleep(PAUSE_MS);
  }
  return out;
}

export async function fetchBinance(symbols) {
  const out = new Map();
  const cutoff = Date.now(); // unico per tutte, anche se il calcolo passa la mezzanotte
  for (const sym of symbols) {
    const d = await getJson(`https://data-api.binance.vision/api/v3/klines?symbol=${sym}USDT&interval=1d&limit=400`);
    // La candela di oggi è ancora aperta fino a mezzanotte UTC (k[6] = ora di chiusura): si scarta
    const closed = Array.isArray(d) ? d.filter(k => k[6] < cutoff) : [];
    if (closed.length) out.set(sym, toBars(closed.map(k => k[0]), closed.map(k => +k[4])));
    await sleep(100);
  }
  return out;
}

// Motivo per cui una serie non entra in classifica, o null se va bene
export function rejectReason(bars, type, now = Date.now()) {
  if (!bars || bars.length === 0) return 'senza dati';
  const last = bars.at(-1).day;
  if (last - bars[0].day < MIN_DAYS) return 'storico corto';
  if (bars.filter(b => b.day > last - 366).length < MIN_BARS) return 'storico con buchi';
  if (now / 86400000 - bars.at(-1).day > MAX_STALE_DAYS) return 'non aggiornato';
  const year = bars.slice(-366);
  for (let i = 1; i < year.length; i++) {
    const move = year[i].close / year[i - 1].close - 1;
    if (move > MAX_DAILY_MOVE[type] || move < -0.6) return 'salto anomalo';
  }
  return null;
}

export function correlation(a, b) {
  const mb = new Map(b.map(x => [x.day, x.close]));
  const common = a.filter(x => mb.has(x.day)).slice(-251);
  if (common.length < 120) return 0;
  const ra = [], rb = [];
  for (let i = 1; i < common.length; i++) {
    ra.push(common[i].close / common[i - 1].close - 1);
    rb.push(mb.get(common[i].day) / mb.get(common[i - 1].day) - 1);
  }
  const mean = v => v.reduce((x, y) => x + y, 0) / v.length;
  const ma = mean(ra), mbb = mean(rb);
  let sab = 0, saa = 0, sbb = 0;
  ra.forEach((v, i) => { sab += (v - ma) * (rb[i] - mbb); saa += (v - ma) ** 2; sbb += (rb[i] - mbb) ** 2; });
  return saa > 0 && sbb > 0 ? sab / Math.sqrt(saa * sbb) : 0;
}

const isCash = e => e.metrics.annVolPct < 1; // fondi monetari: equivalenti tra loro, ma poco correlati giorno per giorno
const isSameAsset = (a, b) => (isCash(a) && isCash(b)) || correlation(a.bars, b.bars) >= SAME_ASSET_CORR;

export function rankCategory(type, universe, series, shared, now = Date.now()) {
  const rejected = {};
  const entries = [];
  for (const item of universe) {
    const bars = series.get(item.symbol);
    const why = rejectReason(bars, type, now);
    if (why) {
      (rejected[why] ||= []).push(item.symbol);
      continue;
    }
    const metrics = shared.pickPlanMetrics(shared.computeAdvancedAssetMetrics(bars, { isCrypto: type === 'crypto' }));
    const { score, ret } = shared.scorePlanMetrics(metrics, type, 'bilanciato', '>12 MESI');
    if (Number.isFinite(score) && Number.isFinite(ret)) entries.push({ item, bars, metrics, score, ret });
  }
  entries.sort((a, b) => (b.score - a.score) || (b.ret - a.ret));
  const top = [];
  for (const e of entries) {
    if (top.length >= TOP_SIZE) break;
    if (type === 'crypto' || !top.some(t => isSameAsset(t, e))) top.push(e);
  }
  const items = top.map(e => ({
    ...e.item, score: Math.round(e.score), ret: Number(e.ret.toFixed(2)),
    annVolPct: e.metrics.annVolPct, priceVsSma200Pct: e.metrics.priceVsSma200Pct
  }));
  return { items, analyzed: entries.length, coverage: entries.length / universe.length, rejected };
}

function check() {
  const shared = loadShared();
  const universe = loadUniverse(shared);
  const problems = [];
  for (const type of TYPES) {
    if (universe[type].length < TOP_SIZE * 3) problems.push(`${type}: solo ${universe[type].length} strumenti`);
    for (const it of universe[type]) {
      const okText = [it.symbol, it.name, it.exchange].every(v => typeof v === 'string' && v) && !/[<>"`]/.test(it.name + it.exchange) && it.name.length <= 120 && it.exchange.length <= 60;
      if (!okText || it.symbol.length > 20 || !/^[A-Z0-9][A-Z0-9.-]*$/.test(it.symbol)) problems.push(`${type}: voce non valida ${JSON.stringify(it)}`);
      if (!CURRENCIES.includes(it.currency)) problems.push(`${type}: valuta non gestita per ${it.symbol}`);
    }
  }
  // Prova il codice del punteggio su serie inventate: qui non esistono né DOM né stato dell'app
  const now = Date.now();
  for (const type of TYPES) {
    const items = Array.from({ length: TOP_SIZE }, (_, i) => ({ symbol: `T${i}` }));
    const series = new Map(items.map((it, i) => [it.symbol, Array.from({ length: 400 }, (_, d) => ({
      day: Math.floor(now / 86400000) - 400 + d, close: 100 + d * 0.05 * (i + 1) + 3 * Math.sin(d * (0.3 + i * 0.17))
    }))]));
    const r = rankCategory(type, items, series, shared, now);
    const ok = r.items.length === TOP_SIZE && r.items.every(i => [i.score, i.ret, i.annVolPct, i.priceVsSma200Pct].every(Number.isFinite));
    if (!ok) problems.push(`${type}: il punteggio letto da app.js non dà valori validi`);
  }
  if (problems.length) {
    console.error(problems.slice(0, 10).join('\n'));
    process.exit(1);
  }
  console.log(TYPES.map(t => `${t} ${universe[t].length}`).join(', '));
}

async function main(outFile) {
  const shared = loadShared();
  const universe = loadUniverse(shared);
  const lists = {};
  let total = 0;
  const run = async (types, fetcher) => {
    try {
      for (const type of types) {
        const r = rankCategory(type, universe[type], await fetcher(universe[type].map(i => i.symbol)), shared);
        console.log(`${type}: ${r.analyzed}/${universe[type].length} analizzati`);
        for (const [why, syms] of Object.entries(r.rejected)) console.log(`  ${why} (${syms.length}): ${syms.slice(0, 25).join(' ')}`);
        console.log(`  ${r.items.map(i => `${i.symbol} ${i.score}`).join(' | ')}`);
        if (r.coverage < MIN_COVERAGE || r.items.length < TOP_SIZE) {
          console.log(`::warning::${type}: dati insufficienti, categoria non pubblicata`);
          continue;
        }
        lists[type] = { analyzed: r.analyzed, items: r.items };
        total += r.analyzed;
      }
    } catch (e) {
      if (!(e instanceof SourceBlocked)) throw e;
      console.log(`::warning::Fonte non disponibile: ${e.message}`);
    }
  };
  await Promise.all([run(['stock', 'etf', 'bond'], fetchYahoo), run(['crypto'], fetchBinance)]);
  // Meglio il file di ieri che uno vuoto: l'app lo usa fino a 40 ore, poi calcola da sola
  if (Object.keys(lists).length === 0) {
    console.error('::error::Nessuna classifica calcolata: il file pubblicato resta quello precedente');
    process.exit(1);
  }
  fs.writeFileSync(outFile, JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), lists }));
  console.log(`Scritto ${outFile}: ${Object.keys(lists).join(', ')} (${total} strumenti)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  if (arg === '--check') check();
  else if (arg) await main(arg);
  else {
    console.error('Uso: node tools/rankings.mjs <file di uscita> | --check');
    process.exit(2);
  }
}
