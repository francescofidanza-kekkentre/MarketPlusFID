// MarketPulse Pro - Firebase Authentication & Cloud Firestore Sync Engine
// Modular SDK integration using official Google gstatic CDN

import { getFirebaseConfig } from './firebase-config.js?v=1';

let app = null;
let auth = null;
let db = null;
let appCheckInitialized = false;
let currentUser = null;
let unsubscribeSnapshot = null;
let syncTimeout = null;
let isApplyingRemoteData = false;

// Dynamic imports for Firebase Modular SDK
let initializeApp, getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword,
    signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut,
    onAuthStateChanged, sendPasswordResetEmail, getFirestore, doc, getDoc, setDoc,
    onSnapshot, serverTimestamp, setPersistence, indexedDBLocalPersistence, browserLocalPersistence,
    initializeAppCheck, ReCaptchaEnterpriseProvider;

/**
 * Carica dinamicamente gli SDK Firebase da CDN ufficiale
 */
async function loadFirebaseModules() {
  if (initializeApp) return true;
  try {
    const appMod = await import('https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js');
    const authMod = await import('https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js');
    const firestoreMod = await import('https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js');
    const appCheckMod = await import('https://www.gstatic.com/firebasejs/11.9.1/firebase-app-check.js');

    initializeApp = appMod.initializeApp;
    getAuth = authMod.getAuth;
    signInWithEmailAndPassword = authMod.signInWithEmailAndPassword;
    createUserWithEmailAndPassword = authMod.createUserWithEmailAndPassword;
    signInWithPopup = authMod.signInWithPopup;
    signInWithRedirect = authMod.signInWithRedirect;
    getRedirectResult = authMod.getRedirectResult;
    GoogleAuthProvider = authMod.GoogleAuthProvider;
    signOut = authMod.signOut;
    onAuthStateChanged = authMod.onAuthStateChanged;
    sendPasswordResetEmail = authMod.sendPasswordResetEmail;
    setPersistence = authMod.setPersistence;
    indexedDBLocalPersistence = authMod.indexedDBLocalPersistence;
    browserLocalPersistence = authMod.browserLocalPersistence;

    getFirestore = firestoreMod.getFirestore;
    doc = firestoreMod.doc;
    getDoc = firestoreMod.getDoc;
    setDoc = firestoreMod.setDoc;
    onSnapshot = firestoreMod.onSnapshot;
    serverTimestamp = firestoreMod.serverTimestamp;

    initializeAppCheck = appCheckMod.initializeAppCheck;
    ReCaptchaEnterpriseProvider = appCheckMod.ReCaptchaEnterpriseProvider;
    return true;
  } catch (err) {
    console.error('[Firebase] Errore caricamento SDK da CDN:', err);
    return false;
  }
}

function initAppCheckIfConfigured(config) {
  if (appCheckInitialized || !app || !initializeAppCheck || !ReCaptchaEnterpriseProvider) return;
  const siteKey = config?.recaptchaSiteKey;
  if (!siteKey) return;
  try {
    const host = typeof location !== 'undefined' ? location.hostname : '';
    if (host === 'localhost' || host === '127.0.0.1') {
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(siteKey),
      isTokenAutoRefreshEnabled: true
    });
    appCheckInitialized = true;
  } catch (err) {
    console.warn('[Firebase App Check] Errore inizializzazione:', err);
  }
}

/**
 * Inizializza Firebase con la configurazione disponibile
 */
export async function initFirebaseSync({ onAuthUpdate, onDataUpdate, getLocalState }) {
  const config = getFirebaseConfig();
  if (!config || !config.apiKey || !config.projectId) {
    console.log('[Firebase] Nessuna configurazione Firebase rilevata. Modalità locale attiva.');
    if (onAuthUpdate) onAuthUpdate(null, { configured: false });
    return { initialized: false, configured: false };
  }

  const loaded = await loadFirebaseModules();
  if (!loaded) {
    if (onAuthUpdate) onAuthUpdate(null, { configured: true, error: 'Errore caricamento SDK' });
    return { initialized: false, configured: true };
  }

  try {
    app = initializeApp(config);
    initAppCheckIfConfigured(config);
    auth = getAuth(app);
    db = getFirestore(app);

    // Configura persistenza di sessione persistente tra riaperture (IndexedDB / LocalStorage)
    if (setPersistence) {
      try {
        const persistence = indexedDBLocalPersistence || browserLocalPersistence;
        if (persistence) await setPersistence(auth, persistence);
      } catch (persistErr) {
        console.warn('[Firebase Auth] Errore configurazione persistenza iniziale:', persistErr);
      }
    }

    // Controlla se siamo tornati da un flusso di redirect OAuth (es. Google su mobile o PWA)
    if (getRedirectResult) {
      getRedirectResult(auth)
        .then((redirectResult) => {
          if (redirectResult && redirectResult.user) {
            console.log('[Firebase Auth] Login con redirect completato con successo per:', redirectResult.user.email);
          }
        })
        .catch((redirectErr) => {
          console.warn('[Firebase Auth] Info getRedirectResult:', redirectErr);
        });
    }

    onAuthStateChanged(auth, async (user) => {
      currentUser = user;
      forgetLastSavedDocument();
      if (user) {
        console.log('[Firebase Auth] Utente autenticato:', user.email || user.uid);
        if (onAuthUpdate) onAuthUpdate(user, { configured: true });

        // Ascolta in tempo reale le modifiche del documento utente da altri dispositivi
        setupRemoteListener(user.uid, onDataUpdate, getLocalState);
      } else {
        console.log('[Firebase Auth] Utente disconnesso.');
        if (unsubscribeSnapshot) {
          unsubscribeSnapshot();
          unsubscribeSnapshot = null;
        }
        if (onAuthUpdate) onAuthUpdate(null, { configured: true });
      }
    });

    return { initialized: true, configured: true };
  } catch (err) {
    console.error('[Firebase] Errore inizializzazione:', err);
    if (onAuthUpdate) onAuthUpdate(null, { configured: true, error: err.message });
    return { initialized: false, configured: true, error: err };
  }
}

/**
 * Imposta l'ascoltatore in tempo reale per Firestore (users/{uid})
 */
function setupRemoteListener(uid, onDataUpdate, getLocalState) {
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = null;
  }

  try {
    const userDocRef = doc(db, 'users', uid);
    unsubscribeSnapshot = onSnapshot(userDocRef, async (docSnap) => {
      // Ignora snapshot locali generati dalla scrittura immediata corrente del client
      if (docSnap.metadata && docSnap.metadata.hasPendingWrites) {
        return;
      }

      if (docSnap.exists()) {
        const remoteData = docSnap.data();
        console.log('[Firebase Cloud] Ricevuti dati cloud aggiornati per utente:', uid);
        // Il documento sul cloud ora è questo: diventa il riferimento per i prossimi confronti
        rememberRemoteDocument(remoteData);
        isApplyingRemoteData = true;
        try {
          if (onDataUpdate) onDataUpdate(remoteData);
        } finally {
          setTimeout(() => { isApplyingRemoteData = false; }, 300);
        }
      } else {
        // Primo accesso di un nuovo utente: inizializza il profilo sul Cloud con portafoglio rigorosamente VUOTO
        console.log('[Firebase Cloud] Nuovo utente: inizializzazione profilo sul Cloud con portafoglio vuoto...');
        const localData = (getLocalState ? getLocalState() : {}) || {};
        const initialPayload = {
          settings: localData.settings || {},
          portfolio: {}, // Sempre vuoto al primo accesso di un nuovo utente
          portfolios: [{
            id: 'default',
            name: 'Principale',
            composition: 'misto',
            horizon: '>12 MESI',
            budgetEur: 2000,
            riskProfile: 'bilanciato',
            positions: {}
          }],
          activePortfolioId: 'default',
          portfolioSort: 'best',
          assets: Array.isArray(localData.assets) ? localData.assets : [],
          notes: {}
        };
        await saveUserDataToCloud(initialPayload, true);
        if (onDataUpdate) onDataUpdate(initialPayload);
      }
    }, (error) => {
      console.warn('[Firebase Cloud] Errore ascolto Firestore:', error);
    });
  } catch (e) {
    console.warn('[Firebase Cloud] setupRemoteListener error:', e);
  }
}

// Riduzione delle scritture su Firestore. Gli asset contengono anche le quotazioni, che
// l'aggiornamento automatico cambia ogni pochi secondi: prima ognuno di questi aggiornamenti
// riscriveva l'intero documento (circa 1000 scritture l'ora per scheda aperta).
// - un documento identico all'ultimo salvato non viene riscritto;
// - se cambiano solo le quotazioni, si scrive al massimo una volta ogni QUOTE_ONLY_SYNC_INTERVAL_MS;
// - ogni altra modifica (portafogli, posizioni, watchlist, impostazioni, note) parte subito come prima.
// Dati di mercato aggiornati a ogni lettura delle quotazioni (anche i fondamentali CNBC, es. volume medio a 10 giorni)
const QUOTE_FIELDS = ['price', 'change', 'high', 'low', 'volume', 'fundamentals'];
const QUOTE_ONLY_SYNC_INTERVAL_MS = 60000;
let lastSavedFingerprint = null; // ultimo documento scritto (anche se non ancora confermato), senza updatedAt
let lastSavedStructure = null;   // lo stesso, senza quotazioni e senza lastDevice
let lastSavedAt = 0;
let quoteSyncTimeout = null;
let pendingQuotePayload = null;

function buildCloudPayload(data) {
  // Assicura che portfolio sia una mappa oggetto valida
  let portMap = {};
  if (data.portfolio && typeof data.portfolio === 'object' && !Array.isArray(data.portfolio)) {
    portMap = data.portfolio;
  }

  // Assicura che notes sia un oggetto valido
  let notesMap = {};
  if (data.notes && typeof data.notes === 'object') {
    notesMap = data.notes;
  }

  return {
    uid: currentUser.uid,
    email: currentUser.email || '',
    displayName: currentUser.displayName || '',
    settings: (data.settings && typeof data.settings === 'object') ? data.settings : {},
    portfolio: portMap,
    portfolios: Array.isArray(data.portfolios) ? data.portfolios : [],
    activePortfolioId: typeof data.activePortfolioId === 'string' ? data.activePortfolioId : 'default',
    portfolioSort: typeof data.portfolioSort === 'string' ? data.portfolioSort : 'best',
    assets: Array.isArray(data.assets) ? data.assets : [],
    notes: notesMap,
    lastDevice: navigator.userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'
  };
}

// JSON con le chiavi in ordine: il documento letto da Firestore può averle in un ordine diverso
function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).filter(k => value[k] !== undefined).sort()
      .map(k => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value) ?? 'null';
}

// Impronte del documento per confrontarlo con l'ultimo salvato: completa, e "struttura" senza le quotazioni
function fingerprintPayload(payload) {
  // lastDevice è escluso anche dall'impronta completa: due dispositivi aperti non devono riscrivere
  // il documento solo per scambiarsi l'etichetta (viene comunque scritto con ogni modifica vera)
  const { updatedAt, lastDevice, ...structural } = payload;
  const full = stableStringify(structural);
  const structure = stableStringify({
    ...structural,
    assets: (Array.isArray(structural.assets) ? structural.assets : []).map(asset => {
      if (!asset || typeof asset !== 'object') return asset;
      const rest = { ...asset };
      for (const field of QUOTE_FIELDS) delete rest[field];
      return rest;
    })
  });
  return { full, structure };
}

function forgetLastSavedDocument() {
  lastSavedFingerprint = null;
  lastSavedStructure = null;
  lastSavedAt = 0;
  clearTimeout(quoteSyncTimeout);
  quoteSyncTimeout = null;
  pendingQuotePayload = null;
}

// Dati arrivati dal cloud (da un altro dispositivo o scheda): diventano il riferimento per i
// confronti, senza azzerare il limite di una scrittura di sole quotazioni al minuto
function rememberRemoteDocument(remoteData) {
  // Una scrittura di quotazioni in coda contiene lo stato di prima: inviarla annullerebbe le
  // modifiche appena arrivate dall'altro dispositivo. Le quotazioni ripartono dal prossimo aggiornamento.
  clearTimeout(quoteSyncTimeout);
  quoteSyncTimeout = null;
  pendingQuotePayload = null;
  if (!remoteData || typeof remoteData !== 'object') {
    lastSavedFingerprint = null;
    lastSavedStructure = null;
    return;
  }
  const remote = fingerprintPayload(remoteData);
  lastSavedFingerprint = remote.full;
  lastSavedStructure = remote.structure;
}

async function writeCloudPayload(payload, force = false) {
  // Il salvataggio vale solo per l'account da cui è partito
  if (!currentUser || !db || currentUser.uid !== payload.uid) return { success: false, reason: 'user_changed' };
  // Come prima, si scrive lo stato al momento del salvataggio (il payload punta allo stato dell'app)
  const written = fingerprintPayload(payload);
  if (!force && written.full === lastSavedFingerprint) return { success: true, skipped: true };
  // Il riferimento si aggiorna già all'invio: Firestore applica le scritture di un client in ordine,
  // quindi una modifica successiva (anche un ritorno allo stato precedente) va confrontata con questa
  lastSavedFingerprint = written.full;
  lastSavedStructure = written.structure;
  lastSavedAt = Date.now();
  try {
    const userDocRef = doc(db, 'users', payload.uid);
    // Sostituisce il documento con lo stato completo aggiornato
    // (non usare { merge: true } altrimenti i ticker eliminati dalla mappa portfolio rimangono salvati su Firestore)
    await setDoc(userDocRef, { ...payload, updatedAt: Date.now() });
    console.log('[Firebase Cloud] Salvataggio completato con successo!');
    return { success: true };
  } catch (err) {
    // Scrittura fallita: il cloud non ha questo stato, la prossima modifica va scritta comunque
    if (lastSavedFingerprint === written.full) {
      lastSavedFingerprint = null;
      lastSavedStructure = null;
    }
    console.error('[Firebase Cloud] Errore salvataggio su Firestore:', err);
    throw err;
  }
}

/**
 * Salva i dati dell'utente sul Cloud Firestore
 */
export async function saveUserDataToCloud(data, immediate = false) {
  if (!currentUser || !db || isApplyingRemoteData) return { success: false, reason: 'not_ready' };

  const payload = buildCloudPayload(data);
  const snapshot = fingerprintPayload(payload);

  if (immediate) {
    // Il salvataggio immediato contiene già tutto: una scrittura rimandata con dati più vecchi
    // (es. prima di eliminare un portafoglio) non deve arrivare dopo e sovrascriverlo
    clearTimeout(syncTimeout);
    clearTimeout(quoteSyncTimeout);
    quoteSyncTimeout = null;
    pendingQuotePayload = null;
    // Salvataggio immediato (es. "Sincronizza Adesso"): si scrive sempre
    return await writeCloudPayload(payload, true);
  }

  // Cambiano al massimo le quotazioni: niente da salvare, oppure un salvataggio rimandato
  if (lastSavedStructure !== null && snapshot.structure === lastSavedStructure) {
    clearTimeout(syncTimeout); // una scrittura ravvicinata già programmata non serve più
    if (snapshot.full === lastSavedFingerprint) {
      clearTimeout(quoteSyncTimeout);
      quoteSyncTimeout = null;
      pendingQuotePayload = null;
      return { success: true, skipped: true };
    }
    pendingQuotePayload = payload;
    if (!quoteSyncTimeout) {
      const waitMs = Math.max(500, lastSavedAt + QUOTE_ONLY_SYNC_INTERVAL_MS - Date.now());
      quoteSyncTimeout = setTimeout(() => {
        quoteSyncTimeout = null;
        const next = pendingQuotePayload;
        pendingQuotePayload = null;
        if (next) writeCloudPayload(next).catch(() => {});
      }, waitMs);
    }
    return { success: true, deferred: true };
  }

  // Modifica vera: salvataggio entro 500 ms come prima (comprende anche le quotazioni più recenti)
  clearTimeout(quoteSyncTimeout);
  quoteSyncTimeout = null;
  pendingQuotePayload = null;
  clearTimeout(syncTimeout);
  return new Promise((resolve, reject) => {
    syncTimeout = setTimeout(() => {
      writeCloudPayload(payload).then(resolve).catch(reject);
    }, 500);
  });
}

/**
 * Login con Email & Password
 */
export async function loginWithEmail(email, password) {
  if (!auth) throw new Error('Firebase non configurato');
  return await signInWithEmailAndPassword(auth, email, password);
}

/**
 * Registrazione con Email & Password
 */
export async function registerWithEmail(email, password) {
  if (!auth) throw new Error('Firebase non configurato');
  return await createUserWithEmailAndPassword(auth, email, password);
}

/**
 * Login con account Google
 * Usa signInWithPopup come metodo principale (mantiene la sessione attiva ed evita la perdita di token su iOS/Safari)
 * Ripiega su signInWithRedirect solo se i popup sono esplicitamente bloccati.
 */
export async function loginWithGoogle() {
  if (!auth) throw new Error('Firebase non configurato');

  if (setPersistence) {
    try {
      const persistence = indexedDBLocalPersistence || browserLocalPersistence;
      if (persistence) await setPersistence(auth, persistence);
    } catch (persistErr) {
      console.warn('[Firebase Auth] Errore configurazione persistenza:', persistErr);
    }
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    console.log('[Firebase Auth] Apertura popup di accesso con Google...');
    const result = await signInWithPopup(auth, provider);
    console.log('[Firebase Auth] Login con Google completato con successo per:', result?.user?.email);
    return result;
  } catch (popupErr) {
    console.warn('[Firebase Auth] Errore signInWithPopup:', popupErr);
    // Se il popup è bloccato dal browser, ripiega su redirect
    if (popupErr.code === 'auth/popup-blocked' ||
        popupErr.code === 'auth/operation-not-supported-in-this-environment') {
      console.log('[Firebase Auth] Popup bloccato, tentativo con signInWithRedirect...');
      return await signInWithRedirect(auth, provider);
    }
    throw popupErr;
  }
}

/**
 * Logout
 */
export async function logoutUser() {
  if (!auth) return;
  return await signOut(auth);
}

/**
 * Invia email di recupero password
 */
export async function resetPasswordEmail(email) {
  if (!auth) throw new Error('Firebase non configurato');
  return await sendPasswordResetEmail(auth, email);
}

/**
 * Ritorna l'utente corrente
 */
export function getCurrentUser() {
  return currentUser;
}

// "IA ONLINE": analisi con la chiave API personale dell'utente, chiamando direttamente dal browser
// le API REST del provider scelto (Gemini, Claude o ChatGPT). Nessun costo sul progetto Firebase
// del proprietario. La chiave arriva da app.js, che la conserva solo sul dispositivo; qui non viene
// mai salvata.
// Tempo massimo di attesa di un'analisi. Quando il servizio è sovraccarico la richiesta può restare
// in sospeso per minuti (Gemini, dicembre 2026: oltre 120 s, oppure una risposta valida dopo ~58 s):
// oltre questo limite l'app si ferma, senza ripetere, e resta l'analisi locale.
const AI_REQUEST_TIMEOUT_MS = 90000;
const AI_VERIFY_TIMEOUT_MS = 20000;
// Il limite comprende anche il "ragionamento" interno del modello: con 1400 la risposta JSON
// veniva troncata a metà ("Unterminated string in JSON") e la proposta di portafoglio non compariva.
const GEMINI_MAX_OUTPUT_TOKENS = 8192;
const AI_MAX_OUTPUT_TOKENS = 16000;

const GEMINI_MODEL_NAME = 'gemini-3.8-flash';
const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const CLAUDE_MODEL_NAME = 'claude-opus-5-5';
const ANTHROPIC_API_BASE = 'https://api.anthropic.com/v1';
const ANTHROPIC_API_VERSION = '2026-10-21';
// Se il filtro di sicurezza rifiuta la richiesta, l'API la ripete da sola su un modello di riserva
const ANTHROPIC_FALLBACK_BETA = 'server-side-fallback-2026-07-01';
const OPENAI_API_BASE = 'https://api.openai.com/v1';
// Usato solo se manca il modello scelto alla verifica della chiave
const OPENAI_DEFAULT_MODEL = 'gpt-5.1';

const AI_PROVIDER_LABELS = { gemini: 'Gemini', anthropic: 'Claude', openai: 'ChatGPT' };

class AiApiError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code; // INVALID_KEY | PERMISSION | QUOTA | NETWORK | TIMEOUT | SERVER | REFUSAL | BAD_RESPONSE
  }
}

// Nome leggibile del modello per le etichette dell'interfaccia
export function getAiModelLabel(model) {
  const id = String(model || '');
  if (id === GEMINI_MODEL_NAME) return 'Gemini 3.8 Flash';
  const claude = id.match(/^claude-([a-z]+)-(\d+)(?:-(\d+))?$/);
  if (claude) return `Claude ${claude[1][0].toUpperCase()}${claude[1].slice(1)} ${claude[2]}${claude[3] ? '.' + claude[3] : ''}`;
  if (/^gpt-/i.test(id)) return id.replace(/^gpt/i, 'GPT');
  return id || 'IA online';
}

// Traduce gli errori HTTP in messaggi italiani e in un codice che app.js usa per decidere cosa fare
function toAiApiError(provider, status, body) {
  const label = AI_PROVIDER_LABELS[provider] || 'IA';
  const err = body && body.error ? body.error : {};
  const message = String(err.message || '');
  const type = String(err.type || err.code || err.status || '');
  const reason = (err.details || []).map(d => d && d.reason).find(Boolean) || '';
  const invalidKey = reason === 'API_KEY_INVALID'
    || status === 401
    || type === 'invalid_api_key' || type === 'authentication_error'
    || (provider === 'gemini' && status === 400 && /api key/i.test(message));
  if (invalidKey) return new AiApiError(`Chiave API ${label} non valida`, 'INVALID_KEY');
  if (/credit balance|insufficient_quota|billing/i.test(`${type} ${message}`)) {
    return new AiApiError(`Credito dell'account ${label} esaurito o fatturazione non attiva: controlla il tuo account`, 'QUOTA');
  }
  if (status === 403) {
    return new AiApiError(provider === 'gemini'
      ? 'La chiave API non ha accesso a Gemini (verifica che l\'API Generative Language sia attiva)'
      : `La chiave API non ha i permessi per usare ${label}`, 'PERMISSION');
  }
  if (status === 404) {
    return new AiApiError(`La chiave API non ha accesso al modello ${label} richiesto`, 'PERMISSION');
  }
  if (status === 429) {
    return new AiApiError(`Limite di utilizzo della tua chiave ${label} raggiunto: riprova più tardi`, 'QUOTA');
  }
  if (status === 503 || /high demand|overloaded/i.test(`${type} ${message}`)) {
    return new AiApiError(`${label} è sovraccarico in questo momento: riprova tra qualche minuto`, 'SERVER');
  }
  if (status >= 500) {
    return new AiApiError(`Servizio ${label} temporaneamente non disponibile`, 'SERVER');
  }
  return new AiApiError(`Errore ${label} (${status}): ${message || 'richiesta non valida'}`, 'BAD_RESPONSE');
}

function aiTimeoutError(provider) {
  return new AiApiError(`${AI_PROVIDER_LABELS[provider] || 'IA'} non ha risposto in tempo (probabilmente è sovraccarico): riprova tra qualche minuto`, 'TIMEOUT');
}

async function aiFetch(provider, url, headers, init = {}) {
  let res;
  try {
    res = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...headers },
      signal: AbortSignal.timeout(init.method === 'GET' ? AI_VERIFY_TIMEOUT_MS : AI_REQUEST_TIMEOUT_MS)
    });
  } catch (netErr) {
    if (netErr && netErr.name === 'TimeoutError') throw aiTimeoutError(provider);
    // OpenAI risponde agli errori delle analisi (chiave revocata, credito esaurito, limiti) senza
    // l'intestazione CORS: il browser blocca la risposta e qui arriva solo un errore di rete
    if (provider === 'openai' && init.method === 'POST') {
      throw new AiApiError('ChatGPT non ha risposto: controlla la connessione, oppure chiave, credito e limiti del tuo account OpenAI', 'NETWORK');
    }
    throw new AiApiError(`${AI_PROVIDER_LABELS[provider] || 'IA'} non raggiungibile: controlla la connessione`, 'NETWORK');
  }
  const body = await res.json().catch(readErr => {
    // Il tempo può scadere anche a metà della risposta: non va scambiato per una risposta vuota, che si ripete
    if (readErr && readErr.name === 'TimeoutError') throw aiTimeoutError(provider);
    return null;
  });
  if (!res.ok) throw toAiApiError(provider, res.status, body);
  return body;
}

function providerHeaders(provider, apiKey) {
  if (provider === 'anthropic') {
    return {
      'x-api-key': apiKey,
      'anthropic-version': ANTHROPIC_API_VERSION,
      // Necessario per chiamare l'API dal browser con la chiave dell'utente
      'anthropic-dangerous-direct-browser-access': 'true'
    };
  }
  if (provider === 'openai') return { Authorization: `Bearer ${apiKey}` };
  return { 'x-goog-api-key': apiKey };
}

// Tra i modelli che la chiave può usare sceglie il GPT più recente che supporta le risposte JSON con
// schema rigido (GPT-4o, GPT-4.1 e GPT-5 o successivi). Preferisce i modelli generali, poi le
// versioni mini, nano e con data; esclude audio, immagini, "pro" ecc. OpenAI cambia spesso i nomi:
// così l'app non dipende da un nome scritto qui. Restituisce null se nessun modello è adatto.
export function pickOpenAiModel(ids) {
  const excluded = /(pro|audio|realtime|image|search|transcribe|tts|embedding|moderation|instruct|codex|oss|preview|chat-latest|deep-research)/i;
  const candidates = [];
  for (const raw of ids || []) {
    const id = String(raw || '');
    if (excluded.test(id)) continue;
    const m = id.match(/^gpt-(\d+)(?:\.(\d+))?(o)?(?:-(mini|nano))?(?:-([a-z]+))?(?:-(\d{4}-\d{2}-\d{2}))?$/i);
    if (!m) continue;
    const major = Number(m[1]);
    const minor = Number(m[2] || 0);
    const isFourO = Boolean(m[3]);
    // Le risposte JSON con schema rigido esistono da GPT-4o e GPT-4.1 in poi (non GPT-4 e GPT-4-turbo)
    if (major < 4 || (major === 4 && !isFourO && minor < 1)) continue;
    if (isFourO && m[2]) continue;
    // Le prime versioni con data di GPT-4o non supportano lo schema rigido (arriva con 2024-08-06)
    if (isFourO && !m[4] && m[6] && m[6] < '2024-08-06') continue;
    const size = m[4] ? (m[4].toLowerCase() === 'mini' ? 1 : 2) : 0;
    candidates.push({ id, major, minor: isFourO ? 0.5 : minor, size, suffix: m[5] ? 1 : 0, dated: m[6] ? 1 : 0 });
  }
  candidates.sort((a, b) => (a.size - b.size)
    || (b.major - a.major)
    || (b.minor - a.minor)
    || (a.dated - b.dated)
    || (a.suffix - b.suffix)
    || a.id.localeCompare(b.id));
  return candidates.length > 0 ? candidates[0].id : null;
}

/**
 * Verifica una chiave API leggendo le informazioni dei modelli (nessun costo).
 * Restituisce { ok: true, model } oppure { ok: false, error, code }.
 */
export async function verifyAiApiKey(provider, apiKey) {
  const key = String(apiKey || '').trim();
  try {
    if (!AI_PROVIDER_LABELS[provider]) throw new AiApiError('Provider IA non supportato', 'BAD_RESPONSE');
    if (!key) throw new AiApiError('Chiave API mancante', 'INVALID_KEY');
    const headers = providerHeaders(provider, key);
    if (provider === 'anthropic') {
      await aiFetch(provider, `${ANTHROPIC_API_BASE}/models/${CLAUDE_MODEL_NAME}`, headers, { method: 'GET' });
      return { ok: true, model: CLAUDE_MODEL_NAME };
    }
    if (provider === 'openai') {
      const list = await aiFetch(provider, `${OPENAI_API_BASE}/models`, headers, { method: 'GET' });
      const model = pickOpenAiModel((list?.data || []).map(m => m && m.id));
      if (!model) throw new AiApiError('La chiave è valida ma non può usare nessun modello GPT adatto (GPT-4o, GPT-4.1 o GPT-5 e successivi)', 'PERMISSION');
      return { ok: true, model };
    }
    await aiFetch(provider, `${GEMINI_API_BASE}/${GEMINI_MODEL_NAME}`, headers, { method: 'GET' });
    return { ok: true, model: GEMINI_MODEL_NAME };
  } catch (err) {
    return { ok: false, error: err.message, code: err.code || 'NETWORK' };
  }
}

// Schema JSON standard; per Gemini viene convertito nel sottoinsieme OpenAPI delle sue API REST
function toGeminiSchema(schema) {
  const out = { type: String(schema.type).toUpperCase() };
  if (schema.enum) { out.format = 'enum'; out.enum = schema.enum; }
  if (schema.items) out.items = toGeminiSchema(schema.items);
  if (schema.properties) {
    out.properties = {};
    for (const [k, v] of Object.entries(schema.properties)) out.properties[k] = toGeminiSchema(v);
    out.required = schema.required;
  }
  return out;
}

// Una sola richiesta al provider; restituisce { text, truncated, refused }
async function requestAiText(provider, apiKey, model, prompt, { temperature, schema }) {
  const headers = providerHeaders(provider, apiKey);
  if (provider === 'anthropic') {
    const data = await aiFetch(provider, `${ANTHROPIC_API_BASE}/messages`, { ...headers, 'anthropic-beta': ANTHROPIC_FALLBACK_BETA }, {
      method: 'POST',
      body: JSON.stringify({
        model,
        max_tokens: AI_MAX_OUTPUT_TOKENS,
        fallbacks: 'default',
        output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const text = (data?.content || []).filter(b => b && b.type === 'text').map(b => b.text || '').join('');
    return { text, truncated: data?.stop_reason === 'max_tokens', refused: data?.stop_reason === 'refusal' };
  }
  if (provider === 'openai') {
    const data = await aiFetch(provider, `${OPENAI_API_BASE}/chat/completions`, headers, {
      method: 'POST',
      body: JSON.stringify({
        model,
        max_completion_tokens: AI_MAX_OUTPUT_TOKENS,
        response_format: { type: 'json_schema', json_schema: { name: 'analisi', strict: true, schema } },
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const choice = data?.choices?.[0];
    return {
      text: choice?.message?.content || '',
      truncated: choice?.finish_reason === 'length',
      refused: Boolean(choice?.message?.refusal)
    };
  }
  const data = await aiFetch(provider, `${GEMINI_API_BASE}/${model}:generateContent`, headers, {
    method: 'POST',
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature,
        maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
        responseSchema: toGeminiSchema(schema)
      }
    })
  });
  const candidate = data?.candidates?.[0];
  const reason = candidate?.finishReason || data?.promptFeedback?.blockReason || '';
  return {
    text: (candidate?.content?.parts || []).map(part => part.text || '').join(''),
    truncated: reason === 'MAX_TOKENS',
    refused: Boolean(data?.promptFeedback?.blockReason) || reason === 'SAFETY'
  };
}

// Chiama il modello e restituisce il JSON; se la risposta è tagliata o non valida riprova una volta.
// Gli errori della chiave, di quota e i rifiuti non vengono ripetuti.
async function generateAiJson(provider, apiKey, model, prompt, options) {
  const label = AI_PROVIDER_LABELS[provider] || 'IA';
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { text, truncated, refused } = await requestAiText(provider, apiKey, model, prompt, options);
      if (refused) throw new AiApiError(`${label} ha rifiutato la richiesta: riprova più tardi o usa l'analisi locale`, 'REFUSAL');
      if (!text) throw new AiApiError(`Risposta ${label} vuota`, 'BAD_RESPONSE');
      try {
        return parseAiJsonText(text);
      } catch (parseErr) {
        throw new AiApiError(truncated
          ? `Risposta ${label} troppo lunga, interrotta prima della fine`
          : `Risposta ${label} non valida: ${parseErr.message}`, 'BAD_RESPONSE');
      }
    } catch (err) {
      lastError = err;
      console.warn(`[IA online ${label}] Tentativo ${attempt + 1} fallito:`, err);
      // Si riprova solo una risposta tagliata o non valida, o un errore immediato del server dopo
      // una breve pausa. Un'attesa scaduta non si ripete: il pulsante resterebbe bloccato il doppio.
      if (err.code === 'SERVER') {
        if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 2000));
      } else if (err.code !== 'BAD_RESPONSE') {
        break;
      }
    }
  }
  throw lastError;
}

// Schemi della risposta (JSON Schema; tutti i campi obbligatori e nessun campo extra, come
// richiesto dagli output strutturati di Claude e ChatGPT)
const STR = { type: 'string' };
const NUM = { type: 'number' };
const enumStr = values => ({ type: 'string', enum: values });
const obj = properties => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const PORTFOLIO_RESPONSE_SCHEMA = obj({
  overallStatus: enumStr(['EQUILIBRATO', 'ATTENZIONE', 'SOVRAPPOSIZIONI', 'SBILANCIATO']),
  overlaps: { type: 'array', items: obj({ severity: enumStr(['high', 'medium']), message: STR }) },
  sectorSummary: STR,
  actionableTip: STR,
  recommendedAdditions: {
    type: 'array',
    items: obj({
      symbol: STR,
      name: STR,
      assetType: STR,
      suggestedAllocationPct: NUM,
      suggestedBudgetEur: NUM,
      reason: STR
    })
  }
});

const ASSET_RESPONSE_SCHEMA = obj({ verdict: STR, riskProfile: STR, narrative: STR });

function parseAiJsonText(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

function normalizeAiOptions(ai) {
  const provider = AI_PROVIDER_LABELS[ai?.provider] ? ai.provider : 'gemini';
  const apiKey = String(ai?.apiKey || '').trim();
  if (!apiKey) throw new AiApiError('Chiave API mancante', 'INVALID_KEY');
  const model = ai?.model
    || (provider === 'anthropic' ? CLAUDE_MODEL_NAME : provider === 'openai' ? OPENAI_DEFAULT_MODEL : GEMINI_MODEL_NAME);
  return { provider, apiKey, model };
}

// Nomi leggibili delle metriche avanzate: l'IA riceve questi al posto dei nomi interni,
// altrimenti li ricopia nel testo mostrato all'utente (es. "annVol", "volRegime").
const METRIC_LABELS = {
  sma50: 'media a 50 sedute',
  sma200: 'media a 200 sedute',
  priceVsSma50Pct: 'distanza % dalla media a 50 sedute',
  ret1YPct: 'rendimento % a 1 anno',
  upDaysPct: '% di sedute positive nelle ultime 60',
  priceVsSma200Pct: 'distanza % dalla media a 200 sedute',
  goldenCross: 'media a 50 sedute sopra la media a 200',
  adx14: 'ADX',
  plusDI: '+DI',
  minusDI: '−DI',
  momentum12_1Pct: 'rendimento % da 12 a 1 mese fa',
  annVolPct: 'volatilità annua %',
  volRegime: 'rapporto tra volatilità recente e annua',
  atr14: 'ATR',
  atrPct: 'escursione media giornaliera %',
  maxDrawdownPct: 'ribasso massimo % nell\'ultimo anno',
  currentDrawdownPct: 'ribasso attuale % dal massimo dell\'anno',
  var95Pct: 'perdita giornaliera % al 95% (VaR)',
  cvar95Pct: 'perdita media % nei giorni peggiori (CVaR)',
  sortino: 'indice di Sortino',
  calmar: 'indice di Calmar',
  upVolumeSharePct: 'quota % di volumi nelle sedute in rialzo',
  dailyBars: 'sedute analizzate'
};

const AI_PLAIN_TEXT_RULE = 'LINGUAGGIO: scrivi per un lettore non tecnico. Nei testi non citare mai i nomi dei campi del JSON (es. parole come "pnlPct" o "buyPrice"): usa sempre l\'espressione italiana corrispondente, es. "guadagno", "prezzo medio di acquisto".';

function withReadableMetrics(context) {
  if (!context || !context.advancedMetrics) return context;
  const { advancedMetrics, ...rest } = context;
  const metricheAvanzate = {};
  for (const [key, value] of Object.entries(advancedMetrics)) {
    metricheAvanzate[METRIC_LABELS[key] || key] = value;
  }
  return { ...rest, metricheAvanzate };
}

// Rete di sicurezza: se un nome interno compare comunque nel testo, lo traduce ("annVolPct" o "annVol")
function replaceMetricCodes(text) {
  let out = text;
  for (const [key, label] of Object.entries(METRIC_LABELS)) {
    if (!/[a-z][A-Z]|\d/.test(key)) continue; // sortino e calmar sono già parole leggibili
    const base = key.replace(/Pct$/, '');
    out = out.replace(new RegExp(`\\b${base}(Pct)?\\b`, 'g'), label.replace(/ %/g, ''));
  }
  return out;
}

/**
 * Valuta la composizione del portafoglio con l'IA online (chiave API dell'utente) e risposta JSON
 * strutturata. ai = { provider, apiKey, model }.
 * Restituisce { ok, provider, model, modelLabel, data } oppure { ok: false, error, code }.
 */
export async function analyzePortfolioWithAi(portfolioContext, ai) {
  try {
    const { provider, apiKey, model } = normalizeAiOptions(ai);
    const prompt = [
      'Sei un analista finanziario quantitativo. Rispondi in italiano chiaro, conciso e professionale.',
      'Analizza questo portafoglio (pesi percentuali già calcolati, non inventare numeri diversi):',
      JSON.stringify(portfolioContext),
      AI_PLAIN_TEXT_RULE,
      'Valuta rigorosamente:',
      '1) Sovrapposizioni tra azioni singole, ETF (anche look-through su indici/settori come S&P 500, Nasdaq 100, MSCI World, Semiconduttori, FTSE MIB) e certificati (sottostante diretto o worst-of). Se non ci sono sovrapposizioni, restituisci overlaps: [].',
      '2) Sbilanciamento verso un comparto/settore o area geografica.',
      '3) Un breve consiglio operativo concreto (actionableTip, max 22 parole).',
      '4) Basandoti direttamente sul consiglio espresso in actionableTip, suggerisci fino a 3 asset distinti da aggiungere al portafoglio (recommendedAdditions: al massimo 3 elementi, mai ripetuti, con symbol, name, assetType es. ETF/Azione/Crypto/Certificato, suggestedAllocationPct con somma 100, suggestedBudgetEur calcolato sul budgetEur del portfolioProfile, e reason di max 14 parole coerente con actionableTip). Se nel contesto è presente availableCandidates, è il pool di mercato: i migliori strumenti per categoria acquistabili da un risparmiatore italiano, con rendimento a 1 anno, volatilità annua e ribasso massimo. Scegli gli asset esclusivamente da quella lista (non già presenti in holdings): se contiene meno di 3 strumenti proponine meno, se è vuota restituisci recommendedAdditions: [], e non inventare mai un symbol; riportando il symbol esattamente com\'è scritto, e usa quei dati per motivare la scelta.',
      '5) Se nel contesto è presente portfolioProfile (composition, horizon, budgetEur, riskProfile), adatta rigorosamente asset, pesi percentuali e suddivisione del budget in Euro alla composizione target, all\'orizzonte temporale e al profilo di rischio quantitativo (Conservativo: bassa volatilità e difesa; Bilanciato: nucleo core 60-70% + tattico 30-40%; Aggressivo: focus crescita/alpha fino al 30% di drawdown).',
      '6) Se positionsCount === 0 (portafoglio appena creato, ancora vuoto): imposta overlaps: [], overallStatus: "EQUILIBRATO", descrivi in sectorSummary come strutturare il budgetEur in base a composizione, orizzonte e rischio, dai in actionableTip un consiglio operativo su come entrare gradualmente o dividere il capitale, e proponi in recommendedAdditions fino a 3 asset iniziali con relativa quota % e importo €.'
    ].join('\n');

    const parsed = await generateAiJson(provider, apiKey, model, prompt, { temperature: 0.3, schema: PORTFOLIO_RESPONSE_SCHEMA });
    return { ok: true, provider, model, modelLabel: getAiModelLabel(model), data: parsed };
  } catch (err) {
    console.warn('[IA online] Fallback locale portafoglio:', err);
    return { ok: false, error: err?.message || String(err), code: err?.code || null };
  }
}

/**
 * Analisi approfondita di un singolo titolo con l'IA online (chiave API dell'utente).
 * ai = { provider, apiKey, model }.
 */
export async function analyzeAssetWithAi(assetContext, ai) {
  try {
    const { provider, apiKey, model } = normalizeAiOptions(ai);
    const isRecentListing = Boolean(assetContext && assetContext.isRecentListing);
    const isOwned = Boolean(assetContext && assetContext.inPortfolio && assetContext.portfolioPosition);
    const modeInstructions = isRecentListing
      ? [
          'CONTESTO TITOLO RECENTE (< 1 MESE DI STORICO): Non esistono dati storici più vecchi di 30 giorni (vedi `listingSummary`: data inizio dati `listingDate`, giorni sul mercato `daysOnMarket`, primo prezzo `firstPrice`, prezzo attuale `currentPrice`, variazione dal debutto `sinceListingPct`, minimo `periodLow`, massimo `periodHigh`, drawdown massimo `maxDrawdownPct`).',
          'VINCOLO ASSOLUTO: NON proporre alcuna valutazione operativa (NON dire di comprare, accumulare, mantenere o vendere, e non fornire target price o stop loss).',
          'OBIETTIVO ESCLUSIVO: Fai SOLO un\'analisi oggettiva e descrittiva dell\'andamento del titolo da quando è stato quotato in borsa, commentando performance dal debutto, escursione min/max, stabilità/volatilità iniziale e fase attuale.',
          'Restituisci `verdict`: "SOLO ANALISI ANDAMENTO (< 1 MESE)", `riskProfile`: "Storico Limitato (< 30 gg)" e `narrative` (max 95 parole puramente descrittive).'
        ]
      : (isOwned
          ? [
              'CONTESTO POSIZIONE: L\'utente POSSIEDE GIÀ questo titolo in portafoglio (vedi `portfolioPosition`: `shares` = numero quote possedute, `buyPrice` = PMC, `currentValueEur` = valore attuale in EUR, `investedEur` = capitale investito, `pnlPct` / `pnlEur` = profitto/perdita attuale, `portfolioWeightPct` = peso % nel portafoglio).',
              'OBIETTIVO ESCLUSIVO: Concentra l\'analisi SOLO sulla decisione di **COMPRARE ALTRE QUOTE** (incrementare/mediare il PMC), **MANTENERE LE QUOTE ATTUALI** oppure **VENDERE / ALLEGGERIRE** le quote possedute, basandoti esplicitamente sul numero di quote, sul valore attuale, sul P&L e sul peso in portafoglio.',
              'Restituisci `verdict` coerente (es. "COMPRA ALTRE QUOTE", "MANTIENI LE QUOTE", "ALLEGGERISCI / VENDI PARZIALE", "VENDI / PROTEGGI CAPITALE"), `riskProfile` (es. "Rischio: Moderato") e `narrative` (max 95 parole, citando numero di quote e valore/P&L).'
            ]
          : [
              'CONTESTO POSIZIONE: L\'utente NON possiede questo titolo in portafoglio.',
              'OBIETTIVO ESCLUSIVO: Concentra l\'analisi SOLO sulla **convenienza di ACQUISTARE o MENO** questo asset adesso (NON suggerire mai di vendere o alleggerire quote che l\'utente non possiede).',
              'Restituisci `verdict` coerente (es. "CONVIENE ACQUISTARE", "ACQUISTO GRADUALE (PAC)", "ATTENDI PRIMA DI ACQUISTARE", "NON ACQUISTARE ORA"), `riskProfile` (es. "Rischio: Moderato") e `narrative` (max 95 parole focalizzate sul perché comprare o evitare l\'acquisto).'
            ]);

    const prompt = [
      'Sei un analista finanziario. Rispondi in italiano chiaro, sintetico e oggettivo.',
      'Basati esclusivamente sui dati tecnici, fondamentali e di portafoglio forniti (senza inventare prezzi o quote):',
      JSON.stringify(withReadableMetrics(assetContext)),
      'Se presente `metricheAvanzate` (calcolate su barre giornaliere), usale per motivare il giudizio su trend di lungo periodo e rischio. ADX misura la forza del trend, +DI e −DI la direzione; un rapporto di volatilità sopra 1 indica che la volatilità recente è più alta di quella annua; Sortino e Calmar sono rendimenti corretti per il rischio.',
      AI_PLAIN_TEXT_RULE,
      ...modeInstructions
    ].join('\n');

    const parsed = await generateAiJson(provider, apiKey, model, prompt, { temperature: 0.35, schema: ASSET_RESPONSE_SCHEMA });
    if (parsed && typeof parsed.narrative === 'string') parsed.narrative = replaceMetricCodes(parsed.narrative);
    return { ok: true, provider, model, modelLabel: getAiModelLabel(model), data: parsed };
  } catch (err) {
    console.warn('[IA online] Fallback locale asset:', err);
    return { ok: false, error: err?.message || String(err), code: err?.code || null };
  }
}

