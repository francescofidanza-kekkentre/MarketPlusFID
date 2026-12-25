import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

async function caricaModulo() {
  using cartella = mkdtempDisposableSync(join(tmpdir(), 'ia-online-'));
  const radice = new URL('../../', import.meta.url);
  const sorgente = readFileSync(new URL('firebase-sync.js', radice), 'utf8');
  const copia = join(cartella.path, 'firebase-sync.js');
  writeFileSync(join(cartella.path, 'package.json'), '{"type":"module"}');
  copyFileSync(new URL('firebase-config.js', radice), join(cartella.path, 'firebase-config.js'));

  // Esponiamo le funzioni interne solo nella copia temporanea.
  const interne = ['toAiApiError', 'aiTimeoutError', 'aiFetch', 'requestAiText', 'generateAiJson'];
  writeFileSync(copia, `${sorgente}\nexport { ${interne.join(', ')} };\n`);
  const modulo = await import(pathToFileURL(copia));
  for (const nome of [...interne, 'verifyAiApiKey']) {
    assert.equal(typeof modulo[nome], 'function', `Funzione mancante in firebase-sync.js: ${nome}`);
  }
  return modulo;
}

let generateAiJson, verifyAiApiKey;
before(async () => {
  ({ generateAiJson, verifyAiApiKey } = await caricaModulo());
});

function simula(t, ...risposte) {
  const eventi = [];
  // I mock di t vengono ripristinati automaticamente alla fine del test.
  t.mock.method(console, 'warn', () => {});
  t.mock.method(AbortSignal, 'timeout', ms => {
    eventi.push(['limite', ms]);
    return new AbortController().signal;
  });
  t.mock.method(globalThis, 'setTimeout', (callback, ms) => {
    eventi.push(['pausa', ms]);
    queueMicrotask(callback);
  });
  t.mock.method(globalThis, 'fetch', async (_url, init) => {
    eventi.push(['richiesta', init.method]);
    const risposta = risposte.shift();
    if (risposta instanceof Error) throw risposta;
    return risposta;
  });
  return eventi;
}

const analisi = [['limite', 90000], ['richiesta', 'POST']];
const verifica = [['limite', 20000], ['richiesta', 'GET']];
const conPausa = [...analisi, ['pausa', 2000], ...analisi];

function genera(provider = 'gemini') {
  return generateAiJson(provider, 'chiave', 'modello', 'prova', {
    temperature: 0.3, schema: { type: 'object' }
  });
}

function http(status, corpo) {
  return { status, ok: status === 200, json: async () => corpo };
}

function gemini(text, finishReason = 'STOP') {
  return http(200, { candidates: [{ finishReason, content: { parts: [{ text }] } }] });
}

const valida = gemini('{"esito":"valido"}');

test('Gemini restituisce il JSON al primo tentativo', async t => {
  const eventi = simula(t, valida);
  assert.deepEqual(await genera(), { esito: 'valido' });
  assert.deepEqual(eventi, analisi);
});

function scadenza() {
  return new DOMException('Tempo scaduto', 'TimeoutError');
}

for (const provider of ['gemini', 'anthropic', 'openai']) {
  for (const [fase, risposta] of [
    ['durante fetch', scadenza()],
    ['durante la lettura del corpo dopo HTTP 200', {
      status: 200, ok: true, json: async () => { throw scadenza(); }
    }]
  ]) {
    test(`${provider} non ripete l’analisi se il tempo scade ${fase}`, async t => {
      const eventi = simula(t, risposta);
      await assert.rejects(genera(provider), { code: 'TIMEOUT' });
      assert.deepEqual(eventi, analisi);
    });

    test(`${provider} segnala TIMEOUT se la verifica scade ${fase}`, async t => {
      const eventi = simula(t, risposta);
      const risultato = await verifyAiApiKey(provider, 'chiave');
      assert.equal(risultato.ok, false);
      assert.equal(risultato.code, 'TIMEOUT');
      assert.deepEqual(eventi, verifica);
    });
  }

  test(`${provider} conferma la chiave valida`, async t => {
    const eventi = simula(t, http(200, { data: [{ id: 'gpt-4o' }] }));
    assert.equal((await verifyAiApiKey(provider, 'chiave')).ok, true);
    assert.deepEqual(eventi, verifica);
  });
}

for (const [caso, risposta] of [
  ['HTTP 503', http(503, {})],
  ['overloaded', http(400, { error: { message: 'Model overloaded' } })],
  ['high demand', http(400, { error: { message: 'High demand' } })]
]) {
  test(`Dopo due errori ${caso} segnala il sovraccarico con una sola pausa`, async t => {
    const eventi = simula(t, risposta, risposta);
    await assert.rejects(genera(), { code: 'SERVER', message: /sovraccarico/i });
    assert.deepEqual(eventi, conPausa);
  });
}

test('Dopo un 503 attende due secondi e restituisce il JSON valido', async t => {
  const eventi = simula(t, http(503, {}), valida);
  assert.deepEqual(await genera(), { esito: 'valido' });
  assert.deepEqual(eventi, conPausa);
});

for (const [caso, risposta] of [
  ['JSON troncato', gemini('{"esito":', 'MAX_TOKENS')],
  ['risposta vuota', gemini('')]
]) {
  test(`Con ${caso} riprova una volta senza pausa e segnala BAD_RESPONSE`, async t => {
    const eventi = simula(t, risposta, risposta);
    await assert.rejects(genera(), { code: 'BAD_RESPONSE' });
    assert.deepEqual(eventi, [...analisi, ...analisi]);
  });
}

for (const [caso, risposta, code] of [
  ['HTTP 429', http(429, {}), 'QUOTA'],
  ['chiave non valida', http(400, { error: { details: [{ reason: 'API_KEY_INVALID' }] } }), 'INVALID_KEY'],
  ['HTTP 401', http(401, {}), 'INVALID_KEY'],
  ['HTTP 403', http(403, {}), 'PERMISSION'],
  ['errore di rete', new TypeError('Connessione interrotta'), 'NETWORK'],
  ['rifiuto del modello', gemini('', 'SAFETY'), 'REFUSAL']
]) {
  test(`Con ${caso} segnala ${code} senza riprovare`, async t => {
    const eventi = simula(t, risposta);
    await assert.rejects(genera(), { code });
    assert.deepEqual(eventi, analisi);
  });
}
