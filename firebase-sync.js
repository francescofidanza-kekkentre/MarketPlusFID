// MarketPulse Pro - Firebase Authentication & Cloud Firestore Sync Engine
// Modular SDK integration using official Google gstatic CDN

import { getFirebaseConfig } from './firebase-config.js?v=1';

let app = null;
let auth = null;
let db = null;
let aiInstance = null;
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
    getAI, getGenerativeModel, GoogleAIBackend, Schema,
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
    const aiMod = await import('https://www.gstatic.com/firebasejs/11.9.1/firebase-ai.js');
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

    getAI = aiMod.getAI;
    getGenerativeModel = aiMod.getGenerativeModel;
    GoogleAIBackend = aiMod.GoogleAIBackend;
    Schema = aiMod.Schema;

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
    if (getAI && GoogleAIBackend) {
      try {
        aiInstance = getAI(app, { backend: new GoogleAIBackend() });
      } catch (aiErr) {
        console.warn('[Firebase AI Logic] Inizializzazione differita:', aiErr);
      }
    }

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

/**
 * Salva i dati dell'utente sul Cloud Firestore
 */
export async function saveUserDataToCloud(data, immediate = false) {
  if (!currentUser || !db || isApplyingRemoteData) return { success: false, reason: 'not_ready' };

  const performSave = async () => {
    try {
      const userDocRef = doc(db, 'users', currentUser.uid);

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

      const payload = {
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
        lastDevice: navigator.userAgent.includes('Mobile') ? 'Mobile' : 'Desktop',
        updatedAt: Date.now()
      };

      // Sostituisce il documento con lo stato completo aggiornato
      // (non usare { merge: true } altrimenti i ticker eliminati dalla mappa portfolio rimangono salvati su Firestore)
      await setDoc(userDocRef, payload);
      console.log('[Firebase Cloud] Salvataggio completato con successo!');
      return { success: true };
    } catch (err) {
      console.error('[Firebase Cloud] Errore salvataggio su Firestore:', err);
      throw err;
    }
  };

  if (immediate) {
    return await performSave();
  } else {
    clearTimeout(syncTimeout);
    return new Promise((resolve, reject) => {
      syncTimeout = setTimeout(() => {
        performSave().then(resolve).catch(reject);
      }, 500);
    });
  }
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

const GEMINI_MODEL_NAME = 'gemini-3.8-flash';

async function ensureFirebaseAiReady() {
  if (aiInstance) return aiInstance;
  const config = getFirebaseConfig();
  if (!config || !config.apiKey || !config.projectId) {
    throw new Error('Configurazione Firebase mancante');
  }
  const loaded = await loadFirebaseModules();
  if (!loaded || !getAI || !GoogleAIBackend) {
    throw new Error('SDK Firebase AI Logic non disponibile');
  }
  if (!app) {
    app = initializeApp(config);
  }
  initAppCheckIfConfigured(config);
  aiInstance = getAI(app, { backend: new GoogleAIBackend() });
  return aiInstance;
}

// Il limite comprende anche il "ragionamento" interno del modello: con 1400 la risposta JSON
// veniva troncata a metà ("Unterminated string in JSON") e la proposta di portafoglio non compariva.
const GEMINI_MAX_OUTPUT_TOKENS = 8192;

// Chiama il modello e restituisce il JSON; se la risposta è tagliata o non valida riprova una volta.
async function generateGeminiJson(model, prompt) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      const reason = result?.response?.candidates?.[0]?.finishReason || '';
      const text = result?.response?.text();
      if (!text) throw new Error(`Risposta Gemini vuota (${reason || 'empty'})`);
      try {
        return parseGeminiJsonText(text);
      } catch (parseErr) {
        throw new Error(reason === 'MAX_TOKENS'
          ? 'Risposta Gemini troppo lunga, interrotta prima della fine'
          : `Risposta Gemini non valida: ${parseErr.message}`);
      }
    } catch (err) {
      lastError = err;
      console.warn(`[Firebase AI Logic] Tentativo ${attempt + 1} fallito:`, err);
    }
  }
  throw lastError;
}

function parseGeminiJsonText(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

// Nomi leggibili delle metriche avanzate: Gemini riceve questi al posto dei nomi interni,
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

const GEMINI_PLAIN_TEXT_RULE = 'LINGUAGGIO: scrivi per un lettore non tecnico. Nei testi non citare mai i nomi dei campi del JSON (es. parole come "pnlPct" o "buyPrice"): usa sempre l\'espressione italiana corrispondente, es. "guadagno", "prezzo medio di acquisto".';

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
 * Valuta la composizione del portafoglio tramite Firebase AI Logic (Gemini Developer API)
 * con risposta JSON strutturata. In caso di errore restituisce { ok: false, error }.
 */
export async function analyzePortfolioWithGemini(portfolioContext) {
  try {
    const ai = await ensureFirebaseAiReady();
    const responseSchema = Schema.object({
      properties: {
        overallStatus: Schema.enumString({
          enum: ['EQUILIBRATO', 'ATTENZIONE', 'SOVRAPPOSIZIONI', 'SBILANCIATO']
        }),
        overlaps: Schema.array({
          items: Schema.object({
            properties: {
              severity: Schema.enumString({ enum: ['high', 'medium'] }),
              message: Schema.string()
            }
          })
        }),
        sectorSummary: Schema.string(),
        actionableTip: Schema.string(),
        recommendedAdditions: Schema.array({
          items: Schema.object({
            properties: {
              symbol: Schema.string(),
              name: Schema.string(),
              assetType: Schema.string(),
              suggestedAllocationPct: Schema.number(),
              suggestedBudgetEur: Schema.number(),
              reason: Schema.string()
            }
          })
        })
      }
    });

    const model = getGenerativeModel(ai, {
      model: GEMINI_MODEL_NAME,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    const prompt = [
      'Sei un analista finanziario quantitativo. Rispondi in italiano chiaro, conciso e professionale.',
      'Analizza questo portafoglio (pesi percentuali già calcolati, non inventare numeri diversi):',
      JSON.stringify(portfolioContext),
      GEMINI_PLAIN_TEXT_RULE,
      'Valuta rigorosamente:',
      '1) Sovrapposizioni tra azioni singole, ETF (anche look-through su indici/settori come S&P 500, Nasdaq 100, MSCI World, Semiconduttori, FTSE MIB) e certificati (sottostante diretto o worst-of). Se non ci sono sovrapposizioni, restituisci overlaps: [].',
      '2) Sbilanciamento verso un comparto/settore o area geografica.',
      '3) Un breve consiglio operativo concreto (actionableTip, max 22 parole).',
      '4) Basandoti direttamente sul consiglio espresso in actionableTip, suggerisci fino a 3 asset distinti da aggiungere al portafoglio (recommendedAdditions: al massimo 3 elementi, mai ripetuti, con symbol, name, assetType es. ETF/Azione/Crypto/Certificato, suggestedAllocationPct con somma 100, suggestedBudgetEur calcolato sul budgetEur del portfolioProfile, e reason di max 14 parole coerente con actionableTip). Se nel contesto è presente availableCandidates, è il pool di mercato: i migliori strumenti per categoria acquistabili da un risparmiatore italiano, con rendimento a 1 anno, volatilità annua e ribasso massimo. Scegli gli asset esclusivamente da quella lista (non già presenti in holdings): se contiene meno di 3 strumenti proponine meno, se è vuota restituisci recommendedAdditions: [], e non inventare mai un symbol; riportando il symbol esattamente com\'è scritto, e usa quei dati per motivare la scelta.',
      '5) Se nel contesto è presente portfolioProfile (composition, horizon, budgetEur, riskProfile), adatta rigorosamente asset, pesi percentuali e suddivisione del budget in Euro alla composizione target, all\'orizzonte temporale e al profilo di rischio quantitativo (Conservativo: bassa volatilità e difesa; Bilanciato: nucleo core 60-70% + tattico 30-40%; Aggressivo: focus crescita/alpha fino al 30% di drawdown).',
      '6) Se positionsCount === 0 (portafoglio appena creato, ancora vuoto): imposta overlaps: [], overallStatus: "EQUILIBRATO", descrivi in sectorSummary come strutturare il budgetEur in base a composizione, orizzonte e rischio, dai in actionableTip un consiglio operativo su come entrare gradualmente o dividere il capitale, e proponi in recommendedAdditions fino a 3 asset iniziali con relativa quota % e importo €.'
    ].join('\n');

    const parsed = await generateGeminiJson(model, prompt);
    return { ok: true, model: GEMINI_MODEL_NAME, data: parsed };
  } catch (err) {
    console.warn('[Firebase AI Logic] Fallback locale portafoglio:', err);
    return { ok: false, error: err?.message || String(err) };
  }
}

/**
 * Analisi approfondita di un singolo titolo (o portafoglio) tramite Firebase AI Logic.
 */
export async function analyzeAssetWithGemini(assetContext) {
  try {
    const ai = await ensureFirebaseAiReady();
    const responseSchema = Schema.object({
      properties: {
        verdict: Schema.string(),
        riskProfile: Schema.string(),
        narrative: Schema.string()
      }
    });

    const model = getGenerativeModel(ai, {
      model: GEMINI_MODEL_NAME,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
        responseSchema
      }
    });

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
      GEMINI_PLAIN_TEXT_RULE,
      ...modeInstructions
    ].join('\n');

    const parsed = await generateGeminiJson(model, prompt);
    if (parsed && typeof parsed.narrative === 'string') parsed.narrative = replaceMetricCodes(parsed.narrative);
    return { ok: true, model: GEMINI_MODEL_NAME, data: parsed };
  } catch (err) {
    console.warn('[Firebase AI Logic] Fallback locale asset:', err);
    return { ok: false, error: err?.message || String(err) };
  }
}

