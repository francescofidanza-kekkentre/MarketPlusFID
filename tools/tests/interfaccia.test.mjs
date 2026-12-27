import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const radice = new URL('../../', import.meta.url);
const leggi = nome => readFileSync(new URL(nome, radice), 'utf8');
const app = leggi('app.js');
const manifest = leggi('manifest.webmanifest');

function carica(nomi, contesto) {
  // Le funzioni globali di app.js hanno la graffa finale a inizio riga.
  const codice = nomi.map(nome => {
    const dichiarazione = new RegExp(`^function ${nome}\\s*\\([\\s\\S]*?^}`, 'm').exec(app);
    assert.ok(dichiarazione, `Funzione ${nome} non trovata in app.js`);
    return dichiarazione[0];
  });
  vm.runInNewContext(codice.join('\n'), contesto, { filename: 'app.js' });
  return contesto;
}

const { formatCurrency, formatPriceWithIso, formatItEurAmount, formatRiskNumber, formatPlanPct } =
  carica([
    'getCurrencySymbol', 'formatCurrency', 'formatPriceWithIso',
    'formatItEurAmount', 'formatRiskNumber', 'formatPlanPct',
  ], { AppState: { settings: { currency: 'EUR' } } });

for (const [valore, valuta, atteso] of [
  [1234.5, 'EUR', '€ 1.234,50'],
  [999.9, 'EUR', '€ 999,90'],
  [0.0042, 'EUR', '€ 0,0042'],
  [-1500, 'EUR', '-€ 1.500,00'],
  [1234567.891, 'EUR', '€ 1.234.567,89'],
  [0, 'EUR', '€ 0,00'],
  [0.01, 'EUR', '€ 0,01'],
  [1000, 'EUR', '€ 1.000,00'],
  [1234.5, 'USD', '$ 1.234,50'],
]) {
  test(`formatCurrency restituisce ${atteso} per ${valore} ${valuta}`, () => {
    assert.equal(formatCurrency(valore, valuta), atteso);
  });
}

test('formatPriceWithIso usa il formato italiano sia col simbolo sia col codice', () => {
  assert.equal(formatPriceWithIso(1234.5, { currency: 'EUR' }), '1.234,50 € (1.234,50 EUR)');
  assert.equal(formatPriceWithIso(12.5, { currency: 'USD' }), '12,50 $ (12,50 USD)');
});

test('formatItEurAmount separa le migliaia e mostra due decimali', () => {
  assert.equal(formatItEurAmount(1234.5), '1.234,50');
});

test('formatRiskNumber separa le migliaia e usa la virgola decimale', () => {
  assert.equal(formatRiskNumber(1234.5), '1.234,50');
});

test('formatPlanPct separa le migliaia e mostra il segno solo se richiesto', () => {
  assert.equal(formatPlanPct(1234), '1.234%');
  assert.equal(formatPlanPct(1234, true), '+1.234%');
  assert.equal(formatPlanPct(-2.5, true), '−2,5%');
  assert.equal(formatPlanPct(0, true), '0%');
});

function tastiera(tagName = 'BODY', chartType = 'candles') {
  const azioni = [];
  let keydown;
  const window = {
    addEventListener(tipo, gestore) {
      assert.equal(tipo, 'keydown');
      keydown = gestore;
    },
  };
  const document = {
    activeElement: { tagName, blur: () => azioni.push('perdita del fuoco') },
    getElementById: id => ({
      focus: () => azioni.push(`fuoco su ${id}`),
      click: () => azioni.push(`clic su ${id}`),
    }),
    querySelector: selettore => ({ click: () => azioni.push(`clic su ${selettore}`) }),
    querySelectorAll(selettore) {
      assert.equal(selettore, '.modal-backdrop');
      return [1, 2].map(n => ({
        classList: { remove: classe => azioni.push(`rimossa ${classe} da finestra ${n}`) },
      }));
    },
  };
  const { setupKeyboardShortcuts } = carica(['setupKeyboardShortcuts'], {
    window, document, AppState: { chartType },
    closeAiKeyModal: () => azioni.push('chiusura chiave IA'),
  });
  setupKeyboardShortcuts();
  assert.equal(typeof keydown, 'function', 'Gestore keydown non registrato');
  return evento => {
    keydown({ ...evento, preventDefault: () => azioni.push('azione predefinita annullata') });
    return azioni.splice(0);
  };
}

test('un keydown senza key non genera eccezioni né azioni', () => {
  const premi = tastiera();
  assert.deepEqual(premi({}), []);
});

test('il tasto / porta il fuoco sulla ricerca', () => {
  const premi = tastiera();
  assert.deepEqual(premi({ key: '/' }), ['azione predefinita annullata', 'fuoco su globalSearch']);
});

const pulsanti = {
  1: '[data-timeframe="1D"]',
  2: '[data-timeframe="1W"]',
  3: '[data-timeframe="1M"]',
  4: '[data-timeframe="3M"]',
  5: '[data-timeframe="1Y"]',
  c: 'btnToggleLine', C: 'btnToggleLine',
  r: 'btnToggleRsi', R: 'btnToggleRsi',
  m: 'btnToggleMacd', M: 'btnToggleMacd',
  f: 'favoriteToggleBtn', F: 'favoriteToggleBtn',
  '?': 'shortcutsBtn',
};

for (const [key, pulsante] of Object.entries(pulsanti)) {
  test(`il tasto ${key} preme ${pulsante}`, () => {
    const premi = tastiera();
    assert.deepEqual(premi({ key }), [`clic su ${pulsante}`]);
  });
}

test('dal grafico a linea sia c sia C attivano le candele', () => {
  const premi = tastiera('BODY', 'line');
  for (const key of ['c', 'C']) {
    assert.deepEqual(premi({ key }), ['clic su btnToggleCandles']);
  }
});

for (const campo of ['INPUT', 'TEXTAREA', 'SELECT']) {
  test(`in ${campo} solo Esc chiude le finestre e toglie il fuoco`, () => {
    const premi = tastiera(campo);
    for (const key of ['/', ...Object.keys(pulsanti)]) {
      assert.deepEqual(premi({ key }), [], `Scorciatoia ${key} attiva in ${campo}`);
    }
    assert.deepEqual(premi({ key: 'Escape' }).sort(), [
      'chiusura chiave IA', 'perdita del fuoco',
      'rimossa open da finestra 1', 'rimossa open da finestra 2',
    ]);
  });
}

test('la Watchlist non scende sotto i 280 px, dove il pulsante 💼 sparirebbe', () => {
  const limiti = /^const COLUMN_LIMITS = .*$/m.exec(app);
  assert.ok(limiti, 'COLUMN_LIMITS non trovata in app.js');
  const contesto = carica(['clampColumnWidth'], { getColumnCenterMin: () => 420 });
  vm.runInNewContext(limiti[0], contesto);
  assert.equal(contesto.clampColumnWidth('left', 220, 340, 1500), 280);
  assert.equal(contesto.clampColumnWidth('left', 350, 340, 1500), 350);
});

test('i riquadri di RSI e MACD non vengono schiacciati dalla colonna del grafico', () => {
  const regola = /^\.subchart-container \{[^}]*\}/m.exec(leggi('style.css'));
  assert.ok(regola, 'Regola .subchart-container non trovata in style.css');
  assert.match(regola[0], /flex-shrink: 0;/);
});

test('le icone del manifest e delle scorciatoie esistono su disco', () => {
  const { icons, shortcuts = [] } = JSON.parse(manifest);
  for (const { src } of [...icons, ...shortcuts.flatMap(s => s.icons ?? [])]) {
    const file = statSync(new URL(src, radice), { throwIfNoEntry: false });
    assert.ok(file?.isFile(), `Icona mancante nel progetto: ${src}`);
  }
});

test('manifest e index.html non fanno riferimento alla cartella icons/', () => {
  assert.doesNotMatch(manifest, /icons\//i);
  assert.doesNotMatch(leggi('index.html'), /icons\//i);
});

for (const nome of ['fetchStooqBarsKeyless', 'getStooqSymbol', 'STOCK_QUOTE_POLL_COOLDOWN_MS']) {
  test(`app.js non contiene più ${nome}`, () => {
    assert.ok(!app.includes(nome), `Riferimento residuo a ${nome} in app.js`);
  });
}
