/**
 * MarketPulse Pro - Core Application Logic
 * Desktop & Mobile Responsive Trading PWA with Touch & Keyboard shortcuts.
 */

// --- Default Asset Database ---
const DEFAULT_ASSETS = [
  // Stocks
  { symbol: 'NVDA', name: 'NVIDIA Corporation', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'AAPL', name: 'Apple Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'MSFT', name: 'Microsoft Corporation', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'TSLA', name: 'Tesla Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'META', name: 'Meta Platforms Inc.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'ASML', name: 'ASML Holding N.V.', type: 'stock', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'ALO.PA', marketSymbol: 'ALO-FR', name: 'Alstom SA', type: 'stock', exchange: 'Euronext Paris', currency: 'EUR', price: null, change: null, high: null, low: null, volume: null, favorite: false },

  // ETFs
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', type: 'etf', exchange: 'NYSE Arca', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust (Nasdaq 100)', type: 'etf', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'VWCE', name: 'Vanguard FTSE All-World UCITS', type: 'etf', exchange: 'XETRA', currency: 'EUR', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'SOXX', name: 'iShares Semiconductor ETF', type: 'etf', exchange: 'NASDAQ', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'GLD', name: 'SPDR Gold Shares ETF', type: 'etf', exchange: 'NYSE Arca', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'URTH', name: 'iShares MSCI World ETF', type: 'etf', exchange: 'NYSE Arca', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },

  // Crypto
  { symbol: 'BTC', name: 'Bitcoin (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'ETH', name: 'Ethereum (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'SOL', name: 'Solana (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: true },
  { symbol: 'BNB', name: 'BNB (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'XRP', name: 'Ripple (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },
  { symbol: 'ADA', name: 'Cardano (USDT)', type: 'crypto', exchange: 'Binance / Global', currency: 'USD', price: null, change: null, high: null, low: null, volume: null, favorite: false },

  // Obbligazioni & Titoli di Stato (MOT / EuroTLX)
  {
    symbol: 'IT0005560948',
    marketSymbol: 'IT0005560948',
    isin: 'IT0005560948',
    name: 'BTP Tf 4.20% Mz34 EUR',
    type: 'bond',
    exchange: 'Borsa Italiana (MOT)',
    currency: 'EUR',
    price: 103.85,
    change: 0.14,
    high: 104.10,
    low: 103.60,
    volume: '48.5M',
    favorite: true
  },
  {
    symbol: 'IT0003934657',
    marketSymbol: 'IT0003934657',
    isin: 'IT0003934657',
    name: 'BTP Tf 4.00% Fb37 EUR',
    type: 'bond',
    exchange: 'Borsa Italiana (MOT)',
    currency: 'EUR',
    price: 102.40,
    change: 0.18,
    high: 102.70,
    low: 102.15,
    volume: '35.2M',
    favorite: false
  },
  {
    symbol: 'IT0005594467',
    marketSymbol: 'IT0005594467',
    isin: 'IT0005594467',
    name: 'BTP Valore Mg30 Step-Up EUR',
    type: 'bond',
    exchange: 'Borsa Italiana (MOT)',
    currency: 'EUR',
    price: 103.10,
    change: 0.11,
    high: 103.30,
    low: 102.90,
    volume: '29.4M',
    favorite: true
  },
  {
    symbol: 'IT0005532723',
    marketSymbol: 'IT0005532723',
    isin: 'IT0005532723',
    name: 'BTP Tf 3.40% Ap28 EUR',
    type: 'bond',
    exchange: 'Borsa Italiana (MOT)',
    currency: 'EUR',
    price: 102.05,
    change: 0.06,
    high: 102.18,
    low: 101.95,
    volume: '26.8M',
    favorite: false
  },
  {
    symbol: 'IT0005210650',
    marketSymbol: 'IT0005210650',
    isin: 'IT0005210650',
    name: 'BTP Tf 1.25% Dc26 EUR',
    type: 'bond',
    exchange: 'Borsa Italiana (MOT)',
    currency: 'EUR',
    price: 99.15,
    change: 0.03,
    high: 99.22,
    low: 99.08,
    volume: '19.6M',
    favorite: false
  },
  {
    symbol: 'DE000BU2Z015',
    marketSymbol: 'DE000BU2Z015',
    isin: 'DE000BU2Z015',
    name: 'Bund Tf 2.60% Ag33 EUR',
    type: 'bond',
    exchange: 'EuroTLX / XETRA',
    currency: 'EUR',
    price: 101.20,
    change: 0.09,
    high: 101.40,
    low: 100.95,
    volume: '22.1M',
    favorite: false
  },
  {
    symbol: 'FR001400L834',
    marketSymbol: 'FR001400L834',
    isin: 'FR001400L834',
    name: 'OAT Tf 3.50% Nv33 EUR',
    type: 'bond',
    exchange: 'EuroTLX / Euronext',
    currency: 'EUR',
    price: 102.60,
    change: 0.12,
    high: 102.80,
    low: 102.40,
    volume: '18.3M',
    favorite: false
  },
  {
    symbol: 'SEGA.MI',
    marketSymbol: 'SEGA-IT',
    isin: 'IE00B4WXJJ64',
    name: 'iShares Core € Govt Bond UCITS',
    type: 'bond',
    exchange: 'Borsa Italiana',
    currency: 'EUR',
    price: null,
    change: null,
    high: null,
    low: null,
    volume: null,
    favorite: false
  },
  {
    symbol: 'TLT',
    marketSymbol: 'TLT',
    isin: 'US4642874329',
    name: 'iShares 20+ Year Treasury Bond',
    type: 'bond',
    exchange: 'NASDAQ',
    currency: 'USD',
    price: null,
    change: null,
    high: null,
    low: null,
    volume: null,
    favorite: false
  },

  // Certificati d'Investimento (SeDeX / EuroTLX)
  {
    symbol: 'NLBNPIT1Z123',
    marketSymbol: 'FTSEMIB.MI',
    name: 'BNP Cash Collect • FTSE MIB',
    type: 'certificate',
    exchange: 'Borsa Italiana (SeDeX)',
    currency: 'EUR',
    price: 98.40,
    change: 0.45,
    high: 99.10,
    low: 97.90,
    volume: '15.4K',
    favorite: true,
    certificateData: {
      isin: 'NLBNPIT1Z123',
      issuer: 'BNP Paribas',
      certType: 'Cash Collect con Memoria',
      underlying: 'FTSE MIB Index',
      underlyingTicker: 'FTSEMIB.MI',
      strike: 34500,
      barrier: 20700,
      barrierPct: 60,
      nominal: 100,
      coupon: 0.85,
      couponFreq: 'Mensile (0,85%)',
      maturity: '18/12/2026',
      memory: true,
      protectionType: 'Condizionatamente Protetto (Barriera Discreta 60%)'
    }
  },
  {
    symbol: 'DE000VM5A456',
    marketSymbol: 'ENI.MI',
    name: 'Vontobel Bonus Cap • ENI',
    type: 'certificate',
    exchange: 'Borsa Italiana (SeDeX)',
    currency: 'EUR',
    price: 102.15,
    change: 0.32,
    high: 102.80,
    low: 101.90,
    volume: '28.2K',
    favorite: false,
    certificateData: {
      isin: 'DE000VM5A456',
      issuer: 'Vontobel',
      certType: 'Bonus Cap',
      underlying: 'Eni S.p.A.',
      underlyingTicker: 'ENI.MI',
      strike: 14.20,
      barrier: 9.23,
      barrierPct: 65,
      nominal: 100,
      coupon: 1.04,
      couponFreq: 'A Scadenza (Bonus 112,50€)',
      maturity: '19/06/2026',
      memory: false,
      protectionType: 'Barriera Continua Americana (65%)'
    }
  },
  {
    symbol: 'IT0006757890',
    marketSymbol: 'ISP.MI',
    name: 'UniCredit Top Cash • Intesa SP',
    type: 'certificate',
    exchange: 'Borsa Italiana (Cert-X)',
    currency: 'EUR',
    price: 99.80,
    change: -0.25,
    high: 100.50,
    low: 99.40,
    volume: '34.8K',
    favorite: true,
    certificateData: {
      isin: 'IT0006757890',
      issuer: 'UniCredit onemarkets',
      certType: 'Top Cash Collect',
      underlying: 'Intesa Sanpaolo',
      underlyingTicker: 'ISP.MI',
      strike: 3.80,
      barrier: 2.09,
      barrierPct: 55,
      nominal: 100,
      coupon: 0.60,
      couponFreq: 'Mensile (0,60% - 7,2% annuo)',
      maturity: '15/10/2027',
      memory: true,
      protectionType: 'Barriera Europea a Scadenza (55%)'
    }
  },
  {
    symbol: 'CH1261324567',
    marketSymbol: 'UCG.MI',
    name: 'Marex Airbag Cash • UniCredit',
    type: 'certificate',
    exchange: 'EuroTLX',
    currency: 'EUR',
    price: 96.50,
    change: 0.85,
    high: 97.20,
    low: 95.80,
    volume: '19.1K',
    favorite: false,
    certificateData: {
      isin: 'CH1261324567',
      issuer: 'Marex Financial',
      certType: 'Airbag Cash Collect',
      underlying: 'UniCredit S.p.A.',
      underlyingTicker: 'UCG.MI',
      strike: 39.50,
      barrier: 19.75,
      barrierPct: 50,
      nominal: 100,
      coupon: 1.10,
      couponFreq: 'Trimestrale (3,3% - 13,2% annuo)',
      maturity: '24/09/2026',
      memory: true,
      protectionType: 'Struttura Difensiva con Fattore Airbag 2x'
    }
  },
  {
    symbol: 'DE000SB3XYZ1',
    marketSymbol: '^GSPC',
    name: 'SocGen Turbo Open-End • S&P 500',
    type: 'certificate',
    exchange: 'Borsa Italiana (SeDeX)',
    currency: 'EUR',
    price: 14.85,
    change: 1.95,
    high: 15.30,
    low: 14.40,
    volume: '82.5K',
    favorite: false,
    certificateData: {
      isin: 'DE000SB3XYZ1',
      issuer: 'Societe Generale',
      certType: 'Turbo Open-End Long',
      underlying: 'S&P 500 Index',
      underlyingTicker: '^GSPC',
      strike: 5200,
      barrier: 5200,
      barrierPct: 88,
      nominal: 10,
      coupon: 0,
      couponFreq: 'Leva Dinamica (Zero Cedole)',
      maturity: 'Open-End',
      memory: false,
      protectionType: 'Stop-Loss / Knock-Out Intraday'
    }
  }
];

// --- State Management ---
const AppState = {
  assets: [],
  selectedAsset: null,
  activeFilter: 'portfolio',
  portfolio: {},
  portfolioSort: 'pnl', // 'pnl' (dal migliore al peggiore) or 'alpha' (alfabetico)
  activeTimeframe: '1M',
  chartType: 'candles', // 'candles' or 'line'
  indicators: {
    ema: true,
    bands: false,
    rsi: true,
    macd: false
  },
  settings: {
    currency: 'EUR',
    refreshRate: 5000
  },
  fxRates: {
    EURUSD: 1.085 // 1 EUR = 1.085 USD (1 USD = ~0.9217 EUR)
  },
  fxRatesLive: false, // true quando EURUSD arriva dal mercato e non dal valore di riserva
  cachedBars: {}, // symbol_DAILY, symbol_INTRADAY, or symbol_timeframe -> []
  renderedBars: [], // currently visible slice of bars on screen
  barsLastUpdated: {}, // key -> timestamp ms
  quoteLastUpdated: {}, // symbol -> timestamp ms
  localApiAvailable: null, // null = unknown, true = local server.py active, false = static hosting
  preferredProxyIdx: 0,
  stockPollInProgress: false,
  chartFetchInProgress: false,
  crosshair: null,
  deferredPrompt: null
};

// --- Firebase Cloud Sync Global Helpers ---
let FirebaseModule = null;
let isRemoteUpdateInProgress = false;

async function getFirebaseModule() {
  if (FirebaseModule) return FirebaseModule;
  try {
    FirebaseModule = await import('./firebase-sync.js?v=78');
    return FirebaseModule;
  } catch (err) {
    console.warn('[MarketPulse] Firebase sync module could not be loaded:', err);
    return null;
  }
}

async function triggerCloudSync(immediate = false) {
  if (isRemoteUpdateInProgress) return { skipped: true };
  const mod = await getFirebaseModule();
  if (!mod) return { skipped: true, reason: 'no_module' };
  const user = mod.getCurrentUser();
  if (!user) return { skipped: true, reason: 'no_user' };

  const notesObj = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('marketpulse_notes_')) {
      notesObj[key] = localStorage.getItem(key);
    }
  }

  const payload = {
    settings: AppState.settings,
    portfolio: AppState.portfolio,
    portfolios: AppState.portfolios,
    activePortfolioId: AppState.activePortfolioId,
    portfolioSort: AppState.portfolioSort || localStorage.getItem('marketpulse_portfolio_sort') || 'best',
    assets: AppState.assets,
    notes: notesObj
  };

  return await mod.saveUserDataToCloud(payload, immediate);
}

// Il portafoglio predefinito per un nuovo utente o installazione parte sempre completamente vuoto
const DEFAULT_PORTFOLIO = {};

let PortfolioInlineFormState = {
  open: false,
  mode: 'create',
  draftName: ''
};

function getActivePortfolioObj() {
  if (!Array.isArray(AppState.portfolios) || AppState.portfolios.length === 0) {
    AppState.portfolios = [{
      id: 'default',
      name: 'Principale',
      positions: (AppState.portfolio && typeof AppState.portfolio === 'object') ? AppState.portfolio : {}
    }];
  }
  let active = AppState.portfolios.find(p => p.id === AppState.activePortfolioId);
  if (!active) {
    active = AppState.portfolios[0];
    AppState.activePortfolioId = active.id;
  }
  if (!active.positions || typeof active.positions !== 'object') {
    active.positions = {};
  }
  AppState.portfolio = active.positions;
  return active;
}

function switchActivePortfolio(portfolioId) {
  if (!Array.isArray(AppState.portfolios)) return;
  const target = AppState.portfolios.find(p => p.id === portfolioId);
  if (!target) return;
  AppState.activePortfolioId = target.id;
  AppState.portfolio = target.positions || {};
  savePortfolioToStorage(true);
  renderAssetList();
  if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio) {
    updateSelectedAssetHeader();
    loadAndRenderPortfolioChart(AppState.activeTimeframe);
  } else if (AppState.selectedAsset) {
    updateSelectedAssetHeader();
    refreshSelectedAssetAiEvaluation();
  }
}

function createNewPortfolio(name) {
  const cleanName = String(name || '').trim().slice(0, 28);
  if (!cleanName) return;
  getActivePortfolioObj();
  const newPf = {
    id: 'pf_' + Date.now(),
    name: cleanName,
    composition: 'misto',
    horizon: '>12 MESI',
    budgetEur: 2000,
    riskProfile: 'bilanciato',
    positions: {}
  };
  AppState.portfolios.push(newPf);
  switchActivePortfolio(newPf.id);
  openPortfolioProfileModal(newPf.id);
}

let editingPortfolioProfileId = null;

function formatPortfolioCompositionLabel(comp) {
  const map = {
    misto: 'Misto',
    azionario: 'Azionario',
    etf: 'ETF',
    obbligazioni: 'Obbligazioni',
    certificati: 'Certificati',
    crypto: 'Crypto'
  };
  return map[String(comp || 'misto').toLowerCase()] || 'Misto';
}

function normalizePortfolioRiskKey(risk) {
  const r = String(risk || 'bilanciato').toLowerCase();
  if (r === 'basso' || r === 'conservativo') return 'conservativo';
  if (r === 'alto' || r === 'aggressivo') return 'aggressivo';
  return 'bilanciato';
}

function formatPortfolioRiskLabel(risk, verbose = false) {
  const key = normalizePortfolioRiskKey(risk);
  if (key === 'conservativo') {
    return verbose
      ? 'Conservativo (Drawdown max 5-8%, focus difesa capitale, bassa volatilità, core difensivo/cedole)'
      : 'Conservativo';
  }
  if (key === 'aggressivo') {
    return verbose
      ? 'Aggressivo (Drawdown max 25-30%, focus crescita/alpha, alto beta su tech/crypto/singoli titoli)'
      : 'Aggressivo';
  }
  return verbose
    ? 'Bilanciato (Drawdown max 12-15%, nucleo core 60-70% + satellite tattico 30-40%, linea mercato)'
    : 'Bilanciato';
}

function openPortfolioProfileModal(portfolioId) {
  const pf = (AppState.portfolios || []).find(p => p.id === portfolioId) || getActivePortfolioObj();
  if (!pf) return;
  editingPortfolioProfileId = pf.id;

  const modal = document.getElementById('modalPortfolioProfile');
  const nameEl = document.getElementById('pfProfileModalName');
  const compSel = document.getElementById('pfProfileCompositionSelect');
  const horSel = document.getElementById('pfProfileHorizonSelect');
  const budgetInp = document.getElementById('pfProfileBudgetInput');
  const riskSel = document.getElementById('pfProfileRiskSelect');

  if (nameEl) nameEl.textContent = pf.name;
  if (compSel) compSel.value = pf.composition || 'misto';
  if (horSel) horSel.value = pf.horizon || '>12 MESI';
  if (budgetInp) budgetInp.value = pf.budgetEur > 0 ? pf.budgetEur : 2000;
  if (riskSel) riskSel.value = normalizePortfolioRiskKey(pf.riskProfile);
  if (modal) modal.classList.add('open');
}

function closePortfolioProfileModal() {
  const modal = document.getElementById('modalPortfolioProfile');
  if (modal) modal.classList.remove('open');
  editingPortfolioProfileId = null;
}

function savePortfolioProfileModal() {
  const pf = (AppState.portfolios || []).find(p => p.id === editingPortfolioProfileId) || getActivePortfolioObj();
  if (!pf) {
    closePortfolioProfileModal();
    return;
  }
  const compSel = document.getElementById('pfProfileCompositionSelect');
  const horSel = document.getElementById('pfProfileHorizonSelect');
  const budgetInp = document.getElementById('pfProfileBudgetInput');
  const riskSel = document.getElementById('pfProfileRiskSelect');

  pf.composition = compSel ? compSel.value : (pf.composition || 'misto');
  pf.horizon = horSel ? horSel.value : (pf.horizon || '>12 MESI');
  const parsedBudget = budgetInp ? parseFloat(budgetInp.value) : NaN;
  pf.budgetEur = (!isNaN(parsedBudget) && parsedBudget >= 50) ? Math.round(parsedBudget) : (pf.budgetEur || 2000);
  pf.riskProfile = riskSel ? riskSel.value : (pf.riskProfile || 'medio');

  savePortfolioToStorage(true);
  closePortfolioProfileModal();
  renderAssetList();
  selectPortfolioOverview();
  runGeminiPortfolioEvaluation();
}

function renameActivePortfolio(newName) {
  const cleanName = String(newName || '').trim().slice(0, 28);
  if (!cleanName) return;
  const active = getActivePortfolioObj();
  active.name = cleanName;
  savePortfolioToStorage(true);
  renderAssetList();
  if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio) {
    updateSelectedAssetHeader();
  }
}

function deleteActivePortfolio() {
  getActivePortfolioObj();
  if (AppState.portfolios.length <= 1) return;
  const active = getActivePortfolioObj();
  const count = Object.keys(active.positions || {}).length;
  if (count > 0 && !confirm(`Eliminare il portafoglio "${active.name}" (${count} posizioni)?`)) {
    return;
  }
  AppState.portfolios = AppState.portfolios.filter(p => p.id !== active.id);
  const next = AppState.portfolios[0];
  AppState.activePortfolioId = next.id;
  AppState.portfolio = next.positions || {};
  savePortfolioToStorage(true);
  renderAssetList();
  if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio) {
    updateSelectedAssetHeader();
    loadAndRenderPortfolioChart(AppState.activeTimeframe);
  } else if (AppState.selectedAsset) {
    updateSelectedAssetHeader();
    refreshSelectedAssetAiEvaluation();
  }
}

function savePortfolioToStorage(immediate = false) {
  try {
    const active = getActivePortfolioObj();
    active.positions = AppState.portfolio || {};
    localStorage.setItem('marketpulse_portfolios', JSON.stringify(AppState.portfolios));
    localStorage.setItem('marketpulse_active_portfolio_id', AppState.activePortfolioId);
    localStorage.setItem('marketpulse_portfolio', JSON.stringify(AppState.portfolio));
  } catch (e) {
    console.error('[MarketPulse] Error saving portfolio:', e);
  }
  triggerCloudSync(immediate);
}

const HISTORY_STORAGE_KEY = 'marketpulse_history_v4';
const INCREMENTAL_SYNC_COOLDOWN_MS = 10000; // Minimum interval between incremental candle fetches per key
const STOCK_QUOTE_POLL_COOLDOWN_MS = 30000; // Poll stock/ETF quotes every 30s without API key

// --- Initialization (Ultra-Fast Startup, Zero-Cache) ---
document.addEventListener('DOMContentLoaded', () => {
  try {
    loadStoredData();
    setupEventListeners();
    setupKeyboardShortcuts();
    setupPWA();

    // 1. Critical path: Render UI and portfolio immediately in the first frame
    selectPortfolioOverview();

    // 2. Defer non-critical background computations and live polling after initial paint
    const defer = window.requestIdleCallback || ((cb) => setTimeout(cb, 40));
    defer(() => {
      updateMarketHours();
      fetchFearAndGreed();
      renderCertificatesRadar();
      calculateCertificatesOutput();

      pollLivePrices();
      scheduleLivePollInterval();
      setInterval(updateMarketHours, 60000);

      // Migliori 10 del giorno: scaricati (o calcolati) in background poco dopo l'avvio, una volta al giorno
      setTimeout(() => refreshTopPicks(), TOP_PICKS_STARTUP_DELAY_MS);

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
          pollLivePrices();
          // App rimasta aperta oltre la mezzanotte: nuova classifica
          refreshTopPicks();
        }
      });

      // Non-blocking background initialization of Firebase Cloud Sync
      initFirebaseBackground();
    });
  } catch (err) {
    console.error('[MarketPulse] Initialization error:', err);
  }
});

// --- Storage & Data ---
// La lista salvata è l'unica fonte: i DEFAULT_ASSETS valgono solo al primo avvio,
// altrimenti gli strumenti eliminati dall'utente ricomparirebbero.
function loadStoredData() {
  const storedAssets = localStorage.getItem('marketpulse_assets');
  if (storedAssets) {
    try {
      AppState.assets = JSON.parse(storedAssets);
    } catch (e) {
      AppState.assets = [...DEFAULT_ASSETS];
    }
  } else {
    AppState.assets = [...DEFAULT_ASSETS];
    saveAssetsToStorage();
  }

  const storedSettings = localStorage.getItem('marketpulse_settings');
  if (storedSettings) {
    try {
      AppState.settings = Object.assign(AppState.settings, JSON.parse(storedSettings));
    } catch (e) {}
  }
  // Enforce EUR as base reference currency
  if (!AppState.settings.currency || AppState.settings.currency === 'USD') {
    AppState.settings.currency = 'EUR';
    try {
      localStorage.setItem('marketpulse_settings', JSON.stringify(AppState.settings));
    } catch (e) {}
  }

  // Load persisted historical bars from localStorage so once downloaded they remain saved
  const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
  if (storedHistory) {
    try {
      const parsed = JSON.parse(storedHistory);
      if (parsed && typeof parsed === 'object') {
        for (const [key, entry] of Object.entries(parsed)) {
          if (entry && Array.isArray(entry.bars) && entry.bars.length > 0) {
            AppState.cachedBars[key] = entry.bars.map(b => ({
              time: new Date(b.t),
              open: b.o,
              high: b.h,
              low: b.l,
              close: b.c,
              volume: b.v
            }));
            AppState.barsLastUpdated[key] = entry.updatedAt || 0;
          }
        }
      }
    } catch (e) {
      console.warn('[MarketPulse] Error loading stored history:', e);
    }
  }

  // Hydrate asset quotes immediately from any saved daily history & ensure currency is populated
  let migratedCurrency = false;
  for (const asset of AppState.assets) {
    if (!asset.currency) {
      asset.currency = inferAssetCurrency(asset);
      migratedCurrency = true;
    }
    const dailyBars = AppState.cachedBars[`${asset.symbol}_DAILY`] ||
                      AppState.cachedBars[`${asset.symbol}_1M`] ||
                      AppState.cachedBars[`${asset.symbol}_3M`];
    if (dailyBars && dailyBars.length >= 2) {
      syncAssetQuoteFromBars(asset, dailyBars);
    }
  }
  if (migratedCurrency) {
    saveAssetsToStorage();
  }

  // Load persisted portfolios (multi-portfolio with backward compatibility)
  const storedPortfolios = localStorage.getItem('marketpulse_portfolios');
  const storedActivePfId = localStorage.getItem('marketpulse_active_portfolio_id');
  const storedPortfolio = localStorage.getItem('marketpulse_portfolio');
  let loadedMulti = false;

  if (storedPortfolios) {
    try {
      const parsedList = JSON.parse(storedPortfolios);
      if (Array.isArray(parsedList) && parsedList.length > 0) {
        AppState.portfolios = parsedList.map(p => ({
          id: p.id || ('pf_' + Math.random().toString(36).slice(2, 8)),
          name: p.name || 'Portafoglio',
          composition: p.composition || 'misto',
          horizon: p.horizon || '>12 MESI',
          budgetEur: p.budgetEur > 0 ? p.budgetEur : 2000,
          riskProfile: p.riskProfile || 'medio',
          positions: (p.positions && typeof p.positions === 'object') ? p.positions : {}
        }));
        const mainPf = AppState.portfolios.find(p => p.id === 'default') || AppState.portfolios[0];
        AppState.activePortfolioId = mainPf.id;
        getActivePortfolioObj();
        loadedMulti = true;
      }
    } catch (e) {}
  }

  if (!loadedMulti) {
    let legacyPositions = Object.assign({}, DEFAULT_PORTFOLIO);
    if (storedPortfolio) {
      try {
        legacyPositions = JSON.parse(storedPortfolio) || {};
      } catch (e) {}
    }
    AppState.portfolios = [{ id: 'default', name: 'Principale', positions: legacyPositions }];
    AppState.activePortfolioId = 'default';
    AppState.portfolio = legacyPositions;
    savePortfolioToStorage();
  }

  // Load persisted portfolio sort mode
  const storedSort = localStorage.getItem('marketpulse_portfolio_sort');
  if (storedSort === 'pnl' || storedSort === 'alpha') {
    AppState.portfolioSort = storedSort;
  }
}

function syncAssetQuoteFromBars(asset, bars) {
  if (!asset || !Array.isArray(bars) || bars.length === 0) return;
  const lastBar = bars[bars.length - 1];
  const prevBar = bars.length > 1 ? bars[bars.length - 2] : null;
  if (lastBar && lastBar.close > 0) {
    asset.price = lastBar.close;
    if (prevBar && prevBar.close > 0) {
      asset.change = ((lastBar.close - prevBar.close) / prevBar.close) * 100;
    }
    if (lastBar.high > 0) asset.high = lastBar.high;
    if (lastBar.low > 0) asset.low = lastBar.low;
    if (lastBar.volume > 0) {
      const fv = formatVolumeCompact(lastBar.volume);
      if (fv) asset.volume = fv;
    }
  }
}

// Quotazioni 24h di Binance per più coppie con una sola richiesta (prima: una richiesta per crypto
// a ogni aggiornamento). Restituisce una Map coppia -> Promise del ticker. Se la richiesta unica
// fallisce (es. una coppia non valida fa rifiutare l'intero elenco) si torna alle richieste singole.
// Se Binance chiede di rallentare (HTTP 429/418) non si moltiplicano le richieste: si attende
// il tempo indicato da Retry-After (60 s se manca) e intanto le crypto restano con l'ultimo prezzo.
const BINANCE_BATCH_SIZE = 20;
let binanceBackoffUntil = 0;
function noteBinanceRateLimit(res) {
  if (res.status !== 429 && res.status !== 418) return false;
  const retryAfter = parseInt(res.headers && res.headers.get ? res.headers.get('Retry-After') : '', 10);
  // Si tiene l'attesa più lunga: una risposta arrivata dopo con un Retry-After più breve non la accorcia
  binanceBackoffUntil = Math.max(binanceBackoffUntil, Date.now() + (retryAfter > 0 ? retryAfter * 1000 : 60000));
  return true;
}
async function fetchBinanceTickers24h(pairs) {
  const unique = [...new Set(pairs)];
  // Gli errori vengono gestiti da chi legge la Map (Promise.allSettled), ma questa può arrivare dopo
  // l'attesa dei gruppi successivi: si segnano subito come gestiti per evitare "unhandledrejection"
  const handled = promise => { promise.catch(() => {}); return promise; };
  const backoffError = () => handled(Promise.reject(new Error('Binance: troppe richieste, nuovo tentativo più tardi')));
  const single = pair => handled( (binanceBackoffUntil > Date.now() ? backoffError() :
    fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${pair}`).then(res => {
      if (noteBinanceRateLimit(res)) throw new Error('Binance: troppe richieste');
      return res.json();
    })));
  if (unique.length === 1) return new Map([[unique[0], single(unique[0])]]);
  // Gruppi da 20 coppie: fino a 20 la richiesta costa a Binance quanto una singola (peso 2), oltre sale a 40
  const result = new Map();
  for (let i = 0; i < unique.length; i += BINANCE_BATCH_SIZE) {
    const group = unique.slice(i, i + BINANCE_BATCH_SIZE);
    if (group.length === 1) { result.set(group[0], single(group[0])); continue; }
    let bySymbol = null;
    if (binanceBackoffUntil <= Date.now()) {
      try {
        // Limite di tempo su richiesta e lettura della risposta: una risposta bloccata non deve fermare gli altri gruppi
        const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(JSON.stringify(group))}`, { signal: AbortSignal.timeout(6000) });
        if (!noteBinanceRateLimit(res)) {
          const list = res.ok ? await res.json() : null;
          if (Array.isArray(list)) bySymbol = new Map(list.filter(t => t && t.symbol).map(t => [t.symbol, t]));
        }
      } catch (e) {}
    }
    for (const pair of group) {
      if (binanceBackoffUntil > Date.now()) result.set(pair, backoffError());
      else if (bySymbol && group.every(p => bySymbol.has(p))) result.set(pair, Promise.resolve(bySymbol.get(pair)));
      else result.set(pair, single(pair));
    }
  }
  return result;
}

let livePollIntervalId = null;
function scheduleLivePollInterval() {
  if (livePollIntervalId) clearInterval(livePollIntervalId);
  const intervalMs = Math.max(3000, parseInt(AppState.settings.refreshRate, 10) || 5000);
  livePollIntervalId = setInterval(pollLivePrices, intervalMs);
}

function saveAssetsToStorage(immediate = false) {
  try {
    localStorage.setItem('marketpulse_assets', JSON.stringify(AppState.assets));
  } catch (e) {}
  triggerCloudSync(immediate);
}

let historySaveTimerId = null;
let historyDirty = false;

function flushHistoryToStorageNow() {
  if (historySaveTimerId) {
    clearTimeout(historySaveTimerId);
    historySaveTimerId = null;
  }
  if (!historyDirty) return;
  historyDirty = false;
  try {
    const serialized = {};
    for (const [key, bars] of Object.entries(AppState.cachedBars)) {
      if (Array.isArray(bars) && bars.length > 0) {
        serialized[key] = {
          updatedAt: AppState.barsLastUpdated[key] || Date.now(),
          bars: bars.map(b => ({
            t: b.time instanceof Date ? b.time.getTime() : new Date(b.time).getTime(),
            o: b.open,
            h: b.high,
            l: b.low,
            c: b.close,
            v: b.volume
          }))
        };
      }
    }
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(serialized));
  } catch (e) {
    console.warn('[MarketPulse] Unable to persist historical bars to localStorage:', e);
  }
}

function saveHistoryToStorage(immediate = false) {
  historyDirty = true;
  if (immediate) {
    flushHistoryToStorageNow();
    return;
  }
  if (historySaveTimerId) return;
  historySaveTimerId = setTimeout(() => {
    historySaveTimerId = null;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
    idle(flushHistoryToStorageNow);
  }, 2500);
}

window.addEventListener('pagehide', flushHistoryToStorageNow);

function mergeHistoricalBars(existingBars, newBars) {
  if (!existingBars || existingBars.length === 0) return newBars || [];
  if (!newBars || newBars.length === 0) return existingBars;

  const map = new Map();
  for (const b of existingBars) {
    const ts = b.time instanceof Date ? b.time.getTime() : new Date(b.time).getTime();
    map.set(ts, { ...b, time: new Date(ts) });
  }
  for (const b of newBars) {
    const ts = b.time instanceof Date ? b.time.getTime() : new Date(b.time).getTime();
    map.set(ts, { ...b, time: new Date(ts) });
  }

  return Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(entry => entry[1]);
}

function updateCachedBarsWithLivePrice(symbol, livePrice) {
  if (livePrice == null || isNaN(livePrice)) return;
  let updatedAny = false;
  for (const [key, bars] of Object.entries(AppState.cachedBars)) {
    if (key.startsWith(`${symbol}_`) && Array.isArray(bars) && bars.length > 0) {
      const last = bars[bars.length - 1];
      if (last.close !== livePrice) {
        last.close = livePrice;
        if (livePrice > last.high) last.high = livePrice;
        if (livePrice < last.low) last.low = livePrice;
        updatedAny = true;
      }
    }
  }
  if (updatedAny) {
    saveHistoryToStorage(false);
  }
}

// --- Live Market Hours Check ---
function updateMarketHours() {
  const now = new Date();
  const utcHours = now.getUTCHours();
  const utcMinutes = now.getUTCMinutes();
  const utcDay = now.getUTCDay();

  // NYSE is open 14:30 UTC to 21:00 UTC, Mon-Fri (day 1-5)
  const isWeekday = utcDay >= 1 && utcDay <= 5;
  const isNyseOpen = isWeekday && (
    (utcHours > 14 || (utcHours === 14 && utcMinutes >= 30)) && utcHours < 21
  );

  const indicator = document.getElementById('marketIndicator');
  const text = document.getElementById('marketHoursText');

  if (isNyseOpen) {
    indicator.classList.remove('closed');
    text.textContent = 'Wall Street: APERTO';
  } else {
    indicator.classList.add('closed');
    text.textContent = 'Wall Street: CHIUSO (Crypto 24/7)';
  }
}

// --- Sentiment API (Fear & Greed) ---
async function fetchFearAndGreed() {
  try {
    const res = await fetch('https://api.alternative.me/fng/?limit=1');
    if (res.ok) {
      const data = await res.json();
      if (data && data.data && data.data[0]) {
        const val = parseInt(data.data[0].value, 10);
        const classification = data.data[0].value_classification;
        renderFearGreed(val, classification);
      }
    }
  } catch (err) {
    console.log('Fear & Greed index using fallback:', err);
    renderFearGreed(54, 'Neutrale');
  }
}

function renderFearGreed(val, label) {
  AppState.fearGreedVal = val;
  const el = document.getElementById('fearGreedValue');
  if (!el) return;
  el.className = 'fear-greed-meter';

  if (val <= 25) {
    AppState.fearGreedLabel = 'Paura Estrema';
    el.classList.add('fg-extreme-fear');
    el.textContent = `${val} • Paura Estrema`;
  } else if (val <= 45) {
    AppState.fearGreedLabel = 'Paura';
    el.classList.add('fg-fear');
    el.textContent = `${val} • Paura`;
  } else if (val <= 55) {
    AppState.fearGreedLabel = 'Neutrale';
    el.classList.add('fg-neutral');
    el.textContent = `${val} • Neutrale`;
  } else if (val <= 75) {
    AppState.fearGreedLabel = 'Avidità';
    el.classList.add('fg-greed');
    el.textContent = `${val} • Avidità`;
  } else {
    AppState.fearGreedLabel = 'Avidità Estrema';
    el.classList.add('fg-extreme-greed');
    el.textContent = `${val} • Avidità Estrema`;
  }
}

// --- Keyless Symbol & Market Helpers (Yahoo Finance, CNBC & Stooq) ---
function getCnbcSymbol(asset) {
  const raw = (asset && asset.marketSymbol && asset.type !== 'crypto')
    ? String(asset.marketSymbol).trim().toUpperCase()
    : String(asset?.symbol || '').trim().toUpperCase();
  if (!raw) return '';
  if (raw === 'VWCE' || (!raw.includes('.') && !raw.includes('-') && asset?.exchange && asset.exchange.toUpperCase().includes('XETRA'))) {
    return `${raw}.DE`;
  }
  // Convert Yahoo dot suffixes to CNBC hyphen suffixes where needed
  const dotMap = {
    '.MI': '-IT',
    '.PA': '-FR',
    '.AS': '-NL',
    '.L': '-GB',
    '.SW': '-CH',
    '.MC': '-ES',
    '.BR': '-BE',
    '.HE': '-FI',
    '.LS': '-PT',
    '.VI': '-AT',
    '.IR': '-IE',
    '.TO': '-CA',
    '.AX': '-AU',
    '.HK': '-HK',
    '.T': '-JP'
  };
  for (const [dotSuf, cnbcSuf] of Object.entries(dotMap)) {
    if (raw.endsWith(dotSuf)) {
      return raw.slice(0, -dotSuf.length) + cnbcSuf;
    }
  }
  // Classi di azioni USA: Yahoo scrive BRK-B, CNBC BRK.B
  if (/^[A-Z]{1,4}-[AB]$/.test(raw)) return raw.replace('-', '.');
  return raw;
}

function getYahooSymbol(asset) {
  const raw = (asset && asset.marketSymbol && asset.type !== 'crypto')
    ? String(asset.marketSymbol).trim().toUpperCase()
    : String(asset?.symbol || '').trim().toUpperCase();
  if (!raw) return '';
  const hyphenMap = {
    '-IT': '.MI',
    '-DE': '.DE',
    '-FF': '.DE',
    '-FR': '.PA',
    '-NL': '.AS',
    '-GB': '.L',
    '-CH': '.SW',
    '-ES': '.MC',
    '-BE': '.BR',
    '-FI': '.HE',
    '-PT': '.LS',
    '-AT': '.VI',
    '-IE': '.IR',
    '-CA': '.TO',
    '-AU': '.AX',
    '-HK': '.HK',
    '-JP': '.T'
  };
  for (const [cnbcSuf, yahooSuf] of Object.entries(hyphenMap)) {
    if (raw.endsWith(cnbcSuf)) {
      return raw.slice(0, -cnbcSuf.length).replace(/\^$/, '') + yahooSuf;
    }
  }
  if (raw.includes('.')) return raw;
  if (raw === 'VWCE' || (asset?.exchange && asset.exchange.toUpperCase().includes('XETRA'))) {
    return `${raw}.DE`;
  }
  return raw;
}

function inferCurrencyFromSymbolOrExchange(sym = '', exchange = '') {
  const s = String(sym || '').trim().toUpperCase();
  const ex = String(exchange || '').trim().toUpperCase();
  if (
    s === 'VWCE' ||
    /\.(DE|MI|PA|AS|MC|BR|VI|HE|LS|IR)$/.test(s) ||
    /-(IT|DE|FF|FR|NL|ES|BE|AT|FI|PT|IE|GR)$/.test(s)
  ) {
    return 'EUR';
  }
  if (s.endsWith('.L') || s.endsWith('-GB')) return 'GBP';
  if (s.endsWith('.SW') || s.endsWith('-CH')) return 'CHF';
  if (s.endsWith('.TO') || s.endsWith('-CA')) return 'CAD';
  if (s.endsWith('.AX') || s.endsWith('-AU')) return 'AUD';
  if (s.endsWith('.HK') || s.endsWith('-HK')) return 'HKD';
  if (s.endsWith('.T') || s.endsWith('-JP')) return 'JPY';
  if (
    ex.includes('XETRA') || ex.includes('MILAN') || ex.includes('BORSA ITALIANA') ||
    ex.includes('EURONEXT') || ex.includes('PARIS') || ex.includes('AMSTERDAM') ||
    ex.includes('FRANKFURT') || ex.includes('MADRID') || ex.includes('BRUSSELS')
  ) {
    return 'EUR';
  }
  if (ex.includes('LONDON') || ex.includes('LSE')) return 'GBP';
  if (ex.includes('SWISS') || ex.includes('SIX') || ex.includes('ZURICH')) return 'CHF';
  if (ex.includes('TORONTO') || ex.includes('TSX')) return 'CAD';
  return 'USD';
}

// Valuta di un asset che non l'ha salvata: le coppie crypto in EUR (es. ADAEUR) non sono in dollari
function inferAssetCurrency(asset) {
  const sym = String(asset.marketSymbol || asset.symbol || '').toUpperCase();
  if (asset.type === 'crypto') return /.EUR$/.test(sym) ? 'EUR' : 'USD';
  return inferCurrencyFromSymbolOrExchange(sym, asset.exchange);
}

function getCurrencySymbol(assetOrCurrency) {
  let code = AppState.settings?.currency || 'EUR';
  if (typeof assetOrCurrency === 'string') {
    const upper = assetOrCurrency.trim().toUpperCase();
    if (upper && upper !== 'STOCK' && upper !== 'ETF' && upper !== 'CRYPTO') {
      code = upper;
    }
  } else if (assetOrCurrency && typeof assetOrCurrency === 'object') {
    if (assetOrCurrency.currency) {
      code = String(assetOrCurrency.currency).trim().toUpperCase();
    } else {
      code = inferAssetCurrency(assetOrCurrency);
    }
  }
  const map = {
    'USD': '$',
    'USDT': '$',
    'EUR': '€',
    'GBP': '£',
    'GBX': 'p',
    'JPY': '¥',
    'CHF': 'CHF ',
    'CAD': 'CA$',
    'AUD': 'A$',
    'HKD': 'HK$'
  };
  return map[code] || (code && code.length <= 4 ? `${code} ` : '€');
}

function getEurRate(assetOrCurrency) {
  let cur = 'EUR';
  if (typeof assetOrCurrency === 'string') {
    cur = assetOrCurrency.trim().toUpperCase();
  } else if (assetOrCurrency && assetOrCurrency.currency) {
    cur = String(assetOrCurrency.currency).trim().toUpperCase();
  }
  if (cur === 'EUR') return 1.0;
  if (cur === 'USD' || cur === 'USDT') {
    return AppState.fxRates?.EURUSD || 1.085;
  }
  if (cur === 'GBP') {
    return (AppState.fxRates?.EURUSD || 1.085) / 1.28;
  }
  if (cur === 'CHF') {
    return (AppState.fxRates?.EURUSD || 1.085) / 1.08;
  }
  return 1.0;
}

function convertToEur(val, assetOrCurrency) {
  if (val === undefined || val === null || isNaN(val)) return 0;
  const rate = getEurRate(assetOrCurrency);
  return val / (rate || 1.0);
}

function getStooqSymbol(asset) {
  const sym = (asset.symbol || '').trim().toLowerCase();
  if (sym.includes('.')) return sym;
  if (sym === 'vwce' || (asset.exchange && asset.exchange.toUpperCase().includes('XETRA'))) {
    return `${sym}.de`;
  }
  return `${sym}.us`;
}

function formatVolumeCompact(vol) {
  if (vol == null || isNaN(vol) || vol <= 0) return null;
  if (vol >= 1e9) return `${(vol / 1e9).toFixed(2)}B`;
  if (vol >= 1e6) return `${(vol / 1e6).toFixed(1)}M`;
  if (vol >= 1e3) return `${(vol / 1e3).toFixed(1)}K`;
  return Math.round(vol).toString();
}

// Gateway che non rispondono (timeout o errore di rete): vengono saltati per un po' invece di
// essere riprovati a ogni richiesta. Quando sono tutti fuori uso ogni richiesta costava ~11 s di
// attese e 4 chiamate, e rallentava l'aggiornamento degli altri titoli (aggiornati in sequenza).
// L'esclusione vale per la coppia gateway + destinazione (sito e tipo di richiesta): un timeout può
// dipendere anche dal sito (es. query1 di Yahoo lento) e non deve bloccare le altre destinazioni.
const GATEWAY_COOLDOWN_MS = 3 * 60 * 1000;
// Un solo timeout può dipendere dalla singola richiesta: si esclude il gateway solo quando
// due richieste diverse verso la stessa destinazione non rispondono entro GATEWAY_COOLDOWN_MS.
const gatewayDownUntil = new Map(); // `${indice gateway}|${destinazione}` -> timestamp
const gatewayLastFailure = new Map(); // stessa chiave -> { url, at } dell'ultima richiesta senza risposta

async function fetchUrlViaKeylessGateways(targetUrl, expectJson = true, validator = null) {
  const proxyConfigs = [
    {
      buildUrl: (u) => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`,
      unwrap: async (res, wantJson) => {
        const wrapper = await res.json();
        if (!wrapper || typeof wrapper.contents !== 'string' || !wrapper.contents.trim()) return null;
        return wantJson ? JSON.parse(wrapper.contents) : wrapper.contents;
      }
    },
    {
      buildUrl: (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
      unwrap: async (res, wantJson) => wantJson ? await res.json() : await res.text()
    },
    {
      buildUrl: (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
      unwrap: async (res, wantJson) => wantJson ? await res.json() : await res.text()
    },
    {
      buildUrl: (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
      unwrap: async (res, wantJson) => wantJson ? await res.json() : await res.text()
    }
  ];

  const total = proxyConfigs.length;
  // Destinazione = sito + primi segmenti del percorso (es. query1.finance.yahoo.com/v8/finance/chart),
  // così un timeout sui grafici non esclude il gateway per la ricerca
  let targetHost = '';
  try {
    const u = new URL(targetUrl);
    targetHost = u.host + u.pathname.split('/').slice(0, 4).join('/');
  } catch (e) {}
  for (let offset = 0; offset < total; offset++) {
    const idx = (AppState.preferredProxyIdx + offset) % total;
    const cooldownKey = `${idx}|${targetHost}`;
    if ((gatewayDownUntil.get(cooldownKey) || 0) > Date.now()) continue;
    const cfg = proxyConfigs[idx];
    const proxiedUrl = cfg.buildUrl(targetUrl);
    // Il proxy non risponde (timeout o errore di rete, anche durante la lettura della risposta):
    // si salta per un po'. Le risposte HTTP di errore no, perché alcuni proxy inoltrano l'errore del
    // sito di origine (es. simbolo inesistente). Senza connessione il proxy non c'entra: non lo si esclude.
    const noteGatewayFailure = () => {
      if (navigator.onLine !== false) {
        const now = Date.now();
        const last = gatewayLastFailure.get(cooldownKey);
        if (last && last.url !== targetUrl && now - last.at < GATEWAY_COOLDOWN_MS) {
          gatewayDownUntil.set(cooldownKey, now + GATEWAY_COOLDOWN_MS);
          gatewayLastFailure.delete(cooldownKey);
        } else {
          gatewayLastFailure.set(cooldownKey, { url: targetUrl, at: now });
        }
      }
    };
    let res;
    try {
      res = await fetch(proxiedUrl, { signal: AbortSignal.timeout(5500) });
    } catch (e) {
      noteGatewayFailure();
      continue;
    }
    try {
      if (res.ok) {
        const payload = await cfg.unwrap(res, expectJson);
        // Reject fake error responses (e.g. from legacy Service Worker or rate-limited gateway)
        if (!payload || (typeof payload === 'object' && payload.error)) {
          continue;
        }
        if (validator && !validator(payload)) {
          continue;
        }
        AppState.preferredProxyIdx = idx;
        gatewayLastFailure.delete(cooldownKey); // il gateway funziona: il timeout precedente non conta più
        return payload;
      }
    } catch (e) {
      // Risposta rimasta a metà oltre il limite di tempo; gli errori di formato (JSON non valido) non contano
      if (e && (e.name === 'TimeoutError' || e.name === 'AbortError')) noteGatewayFailure();
    }
  }
  return null;
}

function isValidYahooChartPayload(data) {
  return Boolean(
    data &&
    data.chart &&
    Array.isArray(data.chart.result) &&
    data.chart.result[0] &&
    (Array.isArray(data.chart.result[0].timestamp) || data.chart.result[0].meta)
  );
}

// Rileva una sola volta (sonda /api/status) se server.py è attivo.
// Gli errori sulle singole richieste NON disattivano il server locale per l'intera sessione:
// in quel caso si passa semplicemente ai gateway pubblici per quella richiesta.
let localApiProbePromise = null;
function isLocalApiAvailable() {
  if (AppState.localApiAvailable !== null) return Promise.resolve(AppState.localApiAvailable);
  if (!localApiProbePromise) {
    localApiProbePromise = fetch('/api/status', { cache: 'no-store', signal: AbortSignal.timeout(2000) })
      .then(async res => {
        if (!res.ok) return false;
        const data = await res.json().catch(() => null);
        return Boolean(data && data.status === 'ok');
      })
      .catch(() => false)
      .then(ok => {
        AppState.localApiAvailable = ok;
        return ok;
      });
  }
  return localApiProbePromise;
}

async function fetchYahooChartRaw(asset, range, interval, isIncremental = false) {
  const yahooSym = getYahooSymbol(asset);
  // For incremental updates, only request the most recent window (1d for intraday, 5d for daily/weekly/monthly)
  const effectiveRange = isIncremental
    ? ((interval === '5m' || interval === '15m' || interval === '1h') ? '1d' : '5d')
    : range;

  // 1. Try local server.py endpoint if available (zero CORS, persistent disk cache)
  if (await isLocalApiAvailable()) {
    try {
      const localUrl = `/api/history?symbol=${encodeURIComponent(yahooSym)}&range=${effectiveRange}&interval=${interval}`;
      // server.py interroga a sua volta Yahoo/CNBC: serve un timeout più ampio della sola sonda
      const localRes = await fetch(localUrl, { signal: AbortSignal.timeout(8000) });
      if (localRes.ok) {
        const data = await localRes.json();
        if (isValidYahooChartPayload(data)) return data;
      }
    } catch (e) {
      // Errore sulla singola richiesta: si prosegue con i gateway pubblici
    }
  }

  // 2. Keyless Yahoo Finance v8 chart API via multi-gateway CORS fallback
  const queryPart = `range=${effectiveRange}&interval=${interval}&includePrePost=false`;

  for (const host of ['query1.finance.yahoo.com', 'query2.finance.yahoo.com']) {
    const targetUrl = `https://${host}/v8/finance/chart/${encodeURIComponent(yahooSym)}?${queryPart}`;
    const data = await fetchUrlViaKeylessGateways(targetUrl, true, isValidYahooChartPayload);
    if (isValidYahooChartPayload(data)) {
      return data;
    }
  }

  return null;
}

function applyYahooMetaToAsset(asset, resObj, parsedBars = [], interval = '1d', range = '6mo') {
  if (!asset || !resObj) return;
  const meta = resObj.meta || {};
  const lastBar = parsedBars.length > 0 ? parsedBars[parsedBars.length - 1] : null;
  const prevBar = parsedBars.length > 1 ? parsedBars[parsedBars.length - 2] : null;

  const livePrice = (meta.regularMarketPrice != null && meta.regularMarketPrice > 0)
    ? parseFloat(meta.regularMarketPrice)
    : (lastBar ? lastBar.close : null);

  if (livePrice != null && !isNaN(livePrice)) {
    asset.price = livePrice;
  }

  // Note: Yahoo's meta.chartPreviousClose is the close prior to the start of `range` (e.g. 6 months ago),
  // NOT yesterday's close, unless `range === '1d'`. For daily bars (`interval === '1d'`), `prevBar.close` is yesterday's close.
  let prevClose = null;
  if (interval === '1d' && prevBar && prevBar.close > 0) {
    prevClose = prevBar.close;
  } else if (meta.previousClose != null && meta.previousClose > 0) {
    prevClose = parseFloat(meta.previousClose);
  } else if (range === '1d' && meta.chartPreviousClose != null && meta.chartPreviousClose > 0) {
    prevClose = parseFloat(meta.chartPreviousClose);
  } else if (asset.change == null && prevBar && prevBar.close > 0) {
    prevClose = prevBar.close;
  }

  if (asset.price != null && prevClose != null && prevClose > 0) {
    asset.change = ((asset.price - prevClose) / prevClose) * 100;
  }

  if (meta.regularMarketDayHigh != null && meta.regularMarketDayHigh > 0) {
    asset.high = parseFloat(meta.regularMarketDayHigh);
  } else if (lastBar && lastBar.high > 0) {
    asset.high = lastBar.high;
  }

  if (meta.regularMarketDayLow != null && meta.regularMarketDayLow > 0) {
    asset.low = parseFloat(meta.regularMarketDayLow);
  } else if (lastBar && lastBar.low > 0) {
    asset.low = lastBar.low;
  }

  const rawVol = (meta.regularMarketVolume != null && meta.regularMarketVolume > 0)
    ? meta.regularMarketVolume
    : (lastBar && lastBar.volume > 0 ? lastBar.volume : null);
  const formattedVol = formatVolumeCompact(rawVol);
  if (formattedVol) {
    asset.volume = formattedVol;
  }

  if (meta.currency) {
    asset.currency = String(meta.currency).trim().toUpperCase();
  }
  if (meta.exchangeName && (!asset.exchange || asset.exchange === 'Stock Exchange')) {
    asset.exchange = String(meta.exchangeName).trim();
  }
}

function parseNumericClean(val) {
  if (val == null) return null;
  if (typeof val === 'number') return isNaN(val) ? null : val;
  const cleaned = String(val).replace(/[%+,$\s]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : num;
}

function formatCnbcTimestamp(dateObj, isEnd = false) {
  const yyyy = dateObj.getUTCFullYear();
  const mm = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}${isEnd ? '235959' : '000000'}`;
}

function parseCnbcTradeTimeStr(str) {
  if (!str || str.length < 8) return null;
  const yyyy = parseInt(str.slice(0, 4), 10);
  const mm = parseInt(str.slice(4, 6), 10) - 1;
  const dd = parseInt(str.slice(6, 8), 10);
  const hh = str.length >= 10 ? parseInt(str.slice(8, 10), 10) : 16;
  const min = str.length >= 12 ? parseInt(str.slice(10, 12), 10) : 0;
  const ss = str.length >= 14 ? parseInt(str.slice(12, 14), 10) : 0;
  return new Date(Date.UTC(yyyy, mm, dd, hh, min, ss));
}

function extractCnbcFundamentals(q) {
  if (!q) return null;
  return {
    pe: parseNumericClean(q.pe),
    fpe: parseNumericClean(q.fpe),
    eps: parseNumericClean(q.eps),
    feps: parseNumericClean(q.feps),
    roe: parseNumericClean(q.ROETTM),
    netMargin: parseNumericClean(q.NETPROFTTM),
    grossMargin: parseNumericClean(q.GROSMGNTTM),
    debtToEquity: parseNumericClean(q.DEBTEQTYQ),
    divYield: parseNumericClean(q.dividendyield),
    dividend: parseNumericClean(q.dividend),
    beta: parseNumericClean(q.beta),
    mktCap: q.mktcapView ? String(q.mktcapView).trim() : null,
    yrHigh: parseNumericClean(q.yrhiprice),
    yrLow: parseNumericClean(q.yrloprice),
    pctTenDayVol: parseNumericClean(q.pcttendayvol),
    tenDayAvgVol: q.tendayavgvol ? String(q.tendayavgvol).trim() : null,
    revTtm: q.revenuettm ? String(q.revenuettm).trim() : null
  };
}

// Native CORS-enabled batch quote fetcher for all Stocks & ETFs (1 request for all 14 tickers, 0 API keys, 0 proxies)
async function fetchCnbcBatchQuotesDirect(stockAssets) {
  if (!stockAssets || stockAssets.length === 0) return false;
  try {
    const symMap = {};
    const cnbcSyms = [];
    for (const asset of stockAssets) {
      const cSym = getCnbcSymbol(asset);
      symMap[cSym.toUpperCase()] = asset;
      symMap[cSym.replace('.', '-').toUpperCase()] = asset;
      symMap[cSym.replace('-', '.').toUpperCase()] = asset;
      symMap[asset.symbol.toUpperCase()] = asset;
      cnbcSyms.push(cSym);
    }

    const symbolsParam = encodeURIComponent(cnbcSyms.join('|'));
    const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${symbolsParam}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return false;

    const data = await res.json();
    let quotes = data?.FormattedQuoteResult?.FormattedQuote;
    if (!quotes) return false;
    if (!Array.isArray(quotes)) quotes = [quotes];

    let updatedCount = 0;
    for (const q of quotes) {
      if (!q || !q.symbol) continue;
      const key = String(q.symbol).toUpperCase();
      const asset = symMap[key];
      if (!asset) continue;

      const lastPrice = parseNumericClean(q.last);
      if (lastPrice != null && lastPrice > 0) {
        asset.price = lastPrice;
      }

      const changePct = parseNumericClean(q.change_pct);
      const prevClose = parseNumericClean(q.previous_day_closing);
      if (changePct != null) {
        asset.change = changePct;
      } else if (asset.price != null && prevClose != null && prevClose > 0) {
        asset.change = ((asset.price - prevClose) / prevClose) * 100;
      }

      const highVal = parseNumericClean(q.high);
      if (highVal != null && highVal > 0) asset.high = highVal;

      const lowVal = parseNumericClean(q.low);
      if (lowVal != null && lowVal > 0) asset.low = lowVal;

      const rawVol = parseNumericClean(q.volume);
      if (rawVol != null && rawVol > 0) {
        const fv = formatVolumeCompact(rawVol);
        if (fv) asset.volume = fv;
      }

      if (q.currencyCode) {
        asset.currency = String(q.currencyCode).trim().toUpperCase();
      } else if (!asset.currency) {
        asset.currency = inferCurrencyFromSymbolOrExchange(key, q.exchange || asset.exchange);
      }

      if (q.exchange && (!asset.exchange || asset.exchange === 'Stock Exchange')) {
        asset.exchange = String(q.exchange).trim();
      }

      const fund = extractCnbcFundamentals(q);
      if (fund) {
        asset.fundamentals = Object.assign(asset.fundamentals || {}, fund);
      }

      AppState.quoteLastUpdated[asset.symbol] = Date.now();
      if (asset.price != null) {
        updateCachedBarsWithLivePrice(asset.symbol, asset.price);
      }
      updatedCount++;
    }

    if (updatedCount > 0) {
      saveAssetsToStorage();
      return true;
    }
  } catch (e) {
    console.warn('[MarketPulse] Direct batch stock quote error:', e);
  }
  return false;
}

// Native CORS-enabled historical & incremental OHLCV fetcher for Stocks & ETFs (0 API keys, 0 proxies)
// options.readOnly: non aggiorna la quotazione dell'asset e non salva la watchlist (usato per l'analisi del mercato)
async function fetchCnbcBarsDirect(asset, barType = '1D', isIncremental = false, existingBars = null, options = {}) {
  try {
    const cnbcSym = getCnbcSymbol(asset);
    const now = new Date();
    const endDate = new Date(now.getTime() + 2 * 86400 * 1000);
    let startDate;

    if (isIncremental && Array.isArray(existingBars) && existingBars.length > 0) {
      const lastBar = existingBars[existingBars.length - 1];
      const lastMs = lastBar.time instanceof Date ? lastBar.time.getTime() : new Date(lastBar.time).getTime();
      const lookbackDays = barType === '1D' ? 6 : 3;
      startDate = new Date(lastMs - lookbackDays * 86400 * 1000);
    } else {
      const initDays = barType === '1D' ? (5 * 365) : 16;
      startDate = new Date(now.getTime() - initDays * 86400 * 1000);
    }

    const startStr = formatCnbcTimestamp(startDate, false);
    const endStr = formatCnbcTimestamp(endDate, true);
    const url = `https://ts-api.cnbc.com/harmony/app/bars/${encodeURIComponent(cnbcSym)}/${barType}/${startStr}/${endStr}/adjusted/EST5EDT.json`;

    const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
    if (!res.ok) return null;
    const data = await res.json();
    const rawBars = data?.barData?.priceBars;
    if (!Array.isArray(rawBars) || rawBars.length === 0) return null;

    const parsed = [];
    for (const b of rawBars) {
      const o = parseNumericClean(b.open);
      const h = parseNumericClean(b.high);
      const l = parseNumericClean(b.low);
      const c = parseNumericClean(b.close);
      const v = parseNumericClean(b.volume);
      const dt = b.tradeTimeinMills ? new Date(Number(b.tradeTimeinMills)) : parseCnbcTradeTimeStr(b.tradeTime);
      if (dt && !isNaN(dt.getTime()) && o != null && c != null && o > 0 && c > 0) {
        parsed.push({
          time: dt,
          open: o,
          high: h != null && h > 0 ? h : Math.max(o, c),
          low: l != null && l > 0 ? l : Math.min(o, c),
          close: c,
          volume: v != null && v > 0 ? v : null
        });
      }
    }

    if (options.readOnly) {
      // nessun effetto collaterale
    } else if (parsed.length > 0 && barType === '1D' && asset.price == null) {
      syncAssetQuoteFromBars(asset, parsed);
      saveAssetsToStorage();
    } else if (parsed.length > 0 && asset.price != null) {
      // Keep the latest bar's close synced with the live quote
      const last = parsed[parsed.length - 1];
      last.close = asset.price;
      if (asset.price > last.high) last.high = asset.price;
      if (asset.price < last.low) last.low = asset.price;
    }

    return parsed.length > 0 ? parsed : null;
  } catch (e) {
    return null;
  }
}

async function fetchStockQuoteKeyless(asset) {
  const dailyKey = `${asset.symbol}_DAILY`;
  const existingDaily = AppState.cachedBars[dailyKey];
  const isIncremental = Boolean(existingDaily && existingDaily.length >= 60);

  // 1. Try direct native-CORS CNBC bars first
  const directBars = await fetchCnbcBarsDirect(asset, '1D', isIncremental, existingDaily);
  if (directBars && directBars.length > 0) {
    const merged = mergeHistoricalBars(existingDaily || [], directBars);
    AppState.cachedBars[dailyKey] = merged;
    AppState.barsLastUpdated[dailyKey] = Date.now();
    if (asset.price == null) {
      syncAssetQuoteFromBars(asset, merged);
      saveAssetsToStorage();
    }
    saveHistoryToStorage();
    return true;
  }

  // 2. Fallback to Yahoo Finance chart endpoint
  let data = await fetchYahooChartRaw(asset, '2y', '1d', isIncremental);
  if (isValidYahooChartPayload(data)) {
    const { resObj, parsed } = parseYahooBarsFromResponse(data);
    applyYahooMetaToAsset(asset, resObj, parsed, '1d', isIncremental ? '5d' : '2y');
    AppState.quoteLastUpdated[asset.symbol] = Date.now();
    saveAssetsToStorage();

    if (parsed.length > 0) {
      const merged = mergeHistoricalBars(existingDaily || [], parsed);
      AppState.cachedBars[dailyKey] = merged;
      AppState.barsLastUpdated[dailyKey] = Date.now();
      saveHistoryToStorage();
    } else if (asset.price != null) {
      updateCachedBarsWithLivePrice(asset.symbol, asset.price);
    }
    return true;
  }
  return false;
}

// --- Polling Live Prices (Keyless & Native CORS: Binance for Crypto + CNBC/Wall St. for Stocks/ETFs) ---
async function pollLivePrices() {
  if (document.hidden) return;

  // 0. Fetch live EUR/USD FX rate for real-time portfolio valuation in €
  try {
    if (binanceBackoffUntil <= Date.now()) fetch('https://api.binance.com/api/v3/ticker/price?symbol=EURUSDT')
      .then(res => (noteBinanceRateLimit(res) ? null : res.json()))
      .then(data => {
        if (data && data.price) {
          const rate = parseFloat(data.price);
          if (rate > 0.5 && rate < 2.0) {
            AppState.fxRates.EURUSD = rate;
            AppState.fxRatesLive = true;
            calculateRiskOutput(); // ricalcola quantità e controvalore con il cambio aggiornato
          }
        }
      }).catch(() => {});
  } catch (e) {}

  // 1. Fetch real crypto tickers from Binance API and coalesce UI/storage updates into a single batch pass
  try {
    const cryptoSymbols = AppState.assets.filter(a => a.type === 'crypto');
    if (cryptoSymbols.length > 0) {
      fetchBinanceTickers24h(cryptoSymbols.map(asset => asset.marketSymbol || `${asset.symbol}USDT`)).then(tickers => Promise.allSettled(
        cryptoSymbols.map(async (asset) => {
          const pair = asset.marketSymbol || `${asset.symbol}USDT`;
          const data = await tickers.get(pair);
          if (data && data.lastPrice) {
            asset.price = parseFloat(data.lastPrice);
            asset.change = parseFloat(data.priceChangePercent);
            asset.high = parseFloat(data.highPrice);
            asset.low = parseFloat(data.lowPrice);
            if (!asset.currency) {
              asset.currency = pair.endsWith('EUR') ? 'EUR' : 'USD';
            }
            if (data.quoteVolume) {
              const volFormatted = formatVolumeCompact(parseFloat(data.quoteVolume));
              if (volFormatted) asset.volume = volFormatted;
            }
            updateCachedBarsWithLivePrice(asset.symbol, asset.price);
            return asset.symbol;
          }
          return null;
        })
      )).then((results) => {
        const updatedSyms = results
          .filter(r => r.status === 'fulfilled' && r.value)
          .map(r => r.value);
        if (updatedSyms.length > 0) {
          saveAssetsToStorage();
          renderAssetList();
          if (AppState.selectedAsset && updatedSyms.includes(AppState.selectedAsset.symbol)) {
            updateSelectedAssetHeader();
            // Come per le azioni: una crypto appena aggiunta senza prezzo riceve qui i livelli di rischio
            updateRiskCalculatorPreloads(AppState.selectedAsset);
            redrawCurrentChart();
          }
        }
      }).catch(() => {});
    }
  } catch (e) {}

  // 2. Fetch real Stock & ETF quotes in a single native-CORS batch request (updates all 14 tickers in ~80ms!)
  const stockAssets = AppState.assets.filter(a => a.type !== 'crypto');
  const needsQuoteUpdate = stockAssets.filter(a => {
    const lastUpd = AppState.quoteLastUpdated[a.symbol] || 0;
    return a.price == null || (Date.now() - lastUpd >= 10000);
  });

  if (needsQuoteUpdate.length > 0) {
    fetchCnbcBatchQuotesDirect(stockAssets).then(batchOk => {
      if (batchOk) {
        renderAssetList();
        if (AppState.selectedAsset && AppState.selectedAsset.type !== 'crypto') {
          updateSelectedAssetHeader();
          updateRiskCalculatorPreloads(AppState.selectedAsset);
          redrawCurrentChart();
        }
      }
    }).catch(() => {});
  }

  // 3. Background incremental sync of daily historical bars for watchlist stocks
  if (!AppState.stockPollInProgress) {
    AppState.stockPollInProgress = true;
    (async () => {
      try {
        await new Promise(r => setTimeout(r, 1200));

        for (const asset of stockAssets) {
          while (AppState.chartFetchInProgress) {
            await new Promise(r => setTimeout(r, 300));
          }
          const dailyKey = `${asset.symbol}_DAILY`;
          const lastBarsUpd = AppState.barsLastUpdated[dailyKey] || 0;
          const existing = AppState.cachedBars[dailyKey];
          if (!existing || existing.length < 60 || (Date.now() - lastBarsUpd >= 60000)) {
            await fetchStockQuoteKeyless(asset);
            renderAssetList();
          }
          await new Promise(r => setTimeout(r, 250));
        }
      } catch (e) {} finally {
        AppState.stockPollInProgress = false;
      }
    })();
  }

  renderAssetList();
  if (AppState.selectedAsset) {
    updateSelectedAssetHeader();
  }
}

// --- Italian Capital Gains Tax Engine & Helpers ---
const ITALIAN_TAX_REGIMES = {
  gov12_5: {
    mode: 'gov12_5',
    rate: 0.125,
    ratePct: 12.5,
    rateLabel: '12,5%',
    shortTag: 'Titoli di Stato / White List',
    reason: 'Aliquota agevolata 12,5% prevista in Italia per Titoli di Stato italiani, esteri White List ed ETF governativi equiparati.'
  },
  std26: {
    mode: 'std26',
    rate: 0.26,
    ratePct: 26,
    rateLabel: '26%',
    shortTag: 'Aliquota Ordinaria 26%',
    reason: 'Imposta sostitutiva ordinaria 26% prevista in Italia su plusvalenze di azioni, ETF non governativi, certificati, ETP/ETN e obbligazioni corporate.'
  },
  crypto33: {
    mode: 'crypto33',
    rate: 0.33,
    ratePct: 33,
    rateLabel: '33%',
    shortTag: 'Cripto-attività (Italia 2026)',
    reason: 'Aliquota 33% sulle plusvalenze da cripto-attività in possesso diretto in Italia dal 1° gennaio 2026 (Legge di Bilancio 2025).'
  },
  exempt0: {
    mode: 'exempt0',
    rate: 0,
    ratePct: 0,
    rateLabel: '0%',
    shortTag: 'Esente / Personalizzata',
    reason: 'Aliquota personalizzata allo 0% (es. regime PIR o esenzione specifica impostata dall\'utente).'
  }
};

const WHITE_LIST_GOV_SYMBOLS = new Set([
  'XEON', 'C3M', 'SMART', 'CSH2', 'LEONIA', 'XG7S', 'SEGA', 'IEAG', 'EUNH',
  'TLT', 'IEF', 'SHY', 'SGOV', 'BIL', 'GOVT', 'VGLT', 'VGIT', 'VGSH',
  'EGOV', 'EM13', 'EM35', 'EM710', 'EM1015', 'X13E', 'X35E', 'X710', 'X1G',
  'IBGL', 'IBGM', 'IBGS', 'DTLA', 'IDTL', 'SYBA', 'SYBB', 'PR1T'
]);

const WHITE_LIST_GOV_ISINS = new Set([
  'IT0005560948', 'IT0003934657', 'IT0005594467', 'IT0005532723', 'IT0005210650',
  'DE000BU2Z015', 'FR001400L834', 'LU0290358497', 'FR0010754200', 'LU1190417599',
  'LU0290355717', 'IE00B4WXJJ64', 'US4642874329'
]);

const EUR_MICAR_EMT_SYMBOLS = new Set(['EURC', 'EURI', 'EURT', 'AEUR', 'EURCV', 'EUROP', 'EURS']);

function formatItEurAmount(val) {
  return Number(val || 0).toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Determina il profilo fiscale italiano applicabile alle plusvalenze di una posizione.
 */
function getItalianTaxProfile(asset, pos = null) {
  const overrideMode = pos && typeof pos.taxRegime === 'string' ? pos.taxRegime : 'auto';
  if (overrideMode !== 'auto' && ITALIAN_TAX_REGIMES[overrideMode]) {
    return { ...ITALIAN_TAX_REGIMES[overrideMode], isOverride: true };
  }

  if (!asset) {
    return { ...ITALIAN_TAX_REGIMES.std26, isOverride: false };
  }

  const baseSym = normalizePortfolioTicker(asset.symbol);
  const marketBase = normalizePortfolioTicker(asset.marketSymbol);
  const isin = String(asset.isin || '').trim().toUpperCase();
  const text = `${asset.symbol || ''} ${asset.name || ''} ${asset.exchange || ''}`.toLowerCase();

  if (asset.type === 'crypto') {
    if (EUR_MICAR_EMT_SYMBOLS.has(baseSym) || /\b(eurc|euri|aeur|eurcv|micar|euro\s*stable)\b/i.test(text)) {
      return {
        mode: 'std26',
        rate: 0.26,
        ratePct: 26,
        rateLabel: '26%',
        shortTag: 'EMT EUR (MiCAR)',
        reason: 'Token di moneta elettronica (EMT) in Euro conforme MiCAR: aliquota agevolata al 26% sulle plusvalenze.',
        isOverride: false
      };
    }
    return { ...ITALIAN_TAX_REGIMES.crypto33, isOverride: false };
  }

  const isCorporateOrEmBond = /\b(corp|corporate|high\s*yield|hy\b|subordinat|junk|convertible|coco|at1|t2|emerging|em\s*(local\s*)?(govt\s*)?bond|embe|ihyg|eunw|aggregate|aggh|vagf|euna)\b/i.test(text);
  const isSovereignText = /\b(btp|bot|cct|ctz|bund|oat|bobl|schatz|buxl|bonos|gilt|treasury|treasuries|t-bill|t-note|t-bond|tips|govt|government|sovereign|titoli\s*di\s*stato|eurozone\s*gov|euro?\s*gov|overnight\s*(rate|return))\b/i.test(text);
  const isKnownGovSymbol = WHITE_LIST_GOV_SYMBOLS.has(baseSym) || WHITE_LIST_GOV_SYMBOLS.has(marketBase) || WHITE_LIST_GOV_ISINS.has(isin);

  if ((asset.type === 'bond' || asset.type === 'etf') && !isCorporateOrEmBond && (isKnownGovSymbol || isSovereignText)) {
    return { ...ITALIAN_TAX_REGIMES.gov12_5, isOverride: false };
  }

  return { ...ITALIAN_TAX_REGIMES.std26, isOverride: false };
}

/**
 * Calcola controvalore lordo, imposta stimata in Italia e controvalore netto di una posizione.
 */
function computePositionTaxBreakdown(asset, pos, curPriceOverride = null) {
  const shares = Math.max(0, Number(pos?.shares) || 0);
  const buyPrice = Math.max(0, Number(pos?.buyPrice) || 0);
  const curPrice = (curPriceOverride != null && curPriceOverride > 0)
    ? Number(curPriceOverride)
    : (asset && asset.price != null ? Number(asset.price) : buyPrice);

  const investedNative = shares * buyPrice;
  const grossValNative = shares * curPrice;
  const grossPnlNative = grossValNative - investedNative;

  const investedEur = convertToEur(investedNative, asset || { currency: 'EUR' });
  const grossValEur = convertToEur(grossValNative, asset || { currency: 'EUR' });
  const grossPnlEur = grossValEur - investedEur;
  const grossPnlPct = investedEur > 0 ? (grossPnlEur / investedEur) * 100 : 0;

  const taxProfile = getItalianTaxProfile(asset, pos);
  const taxEur = grossPnlEur > 0 ? grossPnlEur * taxProfile.rate : 0;
  const taxNative = grossPnlNative > 0 ? grossPnlNative * taxProfile.rate : 0;

  const netValEur = grossValEur - taxEur;
  const netValNative = grossValNative - taxNative;
  const netPnlEur = grossPnlEur - taxEur;
  const netPnlNative = grossPnlNative - taxNative;
  const netPnlPct = investedEur > 0 ? (netPnlEur / investedEur) * 100 : 0;

  return {
    shares,
    buyPrice,
    curPrice,
    investedNative,
    grossValNative,
    grossPnlNative,
    taxNative,
    netValNative,
    netPnlNative,
    investedEur,
    grossValEur,
    grossPnlEur,
    grossPnlPct,
    taxEur,
    netValEur,
    netPnlEur,
    netPnlPct,
    taxProfile
  };
}

let currentOpenTaxPopoverSymbol = null;

function renderTaxDetailPopoverContent(symbol) {
  const popover = document.getElementById('portTaxDetailPopover');
  const titleEl = document.getElementById('portTaxPopoverTitle');
  const bodyEl = document.getElementById('portTaxPopoverBody');
  if (!popover || !titleEl || !bodyEl) return;

  const asset = (AppState.assets || []).find(a => a.symbol === symbol);
  const pos = AppState.portfolio ? AppState.portfolio[symbol] : null;
  if (!asset || !pos) return;

  currentOpenTaxPopoverSymbol = symbol;
  const tb = computePositionTaxBreakdown(asset, pos);
  const isGain = tb.grossPnlEur > 0;
  const isLoss = tb.grossPnlEur < 0;
  const isNonEur = (asset.currency || 'EUR').toUpperCase() !== 'EUR';
  const grossSign = tb.grossPnlEur >= 0 ? '+' : '-';
  const netSign = tb.netPnlEur >= 0 ? '+' : '-';

  titleEl.textContent = `${asset.symbol} — ${asset.name}`;
  bodyEl.innerHTML = `
    <div class="port-tax-popover-regime">
      <strong>Aliquota applicata: ${escapePortfolioHtml(tb.taxProfile.rateLabel)}</strong> • ${escapePortfolioHtml(tb.taxProfile.shortTag)}${tb.taxProfile.isOverride ? ' (manuale)' : ' (auto)'}
      <div style="margin-top:3px;color:var(--text-muted);font-size:0.71rem;">${escapePortfolioHtml(tb.taxProfile.reason)}</div>
    </div>
    <div class="port-tax-popover-rows">
      <div class="port-tax-popover-row">
        <span>Capitale investito</span>
        <strong>€ ${formatItEurAmount(tb.investedEur)}${isNonEur ? ` (${formatCurrency(tb.investedNative, asset)})` : ''}</strong>
      </div>
      <div class="port-tax-popover-row">
        <span>Controvalore Lordo</span>
        <strong>€ ${formatItEurAmount(tb.grossValEur)}${isNonEur ? ` (${formatCurrency(tb.grossValNative, asset)})` : ''}</strong>
      </div>
      <div class="port-tax-popover-row">
        <span>${isLoss ? 'Minusvalenza latente' : 'Plusvalenza lorda'}</span>
        <strong style="color:${tb.grossPnlEur >= 0 ? '#34d399' : '#f87171'};">${grossSign}€ ${formatItEurAmount(Math.abs(tb.grossPnlEur))} (${grossSign}${Math.abs(tb.grossPnlPct).toFixed(2)}%)</strong>
      </div>
      <div class="port-tax-popover-row">
        <span>Imposta stimata (${escapePortfolioHtml(tb.taxProfile.rateLabel)})</span>
        <strong style="color:${isGain && tb.taxEur > 0 ? '#fbbf24' : '#94a3b8'};">${isGain && tb.taxEur > 0 ? '-€ ' + formatItEurAmount(tb.taxEur) : '€ 0,00'}${isLoss ? ' (nessuna imposta)' : ''}</strong>
      </div>
      <div class="port-tax-popover-row is-highlight">
        <span>Controvalore Netto (Tasse IT)</span>
        <strong>€ ${formatItEurAmount(tb.netValEur)}</strong>
      </div>
      <div class="port-tax-popover-row">
        <span>P&amp;L Netto post-tasse</span>
        <strong style="color:${tb.netPnlEur >= 0 ? '#34d399' : '#f87171'};">${netSign}€ ${formatItEurAmount(Math.abs(tb.netPnlEur))} (${netSign}${Math.abs(tb.netPnlPct).toFixed(2)}%)</strong>
      </div>
    </div>
    <div class="port-tax-popover-note">
      Stima basata sull'imposta sostitutiva italiana sulle plusvalenze (${escapePortfolioHtml(tb.taxProfile.rateLabel)}). Esclusi imposta di bollo/IVAFE/IVACA (0,20%/anno), commissioni broker ed eventuali minusvalenze pregresse nello zainetto fiscale.
    </div>
    <div class="port-tax-popover-actions">
      <button type="button" class="port-tax-popover-edit-btn" id="portTaxPopoverEditBtn">Modifica posizione / aliquota</button>
    </div>
  `;

  const editBtn = document.getElementById('portTaxPopoverEditBtn');
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      currentOpenTaxPopoverSymbol = null;
      syncTaxPopoverAriaExpanded(false);
      if (typeof popover.hidePopover === 'function') {
        try { popover.hidePopover(); } catch (e) {}
      }
      openPortfolioModal(symbol);
    });
  }
  syncTaxPopoverAriaExpanded(true);
}

function syncTaxPopoverAriaExpanded(isOpen) {
  document.querySelectorAll('.port-tax-info-btn').forEach(btn => {
    const sym = btn.getAttribute('data-symbol');
    btn.setAttribute('aria-expanded', String(Boolean(isOpen) && sym === currentOpenTaxPopoverSymbol));
  });
}

function initPortfolioTaxPopoverSupport() {
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
  }

  document.addEventListener('toggle', (e) => {
    const target = e.target;
    if (!target || target.id !== 'portTaxDetailPopover') return;
    const isOpen = e.newState === 'open';
    if (!isOpen) {
      currentOpenTaxPopoverSymbol = null;
    }
    syncTaxPopoverAriaExpanded(isOpen);
  }, true);
}

// --- Portfolio Logic & AI Advice ---
function getPortfolioAiAdvice(asset, pos, currentPrice) {
  const buyPrice = pos.buyPrice;
  const pnlPct = buyPrice > 0 ? ((currentPrice - buyPrice) / buyPrice) * 100 : 0;
  const bars = AppState.cachedBars[`${asset.symbol}_DAILY`] || AppState.cachedBars[`${asset.symbol}_1M`] || [];
  const lastBar = bars.length > 0 ? bars[bars.length - 1] : null;
  const rsi = (lastBar && lastBar.rsi != null) ? lastBar.rsi : 50;
  const ema50 = lastBar ? lastBar.ema50 : null;

  if (asset.type === 'certificate') {
    const certData = asset.certificateData || {};
    const barrier = certData.barrierPct || 60;
    if (pnlPct >= 5 && currentPrice >= 100) {
      return {
        action: 'PRENDI PROFITTO',
        badgeClass: 'ai-advice-sell',
        text: 'Quota sopra il nominale (100€): rendimento residuo ridotto, valuta realizzo.'
      };
    }
    return {
      action: 'MANTIENI',
      badgeClass: 'ai-advice-hold',
      text: `Barriera al ${barrier}% con cuscino favorevole: mantieni per incasso cedolare.`
    };
  }

  if (asset.type === 'bond') {
    if (pnlPct >= 6 && currentPrice >= 102) {
      return {
        action: 'PRENDI PROFITTO',
        badgeClass: 'ai-advice-sell',
        text: 'Prezzo sopra la pari (100) con buon guadagno in conto capitale: valuta realizzo o switch su scadenze più redditizie.'
      };
    }
    return {
      action: 'MANTIENI',
      badgeClass: 'ai-advice-hold',
      text: 'Posizione obbligazionaria difensiva: mantieni per flusso cedolare periodico e protezione del capitale a scadenza.'
    };
  }

  // Extreme overbought or large profit
  if (pnlPct >= 20 && rsi >= 68) {
    return {
      action: 'PRENDI PROFITTO',
      badgeClass: 'ai-advice-sell',
      text: `Guadagno del +${pnlPct.toFixed(1)}% con RSI in ipercomprato (${rsi.toFixed(0)}): consigliato alleggerire o alzare trailing stop.`
    };
  }

  // Significant loss below EMA50
  if (pnlPct <= -10 && ema50 && currentPrice < ema50) {
    return {
      action: 'VALUTA STOP',
      badgeClass: 'ai-advice-sell',
      text: `Perdita del ${pnlPct.toFixed(1)}% sotto la media EMA50: valuta stop loss rigoroso per preservare il capitale.`
    };
  }

  // Oversold / Pullback in constructive structure
  if (rsi <= 42 && (ema50 ? currentPrice >= ema50 * 0.96 : true)) {
    return {
      action: 'ACCUMULA',
      badgeClass: 'ai-advice-buy',
      text: `RSI a ${rsi.toFixed(0)} su livelli di supporto favorevoli: buon punto per incrementare la posizione.`
    };
  }

  // Profitable position with healthy momentum
  if (pnlPct > 0 && rsi < 68) {
    return {
      action: 'MANTIENI',
      badgeClass: 'ai-advice-hold',
      text: `P&L positivo (+${pnlPct.toFixed(1)}%) e trend solido sopra i supporti: mantieni il trade aperto.`
    };
  }

  // Neutral consolidation
  return {
    action: 'ATTESA',
    badgeClass: 'ai-advice-wait',
    text: `Fase di consolidamento laterale (RSI ${rsi.toFixed(0)}): monitora i livelli chiave prima di operare.`
  };
}

function escapePortfolioHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizePortfolioTicker(sym) {
  return String(sym || '')
    .trim()
    .toUpperCase()
    .replace(/^\^/, '')
    .replace(/\.(MI|DE|PA|AS|L|SW|MC|TO|BR|VI|LS|HK|T)$/i, '')
    .replace(/-(IT|FR|NL|GB|CH|ES|CA|USD|EUR|USDT)$/i, '');
}

const PORTFOLIO_SECTOR_MAP = {
  // Tecnologia & Semiconduttori
  NVDA: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  AAPL: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  MSFT: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  GOOGL: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  GOOG: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  META: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  ASML: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  AMD: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  INTC: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  AVGO: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  TSM: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  QCOM: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  MU: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  ARM: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  ORCL: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  CRM: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  ADBE: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  NFLX: { sector: 'Tecnologia & Semiconduttori', techWeight: 0.8 },
  STM: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  STMMI: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  SOXX: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  SMH: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  XLK: { sector: 'Tecnologia & Semiconduttori', techWeight: 1.0 },
  QQQ: { sector: 'Tecnologia & Semiconduttori', techWeight: 0.65 },
  QQQM: { sector: 'Tecnologia & Semiconduttori', techWeight: 0.65 },
  EQQQ: { sector: 'Tecnologia & Semiconduttori', techWeight: 0.65 },
  NDX: { sector: 'Tecnologia & Semiconduttori', techWeight: 0.65 },

  // Finanziario & Banche
  ISP: { sector: 'Finanziario & Banche', techWeight: 0 },
  UCG: { sector: 'Finanziario & Banche', techWeight: 0 },
  BAMI: { sector: 'Finanziario & Banche', techWeight: 0 },
  BMED: { sector: 'Finanziario & Banche', techWeight: 0 },
  FBK: { sector: 'Finanziario & Banche', techWeight: 0 },
  G: { sector: 'Finanziario & Banche', techWeight: 0 },
  MB: { sector: 'Finanziario & Banche', techWeight: 0 },
  BPE: { sector: 'Finanziario & Banche', techWeight: 0 },
  JPM: { sector: 'Finanziario & Banche', techWeight: 0 },
  BAC: { sector: 'Finanziario & Banche', techWeight: 0 },
  GS: { sector: 'Finanziario & Banche', techWeight: 0 },
  MS: { sector: 'Finanziario & Banche', techWeight: 0 },
  V: { sector: 'Finanziario & Banche', techWeight: 0.2 },
  MA: { sector: 'Finanziario & Banche', techWeight: 0.2 },
  XLF: { sector: 'Finanziario & Banche', techWeight: 0 },

  // Energia & Utilities
  ENI: { sector: 'Energia & Utilities', techWeight: 0 },
  ENEL: { sector: 'Energia & Utilities', techWeight: 0 },
  SNAM: { sector: 'Energia & Utilities', techWeight: 0 },
  SRG: { sector: 'Energia & Utilities', techWeight: 0 },
  TRN: { sector: 'Energia & Utilities', techWeight: 0 },
  HER: { sector: 'Energia & Utilities', techWeight: 0 },
  A2A: { sector: 'Energia & Utilities', techWeight: 0 },
  XOM: { sector: 'Energia & Utilities', techWeight: 0 },
  CVX: { sector: 'Energia & Utilities', techWeight: 0 },
  SHEL: { sector: 'Energia & Utilities', techWeight: 0 },
  TTE: { sector: 'Energia & Utilities', techWeight: 0 },
  XLE: { sector: 'Energia & Utilities', techWeight: 0 },

  // Consumi, Auto & Lusso
  TSLA: { sector: 'Consumi, Auto & Lusso', techWeight: 0.3 },
  AMZN: { sector: 'Consumi, Auto & Lusso', techWeight: 0.45 },
  RACE: { sector: 'Consumi, Auto & Lusso', techWeight: 0 },
  STLA: { sector: 'Consumi, Auto & Lusso', techWeight: 0 },
  MC: { sector: 'Consumi, Auto & Lusso', techWeight: 0 },
  LVMH: { sector: 'Consumi, Auto & Lusso', techWeight: 0 },
  NKE: { sector: 'Consumi, Auto & Lusso', techWeight: 0 },
  XLY: { sector: 'Consumi, Auto & Lusso', techWeight: 0.2 },

  // Industria & Infrastrutture
  ALO: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  LDO: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  PRY: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  CAT: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  BA: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  SIE: { sector: 'Industria & Infrastrutture', techWeight: 0 },
  XLI: { sector: 'Industria & Infrastrutture', techWeight: 0 },

  // Salute & Farmaceutica
  LLY: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  NVO: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  JNJ: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  UNH: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  PFE: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  REC: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  AMP: { sector: 'Salute & Farmaceutica', techWeight: 0 },
  XLV: { sector: 'Salute & Farmaceutica', techWeight: 0 },

  // Materie Prime & Oro
  GLD: { sector: 'Materie Prime & Oro', techWeight: 0 },
  IAU: { sector: 'Materie Prime & Oro', techWeight: 0 },
  SGLD: { sector: 'Materie Prime & Oro', techWeight: 0 },
  SLV: { sector: 'Materie Prime & Oro', techWeight: 0 },
  GDX: { sector: 'Materie Prime & Oro', techWeight: 0 },

  // Indici Generali / Broad ETF
  SPY: { sector: 'Indici Generali (USA / Global)', techWeight: 0.32, isBroadIndex: true },
  VOO: { sector: 'Indici Generali (USA / Global)', techWeight: 0.32, isBroadIndex: true },
  IVV: { sector: 'Indici Generali (USA / Global)', techWeight: 0.32, isBroadIndex: true },
  CSSPX: { sector: 'Indici Generali (USA / Global)', techWeight: 0.32, isBroadIndex: true },
  GSPC: { sector: 'Indici Generali (USA / Global)', techWeight: 0.32, isBroadIndex: true },
  VWCE: { sector: 'Indici Generali (USA / Global)', techWeight: 0.24, isBroadIndex: true },
  URTH: { sector: 'Indici Generali (USA / Global)', techWeight: 0.25, isBroadIndex: true },
  SWDA: { sector: 'Indici Generali (USA / Global)', techWeight: 0.25, isBroadIndex: true },
  IWDA: { sector: 'Indici Generali (USA / Global)', techWeight: 0.25, isBroadIndex: true },
  ACWI: { sector: 'Indici Generali (USA / Global)', techWeight: 0.24, isBroadIndex: true },
  FTSEMIB: { sector: 'Indici Italia (FTSE MIB)', techWeight: 0.02, isBroadIndex: true },
  SX5E: { sector: 'Indici Europa (EuroStoxx)', techWeight: 0.14, isBroadIndex: true }
};

const PORTFOLIO_INDEX_CONSTITUENTS = {
  SP500: {
    label: 'S&P 500',
    etfs: ['SPY', 'VOO', 'IVV', 'CSSPX'],
    indices: ['GSPC'],
    members: ['NVDA', 'AAPL', 'MSFT', 'AMZN', 'GOOGL', 'GOOG', 'META', 'TSLA', 'AVGO', 'JPM', 'LLY', 'XOM', 'V', 'MA', 'UNH', 'ORCL', 'NFLX']
  },
  NASDAQ100: {
    label: 'Nasdaq 100',
    etfs: ['QQQ', 'QQQM', 'EQQQ'],
    indices: ['NDX'],
    members: ['NVDA', 'AAPL', 'MSFT', 'AMZN', 'GOOGL', 'GOOG', 'META', 'TSLA', 'AVGO', 'ASML', 'AMD', 'INTC', 'QCOM', 'MU', 'ARM', 'ADBE', 'NFLX']
  },
  WORLD: {
    label: 'Azionario Globale',
    etfs: ['VWCE', 'URTH', 'SWDA', 'IWDA', 'ACWI'],
    indices: [],
    members: ['NVDA', 'AAPL', 'MSFT', 'AMZN', 'GOOGL', 'GOOG', 'META', 'TSLA', 'ASML', 'AVGO', 'JPM', 'LLY', 'XOM', 'V', 'MA']
  },
  SEMICONDUCTORS: {
    label: 'Semiconduttori',
    etfs: ['SOXX', 'SMH'],
    indices: [],
    members: ['NVDA', 'ASML', 'AVGO', 'AMD', 'TSM', 'INTC', 'QCOM', 'MU', 'ARM', 'STM', 'STMMI']
  },
  FTSEMIB: {
    label: 'FTSE MIB',
    etfs: [],
    indices: ['FTSEMIB'],
    members: ['ISP', 'UCG', 'ENI', 'ENEL', 'RACE', 'STLA', 'G', 'LDO', 'PRY', 'BAMI', 'BMED', 'FBK', 'MB', 'BPE', 'SRG', 'TRN', 'STM', 'STMMI', 'REC', 'AMP']
  }
};

function getAssetCompartmentInfo(asset) {
  if (asset.type === 'crypto') {
    return { sector: 'Criptovalute', techWeight: 0, isBroadIndex: false };
  }

  const certData = asset.certificateData || {};
  const candidates = [
    normalizePortfolioTicker(asset.symbol),
    normalizePortfolioTicker(asset.marketSymbol),
    normalizePortfolioTicker(certData.underlyingTicker)
  ].filter(Boolean);

  for (const key of candidates) {
    if (PORTFOLIO_SECTOR_MAP[key]) {
      return PORTFOLIO_SECTOR_MAP[key];
    }
  }

  const text = `${asset.name || ''} ${certData.underlying || ''} ${asset.sector || ''}`.toLowerCase();
  // Prima dei settori generici: "Corp Bond ex-Financials" è un fondo obbligazionario, non una banca
  if (asset.type === 'bond' || /btp|bund|treasur(y|ies)|obbligazion|\b(i?bonds?|tips|embi|eur gov)\b|€ corp|liquid corp|high yield|corporates|eurogov|iboxx|overnight r(ate|eturn)|money market|monetario/.test(text)) {
    return { sector: 'Obbligazionario / Titoli di Stato', techWeight: 0, isBroadIndex: false };
  }
  if (/semicond|chip|tech|software|cloud|cyber|ai |nasdaq|nvidia|apple|microsoft|alphabet|meta|asml/.test(text)) {
    return { sector: 'Tecnologia & Semiconduttori', techWeight: 0.9, isBroadIndex: false };
  }
  if (/bank|banc|intesa|unicredit|financ|assicur|generali|mediobanca/.test(text)) {
    return { sector: 'Finanziario & Banche', techWeight: 0, isBroadIndex: false };
  }
  if (/eni|enel|oil|gas|energ|utilit|petrol|renew/.test(text)) {
    return { sector: 'Energia & Utilities', techWeight: 0, isBroadIndex: false };
  }
  if (/auto|tesla|ferrari|stellantis|luxury|lusso|amazon|retail|consum/.test(text)) {
    return { sector: 'Consumi, Auto & Lusso', techWeight: 0, isBroadIndex: false };
  }
  if (/alstom|leonardo|prysmian|industr|aerosp|defense|difesa|infrastr/.test(text)) {
    return { sector: 'Industria & Infrastrutture', techWeight: 0, isBroadIndex: false };
  }
  if (/pharma|health|salute|bio|med/.test(text)) {
    return { sector: 'Salute & Farmaceutica', techWeight: 0, isBroadIndex: false };
  }
  if (/gold|oro|silver|argento|commodit|materie/.test(text)) {
    return { sector: 'Materie Prime & Oro', techWeight: 0, isBroadIndex: false };
  }
  if (/ftse mib/.test(text)) {
    return { sector: 'Indici Italia (FTSE MIB)', techWeight: 0.02, isBroadIndex: true };
  }
  if (/s&p 500|sp500|msci world|all-world|all world/.test(text)) {
    return { sector: 'Indici Generali (USA / Global)', techWeight: 0.28, isBroadIndex: true };
  }

  if (asset.type === 'etf') return { sector: 'ETF Tematico / Altro', techWeight: 0, isBroadIndex: false };
  if (asset.type === 'certificate') return { sector: 'Certificati Multi-Sottostante', techWeight: 0, isBroadIndex: false };
  return { sector: 'Azionario / Altro', techWeight: 0, isBroadIndex: false };
}

function getCertificateUnderlyingTokens(asset) {
  const certData = asset.certificateData || {};
  const tokens = new Set();
  const add = (val) => {
    const norm = normalizePortfolioTicker(val);
    if (norm && norm.length >= 2) tokens.add(norm);
  };
  add(asset.marketSymbol);
  add(certData.underlyingTicker);

  // Support single or basket/worst-of underlyings separated by , / • -
  const rawUnderlying = String(certData.underlying || '').trim();
  if (rawUnderlying) {
    rawUnderlying.split(/[,/|•]+/).forEach(part => {
      const clean = part.trim().toUpperCase();
      if (clean) tokens.add(clean);
    });
  }
  return Array.from(tokens);
}

function evaluatePortfolioCompositionAi(portfolioAssets, totalCurrentValueEur) {
  if (!portfolioAssets || portfolioAssets.length === 0 || totalCurrentValueEur <= 0) {
    return null;
  }

  const items = portfolioAssets.map(asset => {
    const pos = AppState.portfolio[asset.symbol];
    const curPrice = asset.price != null ? asset.price : (pos ? pos.buyPrice : 0);
    const valEur = pos ? convertToEur(pos.shares * curPrice, asset) : 0;
    const weightPct = totalCurrentValueEur > 0 ? (valEur / totalCurrentValueEur) * 100 : 0;
    const baseSym = normalizePortfolioTicker(asset.symbol);
    const marketBase = normalizePortfolioTicker(asset.marketSymbol);
    const compInfo = getAssetCompartmentInfo(asset);
    return {
      asset,
      symbol: asset.symbol,
      baseSym,
      marketBase,
      type: asset.type,
      valueEur: valEur,
      weightPct,
      sector: compInfo.sector,
      techWeight: compInfo.techWeight,
      isBroadIndex: Boolean(compInfo.isBroadIndex)
    };
  });

  // 1) Overlap detection across Stocks, ETFs, and Certificates
  const overlaps = [];
  const seenOverlapKeys = new Set();
  const addOverlap = (key, severity, message) => {
    if (seenOverlapKeys.has(key)) return;
    seenOverlapKeys.add(key);
    overlaps.push({ severity, message });
  };

  const stocks = items.filter(i => i.type === 'stock');
  const etfs = items.filter(i => i.type === 'etf');
  const certs = items.filter(i => i.type === 'certificate');

  // 1A. Stock <-> Certificate direct underlying overlap
  stocks.forEach(st => {
    const stNameWords = String(st.asset.name || '').toLowerCase().split(/\s+/).filter(w => w.length >= 4);
    certs.forEach(ct => {
      const certTokens = getCertificateUnderlyingTokens(ct.asset);
      const certText = `${ct.asset.name || ''} ${(ct.asset.certificateData || {}).underlying || ''}`.toLowerCase();
      const tickerMatch = certTokens.includes(st.baseSym) || (st.marketBase && certTokens.includes(st.marketBase));
      const nameMatch = stNameWords.some(w => !['corp', 'corporation', 'group', 'holding', 'inc.', 's.p.a.'].includes(w) && certText.includes(w));
      if (tickerMatch || nameMatch) {
        addOverlap(
          `stock-cert-${st.baseSym}-${ct.symbol}`,
          'high',
          `<strong>${escapePortfolioHtml(st.symbol)}</strong> (Azione) coincide con il sottostante di <strong>${escapePortfolioHtml(ct.symbol)}</strong> (Certificato): doppia esposizione diretta.`
        );
      }
    });
  });

  // 1B. Certificate <-> Certificate same underlying
  for (let i = 0; i < certs.length; i++) {
    for (let j = i + 1; j < certs.length; j++) {
      const a = certs[i];
      const b = certs[j];
      const tokA = normalizePortfolioTicker((a.asset.certificateData || {}).underlyingTicker || a.marketBase);
      const tokB = normalizePortfolioTicker((b.asset.certificateData || {}).underlyingTicker || b.marketBase);
      if (tokA && tokB && tokA === tokB) {
        addOverlap(
          `cert-cert-${[a.symbol, b.symbol].sort().join('-')}`,
          'medium',
          `I certificati <strong>${escapePortfolioHtml(a.symbol)}</strong> e <strong>${escapePortfolioHtml(b.symbol)}</strong> condividono lo stesso sottostante (${escapePortfolioHtml(tokA)}).`
        );
      }
    }
  }

  // 1C. Stock <-> ETF / Index Certificate look-through overlap
  Object.entries(PORTFOLIO_INDEX_CONSTITUENTS).forEach(([bucketKey, bucket]) => {
    const matchingEtfs = etfs.filter(e => bucket.etfs.includes(e.baseSym));
    const matchingCerts = certs.filter(c => {
      const cTok = normalizePortfolioTicker((c.asset.certificateData || {}).underlyingTicker || c.marketBase);
      const cText = `${c.asset.name || ''} ${(c.asset.certificateData || {}).underlying || ''}`.toUpperCase();
      return bucket.indices.includes(cTok) || cText.includes(bucket.label.toUpperCase());
    });
    const matchingStocks = stocks.filter(s => bucket.members.includes(s.baseSym) || bucket.members.includes(s.marketBase));

    // Stock + ETF/Cert on same index
    if (matchingStocks.length > 0 && (matchingEtfs.length > 0 || matchingCerts.length > 0)) {
      const stockList = matchingStocks.map(s => escapePortfolioHtml(s.symbol)).join(', ');
      const vehicles = [
        ...matchingEtfs.map(e => `${escapePortfolioHtml(e.symbol)} (ETF)`),
        ...matchingCerts.map(c => `${escapePortfolioHtml(c.symbol)} (Cert)`)
      ].join(', ');
      addOverlap(
        `lookthrough-${bucketKey}-${stockList}`,
        'medium',
        `<strong>${stockList}</strong> (Azioni) già incluse nell'esposizione <em>${escapePortfolioHtml(bucket.label)}</em> di <strong>${vehicles}</strong>.`
      );
    }

    // ETF + Index Certificate on exact same index (e.g. SPY + Turbo S&P 500)
    if (matchingEtfs.length > 0 && matchingCerts.length > 0) {
      const etfList = matchingEtfs.map(e => escapePortfolioHtml(e.symbol)).join(', ');
      const certList = matchingCerts.map(c => escapePortfolioHtml(c.symbol)).join(', ');
      addOverlap(
        `etf-cert-${bucketKey}`,
        'high',
        `Sovrapposizione diretta su indice <em>${escapePortfolioHtml(bucket.label)}</em> tra ETF (<strong>${etfList}</strong>) e Certificato (<strong>${certList}</strong>).`
      );
    }
  });

  // 1D. Broad US/Global ETF <-> ETF redundancy (e.g. SPY + QQQ / URTH / VWCE)
  const usGlobalEtfs = etfs.filter(e => ['SPY', 'VOO', 'IVV', 'CSSPX', 'QQQ', 'QQQM', 'EQQQ', 'VWCE', 'URTH', 'SWDA', 'IWDA', 'ACWI', 'SOXX', 'SMH'].includes(e.baseSym));
  if (usGlobalEtfs.length >= 2) {
    const etfSyms = usGlobalEtfs.map(e => `<strong>${escapePortfolioHtml(e.symbol)}</strong>`).join(' + ');
    addOverlap(
      `etf-etf-us-global`,
      'medium',
      `Possibile ridondanza tra ETF (${etfSyms}): forte sovrapposizione sui titoli mega-cap USA/Tech.`
    );
  }

  // 2) Sector / Compartment balance analysis
  const sectorTotals = {};
  let effectiveTechEur = 0;

  items.forEach(item => {
    if (!sectorTotals[item.sector]) {
      sectorTotals[item.sector] = { name: item.sector, valueEur: 0, weightPct: 0, symbols: [] };
    }
    sectorTotals[item.sector].valueEur += item.valueEur;
    sectorTotals[item.sector].weightPct += item.weightPct;
    sectorTotals[item.sector].symbols.push(item.symbol);
    effectiveTechEur += item.valueEur * item.techWeight;
  });

  const sortedSectors = Object.values(sectorTotals).sort((a, b) => b.weightPct - a.weightPct);
  const topSector = sortedSectors[0];
  const effectiveTechPct = totalCurrentValueEur > 0 ? (effectiveTechEur / totalCurrentValueEur) * 100 : 0;

  let sectorStatus = 'balanced'; // 'balanced' | 'warning' | 'danger'
  let sectorSummary = '';

  if (items.length === 1) {
    sectorStatus = 'warning';
    sectorSummary = `Portafoglio concentrato al <strong>100%</strong> su una sola posizione (<strong>${escapePortfolioHtml(items[0].symbol)}</strong> • ${escapePortfolioHtml(topSector.name)}). Aggiungi altri strumenti per diversificare.`;
  } else if (topSector.weightPct >= 50) {
    sectorStatus = 'danger';
    sectorSummary = `<strong>Forte sbilanciamento</strong> verso <strong>${escapePortfolioHtml(topSector.name)}</strong> (<strong>${topSector.weightPct.toFixed(1)}%</strong> del portafoglio: ${topSector.symbols.map(escapePortfolioHtml).join(', ')}).`;
  } else if (topSector.weightPct >= 38) {
    sectorStatus = 'warning';
    sectorSummary = `<strong>Sbilanciamento moderato</strong> verso <strong>${escapePortfolioHtml(topSector.name)}</strong> (<strong>${topSector.weightPct.toFixed(1)}%</strong> del totale).`;
  } else if (effectiveTechPct >= 48 && topSector.name !== 'Tecnologia & Semiconduttori') {
    sectorStatus = 'warning';
    sectorSummary = `Esposizione diretta bilanciata, ma considerando i pesi interni di ETF/Indici l'esposizione effettiva al comparto <strong>Tecnologia</strong> sale al <strong>~${effectiveTechPct.toFixed(0)}%</strong>.`;
  } else {
    sectorStatus = 'balanced';
    sectorSummary = `<strong>Composizione equilibrata</strong>: nessun comparto supera la soglia critica (principale: ${escapePortfolioHtml(topSector.name)} al <strong>${topSector.weightPct.toFixed(1)}%</strong>).`;
  }

  // Overall AI Verdict Pill
  const hasHighOverlap = overlaps.some(o => o.severity === 'high');
  let overallBadge = { label: 'EQUILIBRATO', cls: 'port-ai-status-ok' };
  if (sectorStatus === 'danger' || hasHighOverlap) {
    overallBadge = { label: hasHighOverlap && sectorStatus !== 'danger' ? 'SOVRAPPOSIZIONI' : 'SBILANCIATO', cls: 'port-ai-status-danger' };
  } else if (sectorStatus === 'warning' || overlaps.length > 0) {
    overallBadge = { label: 'ATTENZIONE', cls: 'port-ai-status-warn' };
  }

  return {
    overallBadge,
    overlaps,
    sectorStatus,
    sectorSummary,
    sortedSectors: sortedSectors.slice(0, 4)
  };
}

// ---------------------------------------------------------------------------
// IA ONLINE con la chiave API personale (Gemini, Claude o ChatGPT). È disponibile solo dopo
// l'accesso; al primo uso l'app chiede la chiave del provider scelto, la verifica e la salva SOLO su
// questo dispositivo, separata per utente. Non va su Firestore né nel backup esportato.
// ---------------------------------------------------------------------------
const AI_KEYS_STORAGE_KEY = 'mp_ai_api_keys'; // { [uid]: { provider, keys: { [provider]: chiave }, models: { [provider]: modello } } }
const AI_PROVIDERS = {
  gemini: {
    label: 'Gemini (Google)',
    short: 'Gemini',
    placeholder: 'Incolla qui la chiave (inizia con AIza...)',
    howto: 'Apri <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>, accedi con il tuo account Google e premi <strong>Create API key</strong>. C\'è un livello gratuito, ma nei momenti di forte richiesta Google ne scarta per prime le richieste e l\'IA online può non rispondere: per un servizio affidabile attiva la fatturazione (<strong>Billing</strong>) in AI Studio, con pagamento a consumo.'
  },
  anthropic: {
    label: 'Claude (Anthropic)',
    short: 'Claude',
    placeholder: 'Incolla qui la chiave (inizia con sk-ant-...)',
    howto: 'Apri la <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">Claude Console</a>, crea un account (diverso da quello di claude.ai) e premi <strong>Create Key</strong>. L\'uso è a pagamento: aggiungi credito nella sezione <strong>Billing</strong>.'
  },
  openai: {
    label: 'ChatGPT (OpenAI)',
    short: 'ChatGPT',
    placeholder: 'Incolla qui la chiave (inizia con sk-...)',
    howto: 'Apri la pagina <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">API keys di OpenAI</a>, accedi e premi <strong>Create new secret key</strong>. L\'uso è a pagamento con credito prepagato (<strong>Billing</strong>): l\'abbonamento ChatGPT Plus non include l\'API.'
  }
};
const AiAccess = { uid: null, pendingKeyRequest: null };
// Numero di "sessione" di ogni modulo chiave: cresce quando la finestra si chiude o l'account cambia,
// così una verifica arrivata in ritardo non salva più la chiave
const AiKeyFormSession = { aiKeyModal: 0, aiKeySettings: 0 };

function isOnlineAiAvailable() {
  return Boolean(AiAccess.uid);
}

function loadAllAiSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(AI_KEYS_STORAGE_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

function getUserAiSettings() {
  const raw = AiAccess.uid ? loadAllAiSettings()[AiAccess.uid] : null;
  const settings = raw && typeof raw === 'object' ? raw : {};
  return {
    provider: AI_PROVIDERS[settings.provider] ? settings.provider : 'gemini',
    keys: settings.keys && typeof settings.keys === 'object' ? settings.keys : {},
    models: settings.models && typeof settings.models === 'object' ? settings.models : {}
  };
}

function saveUserAiSettings(settings) {
  if (!AiAccess.uid) return;
  const all = loadAllAiSettings();
  all[AiAccess.uid] = settings;
  localStorage.setItem(AI_KEYS_STORAGE_KEY, JSON.stringify(all));
  updateOnlineAiUI();
}

function getActiveAiProvider() {
  return getUserAiSettings().provider;
}

function getAiApiKey(provider) {
  const key = getUserAiSettings().keys[provider];
  return typeof key === 'string' && key.trim() ? key.trim() : null;
}

function setActiveAiProvider(provider) {
  if (!AiAccess.uid || !AI_PROVIDERS[provider]) return;
  const settings = getUserAiSettings();
  if (settings.provider === provider) return;
  settings.provider = provider;
  saveUserAiSettings(settings);
}

function saveAiApiKey(provider, key, model) {
  if (!AiAccess.uid || !AI_PROVIDERS[provider]) return;
  const settings = getUserAiSettings();
  settings.provider = provider;
  settings.keys[provider] = String(key).trim();
  if (model) settings.models[provider] = model;
  saveUserAiSettings(settings);
}

function clearAiApiKey(provider) {
  if (!AiAccess.uid) return;
  const settings = getUserAiSettings();
  delete settings.keys[provider];
  delete settings.models[provider];
  saveUserAiSettings(settings);
}

function setOnlineAiUser(uid) {
  if (AiAccess.uid === (uid || null)) return;
  AiAccess.uid = uid || null;
  closeAiKeyModal(null);
  AiKeyFormSession.aiKeySettings++;
  // Le analisi dell'account precedente non vanno mostrate al nuovo: si svuota la cache
  // (le analisi ancora in corso vengono scartate perché controllano l'account all'arrivo)
  GeminiHybridState.portfolio = { key: null, data: null, model: null, loading: false, error: null };
  GeminiHybridState.assets = {};
  GeminiHybridState.assetErrors = {};
  const settingsInput = document.getElementById('aiKeySettingsInput');
  if (settingsInput) settingsInput.value = '';
  setAiKeyFeedback('aiKeySettings', '');
  updateOnlineAiUI();
}

// Etichetta del modello usato, es. "Claude Opus 5.5" (senza caricare il modulo)
function getOnlineAiSourceLabel(res) {
  if (res && res.modelLabel) return res.modelLabel;
  const provider = res && res.provider;
  return AI_PROVIDERS[provider] ? AI_PROVIDERS[provider].short : 'IA online';
}

// Compila le istruzioni e lo stato del modulo chiave (finestra o impostazioni) per un provider
function renderAiKeyForm(prefix, provider) {
  const meta = AI_PROVIDERS[provider] || AI_PROVIDERS.gemini;
  const select = document.getElementById(`${prefix}Provider`);
  if (select && select.value !== provider) select.value = provider;
  const howto = document.getElementById(`${prefix}Howto`);
  if (howto) howto.innerHTML = `<strong>Come ottenere la chiave:</strong> ${meta.howto}`;
  const input = document.getElementById(`${prefix}Input`);
  if (input) input.placeholder = meta.placeholder;
  const status = document.getElementById(`${prefix}Status`);
  const hasKey = Boolean(getAiApiKey(provider));
  if (status) status.textContent = hasKey ? `Chiave ${meta.short} salvata su questo dispositivo` : `Nessuna chiave ${meta.short} salvata: verrà chiesta al primo uso`;
  const removeBtn = document.getElementById(`${prefix}RemoveBtn`);
  if (removeBtn) removeBtn.style.display = hasKey ? '' : 'none';
}

function setAiKeyFeedback(prefix, msg, ok) {
  const feedback = document.getElementById(`${prefix}Feedback`);
  if (!feedback) return;
  feedback.textContent = msg || '';
  feedback.style.display = msg ? 'block' : 'none';
  feedback.style.color = ok ? '#4ade80' : '#f87171';
}

// Mostra o nasconde i comandi IA online secondo l'accesso e aggiorna la sezione nelle impostazioni
function updateOnlineAiUI(rerender = true) {
  const available = isOnlineAiAvailable();
  const assetBtn = document.getElementById('btnGeminiAssetEval');
  if (assetBtn) assetBtn.style.display = available ? '' : 'none';
  const row = document.getElementById('settingsAiRow');
  if (row) row.style.display = available ? '' : 'none';
  if (available) renderAiKeyForm('aiKeySettings', getActiveAiProvider());
  if (rerender) renderPortfolioAiAnalysisSection();
}

// Restituisce { provider, apiKey, model } del provider attivo, chiedendo la chiave se manca;
// null se l'utente annulla
async function ensureOnlineAi() {
  const uid = AiAccess.uid;
  const provider = getActiveAiProvider();
  const apiKey = getAiApiKey(provider);
  if (apiKey) return { uid, provider, apiKey, model: getUserAiSettings().models[provider] || null };
  const saved = await openAiKeyModal(provider);
  if (!saved || AiAccess.uid !== uid) return null;
  return { uid, provider: saved.provider, apiKey: saved.apiKey, model: saved.model || null };
}

function openAiKeyModal(provider) {
  const modal = document.getElementById('modalAiKey');
  if (!modal || !AiAccess.uid) return Promise.resolve(null);
  if (AiAccess.pendingKeyRequest) {
    if (modal.classList.contains('open')) return AiAccess.pendingKeyRequest.promise;
    // La finestra è stata chiusa in altro modo (es. Esc): la richiesta precedente si considera annullata
    AiAccess.pendingKeyRequest.resolve(null);
    AiAccess.pendingKeyRequest = null;
  }
  const input = document.getElementById('aiKeyModalInput');
  if (input) input.value = '';
  setAiKeyFeedback('aiKeyModal', '');
  renderAiKeyForm('aiKeyModal', AI_PROVIDERS[provider] ? provider : getActiveAiProvider());
  let resolveFn;
  const promise = new Promise(resolve => { resolveFn = resolve; });
  AiAccess.pendingKeyRequest = { promise, resolve: resolveFn };
  modal.classList.add('open');
  if (input) setTimeout(() => input.focus(), 50);
  return promise;
}

function closeAiKeyModal(result) {
  const modal = document.getElementById('modalAiKey');
  if (modal) modal.classList.remove('open');
  AiKeyFormSession.aiKeyModal++;
  const pending = AiAccess.pendingKeyRequest;
  AiAccess.pendingKeyRequest = null;
  if (pending) pending.resolve(result);
}

// Verifica e salva la chiave scritta nel modulo indicato; restituisce { provider, apiKey, model } o null
async function submitAiKeyForm(prefix) {
  const select = document.getElementById(`${prefix}Provider`);
  const input = document.getElementById(`${prefix}Input`);
  const saveBtn = document.getElementById(`${prefix}SaveBtn`);
  const provider = AI_PROVIDERS[select?.value] ? select.value : getActiveAiProvider();
  const key = String(input?.value || '').trim();
  if (!key) {
    setAiKeyFeedback(prefix, 'Incolla la chiave API.', false);
    return null;
  }
  // La verifica vale solo per l'account e la finestra da cui è partita
  const startUid = AiAccess.uid;
  const startSession = AiKeyFormSession[prefix];
  const stillCurrent = () => AiAccess.uid === startUid && AiKeyFormSession[prefix] === startSession;
  if (!startUid) return null;
  if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = '⏳ Verifica in corso...'; }
  try {
    const mod = await getFirebaseModule();
    if (!mod || typeof mod.verifyAiApiKey !== 'function') throw new Error('Modulo IA online non caricato');
    const res = await mod.verifyAiApiKey(provider, key);
    if (!stillCurrent()) return null;
    if (!res.ok) {
      setAiKeyFeedback(prefix, res.error || 'Chiave non valida', false);
      return null;
    }
    saveAiApiKey(provider, key, res.model);
    if (input) input.value = '';
    setAiKeyFeedback(prefix, `Chiave ${AI_PROVIDERS[provider].short} valida e salvata.`, true);
    return { provider, apiKey: key, model: res.model || null };
  } catch (err) {
    if (stillCurrent()) setAiKeyFeedback(prefix, err?.message || 'Verifica non riuscita', false);
    return null;
  } finally {
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Verifica e salva'; }
  }
}

async function submitAiKeyModal() {
  const saved = await submitAiKeyForm('aiKeyModal');
  if (saved) closeAiKeyModal(saved);
}

// Una chiave rifiutata dal provider viene dimenticata: al prossimo tentativo l'app la richiede.
// Si cancella solo se è ancora la stessa chiave dello stesso account (nel frattempo l'utente
// potrebbe averla sostituita o aver cambiato account).
function handleOnlineAiErrorCode(code, ai) {
  if (code !== 'INVALID_KEY' || !ai || !ai.provider) return;
  if (AiAccess.uid !== ai.uid || getAiApiKey(ai.provider) !== ai.apiKey) return;
  clearAiApiKey(ai.provider);
}

function setupOnlineAiKeyUI() {
  const options = Object.entries(AI_PROVIDERS)
    .map(([id, meta]) => `<option value="${id}">${meta.label}</option>`).join('');
  ['aiKeyModal', 'aiKeySettings'].forEach(prefix => {
    const select = document.getElementById(`${prefix}Provider`);
    if (select) select.innerHTML = options;
    const input = document.getElementById(`${prefix}Input`);
    const submit = prefix === 'aiKeyModal' ? submitAiKeyModal : () => submitAiKeyForm(prefix);
    if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    const saveBtn = document.getElementById(`${prefix}SaveBtn`);
    if (saveBtn) saveBtn.addEventListener('click', submit);
  });
  // Nella finestra il menu cambia solo le istruzioni; il provider diventa attivo quando la chiave è salvata
  const modalSelect = document.getElementById('aiKeyModalProvider');
  if (modalSelect) modalSelect.addEventListener('change', () => {
    setAiKeyFeedback('aiKeyModal', '');
    renderAiKeyForm('aiKeyModal', modalSelect.value);
  });
  // Nelle impostazioni il menu sceglie il provider usato dal pulsante IA ONLINE
  const settingsSelect = document.getElementById('aiKeySettingsProvider');
  if (settingsSelect) settingsSelect.addEventListener('change', () => {
    AiKeyFormSession.aiKeySettings++; // una verifica ancora in corso non deve annullare la scelta
    setAiKeyFeedback('aiKeySettings', '');
    setActiveAiProvider(settingsSelect.value);
    renderAiKeyForm('aiKeySettings', settingsSelect.value);
  });
  const removeBtn = document.getElementById('aiKeySettingsRemoveBtn');
  if (removeBtn) removeBtn.addEventListener('click', () => {
    AiKeyFormSession.aiKeySettings++; // una verifica ancora in corso non deve ripristinare la chiave
    clearAiApiKey(getActiveAiProvider());
    setAiKeyFeedback('aiKeySettings', 'Chiave rimossa da questo dispositivo.', true);
  });
  ['aiKeyModalCancelBtn', 'closeAiKeyModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => closeAiKeyModal(null));
  });
  updateOnlineAiUI(false);
}

const GeminiHybridState = {
  portfolio: { key: null, data: null, model: null, loading: false, error: null },
  assets: {}, // keyed by `${symbol}_${timeframe}`
  assetErrors: {} // keyed by `${symbol}_${timeframe}`
};

function getPortfolioCacheKey(portfolioAssets, totalCurrentValueEur) {
  const activePf = getActivePortfolioObj();
  const profileKey = `${activePf.id}_${activePf.composition || 'misto'}_${activePf.horizon || '>12 MESI'}_${activePf.budgetEur || 2000}_${activePf.riskProfile || 'medio'}`;
  if (!portfolioAssets || portfolioAssets.length === 0 || totalCurrentValueEur <= 0) {
    return `empty_${profileKey}`;
  }
  return `${profileKey}|` + portfolioAssets
    .map(a => {
      const pos = AppState.portfolio[a.symbol];
      const curPrice = a.price != null ? a.price : (pos ? pos.buyPrice : 0);
      const valEur = pos ? convertToEur(pos.shares * curPrice, a) : 0;
      const pct = Math.round((valEur / totalCurrentValueEur) * 100);
      return `${a.symbol}:${pct}`;
    })
    .sort()
    .join('|');
}

async function runGeminiPortfolioEvaluation() {
  if (!isOnlineAiAvailable() || GeminiHybridState.portfolio.loading) return;
  const ai = await ensureOnlineAi();
  if (!ai || GeminiHybridState.portfolio.loading) return;
  const entries = getPortfolioAssetsWithPos();
  // Fotografia presa prima delle attese: se l'utente cambia portafoglio durante il caricamento,
  // profilo, titoli posseduti e candidati restano quelli del portafoglio analizzato.
  const activePf = { ...getActivePortfolioObj() };
  const heldSymbols = new Set(entries.map(e => String(e.asset.symbol).toUpperCase()));

  let totalEur = 0;
  entries.forEach(({ asset, pos }) => {
    const p = asset.price != null ? asset.price : pos.buyPrice;
    totalEur += convertToEur(pos.shares * p, asset);
  });

  const portfolioAssets = entries.map(e => e.asset);
  const cacheKey = getPortfolioCacheKey(portfolioAssets, totalEur);
  const localEval = entries.length > 0 ? evaluatePortfolioCompositionAi(portfolioAssets, totalEur) : null;

  GeminiHybridState.portfolio = { key: cacheKey, data: null, model: null, loading: true, error: null };
  renderAssetList();
  renderPortfolioAiAnalysisSection();

  try {
    const mod = await getFirebaseModule();
    if (!mod || typeof mod.analyzePortfolioWithAi !== 'function') {
      throw new Error('Modulo IA online non caricato');
    }

    const holdingsPayload = entries.map(({ asset, pos }) => {
      const curPrice = asset.price != null ? asset.price : pos.buyPrice;
      const valEur = convertToEur(pos.shares * curPrice, asset);
      const weightPct = totalEur > 0 ? Number(((valEur / totalEur) * 100).toFixed(1)) : 0;
      const comp = getAssetCompartmentInfo(asset);
      const certData = asset.certificateData || {};
      return {
        symbol: asset.symbol,
        name: asset.name,
        type: asset.type,
        weightPct,
        localCompartment: comp.sector,
        underlying: certData.underlying || certData.underlyingTicker || null
      };
    });

    // Candidati: il pool di mercato (migliori 5 per categoria tra i titoli non posseduti), lo stesso
    // della proposta automatica. Si attende al massimo GEMINI_POOL_MAX_WAIT_MS; se il mercato non
    // è raggiungibile si torna agli asset della watchlist.
    const poolEntries = await getMarketPoolEntries(activePf, { excludeSymbols: heldSymbols, maxWaitMs: GEMINI_POOL_MAX_WAIT_MS }).catch(err => {
      console.warn('[IA online] Pool di mercato non disponibile:', err);
      return [];
    });
    const allowedTypes = getLocalPlanCategories(activePf);
    const targetTypeMap = { azionario: 'stock', etf: 'etf', obbligazioni: 'bond', certificati: 'certificate', crypto: 'crypto' };
    const preferredType = targetTypeMap[String(activePf.composition || '').toLowerCase()] || null;
    const availableCandidates = poolEntries.length > 0 ? poolEntries
      .map(e => ({
        symbol: e.asset.symbol,
        name: e.asset.name,
        type: e.asset.type,
        rendimento1AnnoPct: e.metrics?.ret1YPct != null ? Number(e.metrics.ret1YPct.toFixed(1)) : null,
        volatilitaAnnuaPct: e.metrics?.annVolPct != null ? Number(e.metrics.annVolPct.toFixed(1)) : null,
        ribassoMassimoPct: e.metrics?.maxDrawdownPct != null ? Number(e.metrics.maxDrawdownPct.toFixed(1)) : null
      })) : (AppState.assets || [])
      .filter(a => !heldSymbols.has(String(a.symbol).toUpperCase()) && allowedTypes.includes(a.type))
      .sort((a, b) => {
        if (!preferredType) return 0;
        const aMatch = a.type === preferredType ? 0 : 1;
        const bMatch = b.type === preferredType ? 0 : 1;
        return aMatch - bMatch;
      })
      .slice(0, 60)
      .map(a => ({ symbol: a.symbol, name: a.name, type: a.type }));
    // Durante l'attesa del pool l'utente può essere uscito o aver cambiato account: niente chiamata
    // con la chiave dell'account precedente
    if (AiAccess.uid !== ai.uid) return;
    const res = await mod.analyzePortfolioWithAi({
      positionsCount: holdingsPayload.length,
      portfolioProfile: {
        name: activePf.name,
        composition: formatPortfolioCompositionLabel(activePf.composition),
        horizon: activePf.horizon || '>12 MESI',
        budgetEur: activePf.budgetEur || 2000,
        riskProfile: formatPortfolioRiskLabel(activePf.riskProfile, true)
      },
      holdings: holdingsPayload,
      localCompartmentBreakdown: (localEval?.sortedSectors || []).map(s => ({
        sector: s.name,
        weightPct: Number(s.weightPct.toFixed(1))
      })),
      availableCandidates
    }, ai);
    if (AiAccess.uid !== ai.uid) return;

    if (res && res.ok && res.data) {
      attachPoolAssetsToSuggestions(res.data.recommendedAdditions, poolEntries);
      GeminiHybridState.portfolio = {
        key: cacheKey,
        data: res.data,
        model: getOnlineAiSourceLabel(res),
        loading: false,
        error: null
      };
    } else {
      handleOnlineAiErrorCode(res?.code, ai);
      throw new Error(res?.error || 'Servizio IA online non disponibile');
    }
  } catch (err) {
    if (AiAccess.uid !== ai.uid) return;
    GeminiHybridState.portfolio = {
      key: cacheKey,
      data: null,
      model: null,
      loading: false,
      error: err?.message || 'Fallback locale attivo'
    };
  }
  renderAssetList();
  renderPortfolioAiAnalysisSection();
}

function getAssetPortfolioContext(asset, currentPriceOverride = null) {
  if (!asset || asset.isPortfolio || !AppState.portfolio) {
    return { inPortfolio: false };
  }
  const pos = AppState.portfolio[asset.symbol];
  if (!pos || !(pos.shares > 0)) {
    return { inPortfolio: false };
  }
  const tb = computePositionTaxBreakdown(asset, pos, currentPriceOverride);

  let totalPortfolioEur = 0;
  for (const [sym, p] of Object.entries(AppState.portfolio)) {
    if (!p || !(p.shares > 0)) continue;
    const a = AppState.assets.find(x => x.symbol === sym);
    const px = a && a.price != null ? a.price : p.buyPrice;
    totalPortfolioEur += convertToEur(p.shares * px, a || { currency: 'EUR' });
  }
  const weightPct = totalPortfolioEur > 0 ? (tb.grossValEur / totalPortfolioEur) * 100 : 100;
  const activePf = typeof getActivePortfolioObj === 'function' ? getActivePortfolioObj() : null;

  return {
    inPortfolio: true,
    portfolioName: activePf ? activePf.name : 'Portafoglio',
    shares: tb.shares,
    buyPrice: tb.buyPrice,
    currentPrice: tb.curPrice,
    investedNative: tb.investedNative,
    currentValNative: tb.grossValNative,
    pnlNative: tb.grossPnlNative,
    pnlPct: tb.grossPnlPct,
    investedEur: tb.investedEur,
    currentValEur: tb.grossValEur,
    pnlEur: tb.grossPnlEur,
    netValEur: tb.netValEur,
    taxEur: tb.taxEur,
    taxRateLabel: tb.taxProfile.rateLabel,
    netPnlEur: tb.netPnlEur,
    netPnlPct: tb.netPnlPct,
    totalPortfolioEur,
    weightPct
  };
}

const MIN_HISTORY_DAYS_FOR_AI_RATING = 30;

function getAssetHistoryMaturity(asset, activeBars = []) {
  if (!asset || asset.isPortfolio || asset.type === 'certificate') {
    return { isTooYoung: false, hasFullHistoryChecked: false };
  }

  const candidateSeries = [
    AppState.cachedBars[`${asset.symbol}_DAILY`],
    AppState.cachedBars[`${asset.symbol}_ALL`],
    AppState.cachedBars[`${asset.symbol}_1Y`],
    AppState.cachedBars[`${asset.symbol}_3M`],
    AppState.cachedBars[`${asset.symbol}_1M`]
  ].filter(s => Array.isArray(s) && s.length > 0);

  const isIntradayTf = AppState.activeTimeframe === '1D' || AppState.activeTimeframe === '1W';
  // If we are on 1D/1W and no multi-day/daily series is loaded yet, wait for daily history before flagging as < 1 month
  if (candidateSeries.length === 0 && isIntradayTf) {
    return { isTooYoung: false, hasFullHistoryChecked: false };
  }

  // Pick the series with the earliest timestamp (or fallback to activeBars)
  let bestSeries = [];
  let earliestMs = Infinity;
  const allToInspect = candidateSeries.length > 0
    ? candidateSeries
    : (Array.isArray(activeBars) && activeBars.length > 0 ? [activeBars] : []);

  for (const s of allToInspect) {
    let seriesMin = Infinity;
    for (const b of s) {
      if (!b || !b.time) continue;
      const t = b.time instanceof Date ? b.time.getTime() : new Date(b.time).getTime();
      if (!isNaN(t) && t > 0 && t < seriesMin) seriesMin = t;
    }
    if (seriesMin < earliestMs) {
      earliestMs = seriesMin;
      bestSeries = s;
    }
  }

  if (!isFinite(earliestMs) || bestSeries.length === 0) {
    return {
      isTooYoung: true,
      hasFullHistoryChecked: true,
      daysOnMarket: 0,
      barsCount: 0,
      listingDate: 'N/D',
      firstPrice: asset.price || null,
      currentPrice: asset.price || null,
      sinceListingPct: 0,
      periodLow: asset.price || null,
      periodHigh: asset.price || null,
      rangeAmplitudePct: 0,
      maxDrawdownPct: 0,
      trendLabel: 'dati insufficienti'
    };
  }

  const nowMs = Date.now();
  const ageDays = Math.max(0, (nowMs - earliestMs) / 86400000);
  const isTooYoung = ageDays < MIN_HISTORY_DAYS_FOR_AI_RATING;

  if (!isTooYoung) {
    return { isTooYoung: false, hasFullHistoryChecked: true, daysOnMarket: Math.round(ageDays) };
  }

  const sorted = [...bestSeries]
    .filter(b => b && b.time && b.close > 0)
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

  const firstBar = sorted[0];
  const lastBar = sorted[sorted.length - 1];
  const firstPrice = (firstBar?.open && firstBar.open > 0) ? firstBar.open : (firstBar?.close || asset.price || 0);
  const currentPrice = asset.price != null ? asset.price : (lastBar?.close || firstPrice);
  const sinceListingPct = firstPrice > 0 ? ((currentPrice - firstPrice) / firstPrice) * 100 : 0;

  let periodHigh = -Infinity;
  let periodLow = Infinity;
  let runningPeak = -Infinity;
  let maxDrawdownPct = 0;

  for (const b of sorted) {
    const hi = b.high > 0 ? b.high : b.close;
    const lo = b.low > 0 ? b.low : b.close;
    if (hi > periodHigh) periodHigh = hi;
    if (lo < periodLow) periodLow = lo;
    if (hi > runningPeak) runningPeak = hi;
    if (runningPeak > 0) {
      const dd = ((runningPeak - lo) / runningPeak) * 100;
      if (dd > maxDrawdownPct) maxDrawdownPct = dd;
    }
  }
  if (!isFinite(periodHigh)) periodHigh = currentPrice;
  if (!isFinite(periodLow)) periodLow = currentPrice;
  if (currentPrice > periodHigh) periodHigh = currentPrice;
  if (currentPrice < periodLow) periodLow = currentPrice;

  const rangeAmplitudePct = periodLow > 0 ? ((periodHigh - periodLow) / periodLow) * 100 : 0;
  const listingDate = new Date(earliestMs).toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const trendLabel = sinceListingPct > 3
    ? 'rialzista dal debutto'
    : (sinceListingPct < -3 ? 'ribassista dal debutto' : 'laterale / di assestamento iniziale');

  return {
    isTooYoung: true,
    hasFullHistoryChecked: true,
    daysOnMarket: Math.max(1, Math.round(ageDays)),
    barsCount: sorted.length,
    listingDate,
    firstPrice,
    currentPrice,
    sinceListingPct,
    periodLow,
    periodHigh,
    rangeAmplitudePct,
    maxDrawdownPct,
    trendLabel
  };
}

function getAssetGeminiCacheKey(asset, pfCtx = null, isRecentListing = false) {
  if (isRecentListing) {
    return `${asset.symbol}_${AppState.activeTimeframe}_RECENT_LISTING`;
  }
  const ctx = pfCtx || getAssetPortfolioContext(asset);
  const pfSig = ctx.inPortfolio
    ? `PF_${ctx.shares}_${Number(ctx.buyPrice).toFixed(2)}`
    : 'NO_PF';
  return `${asset.symbol}_${AppState.activeTimeframe}_${pfSig}`;
}

function refreshSelectedAssetAiEvaluation() {
  if (AppState.selectedAsset && !AppState.selectedAsset.isPortfolio) {
    if (AppState.renderedBars && AppState.renderedBars.length >= 2) {
      updateTechnicalDecisionBanner(AppState.renderedBars);
    } else {
      updateAiInvestmentEvaluation(AppState.selectedAsset, AppState.renderedBars || [], 50);
    }
  }
}

async function runGeminiAssetEvaluation() {
  if (!isOnlineAiAvailable()) return;
  const asset = AppState.selectedAsset;
  if (!asset) return;
  const ai = await ensureOnlineAi();
  if (!ai || AppState.selectedAsset !== asset) return;
  const btn = document.getElementById('btnGeminiAssetEval');
  const verdictEl = document.getElementById('aiVerdictBadge');
  const riskEl = document.getElementById('aiRiskProfileBadge');
  const narrativeEl = document.getElementById('aiNarrativeText');
  const bars = AppState.renderedBars || [];
  const last = bars.length > 0 ? bars[bars.length - 1] : null;
  const currentPrice = asset.price != null ? asset.price : (last?.close ?? null);
  const maturity = getAssetHistoryMaturity(asset, bars);
  const pfCtx = getAssetPortfolioContext(asset, currentPrice);
  const cacheKey = getAssetGeminiCacheKey(asset, pfCtx, maturity.isTooYoung);

  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ IA ONLINE...';
  }

  try {
    const mod = await getFirebaseModule();
    if (!mod || typeof mod.analyzeAssetWithAi !== 'function') {
      throw new Error('Modulo IA online non caricato');
    }

    const fund = asset.fundamentals || null;
    const cert = asset.certificateData || null;
    // Metriche avanzate offline passate anche all'IA online (arrotondate, solo quelle disponibili)
    let advancedMetrics = null;
    if (!maturity.isTooYoung && asset.type !== 'certificate') {
      const adv = computeAdvancedAssetMetrics(getDailySeriesForAsset(asset, bars), { isCrypto: asset.type === 'crypto' });
      advancedMetrics = {};
      for (const [k, v] of Object.entries(adv)) {
        if (v == null || k === 'bars') continue;
        advancedMetrics[k] = typeof v === 'number' ? Number(v.toFixed(2)) : v;
      }
      advancedMetrics.dailyBars = adv.bars;
    }
    const payload = {
      symbol: asset.symbol,
      name: asset.name,
      type: asset.type,
      timeframe: AppState.activeTimeframe,
      currency: asset.currency || 'EUR',
      price: currentPrice,
      changePct: asset.change,
      rsi: last?.rsi ?? null,
      ema20: last?.ema20 ?? null,
      ema50: last?.ema50 ?? null,
      peRatio: fund?.peRatio ?? fund?.pe ?? null,
      analystRating: fund?.analystRating ?? null,
      underlying: cert?.underlying ?? null,
      barrierPct: cert?.barrierPct ?? null,
      advancedMetrics,
      isRecentListing: maturity.isTooYoung,
      listingSummary: maturity.isTooYoung ? {
        listingDate: maturity.listingDate,
        daysOnMarket: maturity.daysOnMarket,
        barsCount: maturity.barsCount,
        firstPrice: maturity.firstPrice != null ? Number(maturity.firstPrice.toFixed(4)) : null,
        currentPrice: maturity.currentPrice != null ? Number(maturity.currentPrice.toFixed(4)) : null,
        sinceListingPct: Number((maturity.sinceListingPct || 0).toFixed(2)),
        periodLow: maturity.periodLow != null ? Number(maturity.periodLow.toFixed(4)) : null,
        periodHigh: maturity.periodHigh != null ? Number(maturity.periodHigh.toFixed(4)) : null,
        rangeAmplitudePct: Number((maturity.rangeAmplitudePct || 0).toFixed(2)),
        maxDrawdownPct: Number((maturity.maxDrawdownPct || 0).toFixed(2))
      } : null,
      inPortfolio: !maturity.isTooYoung && pfCtx.inPortfolio,
      portfolioPosition: (!maturity.isTooYoung && pfCtx.inPortfolio) ? {
        portfolioName: pfCtx.portfolioName,
        shares: pfCtx.shares,
        buyPrice: pfCtx.buyPrice,
        currentValueEur: Number(pfCtx.currentValEur.toFixed(2)),
        investedEur: Number(pfCtx.investedEur.toFixed(2)),
        pnlEur: Number(pfCtx.pnlEur.toFixed(2)),
        pnlPct: Number(pfCtx.pnlPct.toFixed(2)),
        portfolioWeightPct: Number(pfCtx.weightPct.toFixed(1))
      } : null
    };

    const res = await mod.analyzeAssetWithAi(payload, ai);
    if (AiAccess.uid !== ai.uid) return;
    if (res && res.ok && res.data) {
      delete GeminiHybridState.assetErrors[cacheKey];
      GeminiHybridState.assets[cacheKey] = { ...res.data, sourceLabel: getOnlineAiSourceLabel(res) };
      if (verdictEl && res.data.verdict) verdictEl.textContent = `✦ ${res.data.verdict}`;
      if (riskEl && res.data.riskProfile) riskEl.textContent = res.data.riskProfile;
      if (narrativeEl && res.data.narrative) {
        const modeTag = maturity.isTooYoung
          ? 'Andamento da Quotazione'
          : (pfCtx.inPortfolio ? 'Gestione Posizione' : 'Valutazione Acquisto');
        narrativeEl.innerHTML = `<span class="ai-gemini-source-tag">✦ ${escapePortfolioHtml(getOnlineAiSourceLabel(res))} • ${modeTag}</span> ${escapePortfolioHtml(res.data.narrative)}`;
      }
      if (btn) btn.textContent = '✦ IA ONLINE ✓';
    } else {
      handleOnlineAiErrorCode(res?.code, ai);
      throw new Error(res?.error || 'IA online non disponibile');
    }
  } catch (err) {
    if (AiAccess.uid !== ai.uid) return;
    console.warn('[Hybrid AI] Fallback locale mantenuto:', err);
    GeminiHybridState.assetErrors[cacheKey] = err?.message || 'Errore sconosciuto';
    if (narrativeEl) {
      const prevErr = narrativeEl.querySelector('.port-ai-fallback-note');
      if (prevErr) prevErr.remove();
      const note = document.createElement('div');
      note.className = 'port-ai-fallback-note';
      note.textContent = `Fallback locale: ${GeminiHybridState.assetErrors[cacheKey]}`;
      narrativeEl.appendChild(note);
    }
    if (btn) {
      btn.textContent = '✦ Uso IA LOCAL';
      btn.title = GeminiHybridState.assetErrors[cacheKey];
      setTimeout(() => { if (btn) btn.textContent = '✦ IA ONLINE'; }, 3000);
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      if (AiAccess.uid !== ai.uid) btn.textContent = '✦ IA ONLINE';
    }
  }
}

function renderGeminiSuggestedAssetsGrid(recommendedAdditions) {
  if (!Array.isArray(recommendedAdditions) || recommendedAdditions.length === 0) return '';
  const activePf = getActivePortfolioObj();
  const totalBudget = activePf.budgetEur > 0 ? activePf.budgetEur : 2000;
  return `
    <div class="port-ai-suggestions-grid">
      ${recommendedAdditions.slice(0, 3).map(item => {
        const rawSym = String(item.symbol || '').trim();
        const { asset: inAppAsset, conflict: symConflict } = resolveSuggestionWatchlistAsset(item, rawSym);
        const symEsc = escapePortfolioHtml(rawSym);
        const nameEsc = escapePortfolioHtml(item.name || '');
        const typeEsc = escapePortfolioHtml(item.assetType || (inAppAsset ? inAppAsset.type.toUpperCase() : 'ASSET'));
        const reasonEsc = escapePortfolioHtml(item.reason || '');
        const allocPct = Number(item.suggestedAllocationPct);
        const allocEurRaw = Number(item.suggestedBudgetEur);
        const allocEur = (!isNaN(allocEurRaw) && allocEurRaw > 0)
          ? allocEurRaw
          : ((!isNaN(allocPct) && allocPct > 0) ? Math.round((allocPct / 100) * totalBudget) : null);
        const budgetPill = (!isNaN(allocPct) && allocPct > 0)
          ? `<div class="port-ai-budget-pill">💰 ${Math.round(allocPct)}%${allocEur != null ? ` • € ${Math.round(allocEur).toLocaleString('it-IT', { useGrouping: 'always' })}` : ''}</div>`
          : '';
        return `
          <div class="port-ai-suggestion-card ${inAppAsset ? 'is-clickable' : ''}" ${inAppAsset ? `data-suggest-symbol="${escapePortfolioHtml(inAppAsset.symbol)}" title="Clicca per aprire il grafico di ${escapePortfolioHtml(inAppAsset.symbol)}"` : ''}>
            <div class="port-ai-suggestion-top">
              <span class="port-ai-suggestion-sym">${symEsc}</span>
              <div style="display:flex;align-items:center;gap:4px;">
                <span class="port-ai-suggestion-type">${typeEsc}</span>
                ${inAppAsset
                  ? `<button type="button" class="port-ai-suggestion-add" data-add-symbol="${escapePortfolioHtml(inAppAsset.symbol)}" title="Aggiungi ${escapePortfolioHtml(inAppAsset.symbol)} al portafoglio">+</button>`
                  : (symConflict
                    ? `<button type="button" class="port-ai-suggestion-add" disabled title="Nella watchlist c'è già un altro strumento con il simbolo ${symEsc}">!</button>`
                    : (item.poolAsset ? `<button type="button" class="port-ai-suggestion-add" data-pool-symbol="${symEsc}" title="Aggiungi ${symEsc} alla watchlist e al portafoglio">+</button>` : ''))}
              </div>
            </div>
            <div class="port-ai-suggestion-name">${nameEsc}</div>
            ${budgetPill}
            <div class="port-ai-suggestion-reason">${reasonEsc}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Proposta di composizione locale (senza IA). Analizza un universo di strumenti
// liquidi e acquistabili da un risparmiatore italiano (azioni USA/Europa,
// ETF UCITS, ETF obbligazionari UCITS, crypto principali), sceglie i migliori 5
// per categoria in base al profilo del portafoglio e da quel pool costruisce
// la proposta. I certificati, che non hanno una fonte di mercato, vengono dalla watchlist.
// ---------------------------------------------------------------------------
const LocalPlanState = { key: null, data: null, loading: false, progress: null, error: null };

const MARKET_POOL_STORAGE_KEY = 'mp_market_pool_v1';
const MARKET_POOL_MAX_AGE_MS = 12 * 60 * 60 * 1000;
const MARKET_POOL_SIZE = 5;
const MARKET_POOL_RETRY_FAILED_MS = 30 * 60 * 1000; // uno strumento non scaricato si riprova dopo 30 minuti
const MARKET_POOL_MIN_BARS = 60;
const LOCAL_PLAN_POOL_MAX_WAIT_MS = 45000;
const GEMINI_POOL_MAX_WAIT_MS = 15000;

// Simboli in formato Yahoo; getCnbcSymbol li converte per CNBC (.MI -> -IT, .PA -> -FR, ...)
// @ranking-shared-start (usato anche da tools/rankings.mjs)
const MARKET_UNIVERSE = {
  stock: [
    { symbol: 'AAPL', name: 'Apple Inc.', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'META', name: 'Meta Platforms Inc.', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'AVGO', name: 'Broadcom Inc.', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'COST', name: 'Costco Wholesale Corporation', currency: 'USD', exchange: 'NASDAQ' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'V', name: 'Visa Inc.', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'MA', name: 'Mastercard Incorporated', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'LLY', name: 'Eli Lilly and Company', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'JNJ', name: 'Johnson & Johnson', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'UNH', name: 'UnitedHealth Group Incorporated', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'XOM', name: 'Exxon Mobil Corporation', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'PG', name: 'Procter & Gamble Company', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'KO', name: 'Coca-Cola Company', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'WMT', name: 'Walmart Inc.', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'HD', name: 'Home Depot Inc.', currency: 'USD', exchange: 'NYSE' },
    { symbol: 'ASML.AS', name: 'ASML Holding N.V.', currency: 'EUR', exchange: 'Euronext Amsterdam' },
    { symbol: 'SAP.DE', name: 'SAP SE', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SIE.DE', name: 'Siemens AG', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'ALV.DE', name: 'Allianz SE', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'MC.PA', name: 'LVMH Moët Hennessy Louis Vuitton', currency: 'EUR', exchange: 'Euronext Paris' },
    { symbol: 'TTE.PA', name: 'TotalEnergies SE', currency: 'EUR', exchange: 'Euronext Paris' },
    { symbol: 'SU.PA', name: 'Schneider Electric SE', currency: 'EUR', exchange: 'Euronext Paris' },
    { symbol: 'AIR.PA', name: 'Airbus SE', currency: 'EUR', exchange: 'Euronext Paris' },
    { symbol: 'ENI.MI', name: 'Eni S.p.A.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'ISP.MI', name: 'Intesa Sanpaolo S.p.A.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'UCG.MI', name: 'UniCredit S.p.A.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'ENEL.MI', name: 'Enel S.p.A.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'RACE.MI', name: 'Ferrari N.V.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'G.MI', name: 'Assicurazioni Generali S.p.A.', currency: 'EUR', exchange: 'Borsa Italiana' },
    { symbol: 'NESN.SW', name: 'Nestlé S.A.', currency: 'CHF', exchange: 'SIX Swiss Exchange' },
    { symbol: 'NOVN.SW', name: 'Novartis AG', currency: 'CHF', exchange: 'SIX Swiss Exchange' },
    { symbol: 'SAN.MC', name: 'Banco Santander S.A.', currency: 'EUR', exchange: 'Bolsa de Madrid' },
    { symbol: 'IBE.MC', name: 'Iberdrola S.A.', currency: 'EUR', exchange: 'Bolsa de Madrid' }
  ],
  etf: [
    { symbol: 'VWCE.DE', name: 'Vanguard FTSE All-World UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNL.DE', name: 'iShares Core MSCI World UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SXR8.DE', name: 'iShares Core S&P 500 UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IS3N.DE', name: 'iShares Core MSCI EM IMI UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SXRV.DE', name: 'iShares NASDAQ 100 UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EQQQ.DE', name: 'Invesco EQQQ NASDAQ-100 UCITS ETF', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XDWT.DE', name: 'Xtrackers MSCI World Information Technology UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IUSN.DE', name: 'iShares MSCI World Small Cap UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'ZPRV.DE', name: 'SPDR MSCI USA Small Cap Value Weighted UCITS ETF', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'MEUD.PA', name: 'Amundi Core Stoxx Europe 600 UCITS ETF Acc', currency: 'EUR', exchange: 'Euronext Paris' },
    { symbol: '4GLD.DE', name: 'Xetra-Gold (ETC sull\'oro fisico)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XDWD.DE', name: 'Xtrackers MSCI World UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IUSQ.DE', name: 'iShares MSCI ACWI UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNK.DE', name: 'iShares Core MSCI Europe UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EXSA.DE', name: 'iShares STOXX Europe 600 UCITS ETF (DE)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SXR7.DE', name: 'iShares Core MSCI EMU UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EXS1.DE', name: 'iShares Core DAX UCITS ETF (DE)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'QDVE.DE', name: 'iShares S&P 500 Information Technology Sector UCITS ETF', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XDWH.DE', name: 'Xtrackers MSCI World Health Care UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XDEM.DE', name: 'Xtrackers MSCI World Momentum UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IQQH.DE', name: 'iShares Global Clean Energy Transition UCITS ETF', currency: 'EUR', exchange: 'XETRA' }
  ],
  bond: [
    { symbol: 'XGLE.DE', name: 'Xtrackers Eurozone Government Bond UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'VGEA.DE', name: 'Vanguard EUR Eurozone Government Bond UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNH.DE', name: 'iShares Core € Govt Bond UCITS ETF (Dist)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SXRP.DE', name: 'iShares € Govt Bond 3-7yr UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUN5.DE', name: 'iShares Core € Corp Bond UCITS ETF (Dist)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNS.DE', name: 'iShares € Corp Bond ex-Financials 1-5yr ESG SRI UCITS ETF', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNA.DE', name: 'iShares Core Global Aggregate Bond UCITS ETF EUR Hedged (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XG7S.DE', name: 'Xtrackers Global Government Bond UCITS ETF 5C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IBB1.DE', name: 'iShares $ Treasury Bond 7-10yr UCITS ETF EUR Hedged', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XEON.DE', name: 'Xtrackers EUR Overnight Rate Swap UCITS ETF 1C (monetario)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'DBXP.DE', name: 'Xtrackers Eurozone Government Bond 1-3 UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'SXRQ.DE', name: 'iShares € Govt Bond 7-10yr UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'IBCI.DE', name: 'iShares € Inflation Linked Govt Bond UCITS ETF (Acc)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'EUNW.DE', name: 'iShares € High Yield Corp Bond UCITS ETF (Dist)', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'XHYA.DE', name: 'Xtrackers EUR High Yield Corporate Bond UCITS ETF 1C', currency: 'EUR', exchange: 'XETRA' },
    { symbol: 'VUCP.DE', name: 'Vanguard USD Corporate Bond UCITS ETF', currency: 'EUR', exchange: 'XETRA' }
  ],
  crypto: [
    { symbol: 'BTC', name: 'Bitcoin (USDT)' },
    { symbol: 'ETH', name: 'Ethereum (USDT)' },
    { symbol: 'SOL', name: 'Solana (USDT)' },
    { symbol: 'BNB', name: 'BNB (USDT)' },
    { symbol: 'XRP', name: 'Ripple (USDT)' },
    { symbol: 'ADA', name: 'Cardano (USDT)' },
    { symbol: 'DOGE', name: 'Dogecoin (USDT)' },
    { symbol: 'TRX', name: 'TRON (USDT)' },
    { symbol: 'AVAX', name: 'Avalanche (USDT)' },
    { symbol: 'LINK', name: 'Chainlink (USDT)' },
    { symbol: 'DOT', name: 'Polkadot (USDT)' },
    { symbol: 'LTC', name: 'Litecoin (USDT)' },
    { symbol: 'SUI', name: 'Sui (USDT)' },
    { symbol: 'TON', name: 'Toncoin (USDT)' },
    { symbol: 'NEAR', name: 'NEAR Protocol (USDT)' },
    { symbol: 'XLM', name: 'Stellar (USDT)' },
    { symbol: 'BCH', name: 'Bitcoin Cash (USDT)' },
    { symbol: 'HBAR', name: 'Hedera (USDT)' },
    { symbol: 'UNI', name: 'Uniswap (USDT)' },
    { symbol: 'ATOM', name: 'Cosmos (USDT)' }
  ]
};
// @ranking-shared-end

const LOCAL_PLAN_TYPE_BY_COMPOSITION = {
  azionario: ['stock'],
  etf: ['etf'],
  obbligazioni: ['bond'],
  certificati: ['certificate'],
  crypto: ['crypto']
};
const LOCAL_PLAN_SPLITS = {
  conservativo: [50, 30, 20],
  bilanciato: [60, 25, 15],
  aggressivo: [40, 35, 25]
};
// Nel pool la categoria "bond" contiene solo ETF obbligazionari
const LOCAL_PLAN_TYPE_LABELS = { stock: 'Azione', etf: 'ETF', bond: 'ETF obbligazionario', certificate: 'Certificato', crypto: 'Crypto' };
const LOCAL_PLAN_CATEGORY_LABELS = { stock: 'Azioni', etf: 'ETF', bond: 'Obbligazioni (ETF)', certificate: 'Certificati (watchlist)', crypto: 'Crypto' };

// @ranking-shared-start (usato anche da tools/rankings.mjs)
function clampScore(v) {
  return Math.max(0, Math.min(100, v));
}
// @ranking-shared-end

function formatPlanPct(v, signed = false) {
  const digits = Math.abs(v) < 10 ? 1 : 0;
  const rounded = Number(v.toFixed(digits));
  const s = Math.abs(rounded).toLocaleString('it-IT', { useGrouping: 'always', maximumFractionDigits: digits });
  if (!signed) return `${s}%`;
  return `${rounded > 0 ? '+' : (rounded < 0 ? '−' : '')}${s}%`;
}

// Colore coerente con il valore mostrato: un -0,04% arrotondato a 0% resta neutro
function planPctClass(v) {
  const shown = formatPlanPct(v, true);
  return shown.startsWith('+') ? 'up' : (shown.startsWith('−') ? 'down' : '');
}

// Categorie da analizzare per un profilo. In Misto dipendono dal rischio:
// Conservativo senza crypto, Aggressivo senza obbligazioni.
const LOCAL_PLAN_MIXED_CATEGORIES = {
  conservativo: ['bond', 'etf', 'stock'],
  bilanciato: ['etf', 'bond', 'stock', 'crypto'],
  aggressivo: ['etf', 'stock', 'crypto']
};
// Tipo del nucleo in un portafoglio Misto (null = il migliore in assoluto)
const LOCAL_PLAN_MIXED_CORE_TYPE = { conservativo: 'bond', bilanciato: 'etf', aggressivo: null };
// Una categoria diversa entra nella proposta solo se il suo punteggio non è troppo sotto il migliore
const LOCAL_PLAN_DIVERSITY_MAX_GAP = 20;

function getLocalPlanCategories(activePf) {
  const comp = String(activePf.composition || 'misto').toLowerCase();
  if (LOCAL_PLAN_TYPE_BY_COMPOSITION[comp]) return LOCAL_PLAN_TYPE_BY_COMPOSITION[comp];
  return LOCAL_PLAN_MIXED_CATEGORIES[normalizePortfolioRiskKey(activePf.riskProfile)];
}

function buildMarketUniverseAsset(type, item) {
  if (type === 'crypto') {
    return { symbol: item.symbol, name: item.name, type, exchange: 'Binance / Global', currency: 'USD' };
  }
  return { ...item, type };
}

function loadMarketPoolCache() {
  try {
    const raw = localStorage.getItem(MARKET_POOL_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

// Unisce alla cache salvata solo le voci più recenti: due analisi in parallelo non si sovrascrivono
function saveMarketPoolCache(cache) {
  const latest = loadMarketPoolCache();
  const stamp = it => (it ? (it.ts || it.failedAt || 0) : 0);
  Object.entries(cache).forEach(([type, entry]) => {
    if (!entry || typeof entry !== 'object') return;
    const target = latest[type] && typeof latest[type] === 'object' ? latest[type] : (latest[type] = { items: {} });
    if (!target.items) target.items = {};
    Object.entries(entry.items || {}).forEach(([sym, it]) => {
      const cur = target.items[sym];
      // Un fallimento non cancella dati validi ancora presenti
      if (cur && cur.lastClose != null && it.lastClose == null) return;
      if (!cur || stamp(it) >= stamp(cur)) target.items[sym] = it;
    });
  });
  try {
    localStorage.setItem(MARKET_POOL_STORAGE_KEY, JSON.stringify(latest));
  } catch (e) {
    console.warn('[Proposta locale] Cache del pool non salvata:', e);
  }
}

// Download fallito: i dati precedenti restano (scaduti, quindi esclusi dal pool) ma il tentativo è
// registrato, così chi controlla se l'analisi è finita non aspetta uno strumento che non risponde
function markMarketPoolItemFailed(items, symbol) {
  const cur = items[symbol];
  items[symbol] = cur && cur.lastClose != null ? { ...cur, failedAt: Date.now() } : { failedAt: Date.now() };
}

// Storico giornaliero di un asset dell'universo, tenuto solo in memoria (non entra nella cache della watchlist)
async function fetchMarketUniverseBars(asset) {
  if (asset.type === 'crypto') {
    // Stessa attesa delle quotazioni live se Binance ha chiesto di rallentare
    if (binanceBackoffUntil > Date.now()) throw new Error('Binance: attesa per limite di richieste');
    const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=${asset.symbol}USDT&interval=1d&limit=400`, { signal: AbortSignal.timeout(8000) });
    if (noteBinanceRateLimit(res)) throw new Error('Binance: limite di richieste');
    if (!res.ok) return null;
    const raw = await res.json();
    if (!Array.isArray(raw)) return null;
    return raw.map(k => ({ time: new Date(k[0]), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] }));
  }
  const probe = { ...asset, price: null };
  const cnbc = await fetchCnbcBarsDirect(probe, '1D', false, null, { readOnly: true });
  if (cnbc && cnbc.length >= MARKET_POOL_MIN_BARS) return cnbc;
  const data = await fetchYahooChartRaw(probe, '2y', '1d', false);
  const { parsed } = parseYahooBarsFromResponse(data);
  return parsed.length > 0 ? parsed : null;
}

// @ranking-shared-start (usato anche da tools/rankings.mjs)
function pickPlanMetrics(m) {
  const keys = ['annVolPct', 'maxDrawdownPct', 'sortino', 'ret1YPct', 'momentum12_1Pct', 'priceVsSma200Pct'];
  const out = {};
  keys.forEach(k => { out[k] = Number.isFinite(m[k]) ? Number(m[k].toFixed(3)) : null; });
  return out;
}
// @ranking-shared-end

// Scarica e misura l'universo delle categorie richieste. La cache vale per singolo strumento
// (12 ore se scaricato, 30 minuti se fallito), così un disservizio parziale non blocca la categoria.
// Con maxWaitMs si smette di aspettare dopo quel tempo e si usano i dati già pronti; i download in
// corso completano in background e aggiornano la cache. Con freshSince i dati scaricati prima di
// quell'istante si riscaricano anche se hanno meno di 12 ore.
async function ensureMarketPoolMetrics(categories, onProgress, opts = {}) {
  const cache = loadMarketPoolCache();
  const now = Date.now();
  const perCategory = [];
  categories.forEach(type => {
    if (!MARKET_UNIVERSE[type]) return;
    const list = [];
    const retry = [];
    perCategory.push(list);
    if (!cache[type] || typeof cache[type] !== 'object') cache[type] = { items: {} };
    const items = cache[type].items || (cache[type].items = {});
    MARKET_UNIVERSE[type].forEach(item => {
      const it = items[item.symbol];
      const ts = it ? (it.ts ?? cache[type].ts ?? 0) : 0;
      // Fallito da poco: si aspetta 30 minuti anche se restano dati scaduti di un download precedente
      const since = opts.freshSince || 0;
      const fresh = it && ((it.lastClose != null && now - ts < MARKET_POOL_MAX_AGE_MS && ts >= since)
        || (now - (it.failedAt || 0) < MARKET_POOL_RETRY_FAILED_MS && (it.failedAt || 0) >= since));
      if (!fresh) (it && it.failedAt ? retry : list).push(buildMarketUniverseAsset(type, item));
    });
    // Prima gli strumenti mai provati, poi quelli falliti: chi non risponde non consuma il tempo degli altri
    list.push(...retry);
  });
  // Coda alternata tra le categorie: se scade il tempo massimo, ogni categoria ha già qualche strumento
  const todo = [];
  for (let i = 0; perCategory.some(l => i < l.length); i++) {
    perCategory.forEach(l => { if (i < l.length) todo.push(l[i]); });
  }
  let done = 0;
  let stopped = false;
  onProgress(done, todo.length);
  const queue = [...todo];
  const worker = async () => {
    while (queue.length > 0 && !stopped) {
      const asset = queue.shift();
      const items = cache[asset.type].items;
      try {
        const bars = await fetchMarketUniverseBars(asset);
        if (Array.isArray(bars) && bars.length >= MARKET_POOL_MIN_BARS) {
          const m = computeAdvancedAssetMetrics(bars, { isCrypto: asset.type === 'crypto' });
          items[asset.symbol] = { ...pickPlanMetrics(m), lastClose: bars[bars.length - 1].close, ts: Date.now() };
        } else {
          markMarketPoolItemFailed(items, asset.symbol);
        }
      } catch (e) {
        console.warn('[Proposta locale] Storico non disponibile per', asset.symbol, e);
        markMarketPoolItemFailed(items, asset.symbol);
      }
      done++;
      if (!stopped) onProgress(done, todo.length);
    }
  };
  const all = Promise.all([worker(), worker(), worker(), worker()]);
  if (opts.maxWaitMs > 0 && todo.length > 0) {
    const timedOut = await Promise.race([
      all.then(() => false),
      new Promise(resolve => setTimeout(() => resolve(true), opts.maxWaitMs))
    ]);
    if (timedOut) {
      stopped = true;
      console.warn(`[Proposta locale] Dati di mercato incompleti dopo ${opts.maxWaitMs / 1000}s: uso quelli già pronti`);
      all.then(() => saveMarketPoolCache(cache));
    }
  } else {
    await all;
  }
  saveMarketPoolCache(cache);
  return cache;
}

// @ranking-shared-start (usato anche da tools/rankings.mjs)
function scorePlanMetrics(m, type, risk, horizon) {
  const ret = m ? (m.ret1YPct != null ? m.ret1YPct : m.momentum12_1Pct) : null;
  if (!m || (m.annVolPct == null && ret == null)) return { score: null, ret: null };
  const parts = {
    vol: m.annVolPct != null ? clampScore(100 - m.annVolPct * 2) : null,
    dd: m.maxDrawdownPct != null ? clampScore(100 - m.maxDrawdownPct * 2.5) : null,
    sortino: m.sortino != null ? clampScore(50 + m.sortino * 25) : null,
    ret: ret != null ? clampScore(50 + ret) : null,
    trend: m.priceVsSma200Pct != null ? (m.priceVsSma200Pct > 0 ? 65 : 35) : null
  };
  const weights = {
    conservativo: { vol: 0.35, dd: 0.35, sortino: 0.2, ret: 0.05, trend: 0.05 },
    bilanciato: { vol: 0.15, dd: 0.15, sortino: 0.35, ret: 0.2, trend: 0.15 },
    aggressivo: { vol: 0, dd: 0.05, sortino: 0.25, ret: 0.45, trend: 0.25 }
  }[risk];
  let score = combineAiSubScores(Object.keys(parts).map(k => ({ score: parts[k], weight: weights[k] })));
  // Orizzonte breve: meno spazio agli asset molto volatili
  if (m.annVolPct != null && m.annVolPct > 35) {
    if (horizon === '3 MESI') score -= 15;
    else if (horizon === '6 MESI') score -= 7;
  }
  return { score, ret };
}
// @ranking-shared-end

// Solo dati scaricati da meno di 12 ore entrano nel pool (prezzi e metriche vecchie non vanno proposte)
function isMarketPoolItemFresh(it, categoryTs) {
  if (!it || it.lastClose == null) return false;
  return Date.now() - (it.ts ?? categoryTs ?? 0) < MARKET_POOL_MAX_AGE_MS;
}

// Strumento già posseduto: per simbolo o perché corrisponde a una posizione con un altro simbolo (VWCE e VWCE.DE)
function isPoolAssetExcluded(asset, excludeSymbols) {
  if (excludeSymbols.has(String(asset.symbol).toUpperCase())) return true;
  const match = findWatchlistMatchForPoolAsset(asset).asset;
  return Boolean(match && excludeSymbols.has(String(match.symbol).toUpperCase()));
}

// Pool: i migliori 5 per categoria secondo il profilo di rischio e l'orizzonte
function buildMarketPool(activePf, cache, excludeSymbols = null) {
  const risk = normalizePortfolioRiskKey(activePf.riskProfile);
  const horizon = activePf.horizon || '>12 MESI';
  const pool = {};
  getLocalPlanCategories(activePf).forEach(type => {
    let entries = [];
    if (type === 'certificate') {
      entries = (AppState.assets || []).filter(a => a.type === 'certificate').map(a => {
        const series = getDailySeriesForAsset(a);
        const m = series.length >= 60 ? pickPlanMetrics(computeAdvancedAssetMetrics(series)) : null;
        return { asset: a, metrics: m };
      });
    } else {
      const items = (cache[type] && cache[type].items) || {};
      entries = (MARKET_UNIVERSE[type] || [])
        .filter(item => isMarketPoolItemFresh(items[item.symbol], cache[type].ts))
        .map(item => ({ asset: buildMarketUniverseAsset(type, item), metrics: items[item.symbol] }));
    }
    pool[type] = entries
      .filter(e => !excludeSymbols || !isPoolAssetExcluded(e.asset, excludeSymbols))
      .map(e => ({ ...e, ...scorePlanMetrics(e.metrics, type, risk, horizon) }))
      .filter(e => e.score != null || type === 'certificate')
      .sort((a, b) => (b.score ?? -1) - (a.score ?? -1))
      .slice(0, MARKET_POOL_SIZE);
  });
  return pool;
}

function buildLocalPlanReason(item, risk, isCore) {
  const m = item.metrics;
  const prefix = isCore ? 'Nucleo del portafoglio. ' : '';
  if (!m) return `${prefix}Storico non disponibile: scelto per tipo di asset.`;
  const bits = [];
  if (risk === 'conservativo') {
    if (m.annVolPct != null) bits.push(`volatilità ${formatPlanPct(m.annVolPct)}`);
    if (m.maxDrawdownPct != null) bits.push(`ribasso massimo ${formatPlanPct(-m.maxDrawdownPct, true)}`);
  } else {
    if (item.ret != null) bits.push(`rendimento 1 anno ${formatPlanPct(item.ret, true)}`);
    if (risk === 'aggressivo' && m.priceVsSma200Pct != null) bits.push(m.priceVsSma200Pct > 0 ? 'sopra la media a 200 sedute' : 'sotto la media a 200 sedute');
    else if (m.annVolPct != null) bits.push(`volatilità ${formatPlanPct(m.annVolPct)}`);
  }
  if (bits.length === 0) return `${prefix}Dati storici parziali.`;
  const text = bits.join(', ');
  return `${prefix}${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

function buildLocalPortfolioPlan(activePf, pool) {
  const risk = normalizePortfolioRiskKey(activePf.riskProfile);
  const horizon = activePf.horizon || '>12 MESI';
  const comp = String(activePf.composition || 'misto').toLowerCase();
  const isMixed = !LOCAL_PLAN_TYPE_BY_COMPOSITION[comp];
  const budget = activePf.budgetEur > 0 ? activePf.budgetEur : 2000;
  const ranked = Object.values(pool).flat().sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  if (ranked.length === 0) return null;

  // Nucleo: in Misto un ETF obbligazionario (Conservativo) o un ETF azionario (Bilanciato)
  let core = ranked[0];
  const coreType = isMixed ? LOCAL_PLAN_MIXED_CORE_TYPE[risk] : null;
  if (coreType) core = ranked.find(s => s.asset.type === coreType) || core;
  const picks = [core];
  // In Misto si diversifica per categoria, altrimenti per comparto
  const groupOf = s => (isMixed ? s.asset.type : getAssetCompartmentInfo(s.asset).sector);
  const rest = ranked.filter(s => s !== core);
  const bestScore = ranked[0].score ?? 0;
  for (const s of rest) {
    if (picks.length >= 3) break;
    if (s.score != null && s.score < bestScore - LOCAL_PLAN_DIVERSITY_MAX_GAP) continue;
    if (!picks.some(p => groupOf(p) === groupOf(s))) picks.push(s);
  }
  for (const s of rest) {
    if (picks.length >= 3) break;
    if (!picks.includes(s)) picks.push(s);
  }

  const split = LOCAL_PLAN_SPLITS[risk].slice(0, picks.length);
  const splitSum = split.reduce((a, b) => a + b, 0);
  const pcts = split.map(p => Math.round((p / splitSum) * 100));
  pcts[0] += 100 - pcts.reduce((a, b) => a + b, 0);

  const recommendedAdditions = picks.map((s, i) => ({
    symbol: s.asset.symbol,
    name: s.asset.name,
    assetType: LOCAL_PLAN_TYPE_LABELS[s.asset.type] || String(s.asset.type || 'Asset'),
    suggestedAllocationPct: pcts[i],
    suggestedBudgetEur: Math.round((pcts[i] / 100) * budget),
    reason: buildLocalPlanReason(s, risk, i === 0),
    poolAsset: { ...s.asset, lastClose: s.metrics?.lastClose ?? null }
  }));

  const compLabel = formatPortfolioCompositionLabel(comp);
  const poolCount = ranked.length;
  const summary = `Per un portafoglio ${compLabel} con profilo ${formatPortfolioRiskLabel(risk)} e orizzonte ${horizon}: `
    + `${pcts[0]}% sul nucleo (${picks[0].asset.symbol})`
    + (picks.length > 1 ? `, il resto su ${picks.length - 1} asset di supporto` : '')
    + `, scelti tra i ${poolCount} migliori del mercato per il tuo profilo.`;

  const tip = horizon === '3 MESI' || risk === 'conservativo'
    ? 'Entra in 2-3 tranche nell\'arco di qualche settimana e fissa subito uno stop per ogni posizione.'
    : (risk === 'aggressivo'
        ? 'Entra prima sul nucleo, poi aggiungi gli altri asset nelle correzioni, con stop definiti.'
        : 'Investi il nucleo subito e gli altri asset in 2-3 tranche mensili.');

  const poolSummary = Object.entries(pool).map(([type, list]) => ({
    label: LOCAL_PLAN_CATEGORY_LABELS[type] || type,
    items: list.map(e => ({ symbol: e.asset.symbol, name: e.asset.name, ret: e.ret }))
  }));

  return { sectorSummary: summary, actionableTip: tip, recommendedAdditions, pool: poolSummary };
}

async function runLocalPortfolioPlan() {
  if (LocalPlanState.loading) return;
  const activePf = getActivePortfolioObj();
  const key = getPortfolioCacheKey([], 0);
  Object.assign(LocalPlanState, { key, data: null, loading: true, progress: null, error: null });
  renderPortfolioAiAnalysisSection();
  try {
    const categories = getLocalPlanCategories(activePf);
    const cache = await ensureMarketPoolMetrics(categories, (done, total) => {
      LocalPlanState.progress = total > 0 ? { done, total } : null;
      renderPortfolioAiAnalysisSection();
    }, { maxWaitMs: LOCAL_PLAN_POOL_MAX_WAIT_MS });
    const pool = buildMarketPool(activePf, cache);
    const data = buildLocalPortfolioPlan(activePf, pool);
    if (!data) {
      throw new Error(categories.includes('certificate')
        ? 'Nessun certificato nella watchlist: aggiungine qualcuno per ottenere una proposta.'
        : 'Dati di mercato non raggiungibili in questo momento: riprova tra qualche minuto.');
    }
    Object.assign(LocalPlanState, { key, data, loading: false, progress: null, error: null });
  } catch (err) {
    console.warn('[Proposta locale] Errore:', err);
    Object.assign(LocalPlanState, { key, data: null, loading: false, progress: null, error: err?.message || 'Errore nel calcolo della proposta' });
  }
  renderPortfolioAiAnalysisSection();
}

// Pool di mercato del portafoglio come elenco piatto (scarica i dati se la cache è scaduta)
async function getMarketPoolEntries(activePf, opts = {}) {
  const cache = await ensureMarketPoolMetrics(getLocalPlanCategories(activePf), () => {}, { maxWaitMs: opts.maxWaitMs });
  return Object.values(buildMarketPool(activePf, cache, opts.excludeSymbols)).flat();
}

// Collega ai suggerimenti (anche di Gemini) i dati del pool, per poterli aggiungere alla watchlist con +
function attachPoolAssetsToSuggestions(suggestions, poolEntries) {
  if (!Array.isArray(suggestions) || !Array.isArray(poolEntries)) return;
  suggestions.forEach(item => {
    const sym = String(item?.symbol || '').trim().toUpperCase();
    const entry = poolEntries.find(e => e.asset.symbol.toUpperCase() === sym);
    if (entry && !item.poolAsset) item.poolAsset = { ...entry.asset, lastClose: entry.metrics?.lastClose ?? null };
  });
}

function findSuggestionBySymbol(sym) {
  const norm = v => String(v || '').trim().toUpperCase();
  const lists = [LocalPlanState.data?.recommendedAdditions, GeminiHybridState.portfolio.data?.recommendedAdditions];
  for (const list of lists) {
    const found = (list || []).find(r => norm(r.symbol) === norm(sym));
    if (found) return found;
  }
  return null;
}

function bindMarketPoolAddButtons(portBox) {
  portBox.querySelectorAll('.port-ai-suggestion-add[data-pool-symbol]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = findSuggestionBySymbol(btn.getAttribute('data-pool-symbol'));
      const added = item ? addMarketPoolAssetToWatchlist(item.poolAsset) : null;
      if (added) openPortfolioModal(added);
    });
  });
}

// Aggiunge alla watchlist un asset proposto dal pool di mercato (se non c'è già) e restituisce il simbolo
// Famiglia di uno strumento per i confronti con il pool: la categoria "bond" del pool contiene ETF,
// quindi ETF e obbligazioni si confrontano tra loro. I certificati non corrispondono mai al pool.
function getPoolMatchFamily(type) {
  if (type === 'etf' || type === 'bond') return 'fund';
  return type || '';
}

// Le crypto del pool sono misurate sulla coppia USDT; in watchlist una crypto può usare un'altra coppia (BTCEUR)
function getCryptoTradingPair(asset) {
  return String(asset.marketSymbol || `${asset.symbol}USDT`).toUpperCase();
}

// Asset della watchlist che corrisponde a uno strumento del pool. Prima per simbolo: con uno strumento
// diverso (un'azione con il ticker di una crypto come SUI o BCH, un certificato, una crypto su un'altra
// coppia) si segnala il conflitto invece di aprire l'altro strumento. Poi per simbolo di mercato, solo
// tra strumenti dello stesso tipo (VWCE in watchlist e VWCE.DE nel pool sono lo stesso ETF).
function findWatchlistMatchForPoolAsset(poolAsset) {
  const sym = String(poolAsset?.symbol || '').toUpperCase();
  const family = getPoolMatchFamily(poolAsset?.type);
  const assets = AppState.assets || [];
  const existing = assets.find(a => String(a.symbol).toUpperCase() === sym);
  if (existing) {
    // Stesso ticker ma altro mercato (V con marketSymbol V-CA non è Visa a New York)
    let conflict = getPoolMatchFamily(existing.type) !== family;
    if (!conflict) {
      conflict = family === 'crypto'
        ? getCryptoTradingPair(existing) !== getCryptoTradingPair(poolAsset)
        : getYahooSymbol(existing) !== getYahooSymbol(poolAsset);
    }
    return { asset: conflict ? null : existing, conflict };
  }
  if (poolAsset && family !== 'crypto') {
    const marketSym = getYahooSymbol(poolAsset);
    const same = marketSym
      ? assets.find(a => getPoolMatchFamily(a.type) === family && getYahooSymbol(a) === marketSym)
      : null;
    if (same) return { asset: same, conflict: false };
  }
  return { asset: null, conflict: false };
}

// Corrispondenza in watchlist per un suggerimento della proposta (con i dati del pool, se presenti)
function resolveSuggestionWatchlistAsset(item, rawSym) {
  if (item && item.poolAsset) return findWatchlistMatchForPoolAsset(item.poolAsset);
  const sym = String(rawSym || '').toUpperCase();
  return { asset: (AppState.assets || []).find(a => String(a.symbol).toUpperCase() === sym) || null, conflict: false };
}

function addMarketPoolAssetToWatchlist(poolAsset, opts = {}) {
  if (!poolAsset || !poolAsset.symbol) return null;
  const match = findWatchlistMatchForPoolAsset(poolAsset);
  if (match.conflict) return null;
  if (match.asset) return match.asset.symbol;
  const newAsset = {
    symbol: poolAsset.symbol,
    name: poolAsset.name,
    // La categoria "bond" del pool contiene ETF: come "bond" riceverebbero i consigli dei singoli titoli
    // (prezzo rispetto alla pari, scadenza). Il comparto obbligazionario resta riconosciuto dal nome.
    type: poolAsset.type === 'bond' ? 'etf' : poolAsset.type,
    exchange: poolAsset.exchange || '',
    currency: poolAsset.currency || 'EUR',
    price: Number.isFinite(poolAsset.lastClose) ? poolAsset.lastClose : null,
    change: null,
    high: null,
    low: null,
    volume: null,
    favorite: opts.favorite !== false
  };
  if (poolAsset.marketSymbol) newAsset.marketSymbol = poolAsset.marketSymbol;
  AppState.assets.unshift(newAsset);
  saveAssetsToStorage();
  renderAssetList();
  return newAsset.symbol;
}

// ---------------------------------------------------------------------------
// Migliori 10 del giorno nelle schede Azioni, ETF, Obbligazioni e Crypto.
// La classifica arriva già pronta da un file calcolato ogni notte su GitHub Actions
// (tools/rankings.mjs, oltre mille strumenti). Se il file manca o è vecchio si calcola
// qui, sui soli strumenti di MARKET_UNIVERSE. Il punteggio è sempre quello del profilo
// Bilanciato della proposta (rendimento corretto per il rischio, trend, volatilità,
// ribasso massimo). Resta sul dispositivo: non entra in Firestore né nel backup.
// ---------------------------------------------------------------------------
const TOP_PICKS_STORAGE_KEY = 'mp_top_picks_v2';
const TOP_PICKS_COLLAPSED_KEY = 'mp_top_picks_collapsed';
const TOP_PICKS_SIZE = 10;
const TOP_PICKS_TYPES = ['stock', 'etf', 'bond', 'crypto'];
const TOP_PICKS_MAX_WAIT_MS = 60000;
const TOP_PICKS_STARTUP_DELAY_MS = 500;
const TOP_PICKS_LOCAL_SCAN_DELAY_MS = 5000; // dall'apertura della pagina
// Branch dati "classifiche": un solo file, riscritto ogni notte da .github/workflows/classifiche.yml
const TOP_PICKS_REMOTE_URL = 'https://raw.githubusercontent.com/francescofidanza-kekkentre/MarketPlusFID/classifiche/classifiche.json';
const TOP_PICKS_REMOTE_MAX_AGE_MS = 40 * 60 * 60 * 1000; // una notte saltata: oltre, si calcola sul dispositivo
const TOP_PICKS_REMOTE_CURRENCIES = ['EUR', 'USD', 'CHF'];
const TOP_PICKS_LABELS = { stock: 'azioni', etf: 'ETF', bond: 'ETF obbligazionari', crypto: 'crypto' };
const TopPicksState = { data: null, loading: false, progress: null, failedTypes: new Set(), cooldownDay: null, cooldownUntil: 0, retryTimer: null, collapsed: null };

// Giorno locale (non UTC): la lista cambia a mezzanotte dell'utente
function getTopPicksDayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTopPicksData() {
  if (TopPicksState.data) return TopPicksState.data;
  let parsed = null;
  try {
    parsed = JSON.parse(localStorage.getItem(TOP_PICKS_STORAGE_KEY) || 'null');
  } catch (e) {}
  TopPicksState.data = parsed && typeof parsed === 'object' && parsed.lists && typeof parsed.lists === 'object'
    ? parsed
    : { lists: {} };
  return TopPicksState.data;
}

function saveTopPicksData(data) {
  TopPicksState.data = data;
  try {
    localStorage.setItem(TOP_PICKS_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('[Migliori 10] Lista non salvata:', e);
  }
}

// Una lista è completa se è di oggi, viene da un'analisi di tutto l'universo della categoria
// e ha 10 titoli (o tutto l'universo, se più piccolo)
function isTopPicksListComplete(list, type, day) {
  if (!list || list.day !== day || !Array.isArray(list.items) || list.complete !== true) return false;
  return list.items.length >= Math.min(TOP_PICKS_SIZE, (MARKET_UNIVERSE[type] || []).length);
}

// Quota minima di strumenti con dati validi perché la classifica del giorno sia definitiva
const TOP_PICKS_MIN_COVERAGE = 0.8;

// true se ogni strumento della categoria è stato esaminato in questo giro (scaricato oppure fallito
// da poco) e almeno l'80% ha dati validi. Un'analisi interrotta dal tempo massimo o molti errori
// (per esempio un limite di richieste) fanno riprovare; uno strumento sempre in errore no.
function isTopPicksScanFinished(type, cache) {
  const entry = cache[type] || {};
  const items = entry.items || {};
  const now = Date.now();
  const universe = MARKET_UNIVERSE[type] || [];
  let ok = 0;
  const allSeen = universe.every(item => {
    const it = items[item.symbol];
    if (isTopPicksItemFresh(it, entry)) {
      ok++;
      return true;
    }
    // Conta solo un errore di oggi: uno di ieri sera non dice nulla sulla classifica di oggi
    return Boolean(it && it.failedAt && now - it.failedAt < MARKET_POOL_RETRY_FAILED_MS && it.failedAt >= getTopPicksDayStart());
  });
  return allSeen && ok >= Math.ceil(universe.length * TOP_PICKS_MIN_COVERAGE);
}

// Mezzanotte locale (più un minuto): l'app rimasta aperta passa alla classifica del nuovo giorno
function msUntilNextTopPicksDay(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 1, 0);
  return Math.max(60000, next - now);
}

// Inizio del giorno locale: la classifica di oggi usa solo dati scaricati oggi
function getTopPicksDayStart(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function isTopPicksItemFresh(it, entry) {
  return isMarketPoolItemFresh(it, entry.ts) && (it.ts ?? entry.ts ?? 0) >= getTopPicksDayStart();
}

function buildTopPicksList(type, cache) {
  const entry = cache[type] || {};
  const items = entry.items || {};
  const scored = (MARKET_UNIVERSE[type] || [])
    .filter(item => isTopPicksItemFresh(items[item.symbol], entry))
    .map(item => {
      const m = items[item.symbol];
      const { score, ret } = scorePlanMetrics(m, type, 'bilanciato', '>12 MESI');
      return {
        ...buildMarketUniverseAsset(type, item),
        score,
        ret,
        annVolPct: m.annVolPct,
        priceVsSma200Pct: m.priceVsSma200Pct,
        lastClose: m.lastClose
      };
    })
    .filter(e => e.score != null)
    .sort((a, b) => (b.score - a.score) || ((b.ret ?? -Infinity) - (a.ret ?? -Infinity)));
  return {
    analyzed: scored.length,
    items: scored.slice(0, TOP_PICKS_SIZE).map(e => ({ ...e, score: Math.round(e.score) })) // arrotondato solo per la visualizzazione
  };
}

// Controlla il file notturno e lo converte in liste. Una categoria incompleta o con valori non
// validi viene scartata (si calcola sul dispositivo): il contenuto arriva da fuori dell'app.
function parseRemoteTopPicks(raw, now = Date.now()) {
  const generated = Date.parse(raw?.generatedAt);
  if (raw?.version !== 1 || !Number.isFinite(generated)) return {};
  if (now - generated > TOP_PICKS_REMOTE_MAX_AGE_MS || generated - now > 60 * 60 * 1000) return {};
  // Nome e borsa finiscono nella watchlist e nelle sue righe HTML: niente caratteri di markup
  const text = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max && !/[<>"`]/.test(v);
  const numOrNull = v => (Number.isFinite(v) ? v : null);
  const out = {};
  TOP_PICKS_TYPES.forEach(type => {
    const list = raw.lists?.[type];
    if (!list || !Array.isArray(list.items) || list.items.length !== TOP_PICKS_SIZE || !Number.isInteger(list.analyzed)) return;
    const valid = list.items.every(p => p && text(p.symbol, 20) && /^[A-Z0-9][A-Z0-9.-]*$/.test(p.symbol)
      && text(p.name, 120) && text(p.exchange, 60) && TOP_PICKS_REMOTE_CURRENCIES.includes(p.currency)
      && Number.isInteger(p.score) && p.score >= 0 && p.score <= 100);
    if (!valid || new Set(list.items.map(p => p.symbol)).size !== TOP_PICKS_SIZE) return;
    out[type] = {
      day: getTopPicksDayKey(new Date(generated)),
      ts: generated,
      complete: true,
      source: 'remote',
      analyzed: list.analyzed,
      items: list.items.map(p => ({
        symbol: p.symbol, name: p.name, type, exchange: p.exchange, currency: p.currency, score: p.score,
        ret: numOrNull(p.ret), annVolPct: numOrNull(p.annVolPct), priceVsSma200Pct: numOrNull(p.priceVsSma200Pct), lastClose: null
      }))
    };
  });
  return out;
}

async function fetchRemoteTopPicks() {
  try {
    const res = await fetch(TOP_PICKS_REMOTE_URL, { cache: 'no-cache', signal: AbortSignal.timeout(8000) });
    return res.ok ? parseRemoteTopPicks(await res.json()) : {};
  } catch (e) {
    return {};
  }
}

// Un solo ricalcolo programmato alla volta (nuovo tentativo o mezzanotte)
function scheduleTopPicksRefresh(ms) {
  clearTimeout(TopPicksState.retryTimer);
  TopPicksState.retryTimer = setTimeout(() => {
    TopPicksState.retryTimer = null;
    refreshTopPicks();
  }, ms);
}

function getTopPicksProgressText() {
  const p = TopPicksState.progress;
  return p ? `Aggiorno la classifica: ${p.done}/${p.total} strumenti...` : 'Aggiorno la classifica...';
}

function rerenderTopPicksIfVisible() {
  const search = (document.getElementById('globalSearch')?.value || '').trim();
  if (TOP_PICKS_TYPES.includes(AppState.activeFilter) && !search) renderAssetList();
}

// Aggiorna le liste che non sono ancora definitive per oggi: lo sono quelle di oggi arrivate dal
// file notturno. Una calcolata sul dispositivo resta visibile, ma ogni 30 minuti si ricontrolla
// se il file c'è. Senza force non riprova prima di 30 minuti dall'ultimo tentativo.
async function refreshTopPicks(force = false) {
  if (TopPicksState.loading) return;
  const day = getTopPicksDayKey();
  const lists = getTopPicksData().lists;
  const isComplete = t => isTopPicksListComplete(getTopPicksData().lists[t], t, day);
  let types = TOP_PICKS_TYPES.filter(t => force || !isComplete(t) || lists[t].source !== 'remote');
  if (types.length === 0) {
    if (!TopPicksState.retryTimer) scheduleTopPicksRefresh(msUntilNextTopPicksDay());
    return;
  }
  if (!force && TopPicksState.cooldownDay === day && Date.now() < TopPicksState.cooldownUntil) return;
  clearTimeout(TopPicksState.retryTimer);
  TopPicksState.retryTimer = null;
  Object.assign(TopPicksState, { loading: true, progress: null });
  rerenderTopPicksIfVisible();
  let incomplete = false;
  try {
    // Prima la classifica notturna già pronta: si mostra subito. Tra mezzanotte e il calcolo della
    // notte è ancora quella di ieri: vale lo stesso, con la sua data, e si ricontrolla ogni 30 minuti.
    const remote = await fetchRemoteTopPicks();
    if (getTopPicksDayKey() !== day) return;
    // Un file di ieri non sostituisce una lista completa calcolata oggi sul dispositivo
    const remoteTypes = types.filter(t => remote[t] && (remote[t].day === day || !isComplete(t)));
    if (remoteTypes.length > 0) {
      const data = { lists: { ...getTopPicksData().lists } };
      remoteTypes.forEach(type => {
        data.lists[type] = remote[type];
        TopPicksState.failedTypes.delete(type);
        if (!isTopPicksListComplete(remote[type], type, day)) incomplete = true;
      });
      saveTopPicksData(data);
    }
    types = types.filter(t => !remoteTypes.includes(t));
    if (types.length > 0) incomplete = true; // senza il file di oggi: si ricontrolla tra 30 minuti
    types = types.filter(t => force || !isComplete(t));
    if (types.length === 0) return;
    rerenderTopPicksIfVisible();
    // Riserva: calcolo sul dispositivo per le categorie che mancano, dopo i download dell'avvio.
    const wait = TOP_PICKS_LOCAL_SCAN_DELAY_MS - performance.now();
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    // L'avanzamento aggiorna solo il testo di stato: ridisegnare la lista a ogni strumento
    // farebbe perdere focus e clic sulle righe
    const cache = await ensureMarketPoolMetrics(types, (done, total) => {
      TopPicksState.progress = total > 0 ? { done, total } : null;
      const statusEl = document.getElementById('topPicksStatus');
      if (statusEl) statusEl.textContent = getTopPicksProgressText();
    }, { maxWaitMs: TOP_PICKS_MAX_WAIT_MS, freshSince: getTopPicksDayStart() });
    // Analisi finita dopo la mezzanotte: niente salvataggio con la data di ieri, si riparte col nuovo giorno
    if (getTopPicksDayKey() !== day) return;
    // Unisce la lista salvata da un'altra scheda dell'app a quella in memoria, che resta valida
    // anche se localStorage non accetta scritture: per categoria vince la lista completa o più recente
    const memory = getTopPicksData();
    TopPicksState.data = null;
    const stored = getTopPicksData();
    const data = { lists: { ...memory.lists } };
    Object.entries(stored.lists).forEach(([type, list]) => {
      const cur = data.lists[type];
      const better = !cur
        || (isTopPicksListComplete(list, type, day) && !isTopPicksListComplete(cur, type, day))
        || (isTopPicksListComplete(list, type, day) === isTopPicksListComplete(cur, type, day) && (list?.ts || 0) > (cur.ts || 0));
      if (better) data.lists[type] = list;
    });
    types.forEach(type => {
      // Un'altra scheda dell'app può aver già salvato la lista completa di oggi: non si sovrascrive
      if (!force && isTopPicksListComplete(data.lists[type], type, day)) {
        TopPicksState.failedTypes.delete(type);
        return;
      }
      const { items, analyzed } = buildTopPicksList(type, cache);
      // Una lista vuota non si salva: resta quella di ieri (se c'è) e la categoria risulta non aggiornata
      if (items.length > 0) {
        data.lists[type] = {
          day, ts: Date.now(), complete: isTopPicksScanFinished(type, cache), source: 'local', analyzed, items
        };
        TopPicksState.failedTypes.delete(type);
      } else {
        TopPicksState.failedTypes.add(type);
      }
      if (!isTopPicksListComplete(data.lists[type], type, day)) incomplete = true;
    });
    saveTopPicksData(data);
  } catch (err) {
    console.warn('[Migliori 10] Errore:', err);
    types.forEach(type => TopPicksState.failedTypes.add(type));
    incomplete = true;
  } finally {
    TopPicksState.loading = false;
    TopPicksState.progress = null;
    // Classifica mancante o parziale: nuovo tentativo tra 30 minuti anche se l'app resta aperta.
    // Completa: il prossimo calcolo è a mezzanotte.
    if (getTopPicksDayKey() !== day) {
      // Analisi finita dopo la mezzanotte: si calcola subito la classifica del nuovo giorno
      Object.assign(TopPicksState, { cooldownDay: null, cooldownUntil: 0 });
      scheduleTopPicksRefresh(1000);
    } else if (incomplete) {
      Object.assign(TopPicksState, { cooldownDay: day, cooldownUntil: Date.now() + MARKET_POOL_RETRY_FAILED_MS });
      // Il nuovo giorno non aspetta il tentativo successivo (cooldownDay vale solo per oggi)
      scheduleTopPicksRefresh(Math.min(MARKET_POOL_RETRY_FAILED_MS + 1000, msUntilNextTopPicksDay()));
    } else {
      Object.assign(TopPicksState, { cooldownDay: null, cooldownUntil: 0 });
      scheduleTopPicksRefresh(msUntilNextTopPicksDay());
    }
    rerenderTopPicksIfVisible();
  }
}

// Lo stato vive in memoria; localStorage serve solo a ricordarlo tra un avvio e l'altro
function isTopPicksCollapsed() {
  if (TopPicksState.collapsed === null) {
    try {
      TopPicksState.collapsed = localStorage.getItem(TOP_PICKS_COLLAPSED_KEY) === '1';
    } catch (e) {
      TopPicksState.collapsed = false;
    }
  }
  return TopPicksState.collapsed;
}

function formatTopPicksDay(day) {
  const [y, m, d] = String(day || '').split('-');
  return d && m ? `${d}/${m}` : '';
}

// Riquadro HTML e firma (per non riscriverlo se non cambia nulla)
function buildTopPicksSection(type) {
  const list = getTopPicksData().lists[type];
  const items = list && Array.isArray(list.items) ? list.items : [];
  const collapsed = isTopPicksCollapsed();
  const st = TopPicksState;
  const failed = st.failedTypes.has(type);
  // 'owned' = già in watchlist, 'conflict' = simbolo usato da un altro strumento, '' = da aggiungere
  const states = items.map(p => {
    const match = findWatchlistMatchForPoolAsset(p);
    return match.conflict ? 'conflict' : (match.asset ? 'owned' : '');
  });
  const sig = [
    type, collapsed, st.loading, failed,
    list ? `${list.day}:${list.ts}` : '',
    items.map((p, i) => `${p.symbol}:${states[i]}`).join(',')
  ].join('|');

  const label = TOP_PICKS_LABELS[type] || type;
  const today = getTopPicksDayKey();
  const isToday = Boolean(list && list.day === today);
  const dayText = list ? (isToday ? `oggi, ${formatTopPicksDay(list.day)}` : `del ${formatTopPicksDay(list.day)}`) : '';

  const rows = items.map((p, i) => {
    const symEsc = escapePortfolioHtml(p.symbol);
    const state = states[i];
    const retHtml = p.ret != null
      ? `<span class="top-pick-ret ${planPctClass(p.ret)}">${formatPlanPct(p.ret, true)}</span>`
      : '<span class="top-pick-ret">—</span>';
    const sub = [
      p.annVolPct != null ? `vol ${formatPlanPct(p.annVolPct)}` : '',
      p.priceVsSma200Pct != null ? (p.priceVsSma200Pct > 0 ? 'trend ↑' : 'trend ↓') : ''
    ].filter(Boolean).join(' · ');
    const action = (state === 'conflict'
      ? `Nella watchlist c'è già un altro strumento con il simbolo ${symEsc}`
      : (state === 'owned' ? 'Apri il grafico' : 'Aggiungi alla watchlist e apri il grafico'))
      + (sub ? ` (${sub})` : '');
    const clickable = state !== 'conflict';
    return `
      <div class="top-pick-item ${clickable ? '' : 'conflict'}" ${clickable ? 'role="button" tabindex="0"' : 'aria-disabled="true"'} data-top-symbol="${symEsc}" title="${action}">
        <span class="top-pick-rank">${i + 1}</span>
        <div class="top-pick-meta">
          <span class="top-pick-symbol">${symEsc}</span>
          <span class="top-pick-name">${escapePortfolioHtml(p.name)}</span>
        </div>
        <div class="top-pick-stats">
          ${retHtml}
          <span class="top-pick-sub">1 anno${sub ? ` · ${sub}` : ''}</span>
        </div>
        <span class="top-pick-score" title="Punteggio d'acquisto (0-100)">${p.score}</span>
        <span class="top-pick-add ${state}" aria-hidden="true">${state === 'conflict' ? '!' : (state === 'owned' ? '✓' : '+')}</span>
      </div>
    `;
  }).join('');

  let status = '';
  if (st.loading) {
    status = getTopPicksProgressText();
  } else if (failed && !isToday) {
    status = 'Dati di mercato non raggiungibili: riprovo tra 30 minuti.';
  } else if (isToday && !isTopPicksListComplete(list, type, today)) {
    status = `Classifica parziale (${items.length} titoli): la completo tra 30 minuti.`;
  } else if (items.length === 0) {
    status = 'La classifica si aggiorna una volta al giorno.';
  }
  const scope = list && list.analyzed
    ? `I migliori tra ${list.analyzed} strumenti analizzati ${list.source === 'remote' ? 'nella notte' : 'su questo dispositivo'}. `
    : '';

  const html = `
    <div class="top-picks ${collapsed ? 'collapsed' : ''}" id="topPicksSection">
      <button type="button" class="top-picks-head" id="topPicksToggle" aria-expanded="${!collapsed}">
        <span class="top-picks-title">🏆 Migliori 10 ${escapePortfolioHtml(label)}</span>
        <span class="top-picks-day">${escapePortfolioHtml(dayText)}</span>
        <span class="top-picks-caret">${collapsed ? '▸' : '▾'}</span>
      </button>
      <div class="top-picks-body">
        ${rows}
        ${status ? `<div class="top-picks-status" id="topPicksStatus">${escapePortfolioHtml(status)}</div>` : ''}
        <div class="top-picks-note">${scope}Punteggio su rendimento corretto per il rischio, trend, volatilità e ribasso massimo (dati giornalieri, aggiornati una volta al giorno). Non è un consiglio d'investimento.</div>
      </div>
    </div>
    <div class="watchlist-own-label">La tua watchlist</div>
  `;
  return { html, sig };
}

function bindTopPicksEvents(container, type) {
  const toggle = container.querySelector('#topPicksToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      TopPicksState.collapsed = !isTopPicksCollapsed();
      try {
        localStorage.setItem(TOP_PICKS_COLLAPSED_KEY, TopPicksState.collapsed ? '1' : '0');
      } catch (e) {}
      renderAssetList();
    });
  }
  container.querySelectorAll('.top-pick-item[data-top-symbol]:not(.conflict)').forEach(el => {
    const open = () => {
      const list = getTopPicksData().lists[type];
      const pick = (list?.items || []).find(p => p.symbol === el.getAttribute('data-top-symbol'));
      if (!pick) return;
      // Senza prezzo: la chiusura salvata nella classifica può essere vecchia di un giorno e
      // finirebbe sull'ultima candela del grafico. La quotazione arriva dal normale aggiornamento.
      const sym = addMarketPoolAssetToWatchlist({ ...pick, lastClose: null }, { favorite: false });
      const found = sym ? AppState.assets.find(a => a.symbol === sym) : null;
      if (!found) return;
      selectAsset(found);
      if (window.innerWidth <= 900) setMobileActivePage('page-analysis');
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderLocalPortfolioPlanBlock(emptyKey) {
  const st = LocalPlanState;
  const hasPlan = st.key === emptyKey && st.data;
  const err = st.key === emptyKey && st.error ? st.error : null;
  const progressText = st.progress
    ? `Analizzo il mercato: ${st.progress.done}/${st.progress.total} strumenti...`
    : 'Calcolo la proposta...';
  const poolHtml = hasPlan && Array.isArray(st.data.pool) ? st.data.pool.map(cat => `
    <div class="port-ai-pool-row">
      <span class="port-ai-pool-cat">${escapePortfolioHtml(cat.label)}</span>
      ${cat.items.length > 0 ? cat.items.map(it => `
        <span class="port-ai-pool-chip" title="${escapePortfolioHtml(it.name)}">${escapePortfolioHtml(it.symbol)}${it.ret != null ? ` <em class="${planPctClass(it.ret)}">${formatPlanPct(it.ret, true)}</em>` : ''}</span>
      `).join('') : '<span class="port-ai-pool-chip">nessun dato</span>'}
    </div>
  `).join('') : '';
  return `
    <div class="port-ai-local-plan">
      <div class="port-ai-comp-header">
        <span class="port-ai-comp-label">📐 IA LOCAL: proposta automatica dal mercato (calcolata sul dispositivo, senza chiave API)</span>
        <button type="button" class="ai-gemini-btn" id="btnLocalPortfolioPlan" ${st.loading ? 'disabled' : ''}>
          ${st.loading ? '⏳ Calcolo...' : (hasPlan ? '📐 Ricalcola' : '📐 IA LOCAL')}
        </button>
      </div>
      ${st.loading ? `
        <div class="port-ai-comp-text" style="margin-top:6px;">⏳ ${progressText}</div>
      ` : (hasPlan ? `
        <div class="port-ai-wide-grid">
          <div class="port-ai-comp-item" style="grid-column: 1 / -1;">
            <div class="port-ai-comp-label">Strategia</div>
            <div class="port-ai-comp-text">${escapePortfolioHtml(st.data.sectorSummary)}</div>
            <div class="port-ai-comp-text" style="margin-top:4px;"><strong>Come entrare:</strong> ${escapePortfolioHtml(st.data.actionableTip)}</div>
          </div>
          <div class="port-ai-comp-item" style="grid-column: 1 / -1;">
            <div class="port-ai-comp-label">Pool: i migliori ${MARKET_POOL_SIZE} per categoria (rendimento a 1 anno)</div>
            ${poolHtml}
          </div>
          <div class="port-ai-comp-item port-ai-item-suggestions">
            <div class="port-ai-comp-label">3 asset per iniziare (clicca + per aggiungere)</div>
            ${renderGeminiSuggestedAssetsGrid(st.data.recommendedAdditions)}
          </div>
        </div>
      ` : `
        <div class="port-ai-comp-text" style="margin-top:6px;">
          Analizza azioni USA ed europee, ETF UCITS, ETF obbligazionari e crypto principali, sceglie i migliori ${MARKET_POOL_SIZE} per categoria in base a composizione, rischio e orizzonte del portafoglio e da questi costruisce la proposta. La prima analisi può richiedere qualche secondo.
        </div>
      `)}
      ${err ? `<div class="port-ai-fallback-note">${escapePortfolioHtml(err)}</div>` : ''}
    </div>
  `;
}

function bindGeminiPortfolioBoxEvents(portBox) {
  const gemPortBtn = document.getElementById('btnGeminiPortfolioEval');
  if (gemPortBtn) {
    gemPortBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runGeminiPortfolioEvaluation();
    });
  }

  const localPlanBtn = document.getElementById('btnLocalPortfolioPlan');
  if (localPlanBtn) {
    localPlanBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runLocalPortfolioPlan();
    });
  }

  portBox.querySelectorAll('.port-ai-suggestion-card[data-suggest-symbol]').forEach(card => {
    card.addEventListener('click', () => {
      const sym = card.getAttribute('data-suggest-symbol');
      const found = (AppState.assets || []).find(a => a.symbol === sym);
      if (found) selectAsset(found);
    });
  });

  portBox.querySelectorAll('.port-ai-suggestion-add[data-add-symbol]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sym = btn.getAttribute('data-add-symbol');
      if (sym) openPortfolioModal(sym);
    });
  });

  bindMarketPoolAddButtons(portBox);
}

// L'aggiornamento dei prezzi ridisegna il riquadro ogni secondo o due: ricostruirlo anche quando non è
// cambiato nulla sostituiva i bottoni tra pressione e rilascio del mouse e il clic andava perso.
// Restituisce true solo se l'HTML è stato davvero sostituito (e quindi gli eventi vanno ricollegati).
function replacePortBoxHtml(portBox, html) {
  if (portBox.__renderedHtml === html) return false;
  portBox.innerHTML = html;
  portBox.__renderedHtml = html;
  return true;
}

function renderPortfolioAiAnalysisSection() {
  updateRightPanelForSelection();
  const sectionAi = document.getElementById('section-ai');
  if (!sectionAi) return;

  const isPort = Boolean(AppState.selectedAsset && AppState.selectedAsset.isPortfolio);
  const decHeader = sectionAi.querySelector('.decision-header');
  const decSignals = sectionAi.querySelector('.decision-signals-grid');
  const aiEvalCard = document.getElementById('aiEvaluationCard');
  let portBox = document.getElementById('portfolioAiAnalysisBox');

  if (!isPort) {
    if (decHeader) decHeader.style.display = '';
    if (decSignals) decSignals.style.display = '';
    if (aiEvalCard) aiEvalCard.style.display = '';
    if (portBox) portBox.style.display = 'none';
    return;
  }

  // Hide single-asset technicals when viewing the overall Portfolio
  if (decHeader) decHeader.style.display = 'none';
  if (decSignals) decSignals.style.display = 'none';
  if (aiEvalCard) aiEvalCard.style.display = 'none';

  if (!portBox) {
    portBox = document.createElement('div');
    portBox.id = 'portfolioAiAnalysisBox';
    sectionAi.appendChild(portBox);
  }
  portBox.style.display = '';

  const entries = getPortfolioAssetsWithPos();
  if (entries.length === 0) {
    const activePf = getActivePortfolioObj();
    const emptyKey = getPortfolioCacheKey([], 0);
    const gemState = GeminiHybridState.portfolio;
    const hasGemini = Boolean(gemState.key === emptyKey && gemState.data);
    const isGemLoading = Boolean(gemState.loading);
    const gemError = (gemState.key === emptyKey && gemState.error) ? gemState.error : null;

    const emptyHtml = `
      <div class="port-ai-comp-box port-ai-comp-wide">
        <div class="port-ai-comp-header">
          <span class="port-ai-comp-title">
            <span class="ai-spark-icon">✦</span>
            ${hasGemini ? `Piano IA online: ${escapePortfolioHtml(activePf.name)}` : (isOnlineAiAvailable() ? `Progetta Portafoglio con l'IA online` : `Profilo Portafoglio: ${escapePortfolioHtml(activePf.name)}`)}
          </span>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="port-profile-chip">📊 ${escapePortfolioHtml(formatPortfolioCompositionLabel(activePf.composition))}</span>
            <span class="port-profile-chip">⏱ ${escapePortfolioHtml(activePf.horizon || '>12 MESI')}</span>
            <span class="port-profile-chip">💰 € ${(activePf.budgetEur || 2000).toLocaleString('it-IT', { useGrouping: 'always' })}</span>
            <span class="port-profile-chip">🛡️ ${escapePortfolioHtml(formatPortfolioRiskLabel(activePf.riskProfile))}</span>
            ${isOnlineAiAvailable() ? `<button type="button" class="ai-gemini-btn" id="btnGeminiPortfolioEval" ${isGemLoading ? 'disabled' : ''}>
              ${isGemLoading ? '⏳ IA ONLINE...' : (hasGemini ? '✦ Aggiorna' : '✦ IA ONLINE')}
            </button>` : ''}
          </div>
        </div>
        ${isGemLoading ? `
          <div class="port-ai-comp-text" style="margin-top:8px;">
            ⏳ L'IA online (${escapePortfolioHtml(AI_PROVIDERS[getActiveAiProvider()].short)}) sta progettando la composizione ideale per <strong>${escapePortfolioHtml(activePf.name)}</strong> (${escapePortfolioHtml(formatPortfolioCompositionLabel(activePf.composition))} • ${escapePortfolioHtml(activePf.horizon || '>12 MESI')})...
          </div>
        ` : (hasGemini ? `
          <div class="port-ai-wide-grid">
            <div class="port-ai-comp-item" style="grid-column: 1 / -1;">
              <div class="port-ai-comp-label">1. Strategia di Composizione Suggerita</div>
              <div class="port-ai-comp-text">${escapePortfolioHtml(gemState.data.sectorSummary || '')}</div>
            </div>
            ${gemState.data.actionableTip ? `
              <div class="port-ai-comp-item port-ai-item-gemini">
                <div class="port-ai-comp-label">2. ✦ Consiglio IA online${gemState.model ? ` (${escapePortfolioHtml(gemState.model)})` : ''}</div>
                <div class="port-ai-comp-text port-ai-gemini-text">${escapePortfolioHtml(gemState.data.actionableTip)}</div>
              </div>
            ` : ''}
            ${Array.isArray(gemState.data.recommendedAdditions) && gemState.data.recommendedAdditions.length > 0 ? `
              <div class="port-ai-comp-item port-ai-item-suggestions">
                <div class="port-ai-comp-label">3. ✦ Migliori 3 Asset per Iniziare (clicca + per aggiungere)</div>
                ${renderGeminiSuggestedAssetsGrid(gemState.data.recommendedAdditions)}
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="port-ai-comp-text" style="margin-top:6px;">
            ${isOnlineAiAvailable()
              ? `Portafoglio ancora vuoto. Premi <strong>✦ IA ONLINE</strong> per ottenere una proposta di allocazione su misura per <strong>${escapePortfolioHtml(formatPortfolioCompositionLabel(activePf.composition))}</strong> (${escapePortfolioHtml(activePf.horizon || '>12 MESI')}) con i 3 migliori asset da inserire. La prima volta ti verrà chiesta la chiave API del provider scelto (Gemini, Claude o ChatGPT). Senza chiave puoi usare <strong>📐 IA LOCAL</strong> qui sotto.`
              : 'Portafoglio ancora vuoto. Aggiungi la prima posizione per vedere qui la valutazione della composizione: sovrapposizioni tra titoli e bilanciamento per comparto. Accedi al tuo account per usare anche l\'IA online (Gemini, Claude o ChatGPT) con la tua chiave API.'}
          </div>
        `)}
        ${gemError ? `
          <div class="port-ai-fallback-note" title="${escapePortfolioHtml(gemError)}">
            Fallback locale: ${escapePortfolioHtml(gemError)}
          </div>
        ` : ''}
        ${renderLocalPortfolioPlanBlock(emptyKey)}
      </div>
    `;
    if (replacePortBoxHtml(portBox, emptyHtml)) bindGeminiPortfolioBoxEvents(portBox);
    return;
  }

  let totalCurrentValueEur = 0;
  const portfolioAssets = entries.map(({ asset, pos }) => {
    const curPrice = asset.price != null ? asset.price : pos.buyPrice;
    totalCurrentValueEur += convertToEur(pos.shares * curPrice, asset);
    return asset;
  });

  const compAi = evaluatePortfolioCompositionAi(portfolioAssets, totalCurrentValueEur);
  if (!compAi) return;

  const cacheKey = getPortfolioCacheKey(portfolioAssets, totalCurrentValueEur);
  const gemState = GeminiHybridState.portfolio;
  const hasGemini = Boolean(gemState.key === cacheKey && gemState.data);
  const isGemLoading = Boolean(gemState.loading);
  const gemError = (gemState.key === cacheKey && gemState.error) ? gemState.error : null;

  const effectiveOverlaps = hasGemini && Array.isArray(gemState.data.overlaps)
    ? gemState.data.overlaps.map(o => ({ severity: o.severity || 'medium', message: escapePortfolioHtml(o.message) }))
    : compAi.overlaps;
  const effectiveSectorSummary = hasGemini && gemState.data.sectorSummary
    ? escapePortfolioHtml(gemState.data.sectorSummary)
    : compAi.sectorSummary;
  const effectiveBadge = hasGemini && gemState.data.overallStatus
    ? {
        label: gemState.data.overallStatus,
        cls: gemState.data.overallStatus === 'EQUILIBRATO'
          ? 'port-ai-status-ok'
          : (gemState.data.overallStatus === 'ATTENZIONE' ? 'port-ai-status-warn' : 'port-ai-status-danger')
      }
    : compAi.overallBadge;

  const fullHtml = `
    <div class="port-ai-comp-box port-ai-comp-wide">
      <div class="port-ai-comp-header">
        <span class="port-ai-comp-title">
          <span class="ai-spark-icon">✦</span>
          ${hasGemini ? 'Valutazione IA Online Composizione Portafoglio' : 'Valutazione IA Composizione Portafoglio'}
        </span>
        <div style="display:flex;align-items:center;gap:6px;">
          ${isOnlineAiAvailable() ? `<button type="button" class="ai-gemini-btn" id="btnGeminiPortfolioEval" ${isGemLoading ? 'disabled' : ''} title="Analisi approfondita con l'IA online (Gemini, Claude o ChatGPT, con la tua chiave API)">
            ${isGemLoading ? '⏳ IA ONLINE...' : (hasGemini ? '✦ Aggiorna' : '✦ IA ONLINE')}
          </button>` : ''}
          <span class="port-ai-comp-badge ${effectiveBadge.cls}">${effectiveBadge.label}</span>
        </div>
      </div>
      <div class="port-ai-wide-grid">
        <div class="port-ai-comp-item">
          <div class="port-ai-comp-label">1. Sovrapposizioni (Azioni / ETF / Certificati)</div>
          ${effectiveOverlaps.length > 0
            ? `<ul class="port-ai-comp-list">${effectiveOverlaps.map(o => `<li class="overlap-${o.severity}">${o.message}</li>`).join('')}</ul>`
            : `<div class="port-ai-comp-ok">✓ Nessuna sovrapposizione rilevata tra azioni, ETF e certificati in portafoglio.</div>`
          }
        </div>
        <div class="port-ai-comp-item">
          <div class="port-ai-comp-label">2. Bilanciamento per Comparto</div>
          <div class="port-ai-comp-text sector-${compAi.sectorStatus}">${effectiveSectorSummary}</div>
          <div class="port-ai-sector-pills">
            ${compAi.sortedSectors.map(sec => `
              <span class="port-ai-sector-pill">${escapePortfolioHtml(sec.name)}: <strong>${sec.weightPct.toFixed(0)}%</strong></span>
            `).join('')}
          </div>
        </div>
        ${hasGemini && gemState.data.actionableTip ? `
          <div class="port-ai-comp-item port-ai-item-gemini">
            <div class="port-ai-comp-label">3. ✦ Consiglio IA online${gemState.model ? ` (${escapePortfolioHtml(gemState.model)})` : ''}</div>
            <div class="port-ai-comp-text port-ai-gemini-text">${escapePortfolioHtml(gemState.data.actionableTip)}</div>
          </div>
        ` : ''}
        ${hasGemini && Array.isArray(gemState.data.recommendedAdditions) && gemState.data.recommendedAdditions.length > 0 ? `
          <div class="port-ai-comp-item port-ai-item-suggestions">
            <div class="port-ai-comp-label">4. ✦ Migliori 3 Asset da Aggiungere (su base Consiglio IA online)</div>
            <div class="port-ai-suggestions-grid">
              ${gemState.data.recommendedAdditions.slice(0, 3).map(item => {
                const rawSym = String(item.symbol || '').trim();
                const { asset: inAppAsset, conflict: symConflict } = resolveSuggestionWatchlistAsset(item, rawSym);
                const symEsc = escapePortfolioHtml(rawSym);
                const nameEsc = escapePortfolioHtml(item.name || '');
                const typeEsc = escapePortfolioHtml(item.assetType || (inAppAsset ? inAppAsset.type.toUpperCase() : 'ASSET'));
                const reasonEsc = escapePortfolioHtml(item.reason || '');
                return `
                  <div class="port-ai-suggestion-card ${inAppAsset ? 'is-clickable' : ''}" ${inAppAsset ? `data-suggest-symbol="${escapePortfolioHtml(inAppAsset.symbol)}" title="Clicca per aprire il grafico di ${escapePortfolioHtml(inAppAsset.symbol)}"` : ''}>
                    <div class="port-ai-suggestion-top">
                      <span class="port-ai-suggestion-sym">${symEsc}</span>
                      <div style="display:flex;align-items:center;gap:4px;">
                        <span class="port-ai-suggestion-type">${typeEsc}</span>
                        ${inAppAsset
                          ? `<button type="button" class="port-ai-suggestion-add" data-add-symbol="${escapePortfolioHtml(inAppAsset.symbol)}" title="Aggiungi ${escapePortfolioHtml(inAppAsset.symbol)} al portafoglio">+</button>`
                          : (symConflict
                    ? `<button type="button" class="port-ai-suggestion-add" disabled title="Nella watchlist c'è già un altro strumento con il simbolo ${symEsc}">!</button>`
                    : (item.poolAsset ? `<button type="button" class="port-ai-suggestion-add" data-pool-symbol="${symEsc}" title="Aggiungi ${symEsc} alla watchlist e al portafoglio">+</button>` : ''))}
                      </div>
                    </div>
                    <div class="port-ai-suggestion-name">${nameEsc}</div>
                    <div class="port-ai-suggestion-reason">${reasonEsc}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
      ${gemError ? `
        <div class="port-ai-fallback-note" title="${escapePortfolioHtml(gemError)}">
          Fallback locale attivo: ${escapePortfolioHtml(gemError)}
        </div>
      ` : ''}
    </div>
  `;
  if (!replacePortBoxHtml(portBox, fullHtml)) return;

  const gemPortBtn = document.getElementById('btnGeminiPortfolioEval');
  if (gemPortBtn) {
    gemPortBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runGeminiPortfolioEvaluation();
    });
  }

  portBox.querySelectorAll('.port-ai-suggestion-card[data-suggest-symbol]').forEach(card => {
    card.addEventListener('click', () => {
      const sym = card.getAttribute('data-suggest-symbol');
      const found = (AppState.assets || []).find(a => a.symbol === sym);
      if (found) selectAsset(found);
    });
  });

  portBox.querySelectorAll('.port-ai-suggestion-add[data-add-symbol]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sym = btn.getAttribute('data-add-symbol');
      if (sym) openPortfolioModal(sym);
    });
  });

  bindMarketPoolAddButtons(portBox);
}

function getPortfolioMetricsSnapshot() {
  const entries = getPortfolioAssetsWithPos();
  let totalEur = 0;
  let totalNetEur = 0;
  let totalTaxEur = 0;
  let investedEur = 0;
  const classTotals = { Azioni: 0, ETF: 0, Obbligazioni: 0, Crypto: 0, Certificati: 0 };
  const currencyTotals = {};

  const items = entries.map(({ asset, pos }) => {
    const tb = computePositionTaxBreakdown(asset, pos);
    const valEur = tb.grossValEur;
    const invEur = tb.investedEur;
    const pnlPct = tb.grossPnlPct;
    totalEur += valEur;
    totalNetEur += tb.netValEur;
    totalTaxEur += tb.taxEur;
    investedEur += invEur;

    const clsLabel = asset.type === 'stock'
      ? 'Azioni'
      : (asset.type === 'etf'
          ? 'ETF'
          : (asset.type === 'bond'
              ? 'Obbligazioni'
              : (asset.type === 'crypto' ? 'Crypto' : 'Certificati')));
    classTotals[clsLabel] = (classTotals[clsLabel] || 0) + valEur;

    const ccy = (asset.currency || 'EUR').toUpperCase();
    currencyTotals[ccy] = (currencyTotals[ccy] || 0) + valEur;

    return {
      asset,
      pos,
      valEur,
      netValEur: tb.netValEur,
      taxEur: tb.taxEur,
      taxProfile: tb.taxProfile,
      invEur,
      pnlPct,
      clsLabel,
      comp: getAssetCompartmentInfo(asset)
    };
  });

  items.forEach(item => {
    item.weightPct = totalEur > 0 ? (item.valEur / totalEur) * 100 : 0;
  });
  items.sort((a, b) => b.weightPct - a.weightPct);

  // Calcolo Max Drawdown & Volatilità annua stimata dalle barre composite del portafoglio
  let maxDrawdownPct = null;
  let annualVolPct = null;
  const bars = (AppState.selectedAsset?.isPortfolio && Array.isArray(AppState.renderedBars))
    ? AppState.renderedBars
    : [];
  if (bars.length >= 3) {
    let peak = bars[0].close || 0;
    let maxDd = 0;
    const returns = [];
    for (let i = 0; i < bars.length; i++) {
      const c = bars[i].close;
      if (c > peak) peak = c;
      if (peak > 0) {
        const dd = ((c - peak) / peak) * 100;
        if (dd < maxDd) maxDd = dd;
      }
      if (i > 0 && bars[i - 1].close > 0) {
        returns.push((c - bars[i - 1].close) / bars[i - 1].close);
      }
    }
    maxDrawdownPct = Math.abs(maxDd);
    if (returns.length >= 2) {
      const mean = returns.reduce((s, r) => s + r, 0) / returns.length;
      const variance = returns.reduce((s, r) => s + Math.pow(r - mean, 2), 0) / (returns.length - 1);
      const isIntraday = AppState.activeTimeframe === '1D' || AppState.activeTimeframe === '1W';
      const periodsPerYear = isIntraday ? 252 * 7 : 252;
      annualVolPct = Math.sqrt(variance) * Math.sqrt(periodsPerYear) * 100;
    }
  }

  return {
    items,
    totalEur,
    totalNetEur,
    totalTaxEur,
    investedEur,
    classTotals,
    currencyTotals,
    maxDrawdownPct,
    annualVolPct
  };
}

function updateRightPanelForSelection() {
  const isPort = Boolean(AppState.selectedAsset && AppState.selectedAsset.isPortfolio);
  const assetTools = ['calculator', 'certificates', 'checklist'];
  const portTools = ['port-health', 'port-sim', 'port-rules'];

  const isCertificateAsset = !isPort && AppState.selectedAsset && AppState.selectedAsset.type === 'certificate';

  document.querySelectorAll('.tools-tab').forEach(tab => {
    const tool = tab.getAttribute('data-tool');
    if (tool === 'certificates') {
      tab.style.display = isCertificateAsset ? '' : 'none';
    } else if (assetTools.includes(tool)) {
      tab.style.display = isPort ? 'none' : '';
    } else if (portTools.includes(tool)) {
      tab.style.display = isPort ? '' : 'none';
    }
  });

  const mobileHdr = document.querySelector('#section-tools .mobile-section-header span');
  if (mobileHdr) {
    if (isPort) {
      mobileHdr.textContent = '💼 Strumenti Portafoglio';
    } else if (AppState.selectedAsset) {
      const asset = AppState.selectedAsset;
      const priceLabel = asset.price != null ? ` • ${formatCurrency(asset.price, asset)}` : '';
      mobileHdr.textContent = `📊 ${asset.symbol} — ${asset.name}${priceLabel}`;
    } else {
      mobileHdr.textContent = '📊 Calcolatore Rischio & Strumenti';
    }
  }

  const activeTab = document.querySelector('.tools-tab.active');
  const activeTool = activeTab ? activeTab.getAttribute('data-tool') : 'calculator';

  if (isPort) {
    if (assetTools.includes(activeTool) || !activeTab) {
      const healthTab = document.querySelector('.tools-tab[data-tool="port-health"]');
      if (healthTab) healthTab.click();
    }
    renderPortfolioHealthPane();
    renderPortfolioSimulatorPane();
    renderPortfolioRulesPane();
  } else if (portTools.includes(activeTool) || (activeTool === 'certificates' && !isCertificateAsset)) {
    const calcTab = document.querySelector('.tools-tab[data-tool="calculator"]');
    if (calcTab) calcTab.click();
  }
}

function renderPortfolioHealthPane() {
  const pane = document.getElementById('panePortfolioHealth');
  if (!pane) return;

  const snap = getPortfolioMetricsSnapshot();
  if (snap.items.length === 0 || snap.totalEur <= 0) {
    pane.innerHTML = `
      <div class="port-right-card">
        <div class="port-right-title"><span>Salute Portafoglio</span></div>
        <div style="font-size:0.75rem;color:var(--text-muted);">
          Aggiungi almeno una posizione per visualizzare allocazione, valute e metriche di rischio.
        </div>
      </div>
    `;
    return;
  }

  const classRows = Object.entries(snap.classTotals)
    .filter(([, val]) => val > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([label, val]) => {
      const pct = (val / snap.totalEur) * 100;
      return `
        <div class="port-alloc-row">
          <div class="port-alloc-meta">
            <span>${label}</span>
            <strong>${pct.toFixed(1)}% (€ ${val.toLocaleString('it-IT', { useGrouping: 'always', maximumFractionDigits: 0 })})</strong>
          </div>
          <div class="port-alloc-track">
            <div class="port-alloc-fill ${pct > 75 ? 'is-warn' : 'is-ok'}" style="width:${Math.min(100, pct).toFixed(1)}%"></div>
          </div>
        </div>
      `;
    }).join('');

  const ccyRows = Object.entries(snap.currencyTotals)
    .filter(([, val]) => val > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([ccy, val]) => {
      const pct = (val / snap.totalEur) * 100;
      return `
        <div class="port-alloc-row">
          <div class="port-alloc-meta">
            <span>Valuta ${escapePortfolioHtml(ccy)}</span>
            <strong>${pct.toFixed(1)}%</strong>
          </div>
          <div class="port-alloc-track">
            <div class="port-alloc-fill" style="width:${Math.min(100, pct).toFixed(1)}%"></div>
          </div>
        </div>
      `;
    }).join('');

  const topItem = snap.items[0];
  const sortedByPnl = [...snap.items].sort((a, b) => b.pnlPct - a.pnlPct);
  const best = sortedByPnl[0];
  const worst = sortedByPnl[sortedByPnl.length - 1];

  const posRows = snap.items.slice(0, 6).map(item => `
    <div class="port-alloc-row">
      <div class="port-alloc-meta">
        <span>${escapePortfolioHtml(item.asset.symbol)}</span>
        <strong>${item.weightPct.toFixed(1)}%</strong>
      </div>
      <div class="port-alloc-track">
        <div class="port-alloc-fill ${item.weightPct > 35 ? 'is-warn' : ''}" style="width:${Math.min(100, item.weightPct).toFixed(1)}%"></div>
      </div>
    </div>
  `).join('');

  pane.innerHTML = `
    <div class="port-right-card">
      <div class="port-right-title"><span>Metriche Aggregate</span><span>${snap.items.length} Pos.</span></div>
      <div class="port-right-kpis">
        <div class="port-right-kpi">
          <div class="lbl">Controvalore Lordo</div>
          <div class="val" style="font-variant-numeric:tabular-nums;">€ ${formatItEurAmount(snap.totalEur)}</div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Netto Tasse IT</div>
          <div class="val" style="color:#6ee7b7;font-variant-numeric:tabular-nums;">
            € ${formatItEurAmount(snap.totalNetEur)}
            <div style="font-size:0.64rem;font-weight:600;color:${snap.totalTaxEur > 0 ? '#fbbf24' : 'var(--text-muted)'};">${snap.totalTaxEur > 0 ? 'Tasse: -€ ' + formatItEurAmount(snap.totalTaxEur) : 'Tasse: € 0,00'}</div>
          </div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Concentrazione Top 1</div>
          <div class="val" style="color:${topItem.weightPct > 35 ? '#fbbf24' : '#34d399'};">${escapePortfolioHtml(topItem.asset.symbol)} (${topItem.weightPct.toFixed(0)}%)</div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Max Drawdown (${AppState.activeTimeframe})</div>
          <div class="val" style="color:#f87171;">${snap.maxDrawdownPct != null ? '-' + snap.maxDrawdownPct.toFixed(1) + '%' : '—'}</div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Volatilità Annua</div>
          <div class="val">${snap.annualVolPct != null ? snap.annualVolPct.toFixed(1) + '%' : '—'}</div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Miglior / Peggior</div>
          <div class="val" style="font-size:0.74rem;">
            <span style="color:${best.pnlPct >= 0 ? '#34d399' : '#f87171'};">${escapePortfolioHtml(best.asset.symbol)} ${best.pnlPct >= 0 ? '+' : ''}${best.pnlPct.toFixed(1)}%</span>
            ${snap.items.length > 1 ? `<br><span style="color:${worst.pnlPct >= 0 ? '#34d399' : '#f87171'};">${escapePortfolioHtml(worst.asset.symbol)} ${worst.pnlPct >= 0 ? '+' : ''}${worst.pnlPct.toFixed(1)}%</span>` : ''}
          </div>
        </div>
      </div>
    </div>

    <div class="port-right-card">
      <div class="port-right-title"><span>Ripartizione Asset Class</span></div>
      ${classRows}
    </div>

    <div class="port-right-card">
      <div class="port-right-title"><span>Esposizione Valutaria</span></div>
      ${ccyRows}
    </div>

    <div class="port-right-card">
      <div class="port-right-title"><span>Pesi Posizioni</span></div>
      ${posRows}
    </div>
  `;
}

let PortfolioSimState = {
  amountEur: 500,
  selectedSymbol: ''
};

function renderPortfolioSimulatorPane() {
  const pane = document.getElementById('panePortfolioSim');
  if (!pane) return;

  const snap = getPortfolioMetricsSnapshot();
  const portfolioAssets = snap.items.map(i => i.asset);
  const compAi = evaluatePortfolioCompositionAi(portfolioAssets, snap.totalEur);
  const cacheKey = getPortfolioCacheKey(portfolioAssets, snap.totalEur);
  const gemState = GeminiHybridState.portfolio;
  const hasGemini = Boolean(gemState.key === cacheKey && gemState.data);
  const gemSuggestions = (hasGemini && Array.isArray(gemState.data.recommendedAdditions))
    ? gemState.data.recommendedAdditions.slice(0, 3)
    : [];

  const optionItems = [];
  const seen = new Set();
  gemSuggestions.forEach(s => {
    const sym = String(s.symbol || '').trim();
    if (!sym || seen.has(sym.toUpperCase())) return;
    seen.add(sym.toUpperCase());
    const inApp = (AppState.assets || []).find(a => a.symbol.toUpperCase() === sym.toUpperCase());
    optionItems.push({
      symbol: sym,
      label: `✦ ${sym} — ${s.name || (inApp ? inApp.name : '')} (${s.assetType || (inApp ? inApp.type.toUpperCase() : 'AI')})`,
      sector: inApp ? getAssetCompartmentInfo(inApp).sector : (s.assetType || 'Diversificazione IA online'),
      isGemini: true
    });
  });

  (AppState.assets || [])
    .filter(a => !AppState.portfolio?.[a.symbol])
    .slice(0, 35)
    .forEach(a => {
      if (seen.has(a.symbol.toUpperCase())) return;
      seen.add(a.symbol.toUpperCase());
      optionItems.push({
        symbol: a.symbol,
        label: `${a.symbol} — ${a.name} (${a.type.toUpperCase()})`,
        sector: getAssetCompartmentInfo(a).sector,
        isGemini: false
      });
    });

  if (!PortfolioSimState.selectedSymbol || !optionItems.some(o => o.symbol === PortfolioSimState.selectedSymbol)) {
    PortfolioSimState.selectedSymbol = optionItems[0]?.symbol || '';
  }

  const chosen = optionItems.find(o => o.symbol === PortfolioSimState.selectedSymbol) || optionItems[0];
  const addAmount = Math.max(0, Number(PortfolioSimState.amountEur) || 0);
  const newTotal = snap.totalEur + addAmount;
  const newAssetWeight = newTotal > 0 ? (addAmount / newTotal) * 100 : 0;
  const topBefore = snap.items[0];
  const topAfterPct = (topBefore && newTotal > 0) ? (topBefore.valEur / newTotal) * 100 : 0;

  // Ribilanciamento per comparto
  const sectorMapAfter = {};
  (compAi?.sortedSectors || []).forEach(sec => {
    const secVal = (sec.weightPct / 100) * snap.totalEur;
    sectorMapAfter[sec.name] = (sectorMapAfter[sec.name] || 0) + secVal;
  });
  if (chosen && addAmount > 0) {
    sectorMapAfter[chosen.sector] = (sectorMapAfter[chosen.sector] || 0) + addAmount;
  }
  const afterSectorsHtml = Object.entries(sectorMapAfter)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([secName, val]) => {
      const pct = newTotal > 0 ? (val / newTotal) * 100 : 0;
      return `
        <div class="port-alloc-row">
          <div class="port-alloc-meta">
            <span>${escapePortfolioHtml(secName)}</span>
            <strong>${pct.toFixed(1)}%</strong>
          </div>
          <div class="port-alloc-track">
            <div class="port-alloc-fill ${pct > 65 ? 'is-warn' : 'is-ok'}" style="width:${Math.min(100, pct).toFixed(1)}%"></div>
          </div>
        </div>
      `;
    }).join('');

  pane.innerHTML = `
    <div class="port-right-card">
      <div class="port-right-title">
        <span>Simulatore "What-If"</span>
        ${chosen?.isGemini ? '<span class="port-sim-badge">✦ Da IA online</span>' : ''}
      </div>

      <div class="calc-field-group" style="margin-bottom:10px;">
        <label>Nuovo Apporto (€)<span class="helper">Liquidità da investire</span></label>
        <div class="input-with-affix">
          <span class="input-affix">€</span>
          <input type="number" id="portSimAmountInput" class="calc-input" value="${addAmount}" min="0" step="50">
        </div>
        <div class="calc-quick-chips">
          ${[250, 500, 1000, 2500].map(v => `
            <span class="calc-chip port-sim-chip ${addAmount === v ? 'active' : ''}" data-sim-amt="${v}">${v.toLocaleString('it-IT', { useGrouping: 'always' })}€</span>
          `).join('')}
        </div>
      </div>

      <div class="calc-field-group" style="margin-bottom:4px;">
        <label>Asset da Aggiungere<span class="helper">${gemSuggestions.length > 0 ? 'Consigli IA online in cima' : 'Titoli disponibili'}</span></label>
        <select id="portSimAssetSelect" class="port-sim-select">
          ${optionItems.map(o => `
            <option value="${escapePortfolioHtml(o.symbol)}" ${o.symbol === PortfolioSimState.selectedSymbol ? 'selected' : ''}>
              ${escapePortfolioHtml(o.label)}
            </option>
          `).join('')}
        </select>
      </div>
    </div>

    <div class="port-right-card">
      <div class="port-right-title"><span>Impatto Stimato (Prima → Dopo)</span></div>
      <div class="port-right-kpis" style="margin-bottom:10px;">
        <div class="port-right-kpi">
          <div class="lbl">Nuovo Totale</div>
          <div class="val">€ ${newTotal.toLocaleString('it-IT', { useGrouping: 'always', maximumFractionDigits: 0 })}</div>
        </div>
        <div class="port-right-kpi">
          <div class="lbl">Peso ${escapePortfolioHtml(chosen?.symbol || 'Nuovo')}</div>
          <div class="val" style="color:#34d399;">${newAssetWeight.toFixed(1)}%</div>
        </div>
        ${topBefore ? `
          <div class="port-right-kpi" style="grid-column:1 / -1;">
            <div class="lbl">Concentrazione ${escapePortfolioHtml(topBefore.asset.symbol)}</div>
            <div class="val">${topBefore.weightPct.toFixed(1)}% → <span style="color:${topAfterPct < topBefore.weightPct ? '#34d399' : '#f8fafc'};">${topAfterPct.toFixed(1)}%</span></div>
          </div>
        ` : ''}
      </div>
      <div class="port-right-title" style="margin-top:4px;"><span>Nuovo Bilanciamento Comparti</span></div>
      ${afterSectorsHtml || '<div style="font-size:0.74rem;color:var(--text-muted);">Inserisci un importo per simulare l\'impatto.</div>'}
    </div>
  `;

  const amtInput = document.getElementById('portSimAmountInput');
  if (amtInput) {
    amtInput.addEventListener('input', () => {
      PortfolioSimState.amountEur = Math.max(0, parseFloat(amtInput.value) || 0);
      renderPortfolioSimulatorPane();
      const reopened = document.getElementById('portSimAmountInput');
      if (reopened) {
        reopened.focus();
        const len = reopened.value.length;
        reopened.setSelectionRange(len, len);
      }
    });
  }

  pane.querySelectorAll('.port-sim-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      PortfolioSimState.amountEur = parseFloat(chip.getAttribute('data-sim-amt')) || 0;
      renderPortfolioSimulatorPane();
    });
  });

  const sel = document.getElementById('portSimAssetSelect');
  if (sel) {
    sel.addEventListener('change', () => {
      PortfolioSimState.selectedSymbol = sel.value;
      renderPortfolioSimulatorPane();
    });
  }
}

function renderPortfolioRulesPane() {
  const pane = document.getElementById('panePortfolioRules');
  if (!pane) return;

  const snap = getPortfolioMetricsSnapshot();
  const portfolioAssets = snap.items.map(i => i.asset);
  const compAi = evaluatePortfolioCompositionAi(portfolioAssets, snap.totalEur);

  const topWeight = snap.items[0]?.weightPct || 0;
  const maxPosRuleOk = snap.items.length > 0 && topWeight <= 25;
  const sectorsCount = compAi?.sortedSectors?.length || 0;
  const sectorRuleOk = sectorsCount >= 3;
  const overlapsCount = compAi?.overlaps?.length || 0;
  const overlapRuleOk = snap.items.length > 0 && overlapsCount === 0;

  let savedManual = { cashReserve: false, fxCheck: false, drawdownReview: false };
  try {
    const raw = localStorage.getItem('mp_portfolio_rules');
    if (raw) savedManual = { ...savedManual, ...JSON.parse(raw) };
  } catch (e) {}

  const autoChecks = [maxPosRuleOk, sectorRuleOk, overlapRuleOk].filter(Boolean).length;
  const manualChecks = Object.values(savedManual).filter(Boolean).length;
  const scorePct = Math.round(((autoChecks + manualChecks) / 6) * 100);

  pane.innerHTML = `
    <div class="port-right-card">
      <div class="port-right-title"><span>Controlli Automatici Portafoglio</span></div>
      <div class="port-rule-auto">
        <span class="port-rule-dot ${maxPosRuleOk ? 'ok' : (topWeight <= 40 ? 'warn' : 'bad')}"></span>
        <div>
          <strong>Peso max singolo titolo ≤ 25%</strong><br>
          <span style="color:var(--text-muted);">${snap.items.length > 0 ? `Attuale top: ${escapePortfolioHtml(snap.items[0].asset.symbol)} al ${topWeight.toFixed(1)}%` : 'Nessuna posizione attiva'}</span>
        </div>
      </div>
      <div class="port-rule-auto">
        <span class="port-rule-dot ${sectorRuleOk ? 'ok' : (sectorsCount === 2 ? 'warn' : 'bad')}"></span>
        <div>
          <strong>Diversificazione ≥ 3 comparti</strong><br>
          <span style="color:var(--text-muted);">Comparti attuali in portafoglio: ${sectorsCount}</span>
        </div>
      </div>
      <div class="port-rule-auto" style="margin-bottom:0;">
        <span class="port-rule-dot ${overlapRuleOk ? 'ok' : 'warn'}"></span>
        <div>
          <strong>Zero sovrapposizioni critiche</strong><br>
          <span style="color:var(--text-muted);">${overlapsCount === 0 ? 'Nessuna sovrapposizione rilevata' : `${overlapsCount} sovrapposizioni rilevate`}</span>
        </div>
      </div>
    </div>

    <div class="port-right-card">
      <div class="port-right-title"><span>Regole Operative & Ribilanciamento</span></div>
      <div class="checklist-container" style="gap:8px;">
        <label class="check-item">
          <input type="checkbox" class="port-rule-chk" data-rule-key="cashReserve" ${savedManual.cashReserve ? 'checked' : ''}>
          <div class="check-text">
            <strong>Riserva Liquidità Pronta</strong>
            <p>Mantengo liquidità dedicata per PAC o ribilanciamenti.</p>
          </div>
        </label>
        <label class="check-item">
          <input type="checkbox" class="port-rule-chk" data-rule-key="fxCheck" ${savedManual.fxCheck ? 'checked' : ''}>
          <div class="check-text">
            <strong>Esposizione EUR / USD Verificata</strong>
            <p>Il rischio cambio è coerente con il mio orizzonte.</p>
          </div>
        </label>
        <label class="check-item">
          <input type="checkbox" class="port-rule-chk" data-rule-key="drawdownReview" ${savedManual.drawdownReview ? 'checked' : ''}>
          <div class="check-text">
            <strong>Revisione Posizioni in Perdita</strong>
            <p>Ho verificato tesi e fondamentale dei titoli sotto -15%.</p>
          </div>
        </label>
      </div>
    </div>

    <div class="score-meter-card">
      <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:700;">
        <span>Salute & Disciplina Portafoglio:</span>
        <span>${scorePct}% • ${scorePct >= 75 ? 'Ottima' : (scorePct >= 50 ? 'Migliorabile' : 'Attenzione')}</span>
      </div>
      <div class="score-progress-bar">
        <div class="score-progress-fill" style="width:${scorePct}%;"></div>
      </div>
    </div>
  `;

  pane.querySelectorAll('.port-rule-chk').forEach(chk => {
    chk.addEventListener('change', () => {
      const k = chk.getAttribute('data-rule-key');
      savedManual[k] = chk.checked;
      try {
        localStorage.setItem('mp_portfolio_rules', JSON.stringify(savedManual));
      } catch (e) {}
      renderPortfolioRulesPane();
    });
  });
}

let currentPortfolioModalSymbol = null;

function openPortfolioModal(symbol) {
  const asset = AppState.assets.find(a => a.symbol === symbol);
  if (!asset) return;

  currentPortfolioModalSymbol = symbol;
  const pos = AppState.portfolio ? AppState.portfolio[symbol] : null;
  const isExisting = Boolean(pos);

  const symEl = document.getElementById('portModalSymbol');
  const typeEl = document.getElementById('portModalType');
  const nameEl = document.getElementById('portModalName');
  const priceEl = document.getElementById('portModalCurrentPrice');
  const inShares = document.getElementById('portInputShares');
  const inBuyPrice = document.getElementById('portInputBuyPrice');
  const curAffix = document.getElementById('portCurrencyAffix');
  const btnDelete = document.getElementById('deletePortfolioBtn');
  const btnSave = document.getElementById('savePortfolioBtn');

  if (symEl) symEl.textContent = asset.symbol;
  if (typeEl) {
    typeEl.textContent = asset.type === 'certificate' ? 'CERTIFICATO' : (asset.type === 'bond' ? 'OBBLIGAZIONE' : asset.type.toUpperCase());
    typeEl.className = `asset-type-badge type-${asset.type}`;
  }
  if (nameEl) nameEl.textContent = asset.name;
  if (priceEl) {
    if (asset.price != null) {
      if ((asset.currency || '').toUpperCase() !== 'EUR') {
        const pEur = convertToEur(asset.price, asset);
        priceEl.innerHTML = `${formatCurrency(asset.price, asset)} <span style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">(~${formatCurrency(pEur, 'EUR')})</span>`;
      } else {
        priceEl.textContent = formatCurrency(asset.price, asset);
      }
    } else {
      priceEl.textContent = '—';
    }
  }
  if (curAffix) curAffix.textContent = getCurrencySymbol(asset) || '€';

  if (inShares) inShares.value = isExisting ? pos.shares : '';
  if (inBuyPrice) inBuyPrice.value = isExisting ? pos.buyPrice : (asset.price != null ? asset.price : '');

  const inTaxRegime = document.getElementById('portInputTaxRegime');
  const autoTaxHelper = document.getElementById('portAutoTaxHelper');
  const autoProfile = getItalianTaxProfile(asset, null);
  if (autoTaxHelper) {
    autoTaxHelper.textContent = `Auto: ${autoProfile.rateLabel} (${autoProfile.shortTag})`;
  }
  if (inTaxRegime) {
    inTaxRegime.value = (isExisting && pos.taxRegime && ITALIAN_TAX_REGIMES[pos.taxRegime]) ? pos.taxRegime : 'auto';
  }

  if (btnDelete) btnDelete.style.display = isExisting ? 'inline-block' : 'none';
  if (btnSave) btnSave.textContent = isExisting ? 'Aggiorna Posizione' : 'Salva nel Portafoglio';

  updatePortfolioModalPreview(asset);

  const modal = document.getElementById('modalPortfolio');
  if (modal) modal.classList.add('open');
}

function updatePortfolioModalPreview(asset) {
  const symbol = currentPortfolioModalSymbol;
  const curAsset = asset || AppState.assets.find(a => a.symbol === symbol);
  if (!curAsset) return;

  const shares = parseFloat(document.getElementById('portInputShares')?.value) || 0;
  const buyPrice = parseFloat(document.getElementById('portInputBuyPrice')?.value) || 0;
  const taxRegime = document.getElementById('portInputTaxRegime')?.value || 'auto';
  const tb = computePositionTaxBreakdown(curAsset, { shares, buyPrice, taxRegime });

  const isUp = tb.grossPnlEur >= 0;
  const isNetUp = tb.netPnlEur >= 0;

  const elInvested = document.getElementById('portPreviewInvested');
  const elCurVal = document.getElementById('portPreviewCurrentVal');
  const elTaxRate = document.getElementById('portPreviewTaxRateLabel');
  const elTaxAmt = document.getElementById('portPreviewTaxAmount');
  const elNetVal = document.getElementById('portPreviewNetVal');
  const elPnl = document.getElementById('portPreviewPnl');

  const isNonEur = (curAsset.currency || '').toUpperCase() !== 'EUR';
  const nativeInvested = isNonEur ? ` <span style="font-size:0.7rem; color:var(--text-muted); font-weight:normal;">(${formatCurrency(tb.investedNative, curAsset)})</span>` : '';
  const nativeCurVal = isNonEur ? ` <span style="font-size:0.7rem; color:var(--text-muted); font-weight:normal;">(${formatCurrency(tb.grossValNative, curAsset)})</span>` : '';

  if (elInvested) elInvested.innerHTML = `€ ${formatItEurAmount(tb.investedEur)}${nativeInvested}`;
  if (elCurVal) elCurVal.innerHTML = `€ ${formatItEurAmount(tb.grossValEur)}${nativeCurVal}`;
  if (elTaxRate) elTaxRate.textContent = tb.taxProfile.rateLabel;
  if (elTaxAmt) {
    elTaxAmt.textContent = tb.taxEur > 0 ? `-€ ${formatItEurAmount(tb.taxEur)}` : '€ 0,00';
    elTaxAmt.style.color = tb.taxEur > 0 ? '#fbbf24' : '#94a3b8';
  }
  if (elNetVal) elNetVal.textContent = `€ ${formatItEurAmount(tb.netValEur)}`;
  if (elPnl) {
    elPnl.innerHTML =
      `<span style="color: ${isUp ? 'var(--color-up)' : 'var(--color-down)'};">${isUp ? '+' : ''}${tb.grossPnlPct.toFixed(2)}% (${isUp ? '+€ ' : '-€ '}${formatItEurAmount(Math.abs(tb.grossPnlEur))})</span>` +
      ` <span style="font-size:0.72rem;color:#94a3b8;font-weight:600;">/ Netto ${isNetUp ? '+€ ' : '-€ '}${formatItEurAmount(Math.abs(tb.netPnlEur))}</span>`;
  }
}

function getPortfolioAssetsWithPos() {
  if (!AppState.portfolio) return [];
  return AppState.assets
    .filter(a => AppState.portfolio[a.symbol] && AppState.portfolio[a.symbol].shares > 0)
    .map(asset => ({ asset, pos: AppState.portfolio[asset.symbol] }));
}

function getPortfolioVirtualAsset() {
  const entries = getPortfolioAssetsWithPos();
  let totalInvestedEur = 0;
  let totalCurrentValueEur = 0;
  let totalNetValueEur = 0;

  entries.forEach(({ asset, pos }) => {
    const tb = computePositionTaxBreakdown(asset, pos);
    totalInvestedEur += tb.investedEur;
    totalCurrentValueEur += tb.grossValEur;
    totalNetValueEur += tb.netValEur;
  });

  const totalPnlCashEur = totalCurrentValueEur - totalInvestedEur;
  const totalPnlPct = totalInvestedEur > 0 ? (totalPnlCashEur / totalInvestedEur) * 100 : 0;

  let periodHigh = null;
  let periodLow = null;
  if (AppState.selectedAsset?.isPortfolio && Array.isArray(AppState.renderedBars) && AppState.renderedBars.length > 0) {
    periodHigh = Math.max(...AppState.renderedBars.map(b => b.high));
    periodLow = Math.min(...AppState.renderedBars.map(b => b.low));
  }

  return {
    symbol: 'PORTAFOGLIO',
    name: entries.length > 0
      ? `Andamento Complessivo • ${entries.length} posizioni`
      : 'Andamento Complessivo Portafoglio',
    type: 'portfolio',
    exchange: 'Multi-Asset (EUR)',
    currency: 'EUR',
    price: totalCurrentValueEur,
    change: totalPnlPct,
    high: periodHigh,
    low: periodLow,
    volume: `Netto IT € ${formatItEurAmount(totalNetValueEur)}`,
    favorite: false,
    isPortfolio: true
  };
}

function selectPortfolioOverview() {
  selectAsset(getPortfolioVirtualAsset());
}

function savePortfolioPosition() {
  const symbol = currentPortfolioModalSymbol;
  if (!symbol) return;

  const shares = parseFloat(document.getElementById('portInputShares')?.value);
  const buyPrice = parseFloat(document.getElementById('portInputBuyPrice')?.value);
  const taxRegime = document.getElementById('portInputTaxRegime')?.value || 'auto';

  if (!shares || shares <= 0 || !buyPrice || buyPrice <= 0) {
    alert('Inserisci un numero valido di quote e un prezzo medio di acquisto (PMC).');
    return;
  }

  if (!AppState.portfolio) AppState.portfolio = {};
  const nextPos = {
    shares: shares,
    buyPrice: buyPrice,
    updatedAt: Date.now()
  };
  if (taxRegime !== 'auto' && ITALIAN_TAX_REGIMES[taxRegime]) {
    nextPos.taxRegime = taxRegime;
  }
  AppState.portfolio[symbol] = nextPos;

  savePortfolioToStorage();
  closePortfolioModal();
  if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio) {
    selectPortfolioOverview();
  } else {
    renderAssetList();
    updateSelectedAssetHeader();
    refreshSelectedAssetAiEvaluation();
  }
}

function deletePortfolioPosition(symbol) {
  const sym = symbol || currentPortfolioModalSymbol;
  if (!sym) return;

  if (AppState.portfolio) {
    delete AppState.portfolio[sym];
    savePortfolioToStorage(true);
  }
  closePortfolioModal();
  if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio) {
    selectPortfolioOverview();
  } else {
    renderAssetList();
    updateSelectedAssetHeader();
    refreshSelectedAssetAiEvaluation();
  }
}

function closePortfolioModal() {
  const modal = document.getElementById('modalPortfolio');
  if (modal) modal.classList.remove('open');
  currentPortfolioModalSymbol = null;
}

// --- Render Left Asset List ---
function renderAssetList() {
  const container = document.getElementById('assetListContainer');
  if (!container) return;

  const filter = AppState.activeFilter;
  const search = (document.getElementById('globalSearch').value || '').trim().toUpperCase();

  // Toggle visibility of Portfolio Sort Bar (shown only in Portfolio tab)
  const sortBar = document.getElementById('portfolioSortBar');
  if (sortBar) {
    sortBar.style.display = (filter === 'portfolio') ? 'flex' : 'none';
  }

  // --- PORTFOLIO VIEW ---
  if (filter === 'portfolio') {
    // Sync active state of sort buttons
    document.querySelectorAll('.port-sort-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-sort') === AppState.portfolioSort);
    });

    const wasInlineFocused = Boolean(document.activeElement && document.activeElement.id === 'pfInlineInput');
    const activePf = getActivePortfolioObj();
    const switcherHtml = `
      <div class="portfolio-switcher-bar" id="portfolioSwitcherBar">
        <div class="portfolio-switcher-pills">
          ${AppState.portfolios.map(pf => {
            const count = Object.keys(pf.positions || {}).length;
            const isAct = pf.id === activePf.id;
            return `
              <button type="button" class="pf-pill ${isAct ? 'active' : ''}" data-pf-id="${escapePortfolioHtml(pf.id)}" title="Seleziona portafoglio ${escapePortfolioHtml(pf.name)}">
                <span class="pf-pill-name">${escapePortfolioHtml(pf.name)}</span>
                <span class="pf-pill-count">${count}</span>
              </button>
            `;
          }).join('')}
          <button type="button" class="pf-pill pf-pill-add" id="btnShowNewPortfolioForm" title="Crea un nuovo portafoglio">+ Nuovo</button>
        </div>
        <div class="pf-switcher-actions">
          <button type="button" class="pf-mini-btn" id="btnProfilePortfolio" title="Caratteristiche portafoglio (composizione e orizzonte)">⚙️</button>
          <button type="button" class="pf-mini-btn" id="btnRenamePortfolio" title="Rinomina portafoglio attivo">✏️</button>
          ${AppState.portfolios.length > 1 ? `<button type="button" class="pf-mini-btn pf-mini-del" id="btnDeletePortfolio" title="Elimina portafoglio attivo">🗑️</button>` : ''}
        </div>
        <div class="pf-inline-form" id="pfInlineForm" style="display:${PortfolioInlineFormState.open ? 'flex' : 'none'};">
          <input type="text" id="pfInlineInput" class="pf-inline-input" placeholder="Nome portafoglio (es. ETF Lungo Termine)" maxlength="28" value="${escapePortfolioHtml(PortfolioInlineFormState.draftName)}">
          <button type="button" class="pf-inline-save" id="pfInlineSaveBtn">Salva</button>
          <button type="button" class="pf-inline-cancel" id="pfInlineCancelBtn">✕</button>
        </div>
      </div>
    `;

    const bindSwitcherEvents = () => {
      container.querySelectorAll('.pf-pill[data-pf-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          PortfolioInlineFormState = { open: false, mode: 'create', draftName: '' };
          const id = btn.getAttribute('data-pf-id');
          if (id) switchActivePortfolio(id);
        });
      });

      const formEl = document.getElementById('pfInlineForm');
      const inputEl = document.getElementById('pfInlineInput');
      const saveBtn = document.getElementById('pfInlineSaveBtn');
      const cancelBtn = document.getElementById('pfInlineCancelBtn');

      const openInline = (mode, initialVal = '') => {
        PortfolioInlineFormState = { open: true, mode, draftName: initialVal };
        if (!formEl || !inputEl) return;
        inputEl.value = initialVal;
        formEl.style.display = 'flex';
        inputEl.focus();
        inputEl.select();
      };

      const closeInline = () => {
        PortfolioInlineFormState = { open: false, mode: 'create', draftName: '' };
        if (formEl) formEl.style.display = 'none';
      };

      const btnNew = document.getElementById('btnShowNewPortfolioForm');
      if (btnNew) btnNew.addEventListener('click', (e) => { e.stopPropagation(); openInline('create', ''); });

      const btnProf = document.getElementById('btnProfilePortfolio');
      if (btnProf) btnProf.addEventListener('click', (e) => { e.stopPropagation(); openPortfolioProfileModal(activePf.id); });

      const btnRen = document.getElementById('btnRenamePortfolio');
      if (btnRen) btnRen.addEventListener('click', (e) => { e.stopPropagation(); openInline('rename', activePf.name); });

      const btnDel = document.getElementById('btnDeletePortfolio');
      if (btnDel) btnDel.addEventListener('click', () => deleteActivePortfolio());

      const submitInline = () => {
        const val = inputEl ? inputEl.value.trim() : '';
        if (!val) return;
        const mode = PortfolioInlineFormState.mode;
        closeInline();
        if (mode === 'rename') renameActivePortfolio(val);
        else createNewPortfolio(val);
      };

      if (saveBtn) saveBtn.addEventListener('click', submitInline);
      if (cancelBtn) cancelBtn.addEventListener('click', closeInline);
      if (inputEl) {
        inputEl.addEventListener('input', () => {
          PortfolioInlineFormState.draftName = inputEl.value;
        });
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submitInline();
          if (e.key === 'Escape') closeInline();
        });
        if (PortfolioInlineFormState.open && wasInlineFocused) {
          inputEl.focus();
          const len = inputEl.value.length;
          inputEl.setSelectionRange(len, len);
        }
      }
    };

    const portfolioSymbols = Object.keys(AppState.portfolio || {});
    const portfolioAssets = AppState.assets.filter(asset => {
      const isOwned = portfolioSymbols.includes(asset.symbol);
      const matchesSearch = !search ||
        asset.symbol.toUpperCase().includes(search) ||
        asset.name.toUpperCase().includes(search);
      return isOwned && matchesSearch;
    });

    document.getElementById('assetCountText').textContent = `${portfolioAssets.length} Posizioni • ${activePf.name}`;

    let switcherHost = document.getElementById('portfolioSwitcherHost');
    let contentHost = document.getElementById('portfolioContentHost');
    if (!switcherHost || !contentHost) {
      container.innerHTML = '<div id="portfolioSwitcherHost"></div><div id="portfolioContentHost"></div>';
      switcherHost = document.getElementById('portfolioSwitcherHost');
      contentHost = document.getElementById('portfolioContentHost');
    }

    const switcherSig = AppState.portfolios
      .map(p => `${p.id}:${p.name}:${p.composition || 'misto'}:${p.horizon || '>12 MESI'}:${Object.keys(p.positions || {}).length}`)
      .join('|') + '|' + activePf.id;

    if (switcherHost.dataset.sig !== switcherSig) {
      switcherHost.innerHTML = switcherHtml;
      switcherHost.dataset.sig = switcherSig;
      bindSwitcherEvents();
    }

    if (portfolioAssets.length === 0) {
      contentHost.innerHTML = `
        <div class="portfolio-empty-state">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">💼</div>
          <h4 style="font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 6px;">${escapePortfolioHtml(activePf.name)} è vuoto</h4>
          <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.45; margin-bottom: 12px;">
            Aggiungi qualsiasi azione, ETF, crypto o certificato cliccando sul tasto <strong>💼+</strong> accanto all'asset.
          </p>
          <button class="btn-primary" id="btnExploreAssetsFromEmptyPort" style="font-size: 0.75rem; padding: 6px 14px;">
            Esplora Azioni
          </button>
        </div>
      `;
      const btnExp = document.getElementById('btnExploreAssetsFromEmptyPort');
      if (btnExp) {
        btnExp.onclick = () => {
          const stockChip = document.querySelector('.chip-btn[data-filter="stock"]');
          if (stockChip) stockChip.click();
        };
      }
      renderMobileTickerCarousel();
      renderPortfolioAiAnalysisSection();
      return;
    }

    // Sort portfolio positions based on active toggle
    if (AppState.portfolioSort === 'alpha') {
      portfolioAssets.sort((a, b) => a.symbol.localeCompare(b.symbol));
    } else {
      // Default: 'pnl' (dal migliore al peggiore in % di rendimento)
      portfolioAssets.sort((a, b) => {
        const posA = AppState.portfolio[a.symbol];
        const posB = AppState.portfolio[b.symbol];
        const curA = a.price != null ? a.price : (posA?.buyPrice || 0);
        const curB = b.price != null ? b.price : (posB?.buyPrice || 0);
        const pnlPctA = (posA && posA.buyPrice > 0) ? ((curA - posA.buyPrice) / posA.buyPrice) * 100 : -Infinity;
        const pnlPctB = (posB && posB.buyPrice > 0) ? ((curB - posB.buyPrice) / posB.buyPrice) * 100 : -Infinity;
        return pnlPctB - pnlPctA; // descending
      });
    }

    // Overall portfolio metrics in EUR (Gross & Net of Italian Capital Gains Tax)
    let totalInvestedEur = 0;
    let totalCurrentValueEur = 0;
    let totalNetValueEur = 0;
    let totalTaxEur = 0;
    const taxBySymbol = new Map();

    portfolioAssets.forEach(asset => {
      const pos = AppState.portfolio[asset.symbol];
      if (pos) {
        const tb = computePositionTaxBreakdown(asset, pos);
        taxBySymbol.set(asset.symbol, tb);
        totalInvestedEur += tb.investedEur;
        totalCurrentValueEur += tb.grossValEur;
        totalNetValueEur += tb.netValEur;
        totalTaxEur += tb.taxEur;
      }
    });

    const totalPnlCashEur = totalCurrentValueEur - totalInvestedEur;
    const totalPnlPct = totalInvestedEur > 0 ? (totalPnlCashEur / totalInvestedEur) * 100 : 0;
    const isTotalPnlUp = totalPnlCashEur >= 0;
    const totalNetPnlEur = totalNetValueEur - totalInvestedEur;
    const isNetPnlUp = totalNetPnlEur >= 0;

    const isPortfolioSelected = Boolean(AppState.selectedAsset && AppState.selectedAsset.isPortfolio);
    const summaryHtml = `
      <div class="portfolio-summary-card ${isPortfolioSelected ? 'selected' : ''}" id="portfolioSummaryCard" title="Clicca per visualizzare il grafico dell'intero portafoglio">
        <div class="port-sum-row">
          <div>
            <div class="port-sum-label">💼 ${escapePortfolioHtml(activePf.name)} <span class="port-chart-link-pill">📈 Grafico</span></div>
            <div class="port-sum-val">€ ${formatItEurAmount(totalCurrentValueEur)} <span class="port-sum-gross-tag">Lordo</span></div>
          </div>
          <div style="text-align: right;">
            <div class="port-sum-label">P&L Lordo</div>
            <div class="port-sum-pnl ${isTotalPnlUp ? 'badge-up' : 'badge-down'}">
              ${isTotalPnlUp ? '▲ +' : '▼ '}${Math.abs(totalPnlPct).toFixed(2)}% (${isTotalPnlUp ? '+€ ' : '-€ '}${formatItEurAmount(Math.abs(totalPnlCashEur))})
            </div>
          </div>
        </div>
        <div class="port-sum-tax-bar">
          <div class="port-sum-tax-item">
            <span class="port-sum-tax-lbl">Netto Tasse IT</span>
            <strong class="port-sum-tax-val">€ ${formatItEurAmount(totalNetValueEur)}</strong>
          </div>
          <div class="port-sum-tax-item" style="text-align: right;">
            <span class="port-sum-tax-lbl">Imposta stimata • P&L Netto</span>
            <strong class="port-sum-tax-sub">
              <span class="${totalTaxEur > 0 ? 'port-tax-deduct' : ''}">${totalTaxEur > 0 ? '-€ ' + formatItEurAmount(totalTaxEur) : '€ 0,00'}</span>
              <span class="port-sum-net-pnl ${isNetPnlUp ? 'is-up' : 'is-down'}">(${isNetPnlUp ? '+€ ' : '-€ '}${formatItEurAmount(Math.abs(totalNetPnlEur))})</span>
            </strong>
          </div>
        </div>
        <div class="port-sum-sub">
          <span>Capitale Investito: <strong>€ ${formatItEurAmount(totalInvestedEur)}</strong></span>
          <span>Posizioni Attive: <strong>${portfolioAssets.length}</strong></span>
        </div>
        <div class="port-sum-profile-row">
          <span class="port-profile-chip">📊 ${escapePortfolioHtml(formatPortfolioCompositionLabel(activePf.composition))}</span>
          <span class="port-profile-chip">⏱ ${escapePortfolioHtml(activePf.horizon || '>12 MESI')}</span>
          <span class="port-profile-chip">💰 € ${(activePf.budgetEur || 2000).toLocaleString('it-IT', { useGrouping: 'always' })}</span>
          <span class="port-profile-chip">🛡️ ${escapePortfolioHtml(formatPortfolioRiskLabel(activePf.riskProfile))}</span>
        </div>
      </div>
    `;

    const cardsHtml = portfolioAssets.map(asset => {
      const pos = AppState.portfolio[asset.symbol];
      const isSelected = AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol;
      const tb = taxBySymbol.get(asset.symbol) || computePositionTaxBreakdown(asset, pos);
      const isPnlUp = tb.grossPnlEur >= 0;

      const weightPct = totalCurrentValueEur > 0 ? (tb.grossValEur / totalCurrentValueEur) * 100 : 0;
      const isNonEur = (asset.currency || '').toUpperCase() !== 'EUR';
      const formattedPrice = asset.price != null ? formatCurrency(asset.price, asset) : '—';
      const formattedPmc = formatCurrency(pos.buyPrice, asset);
      const advice = getPortfolioAiAdvice(asset, pos, tb.curPrice);
      const symEsc = escapePortfolioHtml(asset.symbol);
      const isTaxOpen = currentOpenTaxPopoverSymbol === asset.symbol;

      return `
        <div class="portfolio-card ${isSelected ? 'selected' : ''} ${isPnlUp ? 'is-up' : 'is-down'}" data-symbol="${symEsc}">
          <div class="port-card-top">
            <div class="port-card-identity">
              <span class="asset-symbol">${symEsc}</span>
              <span class="asset-type-badge type-${asset.type}">${asset.type === 'certificate' ? 'CERT' : (asset.type === 'bond' ? 'BOND' : asset.type)}</span>
              <span class="port-shares-pill">${pos.shares} quote</span>
            </div>
            <div class="port-card-actions">
              <span class="port-weight-pill" title="Peso della posizione nel portafoglio">Peso ${weightPct.toFixed(0)}%</span>
              <button class="port-edit-btn" data-action="edit" data-symbol="${symEsc}" title="Modifica posizione">✏️</button>
              <button class="port-edit-btn" data-action="delete" data-symbol="${symEsc}" title="Rimuovi dal portafoglio">🗑️</button>
            </div>
          </div>

          <div class="port-card-asset-name">${escapePortfolioHtml(asset.name)}</div>

          <div class="port-card-metrics">
            <div>
              <div class="port-metric-sub">PMC: ${formattedPmc} • Attuale: ${formattedPrice}</div>
            </div>
            <div class="port-metric-right">
              <div class="port-pnl-pill ${isPnlUp ? 'badge-up' : 'badge-down'}">
                ${isPnlUp ? '▲ +' : '▼ '}${Math.abs(tb.grossPnlPct).toFixed(2)}% (${isPnlUp ? '+€ ' : '-€ '}${formatItEurAmount(Math.abs(tb.grossPnlEur))})
              </div>
            </div>
          </div>

          <div class="port-val-tax-grid">
            <div class="port-val-box port-val-gross">
              <div class="port-val-label">Controvalore Lordo</div>
              <div class="port-val-amount">€ ${formatItEurAmount(tb.grossValEur)}</div>
              <div class="port-val-sub">
                ${isNonEur ? formatCurrency(tb.grossValNative, asset) : `Inv. € ${formatItEurAmount(tb.investedEur)}`}
              </div>
            </div>
            <div class="port-val-box port-val-net">
              <div class="port-val-label-row">
                <span class="port-val-label">Netto IT <span class="port-tax-rate-chip">${escapePortfolioHtml(tb.taxProfile.rateLabel)}</span></span>
                <button type="button"
                  class="port-tax-info-btn"
                  popovertarget="portTaxDetailPopover"
                  popovertargetaction="show"
                  data-symbol="${symEsc}"
                  aria-expanded="${isTaxOpen ? 'true' : 'false'}"
                  aria-label="Dettaglio tasse Italia per ${symEsc}">ⓘ</button>
              </div>
              <div class="port-val-amount">€ ${formatItEurAmount(tb.netValEur)}</div>
              <div class="port-val-sub">
                ${tb.taxEur > 0
                  ? `Tasse: <span class="port-tax-deduct">-€ ${formatItEurAmount(tb.taxEur)}</span>`
                  : (tb.grossPnlEur < 0 ? 'Tasse: € 0,00 (minusv.)' : 'Tasse: € 0,00')
                }
              </div>
            </div>
          </div>

          <div class="port-weight-bar-track" title="Quota sul totale del portafoglio: ${weightPct.toFixed(1)}%">
            <div class="port-weight-bar-fill" style="width:${Math.min(100, weightPct).toFixed(1)}%"></div>
          </div>

          <!-- IA Suggestion Box -->
          <div class="port-ai-advice-box">
            <div class="port-ai-header">
              <span class="port-ai-badge ${advice.badgeClass}">IA: ${advice.action}</span>
            </div>
            <div class="port-ai-text">${advice.text}</div>
          </div>
        </div>
      `;
    }).join('');

    const holdingsGroupHtml = `
      <div class="portfolio-holdings-group">
        <div class="portfolio-holdings-header">
          <span>TITOLI IN PORTAFOGLIO</span>
          <span class="portfolio-holdings-badge">✓ ${portfolioAssets.length} ${portfolioAssets.length === 1 ? 'asset' : 'asset'}</span>
        </div>
        ${cardsHtml}
      </div>
    `;

    contentHost.innerHTML = summaryHtml + holdingsGroupHtml;

    const sumCard = document.getElementById('portfolioSummaryCard');
    if (sumCard) {
      sumCard.addEventListener('click', () => {
        selectPortfolioOverview();
      });
    }

    // Attach click events on portfolio cards
    container.querySelectorAll('.portfolio-card').forEach(card => {
      card.addEventListener('click', () => {
        const sym = card.getAttribute('data-symbol');
        const found = AppState.assets.find(a => a.symbol === sym);
        if (found) {
          selectAsset(found);
          if (window.innerWidth <= 900) {
            setMobileActivePage('page-analysis');
          }
        }
      });
    });

    // Attach Italian tax detail popover triggers (stop card selection propagation)
    container.querySelectorAll('.port-tax-info-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sym = btn.getAttribute('data-symbol');
        const popover = document.getElementById('portTaxDetailPopover');
        if (!sym || !popover) return;
        const isAlreadyOpen = typeof popover.matches === 'function' && (popover.matches(':popover-open') || popover.classList.contains(':popover-open'));
        if (isAlreadyOpen && currentOpenTaxPopoverSymbol === sym) {
          e.preventDefault();
          currentOpenTaxPopoverSymbol = null;
          syncTaxPopoverAriaExpanded(false);
          if (typeof popover.hidePopover === 'function') {
            try { popover.hidePopover(); } catch (err) {}
          }
          return;
        }
        renderTaxDetailPopoverContent(sym);
      });
    });

    // Keep open tax popover synchronized on live price polls
    const openTaxPopover = document.getElementById('portTaxDetailPopover');
    if (openTaxPopover && currentOpenTaxPopoverSymbol && typeof openTaxPopover.matches === 'function' && (openTaxPopover.matches(':popover-open') || openTaxPopover.classList.contains(':popover-open'))) {
      if (AppState.portfolio && AppState.portfolio[currentOpenTaxPopoverSymbol]) {
        renderTaxDetailPopoverContent(currentOpenTaxPopoverSymbol);
      } else if (typeof openTaxPopover.hidePopover === 'function') {
        try { openTaxPopover.hidePopover(); } catch (err) {}
      }
    }

    // Attach edit / delete handlers
    container.querySelectorAll('.port-edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sym = btn.getAttribute('data-symbol');
        const action = btn.getAttribute('data-action');
        if (action === 'edit') {
          openPortfolioModal(sym);
        } else if (action === 'delete') {
          deletePortfolioPosition(sym);
        }
      });
    });

    renderMobileTickerCarousel();
    renderPortfolioAiAnalysisSection();
    return;
  }

  // --- STANDARD ASSET LIST VIEW (Azioni, ETF, Crypto, Certificati, Preferiti) ---
  const filtered = AppState.assets.filter(asset => {
    const matchesFilter = (filter === 'all') ||
      (filter === 'watchlist' && asset.favorite) ||
      (asset.type === filter);

    const certIsin = asset.certificateData && asset.certificateData.isin ? asset.certificateData.isin.toUpperCase() : '';
    const matchesSearch = !search ||
      asset.symbol.toUpperCase().includes(search) ||
      (asset.marketSymbol && asset.marketSymbol.toUpperCase().includes(search)) ||
      asset.name.toUpperCase().includes(search) ||
      (asset.isin && asset.isin.toUpperCase().includes(search)) ||
      (certIsin && certIsin.includes(search));

    return matchesFilter && matchesSearch;
  });

  document.getElementById('assetCountText').textContent = `${filtered.length} Asset Disponibili`;

  if (filtered.length === 0 && search) {
    const rawQuery = (document.getElementById('globalSearch').value || '').trim();
    container.dataset.listSig = `EMPTY:${search}:${filter}`;
    container.innerHTML = `
      <div class="global-search-empty">
        <div>Nessun asset locale trovato per "<strong>${escapePortfolioHtml(rawQuery)}</strong>".</div>
        <button type="button" class="global-search-add-btn" id="globalSearchAddBtn">
          + Cerca e aggiungi "${escapePortfolioHtml(rawQuery)}"
        </button>
      </div>
    `;
    const addBtn = document.getElementById('globalSearchAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        if (typeof window.openAddAssetModalWithQuery === 'function') {
          window.openAddAssetModalWithQuery(rawQuery, filter);
        } else {
          document.getElementById('addCustomTickerBtn')?.click();
        }
      });
    }
    renderMobileTickerCarousel();
    return;
  }

  // Migliori 10 del giorno in cima alle schede di categoria (nascosti durante la ricerca)
  const topPicks = (!search && TOP_PICKS_TYPES.includes(filter)) ? buildTopPicksSection(filter) : null;
  const listSig = (topPicks ? `${topPicks.sig}#` : '')
    + filtered.map(a => `${a.symbol}:${Boolean(AppState.portfolio && AppState.portfolio[a.symbol])}`).join('|');
  const canPatchInPlace = container.dataset.listSig === listSig
    && Boolean(container.querySelector('.asset-item') || (topPicks && filtered.length === 0 && container.querySelector('#topPicksSection')));

  if (canPatchInPlace) {
    filtered.forEach(asset => {
      const el = container.querySelector(`.asset-item[data-symbol="${CSS.escape(asset.symbol)}"]`);
      if (!el) return;
      const isSelected = Boolean(AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol);
      el.classList.toggle('selected', isSelected);

      const isUp = (asset.change ?? 0) >= 0;
      const formattedPrice = asset.price != null ? formatCurrency(asset.price, asset) : '—';
      const formattedChange = asset.change != null ? `${isUp ? '+' : ''}${asset.change.toFixed(2)}%` : '—';
      const priceEl = el.querySelector('.asset-price');
      const changeEl = el.querySelector('.asset-change');
      if (priceEl && priceEl.textContent !== formattedPrice) priceEl.textContent = formattedPrice;
      if (changeEl) {
        if (changeEl.textContent !== formattedChange) changeEl.textContent = formattedChange;
        changeEl.className = `asset-change ${asset.change != null ? (isUp ? 'badge-up' : 'badge-down') : ''}`;
      }
    });
    renderMobileTickerCarousel();
    return;
  }

  container.dataset.listSig = listSig;
  const ownEmptyHtml = topPicks && filtered.length === 0
    ? '<div class="watchlist-own-empty">Nessun titolo di questa categoria nella tua watchlist: tocca uno dei migliori 10 per aggiungerlo.</div>'
    : '';
  container.innerHTML = (topPicks ? topPicks.html : '') + ownEmptyHtml + filtered.map(asset => {
    const isSelected = AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol;
    const isUp = (asset.change ?? 0) >= 0;
    const changeBadgeClass = isUp ? 'badge-up' : 'badge-down';
    const changeSign = isUp ? '+' : '';
    const formattedPrice = asset.price != null ? formatCurrency(asset.price, asset) : '—';
    const formattedChange = asset.change != null ? `${changeSign}${asset.change.toFixed(2)}%` : '—';
    const isInPort = Boolean(AppState.portfolio && AppState.portfolio[asset.symbol]);

    return `
      <div class="asset-item ${isSelected ? 'selected' : ''}" data-symbol="${asset.symbol}">
        <div class="asset-meta">
          <div class="asset-symbol-row">
            <span class="asset-symbol">${asset.symbol}</span>
            <span class="asset-badge-slot"><span class="asset-type-badge type-${asset.type}">${asset.type === 'certificate' ? 'CERT' : (asset.type === 'bond' ? 'BOND' : asset.type)}</span></span>
            <button class="portfolio-btn ${isInPort ? 'in-portfolio' : ''}" data-symbol="${asset.symbol}" title="${isInPort ? 'In Portafoglio (modifica)' : 'Aggiungi al Portafoglio'}">
              ${isInPort ? '💼' : '💼+'}
            </button>
            <span class="asset-del-slot"><button class="delete-btn" title="Elimina asset">🗑️</button></span>
          </div>
          <span class="asset-name" title="${asset.name}">${asset.name}</span>
        </div>

        <div class="asset-price-box">
          <span class="asset-price">${formattedPrice}</span>
          <span class="asset-change ${asset.change != null ? changeBadgeClass : ''}">${formattedChange}</span>
        </div>
      </div>
    `;
  }).join('');

  // Render mobile horizontal quick ticker carousel if on mobile
  renderMobileTickerCarousel();

  if (topPicks) bindTopPicksEvents(container, filter);

  // Attach click events
  container.querySelectorAll('.asset-item').forEach(el => {
    el.addEventListener('click', () => {
      const sym = el.getAttribute('data-symbol');
      const found = AppState.assets.find(a => a.symbol === sym);
      if (found) {
        selectAsset(found);
        if (window.innerWidth <= 900) {
          setMobileActivePage('page-analysis');
        }
      }
    });

    // Portfolio button handler
    const portBtn = el.querySelector('.portfolio-btn');
    if (portBtn) {
      portBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sym = portBtn.getAttribute('data-symbol');
        openPortfolioModal(sym);
      });
    }

    // Delete button handler
    const deleteBtn = el.querySelector('.delete-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent row selection
        const sym = el.getAttribute('data-symbol');
        AppState.assets = AppState.assets.filter(a => a.symbol !== sym);
        if (AppState.portfolio) {
          delete AppState.portfolio[sym];
          savePortfolioToStorage(true);
        }
        for (const key of Object.keys(AppState.cachedBars)) {
          if (key.startsWith(`${sym}_`)) {
            delete AppState.cachedBars[key];
            delete AppState.barsLastUpdated[key];
          }
        }
        if (AppState.selectedAsset && AppState.selectedAsset.symbol === sym) {
          const next = AppState.assets[0];
          if (next) selectAsset(next);
        }
        saveAssetsToStorage(true);
        saveHistoryToStorage();
        renderAssetList();
        renderCertificatesRadar();
        updateSelectedAssetHeader();
      });
    }
  });
}

function formatCurrency(val, assetOrCurrency) {
  if (val === undefined || val === null || isNaN(val)) return '-';
  const sym = getCurrencySymbol(assetOrCurrency);
  const absVal = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  // Sempre formato italiano (virgola decimale), come nel resto dell'app
  const digits = absVal < 0.01 && absVal > 0 ? 4 : 2;
  const formattedNum = absVal.toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${sign}${sym} ${formattedNum}`;
}

// --- Select Asset ---
function selectAsset(asset) {
  AppState.selectedAsset = asset;
  if (asset && !asset.isPortfolio) {
    AppState.lastRealAsset = asset;
  }
  renderAssetList();
  updateSelectedAssetHeader();
  updateBrokerLinks(asset);
  updateRiskCalculatorPreloads(asset, true);
  if (asset.type === 'certificate') {
    populateCertificateDetails(asset);
  }
  loadNotesForAsset(asset);
  const cached = AppState.cachedBars[`${asset.symbol}_${AppState.activeTimeframe}`] || AppState.cachedBars[`${asset.symbol}_DAILY`];
  updateAiInvestmentEvaluation(asset, cached);
  renderPortfolioAiAnalysisSection();
  updateMobileTickerCarouselActive(asset.symbol);
  loadAndRenderChart(asset, AppState.activeTimeframe);
}

function updateSelectedAssetHeader() {
  if (!AppState.selectedAsset) return;
  if (AppState.selectedAsset.isPortfolio) {
    AppState.selectedAsset = getPortfolioVirtualAsset();
  }
  const asset = AppState.selectedAsset;

  const typeDisplay = asset.isPortfolio
    ? 'PORTAFOGLIO'
    : (asset.type === 'certificate' ? 'CERTIFICATO' : (asset.type === 'bond' ? 'OBBLIGAZIONE' : asset.type.toUpperCase()));
  const badgeTypeClass = asset.isPortfolio ? 'etf' : asset.type;
  document.getElementById('activeSymbol').innerHTML = `${asset.symbol} <span class="asset-type-badge type-${badgeTypeClass}" id="activeType">${typeDisplay}</span>`;
  document.getElementById('activeName').textContent = `${asset.name} • ${asset.exchange}${asset.isin ? ` • ISIN ${asset.isin}` : ''}`;

  const isUp = (asset.change ?? 0) >= 0;
  const changeEl = document.getElementById('activeChange');
  if (asset.change != null) {
    changeEl.className = `big-change ${isUp ? 'badge-up' : 'badge-down'}`;
    changeEl.textContent = `${isUp ? '+' : ''}${asset.change.toFixed(2)}%`;
  } else {
    changeEl.className = 'big-change';
    changeEl.textContent = '—';
  }

  document.getElementById('activePrice').textContent = asset.price != null ? formatCurrency(asset.price, asset) : '—';
  document.getElementById('activeHigh').textContent = asset.high ? formatCurrency(asset.high, asset) : '—';
  document.getElementById('activeLow').textContent = asset.low ? formatCurrency(asset.low, asset) : '—';
  document.getElementById('activeVolume').textContent = asset.volume || '—';

  const favBtn = document.getElementById('favoriteToggleBtn');
  if (favBtn) {
    favBtn.style.display = asset.isPortfolio ? 'none' : '';
    favBtn.className = `fav-toggle-btn ${asset.favorite ? 'active' : ''}`;
  }

  const portBtn = document.getElementById('headerPortfolioBtn');
  if (portBtn) {
    portBtn.style.display = asset.isPortfolio ? 'none' : '';
    const inPort = Boolean(AppState.portfolio && AppState.portfolio[asset.symbol]);
    portBtn.className = `fav-toggle-btn ${inPort ? 'active' : ''}`;
    portBtn.style.color = inPort ? '#38bdf8' : 'var(--text-muted)';
    portBtn.title = inPort ? 'Posizione in Portafoglio (modifica)' : 'Aggiungi al Portafoglio';
  }

  // Update Data Source Badge
  const sourceBadge = document.getElementById('activeSourceBadge');
  if (sourceBadge) {
    if (asset.isPortfolio) {
      sourceBadge.textContent = '● Portafoglio Live (EUR)';
      sourceBadge.style.background = 'rgba(139, 92, 246, 0.18)';
      sourceBadge.style.color = '#c4b5fd';
      sourceBadge.style.border = '1px solid rgba(139, 92, 246, 0.4)';
      sourceBadge.title = 'Andamento aggregato in tempo reale di tutte le posizioni in portafoglio convertite in EUR';
    } else if (asset.type === 'crypto') {
      sourceBadge.textContent = '● Binance Live';
      sourceBadge.style.background = 'rgba(16, 185, 129, 0.15)';
      sourceBadge.style.color = '#10b981';
      sourceBadge.style.border = '1px solid rgba(16, 185, 129, 0.3)';
      sourceBadge.title = 'Prezzo e storico candele in tempo reale dai server ufficiali di Binance';
    } else {
      sourceBadge.textContent = '● Yahoo Finance Live';
      sourceBadge.style.background = 'rgba(56, 189, 248, 0.15)';
      sourceBadge.style.color = '#38bdf8';
      sourceBadge.style.border = '1px solid rgba(56, 189, 248, 0.3)';
      sourceBadge.title = 'Prezzo e storico candele reali da Yahoo Finance / Wall St. (senza chiave API)';
    }
  }
}

// --- Direct Platform Deep Links ---
function updateBrokerLinks(asset) {
  const sym = asset.symbol;

  // 1. TradingView
  const tvLink = document.getElementById('linkTradingView');
  if (asset.isPortfolio) {
    tvLink.href = 'https://www.tradingview.com/chart/';
    const binanceLink = document.getElementById('linkBinance');
    if (binanceLink) binanceLink.style.display = 'none';
    const ibkrLink = document.getElementById('linkIBKR');
    if (ibkrLink) ibkrLink.style.display = 'none';
    return;
  }
  let tvSymbol = sym;
  if (asset.type === 'crypto') tvSymbol = `BINANCE:${sym}USDT`;
  tvLink.href = `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(tvSymbol)}`;

  // 2. Binance
  const binanceLink = document.getElementById('linkBinance');
  if (asset.type === 'crypto') {
    binanceLink.href = `https://www.binance.com/it/trade/${sym}_USDT`;
    binanceLink.style.display = 'inline-flex';
  } else {
    binanceLink.style.display = 'none';
  }

  // 3. Interactive Brokers / CED / MOT
  const ibkrLink = document.getElementById('linkIBKR');
  if (asset.type === 'certificate') {
    ibkrLink.href = `https://www.certificatiederivati.it/ricerca?q=${encodeURIComponent(sym)}`;
    ibkrLink.title = `Analisi Certificati e Derivati (CED) per ${sym}`;
  } else if (asset.type === 'bond') {
    const bondQuery = asset.isin || sym;
    ibkrLink.href = `https://www.borsaitaliana.it/borsa/obbligazioni/ricerca-avanzata.html?isin=${encodeURIComponent(bondQuery)}`;
    ibkrLink.title = `Scheda Obbligazione Borsa Italiana MOT / EuroTLX per ${bondQuery}`;
  } else {
    ibkrLink.href = `https://www.interactivebrokers.com/en/search/site_search.php?q=${encodeURIComponent(sym)}`;
    ibkrLink.title = 'Interactive Brokers Search';
  }

  // 4. Yahoo Finance / Borsa Italiana
  const yahooLink = document.getElementById('linkYahoo');
  if (asset.type === 'certificate') {
    yahooLink.href = `https://www.borsaitaliana.it/borsa/cw-e-certificates/cerca.html?isin=${encodeURIComponent(sym)}`;
    yahooLink.title = `Scheda ufficiale Borsa Italiana SeDeX per ${sym}`;
  } else if (asset.type === 'bond' && isIsinCode(asset.isin || sym)) {
    const bondIsin = asset.isin || sym;
    yahooLink.href = `https://www.simpletoolsforinvestors.eu/monitor_info.php?monitor=italia&timescale=DUR&yieldtype=G&currency=EUR&isin=${encodeURIComponent(bondIsin)}`;
    yahooLink.title = `Monitor Rendimenti & Cedole Obbligazione (${bondIsin})`;
  } else {
    yahooLink.href = `https://finance.yahoo.com/quote/${encodeURIComponent(sym)}`;
    yahooLink.title = 'Yahoo Finance';
  }
}

// --- Candlestick & Technical Indicators Generator ---
async function fetchStooqBarsKeyless(asset, isIncremental = false) {
  try {
    const stooqSym = getStooqSymbol(asset);
    const targetUrl = `https://stooq.com/q/d/l/?s=${encodeURIComponent(stooqSym)}&i=d`;
    const isValidCsv = (txt) => typeof txt === 'string' && txt.includes('Date,Open,High,Low,Close') && txt.trim().split(/\r?\n/).length > 2;
    const csvText = await fetchUrlViaKeylessGateways(targetUrl, false, isValidCsv);
    if (!isValidCsv(csvText)) return null;

    const lines = csvText.trim().split(/\r?\n/);
    const allBars = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',');
      if (cols.length >= 5) {
        const dt = new Date(`${cols[0]}T16:00:00Z`);
        const o = parseFloat(cols[1]);
        const h = parseFloat(cols[2]);
        const l = parseFloat(cols[3]);
        const c = parseFloat(cols[4]);
        const v = cols.length >= 6 && parseFloat(cols[5]) > 0 ? parseFloat(cols[5]) : null;
        if (!isNaN(dt.getTime()) && !isNaN(o) && !isNaN(c)) {
          allBars.push({ time: dt, open: o, high: h, low: l, close: c, volume: v });
        }
      }
    }

    if (allBars.length === 0) return null;

    const maxCount = isIncremental ? 5 : 1300;
    const sliced = allBars.slice(-maxCount);

    if (allBars.length > 0) {
      syncAssetQuoteFromBars(asset, allBars);
      saveAssetsToStorage();
      renderAssetList();
      if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol) {
        updateSelectedAssetHeader();
      }
    }

    return sliced;
  } catch (e) {
    return null;
  }
}

function parseYahooBarsFromResponse(fetchedData) {
  if (!isValidYahooChartPayload(fetchedData)) return { resObj: null, parsed: [] };
  const resObj = fetchedData.chart.result[0];
  const timestamps = resObj.timestamp || [];
  const q = resObj.indicators?.quote?.[0] || {};
  const parsed = [];
  for (let i = 0; i < timestamps.length; i++) {
    if (q.open && q.open[i] != null && q.close[i] != null) {
      parsed.push({
        time: new Date(timestamps[i] * 1000),
        open: parseFloat(q.open[i]),
        high: parseFloat(q.high[i] ?? Math.max(q.open[i], q.close[i])),
        low: parseFloat(q.low[i] ?? Math.min(q.open[i], q.close[i])),
        close: parseFloat(q.close[i]),
        volume: q.volume && q.volume[i] > 0 ? parseFloat(q.volume[i]) : null
      });
    }
  }
  return { resObj, parsed };
}

function isIntradaySeries(bars) {
  if (!Array.isArray(bars) || bars.length < 3) return false;
  const n = Math.min(bars.length - 1, 10);
  let totalDiff = 0;
  for (let i = bars.length - n; i < bars.length; i++) {
    const t1 = bars[i - 1].time instanceof Date ? bars[i - 1].time.getTime() : new Date(bars[i - 1].time).getTime();
    const t2 = bars[i].time instanceof Date ? bars[i].time.getTime() : new Date(bars[i].time).getTime();
    totalDiff += Math.max(0, t2 - t1);
  }
  const avgDiffMs = totalDiff / n;
  return avgDiffMs > 0 && avgDiffMs < 12 * 3600 * 1000;
}

function aggregateBarsByPeriod(bars, mode) {
  if (!Array.isArray(bars) || bars.length === 0) return [];
  if (mode === 'pair') {
    const out = [];
    for (let i = 0; i < bars.length; i += 2) {
      const b1 = bars[i];
      const b2 = bars[i + 1];
      if (!b2) {
        out.push({ ...b1, time: new Date(b1.time) });
      } else {
        out.push({
          time: new Date(b2.time),
          open: b1.open,
          high: Math.max(b1.high, b2.high),
          low: Math.min(b1.low, b2.low),
          close: b2.close,
          volume: (b1.volume || 0) + (b2.volume || 0)
        });
      }
    }
    return out;
  }

  const groups = [];
  let currentKey = null;
  let currentBar = null;

  for (const b of bars) {
    const d = b.time instanceof Date ? b.time : new Date(b.time);
    let key;
    if (mode === 'week') {
      // Group by Monday-aligned UTC week
      const dayOfWeek = (d.getUTCDay() + 6) % 7; // 0 = Mon .. 6 = Sun
      const mondayMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dayOfWeek);
      key = `W_${mondayMs}`;
    } else {
      // Group by calendar month
      key = `M_${d.getUTCFullYear()}_${d.getUTCMonth()}`;
    }

    if (key !== currentKey) {
      if (currentBar) groups.push(currentBar);
      currentKey = key;
      currentBar = {
        time: new Date(d.getTime()),
        open: b.open,
        high: b.high,
        low: b.low,
        close: b.close,
        volume: b.volume || 0
      };
    } else {
      currentBar.time = new Date(d.getTime());
      if (b.high > currentBar.high) currentBar.high = b.high;
      if (b.low < currentBar.low) currentBar.low = b.low;
      currentBar.close = b.close;
      currentBar.volume += (b.volume || 0);
    }
  }
  if (currentBar) groups.push(currentBar);
  return groups;
}

function buildTimeframeSeries(rawBars, timeframe, isCrypto = false) {
  if (!Array.isArray(rawBars) || rawBars.length === 0) return [];
  let series = rawBars.map(b => ({ ...b, time: b.time instanceof Date ? new Date(b.time.getTime()) : new Date(b.time) }));

  const intraday = isIntradaySeries(series);

  if (intraday) {
    if (timeframe === '1D') {
      calculateIndicators(series);
      // Extract the latest trading session's bars (or last 32 intraday bars for 24h crypto / full session)
      if (isCrypto) {
        return series.slice(-48);
      }
      const lastDate = series[series.length - 1].time;
      const lastDayKey = `${lastDate.getUTCFullYear()}-${lastDate.getUTCMonth()}-${lastDate.getUTCDate()}`;
      const sameDayBars = series.filter(b => {
        const d = b.time;
        return `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}` === lastDayKey;
      });
      return sameDayBars.length >= 12 ? sameDayBars : series.slice(-28);
    }
    if (timeframe === '1W') {
      calculateIndicators(series);
      const maxW = isCrypto ? 42 : 65;
      return series.slice(-maxW);
    }
  }

  // Daily series handling (powers 1M, 3M, 1Y, ALL natively, plus immediate 0ms fallback for 1D/1W)
  if (timeframe === '1Y') {
    const weekly = series.length > 90 ? aggregateBarsByPeriod(series, 'week') : series;
    calculateIndicators(weekly);
    return weekly.slice(-52);
  }

  if (timeframe === 'ALL') {
    const monthly = series.length > 180 ? aggregateBarsByPeriod(series, 'month') : (series.length > 90 ? aggregateBarsByPeriod(series, 'week') : series);
    calculateIndicators(monthly);
    return monthly.slice(-60);
  }

  calculateIndicators(series);
  const dailySliceMap = {
    '1D': 7,
    '1W': 14,
    '1M': isCrypto ? 30 : 22,
    '3M': isCrypto ? 90 : 65
  };
  const count = dailySliceMap[timeframe] || 30;
  return series.slice(-count);
}

async function fetchMasterSeriesFromSource(asset, seriesType, isIncremental = false) {
  // seriesType is 'DAILY' (used for 1M, 3M, 1Y, ALL) or 'INTRADAY_1D' / 'INTRADAY_1W' / 'INTRADAY'
  if (asset.type === 'crypto') {
    try {
      let interval = '1d';
      let limit = isIncremental ? 5 : 750;
      if (seriesType === 'INTRADAY_1D') {
        interval = '30m';
        limit = isIncremental ? 6 : 120;
      } else if (seriesType === 'INTRADAY_1W') {
        interval = '4h';
        limit = isIncremental ? 6 : 110;
      }
      const pair = asset.marketSymbol || `${asset.symbol}USDT`;
      const url = `https://api.binance.com/api/v3/klines?symbol=${pair}&interval=${interval}&limit=${limit}`;
      const res = await fetch(url);
      if (res.ok) {
        const raw = await res.json();
        if (Array.isArray(raw) && raw.length > 0) {
          return raw.map(k => ({
            time: new Date(k[0]),
            open: parseFloat(k[1]),
            high: parseFloat(k[2]),
            low: parseFloat(k[3]),
            close: parseFloat(k[4]),
            volume: parseFloat(k[5])
          }));
        }
      }
    } catch (e) {}
    return null;
  }

  // Stocks & ETFs:
  // 1. Primary: Native CORS-enabled CNBC Harmony Bars API (0 API keys, 0 CORS proxies, 0 rate limits)
  const cacheKey = seriesType === 'INTRADAY' ? `${asset.symbol}_INTRADAY` : `${asset.symbol}_DAILY`;
  const existingBars = AppState.cachedBars[cacheKey];
  const barType = seriesType === 'INTRADAY' ? '30M' : '1D';
  const cnbcBars = await fetchCnbcBarsDirect(asset, barType, isIncremental, existingBars);
  if (cnbcBars && cnbcBars.length > 0) {
    renderAssetList();
    if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol) {
      updateSelectedAssetHeader();
      updateRiskCalculatorPreloads(asset);
    }
    return cnbcBars;
  }

  // 2. Fallback: Yahoo Finance v8 keyless API
  try {
    if (seriesType === 'INTRADAY') {
      const r = '5d';
      const inv = '15m';
      const fetchedData = await fetchYahooChartRaw(asset, r, inv, isIncremental);
      const { resObj, parsed } = parseYahooBarsFromResponse(fetchedData);
      if (resObj && parsed.length > 0) {
        applyYahooMetaToAsset(asset, resObj, parsed, inv, isIncremental ? '1d' : r);
        AppState.quoteLastUpdated[asset.symbol] = Date.now();
        saveAssetsToStorage();
        renderAssetList();
        if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol) {
          updateSelectedAssetHeader();
          updateRiskCalculatorPreloads(asset);
        }
        return parsed;
      }
      return null;
    }

    let r = '2y';
    const inv = '1d';
    const fetchedData = await fetchYahooChartRaw(asset, r, inv, isIncremental);
    const { resObj, parsed } = parseYahooBarsFromResponse(fetchedData);
    if (resObj && parsed.length > 0) {
      applyYahooMetaToAsset(asset, resObj, parsed, inv, isIncremental ? '5d' : r);
      AppState.quoteLastUpdated[asset.symbol] = Date.now();
      saveAssetsToStorage();
      renderAssetList();
      if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol) {
        updateSelectedAssetHeader();
        updateRiskCalculatorPreloads(asset);
      }
      return parsed;
    }
  } catch (e) {
    console.log('Stock fallback fetch error:', e);
  }

  return null;
}

function renderChartFromBars(rawBars, timeframe = AppState.activeTimeframe) {
  // Ricordata per ridisegnare la stessa serie quando si ridimensiona una colonna
  AppState.chartNoData = null;
  AppState.chartShown = { symbol: AppState.selectedAsset?.symbol, timeframe, bars: rawBars };
  const isCrypto = Boolean(AppState.selectedAsset && AppState.selectedAsset.type === 'crypto');
  const visibleBars = buildTimeframeSeries(rawBars, timeframe, isCrypto);
  AppState.renderedBars = visibleBars;
  renderMainChart(visibleBars);
  renderRsiChart(visibleBars);
  renderMacdChart(visibleBars);
  updateTechnicalDecisionBanner(visibleBars);
}

function getPortfolioBucketKey(dateObj, isIntradayTf) {
  const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
  if (isIntradayTf) {
    const slotMs = 30 * 60 * 1000;
    return Math.floor(d.getTime() / slotMs) * slotMs;
  }
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12, 0, 0);
}

function getPortfolioAssetBarsForTf(asset, timeframe) {
  const isCrypto = asset.type === 'crypto';
  const isIntradayTf = timeframe === '1D' || timeframe === '1W';
  const dailyKey = `${asset.symbol}_DAILY`;
  const primaryKey = isIntradayTf
    ? (isCrypto ? `${asset.symbol}_${timeframe}` : `${asset.symbol}_INTRADAY`)
    : dailyKey;

  const primaryBars = AppState.cachedBars[primaryKey];
  if (primaryBars && primaryBars.length >= (isIntradayTf ? 5 : 10)) {
    return primaryBars;
  }
  return AppState.cachedBars[dailyKey] || AppState.cachedBars[`${asset.symbol}_3M`] || AppState.cachedBars[`${asset.symbol}_1M`] || null;
}

function buildPortfolioCompositeBars(entries, timeframe) {
  if (!entries || entries.length === 0) return [];
  const isIntradayTf = timeframe === '1D' || timeframe === '1W';
  const bucketMaps = {};
  const lastKnown = {};
  const allTimestamps = new Set();

  entries.forEach(({ asset, pos }) => {
    const rawBars = getPortfolioAssetBarsForTf(asset, timeframe);
    const fallbackPrice = asset.price != null ? asset.price : pos.buyPrice;
    const flatBar = { open: fallbackPrice, high: fallbackPrice, low: fallbackPrice, close: fallbackPrice, volume: 0 };

    if (!rawBars || rawBars.length === 0) {
      bucketMaps[asset.symbol] = new Map();
      lastKnown[asset.symbol] = flatBar;
      return;
    }

    const map = new Map();
    rawBars.forEach(b => {
      const ts = getPortfolioBucketKey(b.time, isIntradayTf);
      map.set(ts, b);
      allTimestamps.add(ts);
    });
    bucketMaps[asset.symbol] = map;
    lastKnown[asset.symbol] = rawBars[0];
  });

  if (allTimestamps.size === 0) {
    // Fallback if no asset has historical bars yet (e.g. certificates-only portfolio)
    const now = Date.now();
    const totalEur = entries.reduce((sum, { asset, pos }) => {
      const p = asset.price != null ? asset.price : pos.buyPrice;
      return sum + convertToEur(pos.shares * p, asset);
    }, 0);
    return [
      { time: new Date(now - 86400000), open: totalEur, high: totalEur, low: totalEur, close: totalEur, volume: 0 },
      { time: new Date(now), open: totalEur, high: totalEur, low: totalEur, close: totalEur, volume: 0 }
    ];
  }

  const sortedTs = Array.from(allTimestamps).sort((a, b) => a - b);
  const composite = sortedTs.map((ts, idx) => {
    let o = 0, h = 0, l = 0, c = 0, v = 0;
    const isLast = idx === sortedTs.length - 1;

    entries.forEach(({ asset, pos }) => {
      const b = bucketMaps[asset.symbol].get(ts);
      if (b) lastKnown[asset.symbol] = b;
      const curBar = lastKnown[asset.symbol];
      const barClose = (isLast && asset.price != null) ? asset.price : curBar.close;

      o += convertToEur(pos.shares * curBar.open, asset);
      h += convertToEur(pos.shares * Math.max(curBar.high, barClose), asset);
      l += convertToEur(pos.shares * Math.min(curBar.low, barClose), asset);
      c += convertToEur(pos.shares * barClose, asset);
      v += curBar.volume || 0;
    });

    return {
      time: new Date(ts),
      open: o,
      high: Math.max(o, h, c),
      low: Math.min(o, l, c),
      close: c,
      volume: v
    };
  });

  return composite;
}

async function loadAndRenderPortfolioChart(timeframe, options = {}) {
  const entries = getPortfolioAssetsWithPos();
  if (entries.length === 0) {
    AppState.renderedBars = [];
    showChartNoData(
      getPortfolioVirtualAsset(),
      'Portafoglio vuoto',
      'Aggiungi almeno un titolo al portafoglio per vedere il grafico complessivo'
    );
    return;
  }

  const immediateBars = buildPortfolioCompositeBars(entries, timeframe);
  if (immediateBars.length >= 2) {
    renderChartFromBars(immediateBars, timeframe);
    updateSelectedAssetHeader();
    updateAiInvestmentEvaluation(AppState.selectedAsset, AppState.renderedBars);
    renderPortfolioHealthPane();
  }

  if (options.renderOnly) return;

  const isIntradayTf = timeframe === '1D' || timeframe === '1W';
  const fetchTasks = entries
    .filter(({ asset }) => asset.type !== 'certificate')
    .map(async ({ asset }) => {
      const isCrypto = asset.type === 'crypto';
      const primaryKey = isIntradayTf
        ? (isCrypto ? `${asset.symbol}_${timeframe}` : `${asset.symbol}_INTRADAY`)
        : `${asset.symbol}_DAILY`;
      const seriesType = isIntradayTf
        ? (isCrypto ? `INTRADAY_${timeframe}` : 'INTRADAY')
        : 'DAILY';

      const existing = AppState.cachedBars[primaryKey];
      const lastUpd = AppState.barsLastUpdated[primaryKey] || 0;
      const minNeeded = isIntradayTf ? 10 : 30;
      const hasEnough = existing && existing.length >= minNeeded;
      const needsFetch = !hasEnough || options.forceIncremental || (Date.now() - lastUpd >= INCREMENTAL_SYNC_COOLDOWN_MS);
      if (!needsFetch) return false;

      AppState.barsLastUpdated[primaryKey] = Date.now();
      const fetched = await fetchMasterSeriesFromSource(asset, seriesType, hasEnough);
      if (fetched && fetched.length > 0) {
        AppState.cachedBars[primaryKey] = hasEnough
          ? mergeHistoricalBars(existing, fetched)
          : fetched;
        AppState.barsLastUpdated[primaryKey] = Date.now();
        return true;
      }
      return false;
    });

  const results = await Promise.allSettled(fetchTasks);
  const anyUpdated = results.some(r => r.status === 'fulfilled' && r.value === true);
  if (anyUpdated) {
    saveHistoryToStorage();
    if (AppState.selectedAsset && AppState.selectedAsset.isPortfolio && AppState.activeTimeframe === timeframe) {
      const updatedBars = buildPortfolioCompositeBars(getPortfolioAssetsWithPos(), timeframe);
      if (updatedBars.length >= 2) {
        renderChartFromBars(updatedBars, timeframe);
        updateSelectedAssetHeader();
        updateAiInvestmentEvaluation(AppState.selectedAsset, AppState.renderedBars);
        renderPortfolioHealthPane();
      }
    }
  }
}

async function loadAndRenderChart(asset, timeframe, options = {}) {
  // Solo ridisegno (per esempio mentre si trascina il bordo di una colonna): mai un download né un
  // ricalcolo del portafoglio. Si ripete quello che è a schermo, serie o messaggio "nessun dato".
  if (options.noFetch) {
    const shown = AppState.chartShown;
    const noData = AppState.chartNoData;
    if (shown && shown.symbol === asset?.symbol && shown.timeframe === timeframe) renderChartFromBars(shown.bars, timeframe);
    else if (noData && noData.symbol === asset?.symbol && noData.timeframe === timeframe) showChartNoData(...noData.args);
    return;
  }
  if (asset && asset.isPortfolio) {
    return loadAndRenderPortfolioChart(timeframe, options);
  }
  const isCrypto = asset.type === 'crypto';
  const isIntradayTf = timeframe === '1D' || timeframe === '1W';
  const dailyKey = `${asset.symbol}_DAILY`;
  const primaryKey = isIntradayTf
    ? (isCrypto ? `${asset.symbol}_${timeframe}` : `${asset.symbol}_INTRADAY`)
    : dailyKey;
  const seriesType = isIntradayTf
    ? (isCrypto ? `INTRADAY_${timeframe}` : 'INTRADAY')
    : 'DAILY';

  let primaryBars = AppState.cachedBars[primaryKey];
  const dailyFallbackBars = AppState.cachedBars[dailyKey] || AppState.cachedBars[`${asset.symbol}_3M`] || AppState.cachedBars[`${asset.symbol}_1M`];

  // Migrate legacy 1M/3M daily cache into _DAILY if needed
  if (!AppState.cachedBars[dailyKey] && dailyFallbackBars && dailyFallbackBars.length >= 30) {
    AppState.cachedBars[dailyKey] = dailyFallbackBars;
    if (!isIntradayTf) primaryBars = dailyFallbackBars;
  }

  const minBarsRequired = isIntradayTf ? 10 : 30;

  // 1. If we already have cached bars for this series, render IMMEDIATELY (0ms) and only sync new bars incrementally
  if (primaryBars && primaryBars.length >= minBarsRequired) {
    renderChartFromBars(primaryBars, timeframe);

    if (options.renderOnly) return;

    const lastUpdated = AppState.barsLastUpdated[primaryKey] || 0;
    const shouldSyncIncremental = options.forceIncremental || (Date.now() - lastUpdated >= INCREMENTAL_SYNC_COOLDOWN_MS);
    if (!shouldSyncIncremental) return;

    AppState.barsLastUpdated[primaryKey] = Date.now();
    const newBars = await fetchMasterSeriesFromSource(asset, seriesType, true);
    if (newBars && newBars.length > 0) {
      primaryBars = mergeHistoricalBars(AppState.cachedBars[primaryKey] || primaryBars, newBars);
      AppState.cachedBars[primaryKey] = primaryBars;
      AppState.barsLastUpdated[primaryKey] = Date.now();
      saveHistoryToStorage();

      if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol && AppState.activeTimeframe === timeframe) {
        renderChartFromBars(primaryBars, timeframe);
      }
    }
    return;
  }

  // 2. If switching to 1D or 1W and intraday isn't cached yet, render an immediate 0ms zoomed view from DAILY while intraday loads!
  if (isIntradayTf && dailyFallbackBars && dailyFallbackBars.length > 5) {
    renderChartFromBars(dailyFallbackBars, timeframe);
    if (options.renderOnly) return;
  }

  // 3. First-time download for this series
  AppState.chartFetchInProgress = true;
  try {
    const fetched = await fetchMasterSeriesFromSource(asset, seriesType, false);
    if (fetched && fetched.length > 0) {
      AppState.cachedBars[primaryKey] = fetched;
      AppState.barsLastUpdated[primaryKey] = Date.now();
      saveHistoryToStorage();

      if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol && AppState.activeTimeframe === timeframe) {
        renderChartFromBars(fetched, timeframe);
      }
      return;
    }

    // If intraday fetch failed (e.g. market closed / European ETF without 15m feed), keep the zoomed daily view
    if (isIntradayTf && dailyFallbackBars && dailyFallbackBars.length > 2) {
      if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol && AppState.activeTimeframe === timeframe) {
        renderChartFromBars(dailyFallbackBars, timeframe);
      }
      return;
    }

    if (AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol && AppState.activeTimeframe === timeframe) {
      showChartNoData(asset);
    }
  } finally {
    AppState.chartFetchInProgress = false;
  }
}

function prepareHiDpiCanvas(canvas, width, height) {
  const dpr = window.devicePixelRatio || 1;
  const targetW = Math.round(width * dpr);
  const targetH = Math.round(height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

function showChartNoData(asset, customMsg1 = null, customMsg2 = null) {
  const canvas = document.getElementById('mainChartCanvas');
  const wrapper = document.getElementById('chartWrapper');
  if (!canvas || !wrapper) return;
  // Ricordato per ridisegnarlo alla nuova larghezza quando si ridimensiona una colonna
  AppState.chartNoData = { symbol: asset?.symbol, timeframe: AppState.activeTimeframe, args: [asset, customMsg1, customMsg2] };
  AppState.chartShown = null;
  const width = wrapper.clientWidth || 600;
  const height = wrapper.clientHeight || 320;
  const ctx = prepareHiDpiCanvas(canvas, width, height);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'center';
  const msg1 = customMsg1 || ('Dati reali non disponibili al momento per ' + asset.symbol);
  const msg2 = customMsg2 || (asset.type === 'crypto'
    ? 'Server Binance temporaneamente non raggiungibile'
    : 'Server Yahoo Finance / Mercati temporaneamente non raggiungibile');
  ctx.fillText(msg1, width / 2, height / 2 - 12);
  ctx.fillText(msg2, width / 2, height / 2 + 12);
  ctx.textAlign = 'left';

  // Clear indicator canvases too
  ['rsiCanvas', 'macdCanvas'].forEach(id => {
    const c = document.getElementById(id);
    if (c) {
      c.getContext('2d').clearRect(0, 0, c.width, c.height);
    }
  });
}

// --- Technical Indicators Math ---
function calculateIndicators(bars) {
  const closes = bars.map(b => b.close);

  // 1. EMA 20 & EMA 50
  const ema20 = calculateEMA(closes, 20);
  const ema50 = calculateEMA(closes, 50);

  // 2. Bollinger Bands (20, 2)
  const bands = calculateBollingerBands(closes, 20, 2);

  // 3. RSI 14
  const rsi = calculateRSI(closes, 14);

  // 4. MACD (12, 26, 9)
  const macd = calculateMACD(closes, 12, 26, 9);

  for (let i = 0; i < bars.length; i++) {
    bars[i].ema20 = ema20[i];
    bars[i].ema50 = ema50[i];
    bars[i].upperBand = bands.upper[i];
    bars[i].lowerBand = bands.lower[i];
    bars[i].rsi = rsi[i];
    bars[i].macd = macd.macd[i];
    bars[i].macdSignal = macd.signal[i];
    bars[i].macdHist = macd.hist[i];
  }
}

function calculateEMA(values, period) {
  if (!values || values.length === 0) return [];
  const k = 2 / (period + 1);
  const ema = new Array(values.length).fill(null);

  if (values.length < period) {
    ema[0] = values[0];
    for (let i = 1; i < values.length; i++) {
      ema[i] = (values[i] * k) + (ema[i - 1] * (1 - k));
    }
    return ema;
  }

  let sum = 0;
  for (let i = 0; i < period; i++) sum += values[i];
  ema[period - 1] = sum / period;

  // Backfill progressive EMA for the initial warm-up segment so no gaps appear if visible window includes early bars
  ema[0] = values[0];
  for (let i = 1; i < period - 1; i++) {
    ema[i] = (values[i] * k) + (ema[i - 1] * (1 - k));
  }

  for (let i = period; i < values.length; i++) {
    ema[i] = (values[i] * k) + (ema[i - 1] * (1 - k));
  }
  return ema;
}

function calculateBollingerBands(values, period = 20, stdDevMult = 2) {
  const n = values.length;
  const upper = new Array(n).fill(null);
  const lower = new Array(n).fill(null);

  for (let i = 1; i < n; i++) {
    const startIdx = Math.max(0, i - period + 1);
    const len = i - startIdx + 1;
    let sum = 0;
    for (let j = startIdx; j <= i; j++) {
      sum += values[j];
    }
    const mean = sum / len;
    let varSum = 0;
    for (let j = startIdx; j <= i; j++) {
      const d = values[j] - mean;
      varSum += d * d;
    }
    const stdDev = Math.sqrt(varSum / len);
    upper[i] = mean + (stdDevMult * stdDev);
    lower[i] = mean - (stdDevMult * stdDev);
  }
  return { upper, lower };
}

function calculateRSI(values, period = 14) {
  const rsi = new Array(values.length).fill(50);
  if (!values || values.length < 2) return rsi;

  const initLen = Math.min(period, values.length - 1);
  let gains = 0, losses = 0;
  for (let i = 1; i <= initLen; i++) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  let avgGain = gains / initLen;
  let avgLoss = losses / initLen;
  const firstRsi = avgLoss === 0 ? 100 : 100 - (100 / (1 + (avgGain / avgLoss)));
  for (let i = 0; i <= initLen; i++) {
    rsi[i] = firstRsi;
  }

  for (let i = initLen + 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1];
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi[i] = avgLoss === 0 ? 100 : 100 - (100 / (1 + rs));
  }
  return rsi;
}

function calculateMACD(values, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const fastEMA = calculateEMA(values, fastPeriod);
  const slowEMA = calculateEMA(values, slowPeriod);
  const macdLine = new Array(values.length).fill(0);

  for (let i = 0; i < values.length; i++) {
    if (fastEMA[i] !== null && slowEMA[i] !== null) {
      macdLine[i] = fastEMA[i] - slowEMA[i];
    }
  }

  const signalLine = calculateEMA(macdLine, signalPeriod);
  const hist = new Array(values.length).fill(0);

  for (let i = 0; i < values.length; i++) {
    hist[i] = macdLine[i] - (signalLine[i] || 0);
  }

  return { macd: macdLine, signal: signalLine, hist };
}

// --- Main Interactive Canvas Chart Renderer ---
function renderMainChart(bars) {
  const canvas = document.getElementById('mainChartCanvas');
  const wrapper = document.getElementById('chartWrapper');
  if (!canvas || !wrapper) return;

  const width = wrapper.clientWidth || 360;
  const height = wrapper.clientHeight || 290;
  const ctx = prepareHiDpiCanvas(canvas, width, height);

  if (!bars || bars.length === 0) return;

  // Chart bounds & Margins
  const paddingRight = 65;
  const paddingBottom = 30;
  const paddingTop = 20;
  const chartWidth = width - paddingRight;
  const chartHeight = height - paddingBottom - paddingTop;
  const volumeHeight = chartHeight * 0.22;
  const priceChartHeight = chartHeight - volumeHeight - 15;

  // Find min/max price & volume
  let minPrice = Infinity, maxPrice = -Infinity, maxVol = 0;
  bars.forEach(b => {
    if (b.low < minPrice) minPrice = b.low;
    if (b.high > maxPrice) maxPrice = b.high;
    if (b.volume > maxVol) maxVol = b.volume;
    if (AppState.indicators.bands) {
      if (b.upperBand && b.upperBand > maxPrice) maxPrice = b.upperBand;
      if (b.lowerBand && b.lowerBand < minPrice) minPrice = b.lowerBand;
    }
  });

  const pricePadding = (maxPrice - minPrice) * 0.08;
  minPrice -= pricePadding;
  maxPrice += pricePadding;
  const priceRange = maxPrice - minPrice;

  // Helper coordinate mappers
  const getY = (p) => paddingTop + priceChartHeight - ((p - minPrice) / priceRange) * priceChartHeight;
  const getVolY = (v) => paddingTop + priceChartHeight + 15 + volumeHeight - (v / maxVol) * volumeHeight;
  const barWidth = Math.max(3, (chartWidth / bars.length) * 0.7);
  const stepX = chartWidth / bars.length;

  // Grid Lines
  const curSym = getCurrencySymbol(AppState.selectedAsset);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);

  const gridSteps = 5;
  for (let i = 0; i <= gridSteps; i++) {
    const y = paddingTop + (priceChartHeight / gridSteps) * i;
    const priceVal = maxPrice - (priceRange / gridSteps) * i;

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(chartWidth, y);
    ctx.stroke();

    // Price Scale Text
    ctx.fillStyle = '#64748b';
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${curSym}${priceVal.toFixed(2)}`, chartWidth + 8, y + 3);
  }
  ctx.setLineDash([]);

  // Draw Bollinger Bands if enabled
  if (AppState.indicators.bands) {
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
    ctx.lineWidth = 1.2;

    // Upper Band
    ctx.beginPath();
    bars.forEach((b, i) => {
      if (b.upperBand) {
        const x = i * stepX + stepX / 2;
        const y = getY(b.upperBand);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Lower Band
    ctx.beginPath();
    bars.forEach((b, i) => {
      if (b.lowerBand) {
        const x = i * stepX + stepX / 2;
        const y = getY(b.lowerBand);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();
  }

  // Draw Volume Bars
  bars.forEach((b, i) => {
    const x = i * stepX + (stepX - barWidth) / 2;
    const y = getVolY(b.volume);
    const h = (paddingTop + priceChartHeight + 15 + volumeHeight) - y;
    const isUp = b.close >= b.open;

    ctx.fillStyle = isUp ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)';
    ctx.fillRect(x, y, barWidth, h);
  });

  // Draw Candlesticks or Area Line
  if (AppState.chartType === 'candles') {
    bars.forEach((b, i) => {
      const isUp = b.close >= b.open;
      const x = i * stepX + (stepX - barWidth) / 2;
      const centerX = x + barWidth / 2;
      const openY = getY(b.open);
      const closeY = getY(b.close);
      const highY = getY(b.high);
      const lowY = getY(b.low);

      const color = isUp ? '#10b981' : '#f43f5e';
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.2;

      // Wick
      ctx.beginPath();
      ctx.moveTo(centerX, highY);
      ctx.lineTo(centerX, lowY);
      ctx.stroke();

      // Body
      const bodyY = Math.min(openY, closeY);
      const bodyH = Math.max(2, Math.abs(openY - closeY));
      ctx.fillRect(x, bodyY, barWidth, bodyH);
    });
  } else {
    // Area Line Chart
    ctx.beginPath();
    bars.forEach((b, i) => {
      const x = i * stepX + stepX / 2;
      const y = getY(b.close);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Area Gradient
    ctx.lineTo((bars.length - 1) * stepX + stepX / 2, paddingTop + priceChartHeight);
    ctx.lineTo(stepX / 2, paddingTop + priceChartHeight);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, paddingTop, 0, paddingTop + priceChartHeight);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
    ctx.fillStyle = grad;
    ctx.fill();
  }

  // Draw EMAs
  if (AppState.indicators.ema) {
    // EMA 20 (Cyan)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    bars.forEach((b, i) => {
      if (b.ema20) {
        const x = i * stepX + stepX / 2;
        const y = getY(b.ema20);
        if (i === 0 || !bars[i - 1].ema20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // EMA 50 (Orange)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    bars.forEach((b, i) => {
      if (b.ema50) {
        const x = i * stepX + stepX / 2;
        const y = getY(b.ema50);
        if (i === 0 || !bars[i - 1].ema50) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();
  }

  // Time Scale Text (Timeframe-aware formatting)
  ctx.fillStyle = '#64748b';
  ctx.font = '9px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  const timeStep = Math.max(1, Math.ceil(bars.length / 5));
  const intradayView = isIntradaySeries(bars);
  const tf = AppState.activeTimeframe;
  for (let i = 0; i < bars.length; i += timeStep) {
    const x = i * stepX + stepX / 2;
    const d = bars[i].time instanceof Date ? bars[i].time : new Date(bars[i].time);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = String(d.getFullYear()).slice(-2);
    let str;
    if (tf === '1D' && intradayView) {
      const hh = String(d.getHours()).padStart(2, '0');
      const min = String(d.getMinutes()).padStart(2, '0');
      str = `${hh}:${min}`;
    } else if (tf === '1Y') {
      str = `${dd}/${mm}/${yy}`;
    } else if (tf === 'ALL') {
      str = `${mm}/${d.getFullYear()}`;
    } else {
      str = `${dd}/${mm}`;
    }
    ctx.fillText(str, x, height - 10);
  }

  // Interactive Crosshair if active
  if (AppState.crosshair && AppState.crosshair.index >= 0 && AppState.crosshair.index < bars.length) {
    const idx = AppState.crosshair.index;
    const b = bars[idx];
    const x = idx * stepX + stepX / 2;
    const y = getY(b.close);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);

    // Vertical line
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();

    // Horizontal line
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(chartWidth, y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crosshair dot
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Price tag on axis
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(chartWidth, y - 9, paddingRight, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${curSym}${b.close.toFixed(2)}`, chartWidth + 6, y + 4);
  }
}

// --- RSI Subchart Renderer ---
function renderRsiChart(bars) {
  const canvas = document.getElementById('rsiCanvas');
  const wrapper = document.getElementById('rsiSubchartWrapper');
  if (!canvas || !wrapper) return;

  if (!AppState.indicators.rsi) {
    wrapper.style.display = 'none';
    return;
  }
  wrapper.style.display = 'block';

  const width = wrapper.clientWidth || 360;
  const height = wrapper.clientHeight || 100;
  const ctx = prepareHiDpiCanvas(canvas, width, height);

  const paddingRight = 65;
  const chartWidth = width - paddingRight;
  const stepX = chartWidth / bars.length;

  const getY = (val) => height - (val / 100) * height;

  // Background zones (30 oversold, 70 overbought)
  ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
  ctx.fillRect(0, getY(30), chartWidth, height - getY(30)); // oversold green
  ctx.fillStyle = 'rgba(244, 63, 94, 0.08)';
  ctx.fillRect(0, 0, chartWidth, getY(70)); // overbought red

  // Reference lines
  ctx.strokeStyle = '#1e293b';
  ctx.setLineDash([3, 3]);
  [30, 50, 70].forEach(level => {
    const y = getY(level);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(chartWidth, y);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.fillText(level.toString(), chartWidth + 6, y + 3);
  });
  ctx.setLineDash([]);

  // RSI Line
  ctx.strokeStyle = '#c084fc'; // Purple neon
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  let firstValid = true;
  bars.forEach((b, i) => {
    if (b.rsi != null && !isNaN(b.rsi)) {
      const x = i * stepX + stepX / 2;
      const y = Math.max(2, Math.min(height - 2, getY(b.rsi)));
      if (firstValid) {
        ctx.moveTo(x, y);
        firstValid = false;
      } else {
        ctx.lineTo(x, y);
      }
    }
  });
  ctx.stroke();

  // Update live label
  const lastRsi = bars[bars.length - 1]?.rsi || 50;
  document.getElementById('rsiLiveVal').textContent = lastRsi.toFixed(1);
}

// --- MACD Subchart Renderer ---
function renderMacdChart(bars) {
  const canvas = document.getElementById('macdCanvas');
  const wrapper = document.getElementById('macdSubchartWrapper');
  if (!canvas || !wrapper) return;

  if (!AppState.indicators.macd) {
    wrapper.style.display = 'none';
    return;
  }
  wrapper.style.display = 'block';

  const width = wrapper.clientWidth || 360;
  const height = wrapper.clientHeight || 100;
  const ctx = prepareHiDpiCanvas(canvas, width, height);

  const paddingRight = 65;
  const chartWidth = width - paddingRight;
  const stepX = chartWidth / bars.length;
  const barWidth = Math.max(2, stepX * 0.6);

  // Range of MACD
  let maxAbs = 0.1;
  bars.forEach(b => {
    if (b.macdHist) maxAbs = Math.max(maxAbs, Math.abs(b.macdHist));
    if (b.macd) maxAbs = Math.max(maxAbs, Math.abs(b.macd));
  });
  maxAbs *= 1.3;

  const getY = (v) => height / 2 - (v / maxAbs) * (height / 2);

  // Zero Line
  ctx.strokeStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(chartWidth, height / 2);
  ctx.stroke();

  // Histogram
  bars.forEach((b, i) => {
    if (b.macdHist !== undefined) {
      const x = i * stepX + (stepX - barWidth) / 2;
      const y = getY(b.macdHist);
      const zeroY = height / 2;
      const isPositive = b.macdHist >= 0;

      ctx.fillStyle = isPositive ? 'rgba(16, 185, 129, 0.7)' : 'rgba(244, 63, 94, 0.7)';
      ctx.fillRect(x, Math.min(y, zeroY), barWidth, Math.abs(y - zeroY));
    }
  });

  // MACD Line (Blue)
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  bars.forEach((b, i) => {
    const x = i * stepX + stepX / 2;
    const y = getY(b.macd || 0);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Signal Line (Orange)
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  bars.forEach((b, i) => {
    const x = i * stepX + stepX / 2;
    const y = getY(b.macdSignal || 0);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const lastMacd = bars[bars.length - 1]?.macd || 0;
  document.getElementById('macdLiveVal').textContent = lastMacd.toFixed(2);
}

// --- Technical Decision & Scoring Engine ---
function updateTechnicalDecisionBanner(bars) {
  if (!bars || bars.length < 2) return;
  const last = bars[bars.length - 1];
  const prev = bars[bars.length - 2];

  let score = 50; // Neutral base

  // 1. RSI Signal
  const rsi = last.rsi || 50;
  const rsiEl = document.getElementById('signalRsi');
  if (rsi < 32) {
    score += 25;
    rsiEl.textContent = `Ipervenduto (${rsi.toFixed(1)}) • Rimbalzo`;
    rsiEl.style.color = 'var(--color-up)';
  } else if (rsi > 68) {
    score -= 20;
    rsiEl.textContent = `Ipercomprato (${rsi.toFixed(1)}) • Cautela`;
    rsiEl.style.color = 'var(--color-down)';
  } else {
    rsiEl.textContent = `Neutro (${rsi.toFixed(1)})`;
    rsiEl.style.color = 'var(--text-secondary)';
  }

  // 2. Trend EMA
  const emaEl = document.getElementById('signalEma');
  if (last.close > last.ema20 && last.ema20 > last.ema50) {
    score += 25;
    emaEl.textContent = 'Rialzista Forte (P > EMA20 > 50)';
    emaEl.style.color = 'var(--color-up)';
  } else if (last.close < last.ema20 && last.ema20 < last.ema50) {
    score -= 25;
    emaEl.textContent = 'Ribassista (P < EMA20 < 50)';
    emaEl.style.color = 'var(--color-down)';
  } else {
    emaEl.textContent = 'Fase Laterale / Consolidamento';
    emaEl.style.color = 'var(--color-warning)';
  }

  // 3. Bollinger Bands
  const bandsEl = document.getElementById('signalBands');
  if (last.lowerBand && last.close <= last.lowerBand) {
    score += 15;
    bandsEl.textContent = 'Supporto Banda Inferiore';
    bandsEl.style.color = 'var(--color-up)';
  } else if (last.upperBand && last.close >= last.upperBand) {
    score -= 15;
    bandsEl.textContent = 'Resistenza Banda Superiore';
    bandsEl.style.color = 'var(--color-down)';
  } else {
    bandsEl.textContent = 'Nel Canale di Volatilità';
    bandsEl.style.color = 'var(--text-secondary)';
  }

  // 4. MACD Momentum
  const macdEl = document.getElementById('signalMacd');
  if (last.macdHist > 0 && prev.macdHist <= 0) {
    score += 20;
    macdEl.textContent = 'Incrocio Rialzista Fresco (Golden)';
    macdEl.style.color = 'var(--color-up)';
  } else if (last.macdHist > 0) {
    score += 10;
    macdEl.textContent = 'Momentum Positivo';
    macdEl.style.color = 'var(--color-up)';
  } else {
    score -= 15;
    macdEl.textContent = 'Momentum Negativo';
    macdEl.style.color = 'var(--color-down)';
  }

  score = Math.max(10, Math.min(95, score));

  // Rating Badge (context-aware: recent listing < 1M vs in-portfolio vs buy-only evaluation)
  const ratingBadge = document.getElementById('decisionRatingBadge');
  ratingBadge.className = 'decision-rating-badge';
  const maturityBanner = getAssetHistoryMaturity(AppState.selectedAsset, bars);
  const pfCtxBanner = getAssetPortfolioContext(AppState.selectedAsset, last.close);

  if (maturityBanner.isTooYoung) {
    ratingBadge.classList.add('rating-neutral');
    ratingBadge.textContent = '⏳ STORICO < 1 MESE • SOLO ANALISI ANDAMENTO';
  } else if (pfCtxBanner.inPortfolio) {
    if (score >= 72) {
      ratingBadge.classList.add('rating-strong-buy');
      ratingBadge.textContent = `INCREMENTA QUOTE (${score}%)`;
    } else if (score >= 58) {
      ratingBadge.classList.add('rating-buy');
      ratingBadge.textContent = `MANTIENI / INCREMENTA (${score}%)`;
    } else if (score >= 42) {
      ratingBadge.classList.add('rating-neutral');
      ratingBadge.textContent = `MANTIENI QUOTE (${score}%)`;
    } else {
      ratingBadge.classList.add('rating-sell');
      ratingBadge.textContent = `VALUTA VENDITA (${score}%)`;
    }
  } else {
    if (score >= 75) {
      ratingBadge.classList.add('rating-strong-buy');
      ratingBadge.textContent = `CONVIENE ACQUISTARE (${score}%)`;
    } else if (score >= 60) {
      ratingBadge.classList.add('rating-buy');
      ratingBadge.textContent = `ACQUISTO MODERATO (${score}%)`;
    } else if (score >= 42) {
      ratingBadge.classList.add('rating-neutral');
      ratingBadge.textContent = `ATTENDI PRIMA DI COMPRARE (${score}%)`;
    } else {
      ratingBadge.classList.add('rating-sell');
      ratingBadge.textContent = `NON CONVIENE ACQUISTARE (${score}%)`;
    }
  }

  // Trigger AI Multi-Factor Investment Evaluation
  updateAiInvestmentEvaluation(AppState.selectedAsset, bars, score);
}

// --- AI Multi-Factor Investment Evaluation Engine (Trends, Curves, Indicators, Analysts & Fundamentals) ---
function computeLinearRegressionSlopePct(closes) {
  const n = closes.length;
  if (n < 3) return { slopePct: 0, r2: 0 };
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
  for (let i = 0; i < n; i++) {
    const y = closes[i];
    sumX += i;
    sumY += y;
    sumXY += i * y;
    sumX2 += i * i;
    sumY2 += y * y;
  }
  const denom = (n * sumX2 - sumX * sumX);
  if (denom === 0) return { slopePct: 0, r2: 0 };
  const slope = (n * sumXY - sumX * sumY) / denom;
  const meanY = sumY / n;
  const slopePct = meanY > 0 ? ((slope * n) / meanY) * 100 : 0;

  const rDenom = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
  const r = rDenom > 0 ? (n * sumXY - sumX * sumY) / rDenom : 0;
  return { slopePct, r2: Math.min(1, Math.max(0, r * r)) };
}

// Formatting helpers for structured AI trade setup
function formatPriceWithIso(val, asset) {
  if (val == null || isNaN(val)) return 'N/D';
  const curIso = (asset?.currency || 'EUR').toUpperCase();
  const curSym = curIso === 'EUR' ? '€' : (curIso === 'USD' ? '$' : (getCurrencySymbol(asset) || curIso).trim());
  const decStr = (val >= 1000)
    ? val.toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : (val > 0 && val < 1)
      ? Number(Number(val).toPrecision(4)).toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 16 })
      : Number(val).toFixed(2).replace('.', ',');
  return `${decStr} ${curSym} (${decStr} ${curIso})`;
}

function formatRiskCash(val, asset) {
  if (val == null || isNaN(val)) return '20 €';
  const curIso = (asset?.currency || 'EUR').toUpperCase();
  const curSym = curIso === 'EUR' ? '€' : (curIso === 'USD' ? '$' : (getCurrencySymbol(asset) || curIso).trim());
  const intVal = Math.round(val);
  return `${intVal} ${curSym}`;
}

// --- Metriche avanzate offline (calcolate solo da barre OHLCV giornalieri, nessuna chiamata di rete) ---
// Ogni metrica vale null se lo storico non basta a calcolarla in modo affidabile.
// @advanced-metrics-start
function getDailySeriesForAsset(asset, fallbackBars = []) {
  const daily = asset ? AppState.cachedBars[`${asset.symbol}_DAILY`] : null;
  return (Array.isArray(daily) && daily.length >= 10) ? daily : (fallbackBars || []);
}

function computeAdvancedAssetMetrics(series, opts = {}) {
  const bars = (series || []).filter(b => b && Number.isFinite(b.close) && b.close > 0);
  const n = bars.length;
  const tradingDays = opts.isCrypto ? 365 : 252;
  const m = {
    bars: n, sma50: null, sma200: null, priceVsSma50Pct: null, priceVsSma200Pct: null, goldenCross: null,
    atr14: null, atrPct: null, adx14: null, plusDI: null, minusDI: null,
    ret1YPct: null, momentum12_1Pct: null, annVolPct: null, volRegime: null,
    maxDrawdownPct: null, currentDrawdownPct: null, sortino: null, calmar: null,
    var95Pct: null, cvar95Pct: null, upDaysPct: null, upVolumeSharePct: null
  };
  if (n < 2) return m;

  const closes = bars.map(b => b.close);
  const highs = bars.map(b => (Number.isFinite(b.high) && b.high > 0) ? b.high : b.close);
  const lows = bars.map(b => (Number.isFinite(b.low) && b.low > 0) ? b.low : b.close);
  const last = closes[n - 1];
  const mean = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const std = (arr) => {
    const mu = mean(arr);
    return Math.sqrt(arr.reduce((a, b) => a + (b - mu) * (b - mu), 0) / arr.length);
  };

  // Trend di lungo periodo: medie semplici 50/200 sedute
  if (n >= 50) {
    m.sma50 = mean(closes.slice(-50));
    m.priceVsSma50Pct = (last / m.sma50 - 1) * 100;
  }
  if (n >= 200) {
    m.sma200 = mean(closes.slice(-200));
    m.priceVsSma200Pct = (last / m.sma200 - 1) * 100;
    m.goldenCross = m.sma50 > m.sma200;
  }

  // ATR(14) e ADX(14) con smoothing di Wilder
  const period = 14;
  if (n > period) {
    const tr = [], plusDM = [], minusDM = [];
    for (let i = 1; i < n; i++) {
      tr.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
      const up = highs[i] - highs[i - 1];
      const down = lows[i - 1] - lows[i];
      plusDM.push(up > down && up > 0 ? up : 0);
      minusDM.push(down > up && down > 0 ? down : 0);
    }
    let atr = mean(tr.slice(0, period));
    let sPlus = plusDM.slice(0, period).reduce((a, b) => a + b, 0);
    let sMinus = minusDM.slice(0, period).reduce((a, b) => a + b, 0);
    let sTr = tr.slice(0, period).reduce((a, b) => a + b, 0);
    const dxList = [];
    const pushDx = () => {
      const pdi = sTr > 0 ? (sPlus / sTr) * 100 : 0;
      const mdi = sTr > 0 ? (sMinus / sTr) * 100 : 0;
      dxList.push({ pdi, mdi, dx: (pdi + mdi) > 0 ? (Math.abs(pdi - mdi) / (pdi + mdi)) * 100 : 0 });
    };
    pushDx();
    for (let i = period; i < tr.length; i++) {
      atr = (atr * (period - 1) + tr[i]) / period;
      sTr = sTr - sTr / period + tr[i];
      sPlus = sPlus - sPlus / period + plusDM[i];
      sMinus = sMinus - sMinus / period + minusDM[i];
      pushDx();
    }
    m.atr14 = atr;
    m.atrPct = (atr / last) * 100;
    if (dxList.length >= period) {
      let adx = mean(dxList.slice(0, period).map(d => d.dx));
      for (let i = period; i < dxList.length; i++) adx = (adx * (period - 1) + dxList[i].dx) / period;
      const lastDx = dxList[dxList.length - 1];
      m.adx14 = adx;
      m.plusDI = lastDx.pdi;
      m.minusDI = lastDx.mdi;
    }
  }

  // Rendimenti giornalieri sull'ultimo anno (o sullo storico disponibile)
  const rets = [];
  for (let i = 1; i < n; i++) rets.push(closes[i] / closes[i - 1] - 1);
  const yearRets = rets.slice(-tradingDays);
  const yearCloses = closes.slice(-(tradingDays + 1));

  if (yearCloses.length >= Math.round(tradingDays * 0.8)) {
    m.ret1YPct = (last / yearCloses[0] - 1) * 100;
  }
  // Momentum 12-1: rendimento da 12 mesi fa a 1 mese fa (esclude l'ultimo mese, più rumoroso)
  const monthBars = opts.isCrypto ? 30 : 21;
  if (n > tradingDays) {
    m.momentum12_1Pct = (closes[n - 1 - monthBars] / closes[n - 1 - tradingDays] - 1) * 100;
  }

  // Drawdown massimo e attuale nella finestra annuale
  if (yearCloses.length >= 20) {
    let peak = yearCloses[0], maxDd = 0;
    for (const c of yearCloses) {
      if (c > peak) peak = c;
      maxDd = Math.max(maxDd, (peak - c) / peak);
    }
    m.maxDrawdownPct = maxDd * 100;
    m.currentDrawdownPct = ((peak - last) / peak) * 100;
  }

  if (yearRets.length >= 60) {
    const mu = mean(yearRets);
    const sd = std(yearRets);
    m.annVolPct = sd * Math.sqrt(tradingDays) * 100;
    const vol20 = std(yearRets.slice(-20)) * Math.sqrt(tradingDays) * 100;
    m.volRegime = m.annVolPct > 0 ? vol20 / m.annVolPct : null;

    const downDev = Math.sqrt(mean(yearRets.map(r => Math.min(r, 0) ** 2))) * Math.sqrt(tradingDays);
    const annRet = mu * tradingDays;
    m.sortino = downDev > 0 ? annRet / downDev : null;
    if (m.maxDrawdownPct != null && m.maxDrawdownPct > 0.5) m.calmar = (annRet * 100) / m.maxDrawdownPct;

    // VaR / CVaR storici al 95% su 1 giorno (perdita espressa come numero positivo)
    const sorted = [...yearRets].sort((a, b) => a - b);
    const cut = Math.max(1, Math.floor(sorted.length * 0.05));
    m.var95Pct = Math.max(0, -sorted[cut - 1] * 100);
    m.cvar95Pct = Math.max(0, -mean(sorted.slice(0, cut)) * 100);
  }

  const recentRets = rets.slice(-60);
  if (recentRets.length >= 20) {
    m.upDaysPct = (recentRets.filter(r => r > 0).length / recentRets.length) * 100;
  }

  // Pressione dei volumi: quota dei volumi scambiata nelle sedute in rialzo (ultime 20)
  let upVol = 0, totVol = 0, volBars = 0;
  for (let i = Math.max(1, n - 20); i < n; i++) {
    const v = bars[i].volume;
    if (Number.isFinite(v) && v > 0) {
      volBars++;
      totVol += v;
      if (closes[i] > closes[i - 1]) upVol += v;
    }
  }
  if (volBars >= 10 && totVol > 0) m.upVolumeSharePct = (upVol / totVol) * 100;

  return m;
}

// Due sotto-punteggi 0-100: trend di lungo periodo e qualità rischio/rendimento (null se dati insufficienti)
function scoreAdvancedAssetMetrics(m) {
  let longTrendScore = null;
  if (m.priceVsSma200Pct != null || m.adx14 != null) {
    let s = 50;
    if (m.priceVsSma200Pct != null) {
      if (m.priceVsSma200Pct > 30) s += 4; // molto esteso sopra la media: trend positivo ma rischio di ritracciamento
      else if (m.priceVsSma200Pct > 0) s += 12;
      else if (m.priceVsSma200Pct < -15) s -= 15;
      else s -= 8;
    }
    if (m.goldenCross === true) s += 6;
    else if (m.goldenCross === false) s -= 6;
    if (m.adx14 != null && m.adx14 >= 25) s += (m.plusDI >= m.minusDI) ? 10 : -10;
    if (m.momentum12_1Pct != null) {
      if (m.momentum12_1Pct > 10) s += 8;
      else if (m.momentum12_1Pct < -10) s -= 8;
    }
    longTrendScore = Math.max(10, Math.min(95, Math.round(s)));
  }

  let riskScore = null;
  if (m.annVolPct != null) {
    let s = 55;
    if (m.sortino != null) {
      if (m.sortino >= 1.5) s += 15;
      else if (m.sortino >= 0.75) s += 8;
      else if (m.sortino < 0) s -= 10;
    }
    if (m.maxDrawdownPct != null) {
      if (m.maxDrawdownPct < 15) s += 8;
      else if (m.maxDrawdownPct > 35) s -= 12;
    }
    if (m.currentDrawdownPct != null && m.currentDrawdownPct > 25) s -= 8;
    if (m.var95Pct != null) {
      if (m.var95Pct > 5) s -= 10;
      else if (m.var95Pct < 2) s += 6;
    }
    if (m.volRegime != null && m.volRegime > 1.5) s -= 6;
    riskScore = Math.max(10, Math.min(95, Math.round(s)));
  }
  return { longTrendScore, riskScore };
}

// Media pesata dei sotto-punteggi disponibili (i pesi dei componenti mancanti vengono redistribuiti)
function combineAiSubScores(parts) {
  const valid = parts.filter(p => p.score != null && Number.isFinite(p.score));
  const wSum = valid.reduce((a, p) => a + p.weight, 0);
  if (wSum <= 0) return 50;
  return valid.reduce((a, p) => a + p.score * p.weight, 0) / wSum;
}
// @advanced-metrics-end

function renderAdvancedMetricsPanel(m, asset, pfCtx) {
  const wrap = document.getElementById('aiAdvancedMetrics');
  const grid = document.getElementById('aiAdvancedMetricsGrid');
  if (!wrap || !grid) return;
  if (!m) {
    wrap.hidden = true;
    return;
  }
  const pct = (v, d = 1) => `${v >= 0 ? '+' : ''}${v.toFixed(d)}%`;
  const tiles = [];
  const add = (label, value, note, tone = 'neutral') => tiles.push({ label, value, note, tone });

  if (m.priceVsSma200Pct != null) {
    add('Trend lungo (media 200 sedute)',
      `${pct(m.priceVsSma200Pct)} ${m.priceVsSma200Pct >= 0 ? 'sopra' : 'sotto'}`,
      m.goldenCross ? 'Media 50 sopra la 200 (golden cross)' : 'Media 50 sotto la 200 (death cross)',
      m.priceVsSma200Pct >= 0 ? 'up' : 'down');
  } else if (m.priceVsSma50Pct != null) {
    add('Trend medio (media 50 sedute)', `${pct(m.priceVsSma50Pct)} ${m.priceVsSma50Pct >= 0 ? 'sopra' : 'sotto'}`,
      'Storico < 200 sedute: media lunga non disponibile', m.priceVsSma50Pct >= 0 ? 'up' : 'down');
  }
  if (m.adx14 != null) {
    const strong = m.adx14 >= 25;
    const bull = m.plusDI >= m.minusDI;
    add('Forza del trend (ADX 14)', `${m.adx14.toFixed(0)} • ${strong ? 'trend forte' : (m.adx14 < 18 ? 'assente / laterale' : 'debole')}`,
      `Direzione ${bull ? 'rialzista' : 'ribassista'} (+DI ${m.plusDI.toFixed(0)} / −DI ${m.minusDI.toFixed(0)})`,
      strong ? (bull ? 'up' : 'down') : 'neutral');
  }
  if (m.momentum12_1Pct != null) {
    add('Momentum 12-1 mesi', pct(m.momentum12_1Pct), 'Rendimento da 12 a 1 mese fa',
      m.momentum12_1Pct > 5 ? 'up' : (m.momentum12_1Pct < -5 ? 'down' : 'neutral'));
  } else if (m.ret1YPct != null) {
    add('Rendimento 1 anno', pct(m.ret1YPct), 'Variazione sull\'ultimo anno', m.ret1YPct >= 0 ? 'up' : 'down');
  }
  if (m.annVolPct != null) {
    const regime = m.volRegime == null ? '' : (m.volRegime > 1.3 ? `in aumento (×${m.volRegime.toFixed(1)})` : (m.volRegime < 0.75 ? `in calo (×${m.volRegime.toFixed(1)})` : 'stabile'));
    add('Volatilità annua', `${m.annVolPct.toFixed(1)}%`, `Ultime 4 settimane: ${regime}`,
      m.annVolPct > 40 ? 'down' : (m.annVolPct < 18 ? 'up' : 'neutral'));
  }
  if (m.atrPct != null) {
    add('Escursione media (ATR 14)', `${m.atrPct.toFixed(2)}% / seduta`,
      `≈ ${formatCurrency(m.atr14, asset)}: lo stop suggerito tiene conto di questo rumore`, 'neutral');
  }
  if (m.maxDrawdownPct != null) {
    add('Ribasso massimo 1 anno', `−${m.maxDrawdownPct.toFixed(1)}%`,
      `Ora −${m.currentDrawdownPct.toFixed(1)}% dal massimo del periodo`,
      m.maxDrawdownPct > 35 ? 'down' : (m.maxDrawdownPct < 15 ? 'up' : 'neutral'));
  }
  if (m.var95Pct != null) {
    let note = `Perdita media nei giorni peggiori (CVaR): −${m.cvar95Pct.toFixed(2)}%`;
    if (pfCtx && pfCtx.inPortfolio && pfCtx.currentValEur > 0) {
      const eur = pfCtx.currentValEur * m.var95Pct / 100;
      note = `Sulla tua posizione ≈ −€ ${eur.toLocaleString('it-IT', { useGrouping: 'always', maximumFractionDigits: 0 })} • CVaR −${m.cvar95Pct.toFixed(2)}%`;
    }
    add('Perdita giornaliera 1 su 20 (VaR 95%)', `−${m.var95Pct.toFixed(2)}%`, note,
      m.var95Pct > 5 ? 'down' : (m.var95Pct < 2 ? 'up' : 'neutral'));
  }
  if (m.sortino != null) {
    add('Rendimento / rischio (Sortino • Calmar)',
      `${m.sortino.toFixed(2)}${m.calmar != null ? ` • ${m.calmar.toFixed(2)}` : ''}`,
      m.sortino >= 1 ? 'Rendimento elevato rispetto ai ribassi' : (m.sortino < 0 ? 'Rendimento negativo sul periodo' : 'Rapporto nella media'),
      m.sortino >= 1 ? 'up' : (m.sortino < 0 ? 'down' : 'neutral'));
  }
  if (m.upDaysPct != null) {
    add('Sedute positive (ultime 60)', `${m.upDaysPct.toFixed(0)}%`, 'Frequenza delle chiusure in rialzo',
      m.upDaysPct >= 55 ? 'up' : (m.upDaysPct <= 45 ? 'down' : 'neutral'));
  }
  if (m.upVolumeSharePct != null) {
    add('Pressione volumi (20 sedute)', `${m.upVolumeSharePct.toFixed(0)}% su rialzi`,
      m.upVolumeSharePct >= 55 ? 'Prevalgono gli acquisti (accumulo)' : (m.upVolumeSharePct <= 45 ? 'Prevalgono le vendite (distribuzione)' : 'Volumi bilanciati'),
      m.upVolumeSharePct >= 55 ? 'up' : (m.upVolumeSharePct <= 45 ? 'down' : 'neutral'));
  }

  if (tiles.length < 3) {
    wrap.hidden = true;
    return;
  }
  const countEl = document.getElementById('aiAdvancedMetricsCount');
  if (countEl) countEl.textContent = `${tiles.length} metriche • ${m.bars} sedute`;
  grid.innerHTML = tiles.map(t => `
    <div class="ai-adv-metric tone-${t.tone}">
      <span class="ai-adv-label">${escapePortfolioHtml(t.label)}</span>
      <span class="ai-adv-value">${escapePortfolioHtml(t.value)}</span>
      <span class="ai-adv-note">${escapePortfolioHtml(t.note)}</span>
    </div>`).join('');
  wrap.hidden = false;
}

function updateAiInvestmentEvaluation(asset, bars, techScore = 50) {
  if (!asset) return;
  // Le metriche avanzate vengono mostrate solo nel percorso di valutazione standard (non certificati / titoli recenti)
  renderAdvancedMetricsPanel(null);

  const hasBars = Array.isArray(bars) && bars.length >= 2;
  const hasPrice = asset.price != null && Number.isFinite(asset.price) && asset.price > 0;
  if (!hasBars && !hasPrice) {
    // Nessun dato di mercato ancora disponibile: niente valutazione (evita analisi su valori inventati)
    const verdictWaitEl = document.getElementById('aiVerdictBadge');
    const narrativeWaitEl = document.getElementById('aiNarrativeText');
    const scoreWaitEl = document.getElementById('aiScoreTextLabel');
    const fillWaitEl = document.getElementById('aiScoreBarFill');
    if (verdictWaitEl) {
      verdictWaitEl.className = 'ai-verdict-pill rating-neutral';
      verdictWaitEl.textContent = '⏳ IN ATTESA DEI DATI DI MERCATO';
    }
    if (scoreWaitEl) scoreWaitEl.textContent = 'Valutazione disponibile appena arrivano prezzo e storico.';
    if (fillWaitEl) fillWaitEl.style.width = '0%';
    if (narrativeWaitEl) narrativeWaitEl.textContent = `Dati di mercato per ${asset.symbol} non ancora disponibili.`;
    return;
  }
  // Senza storico si usano due barre neutre al prezzo attuale (indicatori in posizione di equilibrio)
  const neutralBar = { close: asset.price, open: asset.price, high: asset.price, low: asset.price, rsi: 50, ema20: asset.price, ema50: asset.price, lowerBand: null, upperBand: null, macdHist: 0, volume: null };
  const activeBars = hasBars ? bars : [{ ...neutralBar }, { ...neutralBar }];

  const tagEl = document.getElementById('aiEvalAssetTag');
  const riskBadgeEl = document.getElementById('aiRiskProfileBadge');
  const verdictBadgeEl = document.getElementById('aiVerdictBadge');
  const factorCurveEl = document.getElementById('aiFactorCurve');
  const factorTechEl = document.getElementById('aiFactorTech');
  const factorAnalystsEl = document.getElementById('aiFactorAnalysts');
  const factorStrategyEl = document.getElementById('aiFactorStrategy');
  const narrativeEl = document.getElementById('aiNarrativeText');
  const structuredNarrativeEl = document.getElementById('aiStructuredNarrative');
  const tradePlanLinesEl = document.getElementById('aiTradePlanLines');
  const btnApplyTradePlan = document.getElementById('btnApplyTradePlan');
  if (!verdictBadgeEl || !narrativeEl) return;

  const tfLabels = { '1D': '1G', '1W': '1S', '1M': '1M', '3M': '3M', '1Y': '1A', 'ALL': 'TUTTO' };
  const tfLabel = tfLabels[AppState.activeTimeframe] || AppState.activeTimeframe;

  const last = activeBars[activeBars.length - 1];
  const prev = activeBars[activeBars.length - 2];
  const currentPrice = asset.price != null ? asset.price : last.close;
  const fund = asset.fundamentals || {};
  const pfCtx = getAssetPortfolioContext(asset, currentPrice);
  const fmtEurVal = (v) => `€ ${Number(v || 0).toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtSharesVal = (s) => Number.isInteger(s) ? String(s) : Number(s).toLocaleString('it-IT', { useGrouping: 'always', maximumFractionDigits: 4 });

  if (tagEl) {
    tagEl.textContent = pfCtx.inPortfolio
      ? `${asset.symbol} • In Portafoglio (${fmtSharesVal(pfCtx.shares)} quote • ${fmtEurVal(pfCtx.currentValEur)}) • ${tfLabel}`
      : `${asset.symbol} • Valutazione Acquisto • Orizzonte ${tfLabel}`;
  }

  if (asset.type === 'certificate') {
    const certData = asset.certificateData || {};
    const certPrice = asset.price || 98.40;
    const nominal = certData.nominal || 100;
    const coupons = (certData.coupon || 0.85) * 8;
    const barrier = certData.barrierPct || 60;
    const targetPrice = nominal + coupons;
    const yieldPct = ((targetPrice - certPrice) / certPrice) * 100;
    const bufferPct = ((100 - barrier) * 0.72).toFixed(1);
    const rr = (yieldPct / Math.max(1, (100 - barrier) / 4)).toFixed(2);

    if (riskBadgeEl) {
      riskBadgeEl.textContent = 'Rischio: Condizionato / Difensivo';
      riskBadgeEl.className = 'ai-badge ai-badge-moderate';
    }
    if (factorCurveEl) factorCurveEl.textContent = `Sottostante: ${certData.underlying || 'Indice'}`;
    if (factorTechEl) factorTechEl.textContent = `Barriera: ${barrier}% (Cuscino +${bufferPct}%)`;
    if (factorAnalystsEl) factorAnalystsEl.textContent = `Cedola: ${certData.couponFreq || 'Periodica'}`;

    if (pfCtx.inPortfolio) {
      const pnlSign = pfCtx.pnlEur >= 0 ? '+' : '-';
      const shouldSellCert = (pfCtx.pnlPct >= 5 && certPrice >= nominal) || (pfCtx.weightPct >= 35 && pfCtx.pnlPct >= 3);
      const shouldAddCert = !shouldSellCert && certPrice <= nominal * 0.96 && pfCtx.weightPct < 25;

      if (verdictBadgeEl) {
        if (shouldSellCert) {
          verdictBadgeEl.textContent = '🔴 VENDI / PRENDI PROFITTO SULLE QUOTE';
          verdictBadgeEl.className = 'ai-verdict-pill rating-sell';
        } else if (shouldAddCert) {
          verdictBadgeEl.textContent = '🟢 COMPRA ALTRE QUOTE (A SCONTO)';
          verdictBadgeEl.className = 'ai-verdict-pill rating-strong-buy';
        } else {
          verdictBadgeEl.textContent = '🟡 MANTIENI LE QUOTE ATTUALI';
          verdictBadgeEl.className = 'ai-verdict-pill rating-neutral';
        }
      }
      if (factorStrategyEl) {
        factorStrategyEl.textContent = `Possiedi ${fmtSharesVal(pfCtx.shares)} quote (${fmtEurVal(pfCtx.currentValEur)}, peso ${pfCtx.weightPct.toFixed(0)}%) • PMC ${formatCurrency(pfCtx.buyPrice, asset)} • P&L ${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(1)}%`;
      }
      const certActionAdvice = shouldSellCert
        ? `Valuta di vendere tutte o parte delle ${fmtSharesVal(pfCtx.shares)} quote possedute (${fmtEurVal(pfCtx.currentValEur)}): il prezzo (${certPrice.toFixed(2)} €) è sopra il nominale (${nominal.toFixed(2)} €) con rendimento residuo limitato.`
        : (shouldAddCert
            ? `Puoi valutare di comprare altre quote oltre alle ${fmtSharesVal(pfCtx.shares)} già in portafoglio (${fmtEurVal(pfCtx.currentValEur)}): quota a sconto sul nominale (${certPrice.toFixed(2)} € vs ${nominal.toFixed(2)} €) con buffer +${bufferPct}%.`
            : `Mantieni le ${fmtSharesVal(pfCtx.shares)} quote attuali (${fmtEurVal(pfCtx.currentValEur)}) per incassare le cedole; valuta nuovi acquisti solo sotto ${(nominal * 0.96).toFixed(2)} € o vendita sopra ${(nominal * 1.03).toFixed(2)} €.`);

      if (narrativeEl) {
        narrativeEl.innerHTML =
          `<div>💼 <strong>Posizione attuale:</strong> possiedi <strong>${fmtSharesVal(pfCtx.shares)} quote</strong> • Controvalore lordo <strong>${fmtEurVal(pfCtx.currentValEur)}</strong> / netto tasse IT (${escapePortfolioHtml(pfCtx.taxRateLabel || '26%')}) <strong>${fmtEurVal(pfCtx.netValEur)}</strong> (peso <strong>${pfCtx.weightPct.toFixed(1)}%</strong> nel portafoglio, PMC ${formatCurrency(pfCtx.buyPrice, asset)}, P&L lordo <strong>${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(2)}%</strong> / ${pnlSign}${fmtEurVal(Math.abs(pfCtx.pnlEur))}).</div>` +
          `<div>💡 <strong>Valutazione (comprare altre quote o vendere):</strong> ${certActionAdvice}</div>`;
      }
      if (structuredNarrativeEl) {
        structuredNarrativeEl.innerHTML = `Gestione posizione su <strong>${fmtSharesVal(pfCtx.shares)} quote</strong> (${fmtEurVal(pfCtx.currentValEur)}, PMC ${formatCurrency(pfCtx.buyPrice, asset)}): ${certActionAdvice}<br><br>Barriera di protezione al <strong>${barrier}%</strong> sul sottostante <em>${certData.underlying || 'Indice'}</em> (buffer <strong>+${bufferPct}%</strong>) e rimborso a scadenza a ${nominal.toFixed(2)} €.`;
      }
    } else {
      const worthBuyingCert = certPrice <= nominal * 1.01 && yieldPct >= 4;
      if (verdictBadgeEl) {
        verdictBadgeEl.textContent = worthBuyingCert
          ? '🟢 CONVIENE ACQUISTARE A SCADENZA'
          : '🟡 ATTENDI PREZZO PIÙ CONVENIENTE';
        verdictBadgeEl.className = worthBuyingCert ? 'ai-verdict-pill rating-buy' : 'ai-verdict-pill rating-neutral';
      }
      if (factorStrategyEl) factorStrategyEl.textContent = certData.protectionType || 'Capitale Condizionatamente Protetto';

      if (narrativeEl) {
        narrativeEl.innerHTML =
          `<div>✅ <strong>Convenienza all'acquisto:</strong> ${asset.name} (${certData.isin || asset.symbol}) quota a ${certPrice.toFixed(2)} € (nominale ${nominal.toFixed(2)} €) con cuscino di +${bufferPct}% sopra la barriera (${barrier}%) e rendimento potenziale del +${yieldPct.toFixed(2)}%.</div>` +
          `<div>💡 <strong>Verdetto acquisto:</strong> ${worthBuyingCert ? 'Condizioni favorevoli per valutare un acquisto a scadenza con flusso cedolare periodico.' : 'Quota sopra la pari con margine ridotto: attendi un prezzo più vicino o sotto il nominale prima di acquistare.'}</div>`;
      }
      if (structuredNarrativeEl) {
        structuredNarrativeEl.innerHTML = `Valutazione di acquisto: il certificato quota a ${certPrice.toFixed(2)} € rispetto al nominale di ${nominal.toFixed(2)} €. La barriera al <strong>${barrier}%</strong> sul sottostante <em>${certData.underlying || 'Indice'}</em> offre un buffer del <strong>+${bufferPct}%</strong> con rendimento totale atteso a scadenza del <strong>+${yieldPct.toFixed(2)}%</strong>.<br><br><strong>Prezzo Acquisto ${formatPriceWithIso(certPrice, asset)}</strong><br><strong>Barriera Protezione ${barrier}% (${formatPriceWithIso(certPrice * barrier / 100, asset)})</strong><br><strong>Target Rimborso ${formatPriceWithIso(targetPrice, asset)}</strong><br><strong>R/R Struttura 1 : ${rr}</strong>`;
      }
    }

    // Apply cached Gemini analysis for certificate if available
    const certGemKey = getAssetGeminiCacheKey(asset, pfCtx);
    const cachedCertGem = GeminiHybridState.assets?.[certGemKey];
    const gemAssetBtnCert = document.getElementById('btnGeminiAssetEval');
    if (cachedCertGem) {
      if (verdictBadgeEl && cachedCertGem.verdict) verdictBadgeEl.textContent = `✦ ${cachedCertGem.verdict}`;
      if (riskBadgeEl && cachedCertGem.riskProfile) riskBadgeEl.textContent = cachedCertGem.riskProfile;
      if (narrativeEl && cachedCertGem.narrative) {
        const modeTag = pfCtx.inPortfolio ? 'Gestione Posizione' : 'Valutazione Acquisto';
        narrativeEl.innerHTML = `<span class="ai-gemini-source-tag">✦ ${escapePortfolioHtml(cachedCertGem.sourceLabel || 'IA online')} • ${modeTag}</span> ${escapePortfolioHtml(cachedCertGem.narrative)}`;
      }
      if (gemAssetBtnCert) gemAssetBtnCert.textContent = '✦ IA ONLINE ✓';
    } else if (gemAssetBtnCert && !gemAssetBtnCert.disabled) {
      gemAssetBtnCert.textContent = '✦ IA ONLINE';
    }

    if (tradePlanLinesEl) {
      tradePlanLinesEl.innerHTML = `
        <div class="ai-plan-line"><strong>${pfCtx.inPortfolio ? 'Prezzo Attuale' : 'Ingresso'}</strong> <span class="ai-val-entry">${formatPriceWithIso(certPrice, asset)}</span></div>
        <div class="ai-plan-line"><strong>Barriera</strong> <span class="ai-val-sl">${barrier}% (+${bufferPct}%)</span></div>
        <div class="ai-plan-line"><strong>Target</strong> <span class="ai-val-tp">${formatPriceWithIso(targetPrice, asset)}</span></div>
        <div class="ai-plan-line"><strong>Cedola</strong> <span class="ai-val-risk">${certData.couponFreq || 'Periodica'}</span></div>
        <div class="ai-plan-line"><strong>R/R</strong> <span class="ai-val-rr">1 : ${rr}</span></div>
      `;
    }

    if (btnApplyTradePlan) {
      btnApplyTradePlan.onclick = () => {
        const certTab = document.querySelector('.tools-tab[data-tool="certificates"]');
        if (certTab) certTab.click();
        populateCertificateDetails(asset);
        if (window.innerWidth <= 900) {
          setMobileActivePage('page-risk');
        }
      };
    }
    return;
  }

  // Check if asset has less than 1 month of market history: no buy/sell/hold rating, only post-listing performance analysis
  const maturity = getAssetHistoryMaturity(asset, activeBars);
  if (maturity.isTooYoung) {
    const fmtSignedPctYoung = (v) => (v == null || isNaN(v)) ? '0.0%' : `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;
    const scoreTextElYoung = document.getElementById('aiScoreTextLabel');
    const scoreFillElYoung = document.getElementById('aiScoreBarFill');

    if (tagEl) {
      tagEl.textContent = `${asset.symbol} • Quotato da ${maturity.daysOnMarket} giorni (< 1 mese) • Solo Analisi Andamento`;
    }
    if (riskBadgeEl) {
      riskBadgeEl.textContent = `Storico limitato (${maturity.daysOnMarket} gg)`;
      riskBadgeEl.style.color = '#fbbf24';
    }
    if (verdictBadgeEl) {
      verdictBadgeEl.className = 'ai-verdict-pill rating-neutral';
      verdictBadgeEl.textContent = '⏳ STORICO < 1 MESE • SOLO ANALISI ANDAMENTO';
    }
    if (scoreFillElYoung) {
      scoreFillElYoung.style.width = '0%';
      scoreFillElYoung.style.background = 'rgba(148, 163, 184, 0.35)';
    }
    if (scoreTextElYoung) {
      scoreTextElYoung.innerHTML = `Nessuna valutazione IA (acquisto/vendita): <strong>titolo sul mercato da meno di 1 mese</strong> (dati dal ${maturity.listingDate}).`;
    }

    if (factorCurveEl) {
      factorCurveEl.textContent = maturity.barsCount > 0
        ? `Dal ${maturity.listingDate} (${maturity.daysOnMarket} gg): ${fmtSignedPctYoung(maturity.sinceListingPct)} • Andamento ${maturity.trendLabel}`
        : 'Dati storici non ancora disponibili per questo titolo recente';
      factorCurveEl.style.color = maturity.sinceListingPct >= 0 ? 'var(--color-up)' : 'var(--color-down)';
    }
    if (factorTechEl) {
      factorTechEl.textContent = maturity.barsCount > 0
        ? `Minimo: ${formatCurrency(maturity.periodLow, asset)} • Massimo: ${formatCurrency(maturity.periodHigh, asset)} (escursione ${maturity.rangeAmplitudePct.toFixed(1)}%)`
        : 'Escursione prezzi non ancora rilevabile';
      factorTechEl.style.color = 'var(--text-primary)';
    }
    if (factorAnalystsEl) {
      factorAnalystsEl.textContent = maturity.barsCount > 0
        ? `Drawdown max dal picco: -${maturity.maxDrawdownPct.toFixed(1)}% • Sedute rilevate: ${maturity.barsCount}`
        : 'Storico sedute insufficiente';
      factorAnalystsEl.style.color = 'var(--text-secondary)';
    }
    if (factorStrategyEl) {
      factorStrategyEl.textContent = 'Valutazioni di acquisto/vendita sospese finché lo storico non raggiunge almeno 30 giorni.';
    }

    if (maturity.barsCount > 0) {
      narrativeEl.innerHTML =
        `<div>⏳ <strong>Titolo recente (< 1 mese di storico):</strong> i dati di borsa disponibili partono dal <strong>${maturity.listingDate}</strong> (<strong>${maturity.daysOnMarket} giorni</strong>, ${maturity.barsCount} sedute). Per assenza di dati superiori a un mese non vengono proposte valutazioni di acquisto o vendita.</div>` +
        `<div>📈 <strong>Andamento dalla quotazione:</strong> il titolo è passato da <strong>${formatCurrency(maturity.firstPrice, asset)}</strong> all'attuale <strong>${formatCurrency(maturity.currentPrice, asset)}</strong> (<strong>${fmtSignedPctYoung(maturity.sinceListingPct)}</strong>), muovendosi tra un minimo di <strong>${formatCurrency(maturity.periodLow, asset)}</strong> e un massimo di <strong>${formatCurrency(maturity.periodHigh, asset)}</strong> (ampiezza <strong>${maturity.rangeAmplitudePct.toFixed(1)}%</strong>, ribasso massimo dal picco <strong>-${maturity.maxDrawdownPct.toFixed(1)}%</strong>).</div>` +
        `<div>ℹ️ <strong>Sintesi statica:</strong> comportamento iniziale <strong>${maturity.trendLabel}</strong>.${isOnlineAiAvailable() ? " Puoi cliccare su <strong>✦ IA ONLINE</strong> per leggere un commento descrittivo dedicato all'andamento dal debutto in borsa." : ''}</div>`;
    } else {
      narrativeEl.innerHTML =
        `<div>⏳ <strong>Titolo recente (< 1 mese di storico):</strong> non sono ancora presenti dati storici sufficienti per questo asset. Non vengono formulate valutazioni operative di acquisto o vendita.</div>`;
    }

    // Apply cached Gemini descriptive analysis if available
    const recentGemKey = getAssetGeminiCacheKey(asset, pfCtx, true);
    const cachedRecentGem = GeminiHybridState.assets?.[recentGemKey];
    const cachedRecentErr = GeminiHybridState.assetErrors?.[recentGemKey];
    const gemBtnRecent = document.getElementById('btnGeminiAssetEval');
    if (cachedRecentGem) {
      if (cachedRecentGem.verdict) verdictBadgeEl.textContent = `✦ ${cachedRecentGem.verdict}`;
      if (riskBadgeEl && cachedRecentGem.riskProfile) riskBadgeEl.textContent = cachedRecentGem.riskProfile;
      if (cachedRecentGem.narrative) {
        narrativeEl.innerHTML = `<span class="ai-gemini-source-tag">✦ ${escapePortfolioHtml(cachedRecentGem.sourceLabel || 'IA online')} • Andamento da Quotazione</span> ${escapePortfolioHtml(cachedRecentGem.narrative)}`;
      }
      if (gemBtnRecent) gemBtnRecent.textContent = '✦ IA ONLINE ✓';
    } else {
      if (cachedRecentErr) {
        const note = document.createElement('div');
        note.className = 'port-ai-fallback-note';
        note.textContent = `Fallback locale: ${cachedRecentErr}`;
        narrativeEl.appendChild(note);
      }
      if (gemBtnRecent && !gemBtnRecent.disabled) gemBtnRecent.textContent = '✦ IA ONLINE';
    }

    if (structuredNarrativeEl) {
      structuredNarrativeEl.textContent = maturity.barsCount > 0
        ? `Analisi descrittiva da quotazione (${maturity.listingDate} — ${maturity.daysOnMarket} giorni di storico): nessuna valutazione operativa viene emessa per titoli con storico inferiore a 30 giorni. Dal debutto a ${formatCurrency(maturity.firstPrice, asset)} il prezzo ha registrato ${fmtSignedPctYoung(maturity.sinceListingPct)} fino a ${formatCurrency(maturity.currentPrice, asset)}, con minimo a ${formatCurrency(maturity.periodLow, asset)}, massimo a ${formatCurrency(maturity.periodHigh, asset)} e drawdown massimo di -${maturity.maxDrawdownPct.toFixed(1)}%.`
        : 'Titolo troppo recente: dati storici inferiori a 30 giorni. Nessuna valutazione operativa disponibile.';
    }

    if (tradePlanLinesEl) {
      tradePlanLinesEl.innerHTML = `
        <div class="ai-plan-line"><strong>Inizio Dati</strong> <span class="ai-val-entry">${maturity.listingDate} (${maturity.daysOnMarket} gg)</span></div>
        <div class="ai-plan-line"><strong>Primo Prezzo</strong> <span class="ai-val-entry">${formatPriceWithIso(maturity.firstPrice, asset)}</span></div>
        <div class="ai-plan-line"><strong>Prezzo Attuale</strong> <span class="ai-val-tp">${formatPriceWithIso(maturity.currentPrice, asset)}</span></div>
        <div class="ai-plan-line"><strong>Min / Max</strong> <span class="ai-val-risk">${formatCurrency(maturity.periodLow, asset)} / ${formatCurrency(maturity.periodHigh, asset)}</span></div>
        <div class="ai-plan-line"><strong>Da Quotazione</strong> <span class="ai-val-rr">${fmtSignedPctYoung(maturity.sinceListingPct)}</span></div>
      `;
    }
    return;
  }

  // Use daily master series if available for multi-horizon performance & annualized volatility
  const dailySeries = getDailySeriesForAsset(asset, activeBars);
  const adv = computeAdvancedAssetMetrics(dailySeries, { isCrypto: asset.type === 'crypto' });
  const advScores = scoreAdvancedAssetMetrics(adv);

  const calcHorizonReturn = (series, lookback) => {
    if (!series || series.length < 2) return null;
    const idx = Math.max(0, series.length - 1 - lookback);
    const refClose = series[idx]?.close;
    return (refClose && refClose > 0) ? ((currentPrice - refClose) / refClose) * 100 : null;
  };

  const ret1W = calcHorizonReturn(dailySeries, 5);
  const ret1M = calcHorizonReturn(dailySeries, 22);
  const ret3M = calcHorizonReturn(dailySeries, 65);
  const ret1Y = calcHorizonReturn(dailySeries, Math.min(252, dailySeries.length - 1));

  // 1. Curve Geometry, Regression Slope, Volatility & 52-Week Range
  const recentWindow = activeBars.slice(-Math.min(20, activeBars.length));
  const recentCloses = recentWindow.map(b => b.close);
  const shortCloses = activeBars.slice(-Math.min(7, activeBars.length)).map(b => b.close);
  const { slopePct: slope20, r2: curveR2 } = computeLinearRegressionSlopePct(recentCloses);
  const { slopePct: slope7 } = computeLinearRegressionSlopePct(shortCloses);

  // Support & Resistance over active window
  let supportLevel = Infinity, resistanceLevel = -Infinity;
  for (const b of recentWindow) {
    if (b.low < supportLevel) supportLevel = b.low;
    if (b.high > resistanceLevel) resistanceLevel = b.high;
  }
  if (!isFinite(supportLevel) || supportLevel <= 0) supportLevel = currentPrice * 0.95;
  if (!isFinite(resistanceLevel) || resistanceLevel <= 0) resistanceLevel = currentPrice * 1.05;

  // 52-Week High/Low (from CNBC fundamentals or computed from up to 252 daily bars)
  const yearSlice = dailySeries.slice(-252);
  let histYrHigh = -Infinity, histYrLow = Infinity;
  for (const b of yearSlice) {
    if (b.high > histYrHigh) histYrHigh = b.high;
    if (b.low < histYrLow) histYrLow = b.low;
  }
  const yrHigh = (fund.yrHigh && fund.yrHigh > 0) ? Math.max(fund.yrHigh, currentPrice) : histYrHigh;
  const yrLow = (fund.yrLow && fund.yrLow > 0) ? Math.min(fund.yrLow, currentPrice) : histYrLow;
  const range52WPos = (yrHigh > yrLow && yrLow > 0)
    ? Math.max(0, Math.min(100, ((currentPrice - yrLow) / (yrHigh - yrLow)) * 100))
    : 50;

  // Daily volatility & Sharpe proxy
  const dailyRets = [];
  const volSlice = dailySeries.slice(-60);
  for (let i = 1; i < volSlice.length; i++) {
    if (volSlice[i - 1].close > 0) {
      dailyRets.push((volSlice[i].close - volSlice[i - 1].close) / volSlice[i - 1].close);
    }
  }
  let annVolPct = 22;
  let sharpeProxy = 0;
  if (dailyRets.length >= 5) {
    const meanRet = dailyRets.reduce((a, b) => a + b, 0) / dailyRets.length;
    const variance = dailyRets.reduce((a, b) => a + Math.pow(b - meanRet, 2), 0) / dailyRets.length;
    const stdDaily = Math.sqrt(variance);
    const tradingDays = asset.type === 'crypto' ? 365 : 252;
    annVolPct = stdDaily * Math.sqrt(tradingDays) * 100;
    if (stdDaily > 0) {
      sharpeProxy = (meanRet / stdDaily) * Math.sqrt(tradingDays);
    }
  }

  // Classify curve geometry
  let curveState = 'Laterale';
  let curveScore = 50;
  if (slope20 > 2.0 && slope7 >= slope20 * 0.35) {
    curveState = 'Accelerazione Rialzista';
    curveScore = 78;
  } else if (slope20 > 1.0 && slope7 < 0) {
    curveState = 'Rialzista • Pullback Breve';
    curveScore = 66;
  } else if (slope20 < -2.0 && slope7 > 0.5) {
    curveState = 'Inversione / Rimbalzo dal Fondo';
    curveScore = 64;
  } else if (slope20 < -2.0) {
    curveState = 'Inclinazione Ribassista';
    curveScore = 30;
  } else {
    curveState = 'Consolidamento / Accumulo';
    curveScore = 52;
  }
  if (ret3M != null && ret3M > 8) curveScore += 8;
  else if (ret3M != null && ret3M < -8) curveScore -= 8;

  // 2. Technical Confluence & Volume Pressure
  const rsi = last.rsi || 50;
  const ema20 = last.ema20 || currentPrice;
  const ema50 = last.ema50 || currentPrice;
  const distEma20Pct = ema20 > 0 ? ((currentPrice - ema20) / ema20) * 100 : 0;

  let bPct = 50;
  if (last.upperBand && last.lowerBand && last.upperBand > last.lowerBand) {
    bPct = ((currentPrice - last.lowerBand) / (last.upperBand - last.lowerBand)) * 100;
  }

  // Volume comparison vs 20-bar average
  const vols = recentWindow.map(b => b.volume || 0).filter(v => v > 0);
  const avgVol = vols.length > 0 ? (vols.reduce((a, b) => a + b, 0) / vols.length) : 0;
  let volRatio = (avgVol > 0 && last.volume > 0) ? (last.volume / avgVol) : (fund.pctTenDayVol || 1.0);
  if (!isFinite(volRatio) || volRatio <= 0) volRatio = 1.0;

  let bullishIndicators = 0;
  if (rsi >= 45 && rsi <= 68) bullishIndicators++;
  else if (rsi < 33) bullishIndicators++; // oversold bounce signal
  if (currentPrice >= ema20 && ema20 >= ema50) bullishIndicators++;
  if (last.macdHist > 0 || (last.macdHist > prev.macdHist)) bullishIndicators++;
  if (bPct >= 20 && bPct <= 82) bullishIndicators++;

  // 3. Analysts Consensus & Fundamentals Score
  let fundamentalScore = 55;
  let epsGrowthEst = null;
  if (fund.eps != null && fund.feps != null && Math.abs(fund.eps) > 0.01) {
    epsGrowthEst = ((fund.feps - fund.eps) / Math.abs(fund.eps)) * 100;
  }

  if (asset.type === 'stock') {
    if (epsGrowthEst != null) {
      if (epsGrowthEst > 20) fundamentalScore += 18;
      else if (epsGrowthEst > 5) fundamentalScore += 10;
      else if (epsGrowthEst < -10) fundamentalScore -= 12;
    }
    if (fund.fpe != null && fund.pe != null && fund.fpe > 0 && fund.pe > 0) {
      if (fund.fpe < fund.pe * 0.9) fundamentalScore += 10;
      if (fund.fpe < 22) fundamentalScore += 6;
      else if (fund.fpe > 45) fundamentalScore -= 6;
    } else if (fund.pe != null && fund.pe > 0 && fund.pe < 20) {
      fundamentalScore += 8;
    }
    if (fund.roe != null) {
      if (fund.roe >= 20) fundamentalScore += 10;
      else if (fund.roe >= 10) fundamentalScore += 5;
      else if (fund.roe < 0) fundamentalScore -= 10;
    }
    if (fund.netMargin != null && fund.netMargin >= 15) {
      fundamentalScore += 6;
    }
    if (fund.divYield != null && fund.divYield >= 2.5) {
      fundamentalScore += 5;
    }
  } else {
    // ETFs & Crypto: evaluate structural cycle, Sharpe efficiency & market sentiment
    if (sharpeProxy > 1.0) fundamentalScore += 15;
    else if (sharpeProxy > 0.3) fundamentalScore += 7;
    else if (sharpeProxy < -0.5) fundamentalScore -= 10;

    if (ret1Y != null && ret1Y > 12) fundamentalScore += 10;
    if (range52WPos >= 35 && range52WPos <= 88) fundamentalScore += 6;
  }
  fundamentalScore = Math.max(15, Math.min(95, fundamentalScore));

  // Composite AI Investment Score: tecnico 25%, curva 25%, fondamentali 20%, trend lungo 15%, rischio 15%
  // (se lo storico non basta per trend lungo / rischio, i loro pesi vengono redistribuiti sugli altri)
  const compositeScore = Math.round(Math.max(12, Math.min(96, combineAiSubScores([
    { score: techScore, weight: 0.25 },
    { score: curveScore, weight: 0.25 },
    { score: fundamentalScore, weight: 0.20 },
    { score: advScores.longTrendScore, weight: 0.15 },
    { score: advScores.riskScore, weight: 0.15 }
  ]))));
  renderAdvancedMetricsPanel(adv, asset, pfCtx);

  // Risk Profile Assessment (Plain Italian)
  const betaVal = fund.beta || (asset.type === 'crypto' ? 2.4 : (asset.type === 'bond' ? 0.35 : (asset.type === 'etf' ? 0.95 : 1.15)));
  let riskProfile = 'Medio';
  let riskColor = '#38bdf8';
  const deepDrawdownRisk = (adv.maxDrawdownPct != null && adv.maxDrawdownPct > 40) || (adv.var95Pct != null && adv.var95Pct > 5);
  if (asset.type === 'crypto' || annVolPct > 42 || betaVal >= 1.75 || deepDrawdownRisk) {
    riskProfile = 'Alto (oscilla molto)';
    riskColor = '#fb7185';
  } else if (annVolPct < 18 && betaVal <= 1.05) {
    riskProfile = 'Basso / Stabile';
    riskColor = '#34d399';
  } else {
    riskProfile = 'Medio / Equilibrato';
    riskColor = '#38bdf8';
  }
  if (riskBadgeEl) {
    riskBadgeEl.textContent = `Rischio: ${riskProfile}`;
    riskBadgeEl.style.color = riskColor;
  }

  // Visual Score Bar & Verdict Badge (Plain Italian)
  const scoreTextEl = document.getElementById('aiScoreTextLabel');
  const scoreFillEl = document.getElementById('aiScoreBarFill');
  if (scoreFillEl) {
    scoreFillEl.style.width = `${compositeScore}%`;
    if (compositeScore >= 70) {
      scoreFillEl.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
    } else if (compositeScore >= 56) {
      scoreFillEl.style.background = 'linear-gradient(90deg, #0ea5e9, #10b981)';
    } else if (compositeScore >= 42) {
      scoreFillEl.style.background = 'linear-gradient(90deg, #f59e0b, #facc15)';
    } else {
      scoreFillEl.style.background = 'linear-gradient(90deg, #e11d48, #f43f5e)';
    }
  }

  verdictBadgeEl.className = 'ai-verdict-pill';
  let verdictLabel = '';
  let scoreMeaning = '';
  let plainStrategy = '';
  if (pfCtx.inPortfolio) {
    const sharesStr = fmtSharesVal(pfCtx.shares);
    const valEurStr = fmtEurVal(pfCtx.currentValEur);
    const pnlSign = pfCtx.pnlEur >= 0 ? '+' : '-';
    const pnlPctStr = `${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(1)}%`;
    const isOverweight = pfCtx.weightPct >= 30;
    const isStrongProfit = pfCtx.pnlPct >= 18;
    const isDeepLoss = pfCtx.pnlPct <= -10;
    const belowPmc = currentPrice < pfCtx.buyPrice * 0.97;
    const trimShares = Math.max(1, Math.round(pfCtx.shares * 0.25));

    if ((isStrongProfit && (rsi >= 66 || compositeScore < 50)) || (isOverweight && pfCtx.pnlPct >= 10 && compositeScore < 62)) {
      verdictBadgeEl.classList.add('rating-sell');
      verdictLabel = `🔴 VENDI / ALLEGGERISCI QUOTE (${compositeScore}/100)`;
      scoreMeaning = 'Realizzo profitto / Ribilanciamento';
      plainStrategy = `Hai ${sharesStr} quote (${valEurStr}, P&L ${pnlPctStr}, peso ${pfCtx.weightPct.toFixed(0)}%): valuta di vendere una parte (es. ~${pfCtx.shares >= 4 ? trimShares + ' quote / 25%' : '25-30%'}) vicino a ${formatCurrency(resistanceLevel, asset)} per mettere al sicuro il guadagno`;
    } else if (compositeScore < 42 && (isDeepLoss || (pfCtx.pnlPct < -4 && rsi < 42 && currentPrice < ema50))) {
      verdictBadgeEl.classList.add('rating-sell');
      verdictLabel = `🔴 VALUTA VENDITA / RIDUZIONE (${compositeScore}/100)`;
      scoreMeaning = 'Rischio elevato sulla posizione';
      plainStrategy = `Le tue ${sharesStr} quote (${valEurStr}, P&L ${pnlPctStr}) sono in trend debole: valuta di ridurre o vendere se rompe sotto ${formatCurrency(supportLevel, asset)} per proteggere il capitale`;
    } else if (compositeScore >= 68 && !isOverweight) {
      verdictBadgeEl.classList.add('rating-strong-buy');
      verdictLabel = belowPmc
        ? `🟢 COMPRA ALTRE QUOTE • MEDIA PMC (${compositeScore}/100)`
        : `🟢 COMPRA ALTRE QUOTE (${compositeScore}/100)`;
      scoreMeaning = 'Favorevole per incrementare';
      plainStrategy = belowPmc
        ? `Hai ${sharesStr} quote (${valEurStr}, PMC ${formatCurrency(pfCtx.buyPrice, asset)}): il trend è favorevole e il prezzo è sotto il tuo PMC — buona occasione per comprare altre quote e abbassare il costo medio`
        : `Hai ${sharesStr} quote (${valEurStr}, peso ${pfCtx.weightPct.toFixed(0)}%): segnale solido per comprare altre quote${distEma20Pct > 4 ? ` su piccoli ritracciamenti verso ${formatCurrency(ema20, asset)}` : ' e rafforzare la posizione'}`;
    } else if (compositeScore >= 56 && belowPmc && !isOverweight) {
      verdictBadgeEl.classList.add('rating-buy');
      verdictLabel = `🟢 COMPRA ALTRE QUOTE • MEDIA PMC (${compositeScore}/100)`;
      scoreMeaning = 'Buon punto per mediare';
      plainStrategy = `Possiedi ${sharesStr} quote (${valEurStr}) con PMC ${formatCurrency(pfCtx.buyPrice, asset)}: puoi comprare altre quote vicino a ${formatCurrency(supportLevel, asset)} per migliorare il prezzo medio`;
    } else {
      verdictBadgeEl.classList.add('rating-neutral');
      verdictLabel = `🟡 MANTIENI LE QUOTE ATTUALI (${compositeScore}/100)`;
      scoreMeaning = 'Mantieni / Nessuna urgenza';
      plainStrategy = `Mantieni le ${sharesStr} quote in portafoglio (${valEurStr}, P&L ${pnlPctStr}): valuta nuovi acquisti solo su debolezza verso ${formatCurrency(supportLevel, asset)} oppure prendi profitto verso ${formatCurrency(resistanceLevel, asset)}`;
    }
  } else {
    if (compositeScore >= 74) {
      verdictBadgeEl.classList.add('rating-strong-buy');
      verdictLabel = `🟢 CONVIENE ACQUISTARE (${compositeScore}/100)`;
      scoreMeaning = 'Molto favorevole all\'acquisto';
      plainStrategy = distEma20Pct > 4
        ? `Conviene acquistare entrando a piccoli passi (oppure attendi un lieve calo verso ${formatCurrency(ema20, asset)})`
        : 'Condizioni molto favorevoli per acquistare o avviare un accumulo';
    } else if (compositeScore >= 58) {
      verdictBadgeEl.classList.add('rating-buy');
      verdictLabel = `🟢 ACQUISTO GRADUALE / PAC (${compositeScore}/100)`;
      scoreMeaning = 'Favorevole all\'acquisto';
      plainStrategy = rsi < 42
        ? `Buona occasione per acquistare a sconto vicino a ${formatCurrency(supportLevel, asset)}`
        : 'Conviene acquistare gradualmente a piccole quote nel tempo (PAC)';
    } else if (compositeScore >= 42) {
      verdictBadgeEl.classList.add('rating-neutral');
      verdictLabel = `🟡 ATTENDI PRIMA DI ACQUISTARE (${compositeScore}/100)`;
      scoreMeaning = 'Incerto / Rimanda l\'acquisto';
      plainStrategy = `Non conviene acquistare subito: attendi un prezzo più vantaggioso vicino a ${formatCurrency(supportLevel, asset)}`;
    } else {
      verdictBadgeEl.classList.add('rating-sell');
      verdictLabel = `🔴 NON CONVIENE ACQUISTARE ORA (${compositeScore}/100)`;
      scoreMeaning = 'Sfavorevole all\'acquisto';
      plainStrategy = `Evita l'acquisto in questa fase finché il trend non si stabilizza (sotto ${formatCurrency(supportLevel, asset)} aumenta il rischio)`;
    }
  }
  verdictBadgeEl.textContent = verdictLabel;
  if (scoreTextEl) {
    const scoreModeLabel = pfCtx.inPortfolio ? 'Punteggio gestione posizione IA' : 'Punteggio convenienza acquisto IA';
    scoreTextEl.innerHTML = `${scoreModeLabel}: <strong>${compositeScore}/100</strong> (${scoreMeaning})`;
  }

  const fmtSignedPct = (v) => (v == null || isNaN(v)) ? '0%' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;

  // Box 1: Come va il prezzo? (Plain language)
  if (factorCurveEl) {
    let priceTrendDesc = '';
    if (slope20 > 2.0) priceTrendDesc = 'In salita decisa';
    else if (slope20 > 0.5) priceTrendDesc = 'In crescita moderata';
    else if (slope20 < -2.0 && slope7 > 0.5) priceTrendDesc = 'In recupero dopo i cali';
    else if (slope20 < -1.5) priceTrendDesc = 'In fase di discesa';
    else priceTrendDesc = 'Stabile / Laterale';

    let yearPosDesc = '';
    if (range52WPos >= 80) yearPosDesc = 'vicino ai massimi dell\'anno';
    else if (range52WPos <= 25) yearPosDesc = 'vicino ai minimi dell\'anno (a sconto)';
    else yearPosDesc = 'a metà strada tra minimi e massimi annui';

    const m1Text = ret1M != null ? `Ultimo mese: ${fmtSignedPct(ret1M)}` : `Ultimi 3 mesi: ${fmtSignedPct(ret3M)}`;
    factorCurveEl.textContent = `${priceTrendDesc} (${m1Text}) • Prezzo ${yearPosDesc}`;
    factorCurveEl.style.color = slope20 >= 0.5 ? 'var(--color-up)' : (slope20 < -1.5 ? 'var(--color-down)' : 'var(--text-primary)');
  }

  // Box 2: È un buon momento? (Plain language)
  if (factorTechEl) {
    let timingDesc = '';
    if (rsi > 70) {
      timingDesc = `Salito molto di recente: possibile piccola pausa prima di ripartire (${bullishIndicators}/4 indicatori positivi)`;
    } else if (rsi < 33) {
      timingDesc = `Prezzo molto scontato dopo le vendite: possibile rimbalzo a breve (${bullishIndicators}/4 indicatori positivi)`;
    } else if (bullishIndicators >= 3) {
      timingDesc = `Sì, la spinta degli acquisti è positiva (${bullishIndicators} indicatori su 4 favorevoli)`;
    } else if (bullishIndicators === 2) {
      timingDesc = `Fase di equilibrio tra compratori e venditori (2 indicatori su 4 favorevoli)`;
    } else {
      timingDesc = `Momento debole: prevalgono ancora le vendite (${bullishIndicators} indicatori su 4 favorevoli)`;
    }
    factorTechEl.textContent = timingDesc;
    factorTechEl.style.color = bullishIndicators >= 3 ? 'var(--color-up)' : (bullishIndicators <= 1 ? 'var(--color-down)' : 'var(--text-primary)');
  }

  // Box 3: Analisti e Solidità (Plain language)
  if (factorAnalystsEl) {
    if (asset.type === 'stock') {
      const simpleParts = [];
      if (epsGrowthEst != null) {
        if (epsGrowthEst > 10) simpleParts.push(`Analisti ottimisti: utili previsti in crescita (${fmtSignedPct(epsGrowthEst)})`);
        else if (epsGrowthEst >= 0) simpleParts.push(`Analisti prevedono utili stabili (${fmtSignedPct(epsGrowthEst)})`);
        else simpleParts.push(`Analisti prudenti: utili attesi in calo (${fmtSignedPct(epsGrowthEst)})`);
      }
      if (fund.roe != null) {
        if (fund.roe >= 20) simpleParts.push(`Azienda molto profittevole`);
        else if (fund.roe >= 8) simpleParts.push(`Bilancio solido`);
      }
      if (fund.divYield != null && fund.divYield >= 2.0) {
        simpleParts.push(`Paga un buon dividendo (${fund.divYield.toFixed(1)}% annuo)`);
      }
      if (simpleParts.length === 0) {
        if (fund.pe && fund.pe < 22) simpleParts.push(`Prezzo equilibrato rispetto agli utili aziendali (P/E ${fund.pe.toFixed(0)})`);
        else simpleParts.push(`Azienda quotata sui mercati principali (${asset.exchange})`);
      }
      factorAnalystsEl.textContent = simpleParts.slice(0, 2).join(' • ');
      factorAnalystsEl.style.color = fundamentalScore >= 65 ? 'var(--color-up)' : 'var(--text-primary)';
    } else if (asset.type === 'etf') {
      const y1Text = ret1Y != null ? `Rendimento a 1 anno: ${fmtSignedPct(ret1Y)}` : `Rendimento a 3 mesi: ${fmtSignedPct(ret3M)}`;
      const effText = sharpeProxy >= 0.7 ? 'Ottimo rapporto crescita/stabilità' : 'Fondo diversificato su più aziende';
      factorAnalystsEl.textContent = `${effText} • ${y1Text}`;
      factorAnalystsEl.style.color = sharpeProxy >= 0.6 ? 'var(--color-up)' : 'var(--text-primary)';
    } else if (asset.type === 'bond') {
      const parDist = last.close <= 100 ? 'Quota sotto/alla pari (100): protezione capitale favorevole' : `Quota sopra la pari (${last.close.toFixed(2)})`;
      factorAnalystsEl.textContent = `${parDist} • Strumento difensivo a reddito fisso`;
      factorAnalystsEl.style.color = last.close <= 101 ? 'var(--color-up)' : 'var(--text-primary)';
    } else {
      const fgVal = AppState.fearGreedVal || 54;
      const fgLbl = AppState.fearGreedLabel || 'Neutrale';
      factorAnalystsEl.textContent = `Umore del mercato Crypto: ${fgLbl} (${fgVal}/100) • Andamento 1 anno: ${fmtSignedPct(ret1Y)}`;
      factorAnalystsEl.style.color = sharpeProxy >= 0.5 ? 'var(--color-up)' : 'var(--text-primary)';
    }
  }

  // --- Dynamic Structured AI Evaluation & Trade Setup Plan (Requested Format) ---
  // Trade Setup Levels
  const entryPrice = currentPrice;
  const planDecimals = getRiskPriceDecimals(entryPrice);
  const roundPlan = (v) => Number(v.toFixed(planDecimals));
  let stopLossPrice = (
    (supportLevel > 0 && supportLevel < entryPrice * 0.99 && supportLevel >= entryPrice * 0.88)
      ? roundPlan(supportLevel)
      : roundPlan(entryPrice * 0.965)
  );
  if (stopLossPrice >= entryPrice) {
    stopLossPrice = roundPlan(entryPrice * 0.965);
  }
  // Stop adattato alla volatilità: se lo stop è più vicino di 1 ATR (rumore di una seduta normale)
  // lo si allarga a 2 ATR, senza superare il 12% dall'ingresso.
  if (adv.atr14 != null && adv.atr14 > 0 && (entryPrice - stopLossPrice) < adv.atr14) {
    const atrStop = roundPlan(Math.max(entryPrice - 2 * adv.atr14, entryPrice * 0.88));
    if (atrStop < stopLossPrice) stopLossPrice = atrStop;
  }

  let takeProfitPrice;
  {
    const slDist = Math.max(10 ** -planDecimals, entryPrice - stopLossPrice);
    if (resistanceLevel > entryPrice * 1.02 && (resistanceLevel - entryPrice) / slDist >= 1.3) {
      // Una resistenza molto lontana (es. massimo prima di un crollo) non è un obiettivo realistico:
      // il target viene limitato a 3 volte il rischio (R/R massimo 1 : 3)
      takeProfitPrice = roundPlan(Math.min(resistanceLevel, entryPrice + slDist * 3));
    } else {
      takeProfitPrice = roundPlan(entryPrice + slDist * 1.85);
    }
  }

  const setupRr = (Math.max(0, takeProfitPrice - entryPrice) / Math.max(10 ** -planDecimals, entryPrice - stopLossPrice)).toFixed(2);

  // Box 4: Prezzi Chiave Consigliati (context-aware: in-portfolio vs buy-only)
  if (factorStrategyEl) {
    if (pfCtx.inPortfolio) {
      const pnlSign = pfCtx.pnlEur >= 0 ? '+' : '-';
      factorStrategyEl.textContent = `Possiedi ${fmtSharesVal(pfCtx.shares)} quote (${fmtEurVal(pfCtx.currentValEur)}, P&L ${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(1)}%) • Compra altre quote: ${formatCurrency(supportLevel, asset)} • Vendi / Profit: ${formatCurrency(resistanceLevel, asset)}`;
    } else {
      factorStrategyEl.textContent = `Zona ideale di acquisto: ${formatCurrency(supportLevel, asset)} • Obiettivo di crescita: ${formatCurrency(takeProfitPrice, asset)}`;
    }
  }

  // Build Simple 3-Point Summary in Everyday Italian (PRO, CONTRO, CONSIGLIO PRATICO)
  const pros = [];
  const cons = [];

  if (slope20 > 0.5) pros.push(`il prezzo segue una tendenza positiva (${fmtSignedPct(ret1M)} nell'ultimo mese)`);
  else if (slope20 < -1.5) cons.push(`il prezzo è ancora in fase di discesa (${fmtSignedPct(ret1M)} nell'ultimo mese)`);

  if (range52WPos <= 35) pros.push(`si compra a un prezzo scontato rispetto al massimo dell'anno (${formatCurrency(yrHigh, asset)})`);
  else if (range52WPos >= 88) cons.push(`il prezzo è già molto vicino ai massimi dell'anno (${formatCurrency(yrHigh, asset)}), quindi c'è meno sconto`);

  if (bullishIndicators >= 3) pros.push(`la maggioranza degli indicatori tecnici (${bullishIndicators} su 4) segnala forza degli acquirenti`);
  else if (bullishIndicators <= 1) cons.push(`gli indicatori tecnici di breve periodo sono ancora deboli`);

  if (volRatio >= 1.25 && last.close >= prev.close) pros.push(`i volumi di scambio sono elevati (${volRatio.toFixed(1)} volte il normale), segno di forte interesse`);

  if (asset.type === 'stock') {
    if (epsGrowthEst != null && epsGrowthEst > 8) pros.push(`gli analisti stimano utili aziendali in crescita del ${fmtSignedPct(epsGrowthEst)}`);
    else if (epsGrowthEst != null && epsGrowthEst < -5) cons.push(`gli analisti prevedono un rallentamento degli utili (${fmtSignedPct(epsGrowthEst)})`);
    if (fund.roe != null && fund.roe >= 18) pros.push(`l'azienda ha un'alta capacità di generare profitti`);
    if (fund.divYield != null && fund.divYield >= 2.5) pros.push(`offre una rendita da dividendo del ${fund.divYield.toFixed(1)}% annuo`);
  } else if (asset.type === 'etf') {
    pros.push(`essendo un ETF distribuisce il rischio su un intero paniere di titoli`);
  } else if (asset.type === 'bond') {
    pros.push(`offre flusso cedolare periodico e minore volatilità rispetto alle azioni`);
    if (last.close <= 100.5) pros.push(`prezzo vicino o sotto la pari (100), favorevole per il rendimento a scadenza`);
  }

  const volForText = adv.annVolPct != null ? adv.annVolPct : annVolPct;
  if (volForText > 38 || asset.type === 'crypto') {
    cons.push(`il prezzo può subire oscillazioni ampie in poco tempo (volatilità annua ~${volForText.toFixed(0)}%)`);
  }
  if (rsi > 70) {
    cons.push(`nel brevissimo termine ha corso molto e potrebbe fare una piccola pausa`);
  }

  // Fattori dalle metriche avanzate (lungo periodo e rischio di perdita): raccolti a parte e poi
  // alternati con quelli di breve periodo, così nella sintesi compaiono entrambe le prospettive
  const basePros = pros.splice(0);
  const baseCons = cons.splice(0);
  if (adv.priceVsSma200Pct != null) {
    if (adv.priceVsSma200Pct > 0 && adv.goldenCross) {
      pros.push(`il trend di lungo periodo è positivo: prezzo ${fmtSignedPct(adv.priceVsSma200Pct)} sopra la media delle ultime 200 sedute`);
    } else if (adv.priceVsSma200Pct < 0) {
      cons.push(`il prezzo è sotto la media delle ultime 200 sedute (${fmtSignedPct(adv.priceVsSma200Pct)}): il trend di lungo periodo non è ancora positivo`);
    }
  }
  if (adv.adx14 != null && adv.adx14 >= 25 && adv.minusDI > adv.plusDI) {
    cons.push(`è in corso una discesa con trend forte (ADX ${adv.adx14.toFixed(0)}): meglio non anticipare l'inversione`);
  }
  if (adv.sortino != null && adv.sortino >= 1.2) {
    pros.push(`nell'ultimo anno ha reso bene in rapporto ai ribassi subiti (indice di Sortino ${adv.sortino.toFixed(2)})`);
  }
  if (adv.maxDrawdownPct != null && adv.maxDrawdownPct > 35) {
    cons.push(`nell'ultimo anno è arrivato a perdere fino al −${adv.maxDrawdownPct.toFixed(0)}% dal massimo`);
  }
  if (adv.var95Pct != null && adv.var95Pct > 4) {
    cons.push(`in una seduta negativa su 20 può perdere oltre il ${adv.var95Pct.toFixed(1)}%`);
  }
  if (adv.upVolumeSharePct != null && adv.upVolumeSharePct >= 60) {
    pros.push(`i volumi si concentrano nelle sedute in rialzo (${adv.upVolumeSharePct.toFixed(0)}%), segno di accumulo`);
  } else if (adv.upVolumeSharePct != null && adv.upVolumeSharePct <= 40) {
    cons.push(`i volumi si concentrano nelle sedute in ribasso (${(100 - adv.upVolumeSharePct).toFixed(0)}%), segno di distribuzione`);
  }
  const interleave = (a, b) => {
    const out = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (i < a.length) out.push(a[i]);
      if (i < b.length) out.push(b[i]);
    }
    return out;
  };
  pros.splice(0, pros.length, ...interleave(basePros, pros));
  cons.splice(0, cons.length, ...interleave(baseCons, cons));

  if (pros.length === 0) pros.push(`il prezzo sta cercando una base stabile intorno a ${formatCurrency(supportLevel, asset)}`);
  if (cons.length === 0) cons.push(`nessuna criticità evidente, ma resta sempre valido il normale rischio di mercato`);

  if (pfCtx.inPortfolio) {
    const pnlSign = pfCtx.pnlEur >= 0 ? '+' : '-';
    narrativeEl.innerHTML =
      `<div>💼 <strong>Posizione in portafoglio (${escapePortfolioHtml(pfCtx.portfolioName)}):</strong> <strong>${fmtSharesVal(pfCtx.shares)} quote</strong> • Controvalore lordo <strong>${fmtEurVal(pfCtx.currentValEur)}</strong> / netto tasse IT (${escapePortfolioHtml(pfCtx.taxRateLabel || '26%')}) <strong>${fmtEurVal(pfCtx.netValEur)}</strong> (peso <strong>${pfCtx.weightPct.toFixed(1)}%</strong>, PMC ${formatCurrency(pfCtx.buyPrice, asset)}, P&L lordo <strong>${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(2)}%</strong> / ${pnlSign}${fmtEurVal(Math.abs(pfCtx.pnlEur))}).</div>` +
      `<div>✅ <strong>Fattori a favore di tenere / comprare altre quote:</strong> ${pros.slice(0, 3).join('; ')}.</div>` +
      `<div>⚠️ <strong>Fattori per valutare vendita / alleggerimento:</strong> ${cons.slice(0, 3).join('; ')}.</div>` +
      `<div>💡 <strong>Decisione operativa sulle tue quote:</strong> ${plainStrategy}.</div>`;
  } else {
    narrativeEl.innerHTML =
      `<div>✅ <strong>Perché conviene acquistarlo:</strong> ${pros.slice(0, 4).join('; ')}.</div>` +
      `<div>⚠️ <strong>Rischi prima dell'acquisto:</strong> ${cons.slice(0, 3).join('; ')}.</div>` +
      `<div>💡 <strong>Verdetto acquisto:</strong> ${plainStrategy}. Se il prezzo tiene sopra <strong>${formatCurrency(supportLevel, asset)}</strong>, il primo obiettivo realistico si trova intorno a <strong>${formatCurrency(takeProfitPrice, asset)}</strong>.</div>`;
  }

  const assetGemKey = getAssetGeminiCacheKey(asset, pfCtx);
  const cachedGemAsset = GeminiHybridState.assets?.[assetGemKey];
  const cachedGemErr = GeminiHybridState.assetErrors?.[assetGemKey];
  const gemAssetBtn = document.getElementById('btnGeminiAssetEval');
  if (cachedGemAsset) {
    if (cachedGemAsset.verdict) verdictBadgeEl.textContent = `✦ ${cachedGemAsset.verdict}`;
    if (riskBadgeEl && cachedGemAsset.riskProfile) riskBadgeEl.textContent = cachedGemAsset.riskProfile;
    if (cachedGemAsset.narrative) {
      const modeTag = pfCtx.inPortfolio ? 'Gestione Posizione' : 'Valutazione Acquisto';
      narrativeEl.innerHTML = `<span class="ai-gemini-source-tag">✦ ${escapePortfolioHtml(cachedGemAsset.sourceLabel || 'IA online')} • ${modeTag}</span> ${escapePortfolioHtml(cachedGemAsset.narrative)}`;
    }
    if (gemAssetBtn) gemAssetBtn.textContent = '✦ IA ONLINE ✓';
  } else {
    if (cachedGemErr) {
      const note = document.createElement('div');
      note.className = 'port-ai-fallback-note';
      note.textContent = `Fallback locale: ${cachedGemErr}`;
      narrativeEl.appendChild(note);
    }
    if (gemAssetBtn && !gemAssetBtn.disabled) {
      gemAssetBtn.textContent = '✦ IA ONLINE';
    }
  }

  const capVal = parseFloat(document.getElementById('calcCapital')?.value);
  const riskPctVal = parseFloat(document.getElementById('calcRiskPct')?.value);
  const riskCashVal = (capVal > 0 && riskPctVal > 0) ? (capVal * riskPctVal) / 100 : null;

  // Structured Technical Narrative
  let structuredNarrativeText = '';
  let s1 = '';
  if (currentPrice >= ema20 && ema20 >= ema50) {
    s1 = 'Il titolo si trova in un trend rialzista con prezzi superiori alle medie mobili EMA20 e EMA50.';
  } else if (currentPrice >= ema20 && currentPrice < ema50) {
    s1 = 'Il titolo si trova in una fase di recupero tecnico con prezzi superiori alla media mobile EMA20 ma ancora inferiori alla EMA50.';
  } else if (currentPrice < ema20 && ema20 >= ema50) {
    s1 = 'Il titolo si trova in un pullback correttivo con prezzi temporaneamente inferiori alla media mobile EMA20 ma superiori alla EMA50.';
  } else {
    s1 = 'Il titolo si trova in un trend ribassista con prezzi inferiori alle medie mobili EMA20 e EMA50.';
  }

  const rsiVal = rsi != null ? rsi : 50;
  const rsiNum = rsiVal.toFixed(1);
  let s2 = '';
  if (rsiVal >= 70) {
    s2 = `L'RSI a ${rsiNum} indica un momentum surriscaldato in area di ipercomprato.`;
  } else if (rsiVal >= 55) {
    s2 = `L'RSI a ${rsiNum} indica un momentum favorevole sostenuto da acquisti costanti.`;
  } else if (rsiVal >= 45) {
    s2 = `L'RSI a ${rsiNum} indica un momentum neutrale in una fase di consolidamento equilibrato.`;
  } else if (rsiVal >= 32) {
    s2 = `L'RSI a ${rsiNum} indica un momentum debole ma non ancora in ipervenduto estremo.`;
  } else {
    s2 = `L'RSI a ${rsiNum} evidenzia un'area di ipervenduto con potenziale rimbalzo tecnico.`;
  }

  const bollingerDesc = (bPct <= 28)
    ? 'La vicinanza alla banda di Bollinger inferiore suggerisce una possibile stabilizzazione'
    : ((bPct >= 72)
      ? 'La vicinanza alla banda di Bollinger superiore evidenzia un\'estensione marcata delle quotazioni'
      : 'La posizione all\'interno del canale di Bollinger indica una volatilità contenuta');

  let macdDesc = '';
  if (last.macdHist > 0 && last.macdHist > (prev?.macdHist || 0)) {
    macdDesc = 'e l\'istogramma MACD positivo in espansione conferma una spinta rialzista favorevole per un trade a 7 giorni.';
  } else if (last.macdHist > 0) {
    macdDesc = 'e il MACD positivo supporta una continuazione del movimento per un trade a 7 giorni.';
  } else if (last.macdHist > (prev?.macdHist || 0)) {
    macdDesc = 'ma il recupero progressivo dell\'istogramma MACD segnala un rallentamento della pressione ribassista per un trade a 7 giorni.';
  } else {
    macdDesc = 'ma il MACD negativo conferma la mancanza di una spinta rialzista convincente per un trade a 7 giorni.';
  }

  let s3 = '';
  if (adv.priceVsSma200Pct != null) {
    const trendStrength = adv.adx14 == null ? '' : (adv.adx14 >= 25
      ? `, con un trend forte (ADX ${adv.adx14.toFixed(0)})`
      : `, con un trend debole o laterale (ADX ${adv.adx14.toFixed(0)})`);
    s3 = ` Sul lungo periodo il prezzo è ${Math.abs(adv.priceVsSma200Pct).toFixed(1)}% ${adv.priceVsSma200Pct >= 0 ? 'sopra' : 'sotto'} la media a 200 sedute${trendStrength}.`;
  }
  if (adv.maxDrawdownPct != null && adv.var95Pct != null) {
    s3 += ` Nell'ultimo anno il ribasso massimo è stato del ${adv.maxDrawdownPct.toFixed(1)}% e in una seduta negativa su 20 la perdita supera il ${adv.var95Pct.toFixed(1)}%.`;
  }

  structuredNarrativeText = `${s1} ${s2} ${bollingerDesc}, ${macdDesc}${s3}`;

  if (structuredNarrativeEl) {
    if (pfCtx.inPortfolio) {
      const pnlSign = pfCtx.pnlEur >= 0 ? '+' : '-';
      structuredNarrativeEl.textContent = `Gestione posizione (${fmtSharesVal(pfCtx.shares)} quote • ${fmtEurVal(pfCtx.currentValEur)} • P&L ${pnlSign}${Math.abs(pfCtx.pnlPct).toFixed(1)}%): ${structuredNarrativeText} ${plainStrategy}.`;
    } else {
      structuredNarrativeEl.textContent = `Valutazione acquisto: ${structuredNarrativeText} ${plainStrategy}.`;
    }
  }

  if (tradePlanLinesEl) {
    tradePlanLinesEl.innerHTML = `
      <div class="ai-plan-line"><strong>${pfCtx.inPortfolio ? 'Prezzo Attuale' : 'Ingresso'}</strong> <span class="ai-val-entry">${formatPriceWithIso(entryPrice, asset)}</span></div>
      <div class="ai-plan-line"><strong>${pfCtx.inPortfolio ? 'Stop / Uscita' : 'Stop loss'}</strong> <span class="ai-val-sl">${formatPriceWithIso(stopLossPrice, asset)}</span></div>
      <div class="ai-plan-line"><strong>${pfCtx.inPortfolio ? 'Target Vendita' : 'Take profit'}</strong> <span class="ai-val-tp">${formatPriceWithIso(takeProfitPrice, asset)}</span></div>
      <div class="ai-plan-line"><strong>Rischio</strong> <span class="ai-val-risk ai-risk-cash">${riskCashVal == null ? '—' : formatRiskCash(riskCashVal)}</span></div>
      <div class="ai-plan-line"><strong>R/R</strong> <span class="ai-val-rr">1 : ${setupRr}</span></div>
    `;
  }

  if (btnApplyTradePlan) {
    btnApplyTradePlan.onclick = () => {
      const entryInp = document.getElementById('calcEntryPrice');
      const slInp = document.getElementById('calcStopLoss');
      const tpInp = document.getElementById('calcTakeProfit');
      if (entryInp) entryInp.value = entryPrice.toFixed(planDecimals);
      if (slInp) slInp.value = stopLossPrice.toFixed(planDecimals);
      if (tpInp) tpInp.value = takeProfitPrice.toFixed(planDecimals);
      AppState.riskCalcLockedSymbol = asset.symbol;
      setRiskOverride(asset.symbol, {
        entry: roundPlan(entryPrice),
        sl: roundPlan(stopLossPrice),
        tp: roundPlan(takeProfitPrice)
      });
      updateRiskOverrideNote(asset);

      const calcTab = document.querySelector('.tools-tab[data-tool="calculator"]');
      if (calcTab) calcTab.click();

      calculateRiskOutput();

      if (window.innerWidth <= 900) {
        setMobileActivePage('page-risk');
      }

      const origHtml = btnApplyTradePlan.innerHTML;
      btnApplyTradePlan.innerHTML = '✅ Parametri Applicati!';
      btnApplyTradePlan.style.background = 'rgba(16, 185, 129, 0.3)';
      btnApplyTradePlan.style.borderColor = 'rgba(16, 185, 129, 0.8)';
      setTimeout(() => {
        btnApplyTradePlan.innerHTML = origHtml;
        btnApplyTradePlan.style.background = '';
        btnApplyTradePlan.style.borderColor = '';
      }, 2000);
    };
  }
}

// --- Parametri applicati dalla Valutazione IA ("Applica al Calcolatore Rischio") ---
// Valgono per la sessione corrente (sessionStorage: sopravvivono a cambio titolo e ricarica della pagina,
// si azzerano chiudendo scheda/app). Alla sessione successiva tornano i valori calcolati in automatico.
const RISK_OVERRIDES_SESSION_KEY = 'marketpulse_risk_overrides_session';
let riskOverridesCache = null;

function readRiskOverrides() {
  if (riskOverridesCache) return riskOverridesCache;
  try {
    const parsed = JSON.parse(sessionStorage.getItem(RISK_OVERRIDES_SESSION_KEY) || '{}');
    riskOverridesCache = (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch (e) {
    riskOverridesCache = {};
  }
  return riskOverridesCache;
}

function getRiskOverride(symbol) {
  if (!symbol) return null;
  const o = readRiskOverrides()[symbol];
  return (o && [o.entry, o.sl, o.tp].every(v => Number.isFinite(v) && v > 0)) ? o : null;
}

function setRiskOverride(symbol, values) {
  if (!symbol) return;
  const all = readRiskOverrides();
  if (values) all[symbol] = values;
  else delete all[symbol];
  try {
    sessionStorage.setItem(RISK_OVERRIDES_SESSION_KEY, JSON.stringify(all));
  } catch (e) {
    // sessionStorage non disponibile (es. navigazione privata restrittiva): resta valido in memoria
  }
}

function updateRiskOverrideNote(asset) {
  const note = document.getElementById('calcOverrideNote');
  if (note) note.hidden = !(asset && !asset.isPortfolio && getRiskOverride(asset.symbol));
}

// --- Position Sizing & Risk Management Calculator ---
function updateRiskCalculatorPreloads(asset, forceReset = false) {
  const entryInput = document.getElementById('calcEntryPrice');
  const slInput = document.getElementById('calcStopLoss');
  const tpInput = document.getElementById('calcTakeProfit');

  const curSym = getCurrencySymbol(getRiskCalcFx(asset).code).trim();
  [entryInput, slInput, tpInput].forEach(inp => {
    const affix = inp?.parentElement?.querySelector('.input-affix');
    if (affix) affix.textContent = curSym;
  });

  updateRiskOverrideNote(asset);
  const override = (asset && !asset.isPortfolio) ? getRiskOverride(asset.symbol) : null;
  if (override && (forceReset || AppState.riskCalcLockedSymbol !== asset.symbol)) {
    // Titolo con parametri applicati in questa sessione: si ripristinano al posto dei valori automatici
    entryInput.value = override.entry.toFixed(getRiskPriceDecimals(override.entry));
    slInput.value = override.sl.toFixed(getRiskPriceDecimals(override.entry));
    tpInput.value = override.tp.toFixed(getRiskPriceDecimals(override.entry));
    AppState.riskCalcLockedSymbol = asset.symbol;
    calculateRiskOutput();
    return;
  }

  if (forceReset) {
    AppState.riskCalcLockedSymbol = null;
  } else if (asset && AppState.riskCalcLockedSymbol === asset.symbol) {
    // Keep AI-applied or user-edited risk parameters intact during background live price polling
    return;
  }

  if (asset && asset.price != null && !isNaN(asset.price)) {
    const decimals = getRiskPriceDecimals(asset.price);
    entryInput.value = asset.price.toFixed(decimals);
    // Default Stop Loss at -3.5%, Take Profit at +8.4%
    slInput.value = (asset.price * 0.965).toFixed(decimals);
    tpInput.value = (asset.price * 1.084).toFixed(decimals);
  } else if (forceReset && asset && !asset.isPortfolio) {
    // Prezzo non ancora arrivato: non lasciare i livelli del titolo precedente
    [entryInput, slInput, tpInput].forEach(inp => { inp.value = ''; });
  }

  calculateRiskOutput();
}

// Sotto 1 due decimali annullerebbero la distanza dello stop: si tengono 4 cifre oltre la prima significativa
function getRiskPriceDecimals(price) {
  return price > 0 && price < 1 ? Math.min(16, Math.ceil(-Math.log10(price)) + 4) : 2;
}

const RISK_FX_SUPPORTED = ['EUR', 'USD', 'USDT', 'GBP', 'CHF'];

// Valuta del titolo e unità di quella valuta per 1 euro (rate null = cambio non disponibile)
function getRiskCalcFx(asset) {
  if (!asset || asset.isPortfolio) return { code: 'EUR', rate: 1 };
  const code = String(asset.currency || inferAssetCurrency(asset)).trim().toUpperCase();
  return { code, rate: RISK_FX_SUPPORTED.includes(code) ? getEurRate(code) : null };
}

function formatRiskNumber(val, decimals = 2) {
  return val.toLocaleString('it-IT', { useGrouping: 'always', minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Il capitale è sempre in euro: prezzi nella valuta del titolo, risultati convertiti in euro.
function calculateRiskOutput() {
  const readPositive = (id) => {
    const v = parseFloat(document.getElementById(id).value);
    return v > 0 ? v : null;
  };
  const capital = readPositive('calcCapital');
  const riskPct = readPositive('calcRiskPct');
  const entry = readPositive('calcEntryPrice');
  const sl = readPositive('calcStopLoss');
  const tp = readPositive('calcTakeProfit');

  const asset = AppState.selectedAsset;
  const isCrypto = !!asset && asset.type === 'crypto';
  const { code: curCode, rate: fxRate } = getRiskCalcFx(asset);
  const curSym = getCurrencySymbol(curCode).trim();

  // Distanze con il segno reale: uno stop sopra l'ingresso si vede subito
  const distanceText = (level) => {
    if (entry == null || level == null) return '—';
    const pct = ((level - entry) / entry) * 100;
    return `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`;
  };
  document.getElementById('calcSlDistance').textContent = distanceText(sl);
  document.getElementById('calcTpDistance').textContent = distanceText(tp);

  const errors = [];
  if (capital == null) errors.push('Inserisci un capitale maggiore di zero.');
  if (riskPct == null) errors.push('Inserisci un rischio massimo maggiore di zero.');
  if (entry == null && sl == null && tp == null) {
    errors.push("Prezzo del titolo non ancora disponibile: attendi l'aggiornamento o inserisci ingresso, stop e target a mano.");
  } else {
    if (entry == null) errors.push("Inserisci un prezzo d'ingresso valido.");
    if (sl == null) errors.push('Inserisci uno stop loss valido.');
    else if (entry != null && sl >= entry) errors.push("Lo stop loss deve essere sotto il prezzo d'ingresso: correggilo per calcolare la quantità.");
    if (tp == null) errors.push('Inserisci un take profit valido.');
    else if (entry != null && tp <= entry) errors.push("Il take profit deve essere sopra il prezzo d'ingresso.");
  }
  if (fxRate == null) errors.push(`Cambio ${curCode}/EUR non disponibile: quantità e importi non possono essere calcolati.`);

  const stopOk = entry != null && sl != null && sl < entry;
  const targetOk = entry != null && tp != null && tp > entry;
  const maxRiskCash = capital != null && riskPct != null ? capital * (riskPct / 100) : null;
  const sizeOk = stopOk && fxRate != null && maxRiskCash != null;

  const unitLabel = isCrypto ? 'Token' : 'Quote';
  // Arrotondamento sempre per difetto, per non superare rischio e capitale
  // (il margine relativo assorbe solo gli errori binari, es. 99,9999999999 invece di 100)
  const qtyUnit = isCrypto ? 10000 : 1;
  const roundQty = (q) => Math.floor(q * qtyUnit * (1 + 1e-12)) / qtyUnit;
  const qtyText = (q) => (isCrypto ? q.toFixed(4) : String(q));

  let sharesText = '—';
  let profitText = '—';
  let investedText = '—';
  let weightText = '—';
  let fxText = '';
  let overCapital = false;

  if (fxRate != null && curCode !== 'EUR') {
    const indicative = !AppState.fxRatesLive || !['USD', 'USDT'].includes(curCode);
    fxText = `Prezzi in ${curSym}, risultati in € • 1 € = ${formatRiskNumber(fxRate, 4)} ${curSym}${indicative ? ' (cambio indicativo)' : ''}`;
  }

  if (sizeOk) {
    const riskPerShareEur = (entry - sl) / fxRate;
    const entryEur = entry / fxRate;
    const shares = roundQty(maxRiskCash / riskPerShareEur);
    const investedEur = shares * entryEur;

    sharesText = `${qtyText(shares)} ${unitLabel}`;
    investedText = `${formatRiskNumber(investedEur)} €`;
    weightText = `${((investedEur / capital) * 100).toFixed(1)}%`;
    if (targetOk) profitText = `${formatRiskNumber(shares * (tp - entry) / fxRate)} €`;
    if (fxText) fxText += ` • controvalore ${formatRiskNumber(shares * entry)} ${curSym}`;

    overCapital = investedEur > capital + 0.005; // tolleranza di mezzo centesimo
    if (shares === 0) {
      errors.push(`Il rischio massimo di ${formatRiskNumber(maxRiskCash)} € non basta nemmeno per ${isCrypto ? 'la quantità minima (0,0001 token)' : `una quota, che ne rischia ${formatRiskNumber(riskPerShareEur)} €`}.`);
    } else if (overCapital) {
      const affordable = roundQty(capital / entryEur);
      const limitText = affordable > 0
        ? `Puoi comprare al massimo ${qtyText(affordable)} ${unitLabel}, con un rischio di ${formatRiskNumber(affordable * riskPerShareEur)} €.`
        : `Il capitale non basta nemmeno per ${isCrypto ? 'la quantità minima (0,0001 token)' : 'una quota'}.`;
      errors.push(`Servono ${formatRiskNumber(investedEur)} €, più del tuo capitale di ${formatRiskNumber(capital)} €. ${limitText}`);
    }
  }

  // Render Outputs
  document.getElementById('calcOutputShares').textContent = sharesText;
  document.getElementById('calcOutputRiskCash').textContent = maxRiskCash == null ? '—' : `${formatRiskNumber(maxRiskCash)} €`;
  document.getElementById('calcOutputProfitCash').textContent = profitText;
  document.getElementById('calcOutputTotalInvested').textContent = investedText;
  const weightEl = document.getElementById('calcOutputPortfolioWeight');
  weightEl.textContent = weightText;
  weightEl.classList.toggle('calc-over-limit', overCapital);

  const warningEl = document.getElementById('calcWarning');
  const warningText = errors.join('\n');
  if (warningEl.textContent !== warningText) warningEl.textContent = warningText;
  warningEl.hidden = errors.length === 0;

  const fxEl = document.getElementById('calcFxNote');
  fxEl.textContent = fxText;
  fxEl.hidden = !fxText;

  // Risk / Reward Ratio (non dipende dal cambio)
  const rrRatio = stopOk && targetOk ? (tp - entry) / (entry - sl) : null;
  const verdictEl = document.getElementById('calcRrVerdict');
  document.getElementById('calcOutputRrRatio').textContent = rrRatio == null ? '—' : `1 : ${rrRatio.toFixed(2)}`;

  verdictEl.className = 'rr-verdict-box';
  if (rrRatio == null) {
    verdictEl.classList.add('rating-neutral');
  } else if (rrRatio >= 2.0) {
    verdictEl.classList.add('rating-strong-buy');
  } else if (rrRatio >= 1.5) {
    verdictEl.classList.add('rating-buy');
  } else if (rrRatio >= 1.0) {
    verdictEl.classList.add('rating-neutral');
  } else {
    verdictEl.classList.add('rating-sell');
  }

  // Keep AI Trade Plan Risk Line dynamically updated if visible
  const riskLineEl = document.querySelector('.ai-risk-cash');
  if (riskLineEl) riskLineEl.textContent = maxRiskCash == null ? '—' : formatRiskCash(maxRiskCash);
}

// --- Certificates Yield & Scenario Calculation ---
function calculateCertificatesOutput() {
  const price = parseFloat(document.getElementById('certInputPrice')?.value) || 98.40;
  const nominal = parseFloat(document.getElementById('certInputNominal')?.value) || 100.00;
  const coupons = parseFloat(document.getElementById('certInputCoupons')?.value) || 0;
  const months = parseFloat(document.getElementById('certInputMonths')?.value) || 14;
  const barrierPct = parseFloat(document.getElementById('certInputBarrierPct')?.value) || 60;
  const bufferPct = parseFloat(document.getElementById('certInputBufferPct')?.value) || 28.5;

  const totalPayout = nominal + coupons;
  const profit = totalPayout - price;
  const totalYieldPct = price > 0 ? (profit / price) * 100 : 0;
  const years = Math.max(0.1, months / 12);
  const annualYieldPct = (price > 0 && totalPayout > 0)
    ? (Math.pow(totalPayout / price, 1 / years) - 1) * 100
    : 0;

  const elYieldTotal = document.getElementById('certOutYieldTotal');
  const elYieldAnnual = document.getElementById('certOutYieldAnnual');
  const elTotalCash = document.getElementById('certOutTotalCash');
  const elBufferVal = document.getElementById('certOutBufferVal');
  const elScenarioWin = document.getElementById('certScenarioWinText');
  const elScenarioLoss = document.getElementById('certScenarioLossText');

  if (elYieldTotal) {
    elYieldTotal.textContent = `${totalYieldPct >= 0 ? '+' : ''}${totalYieldPct.toFixed(2)}%`;
    elYieldTotal.className = `value ${totalYieldPct >= 0 ? 'value-up' : 'value-down'}`;
  }
  if (elYieldAnnual) {
    elYieldAnnual.textContent = `${annualYieldPct >= 0 ? '+' : ''}${annualYieldPct.toFixed(2)}% p.a.`;
    elYieldAnnual.className = `value ${annualYieldPct >= 0 ? 'value-up' : 'value-down'}`;
  }
  if (elTotalCash) {
    elTotalCash.textContent = `${totalPayout.toFixed(2)} €`;
  }
  if (elBufferVal) {
    elBufferVal.textContent = `${bufferPct >= 0 ? '+' : ''}${bufferPct.toFixed(1)}%`;
    elBufferVal.style.color = bufferPct >= 25 ? '#10b981' : (bufferPct >= 15 ? '#38bdf8' : '#f59e0b');
  }

  if (elScenarioWin) {
    elScenarioWin.innerHTML = `Se alla scadenza il sottostante chiude sopra la barriera di protezione (<strong>${barrierPct}%</strong>): <strong>Rimborso nominale ${nominal.toFixed(2)}€ + ${coupons.toFixed(2)}€ cedole = ${totalPayout.toFixed(2)}€</strong> con utile netto di <strong style="color: #34d399;">+${profit.toFixed(2)}€ a certificato (+${totalYieldPct.toFixed(2)}%)</strong>.`;
  }
  if (elScenarioLoss) {
    const stressDrop = Math.round(barrierPct + 8);
    const estimatedLossPayout = (nominal * (100 - stressDrop)) / 100;
    const lossDiffPct = price > 0 ? ((estimatedLossPayout - price) / price) * 100 : -stressDrop;
    elScenarioLoss.innerHTML = `Se il sottostante crolla oltre la barriera (es. -${stressDrop}% dallo strike): <strong>Perdita della protezione</strong> con rimborso proporzionale stimato a <strong style="color: #f87171;">${estimatedLossPayout.toFixed(2)}€</strong> (${lossDiffPct.toFixed(1)}% rispetto all'acquisto).`;
  }
}

function populateCertificateDetails(cert) {
  if (!cert) return;
  const data = cert.certificateData || {};
  const isin = data.isin || cert.symbol;
  const certType = data.certType || 'Cash Collect con Memoria';
  const issuer = data.issuer || 'SeDeX';
  const underlying = data.underlying || (cert.marketSymbol || 'Sottostante');
  const nominal = data.nominal || 100;
  const price = cert.price || 98.40;
  const barrierPct = data.barrierPct || 60;
  const bufferPct = parseFloat(((100 - barrierPct) * 0.72).toFixed(1));
  const coupons = (data.coupon || 0.85) * 8;

  const badgeEl = document.getElementById('certBadgeType');
  const issuerEl = document.getElementById('certIssuerText');
  const titleEl = document.getElementById('certTitleText');
  const isinEl = document.getElementById('certIsinText');
  const underlyingEl = document.getElementById('certUnderlyingText');

  if (badgeEl) badgeEl.textContent = certType.toUpperCase();
  if (issuerEl) issuerEl.textContent = `${issuer} • ${cert.exchange || 'Borsa Italiana'}`;
  if (titleEl) titleEl.textContent = cert.name;
  if (isinEl) isinEl.textContent = isin;
  if (underlyingEl) underlyingEl.textContent = underlying;

  const inPrice = document.getElementById('certInputPrice');
  const inNominal = document.getElementById('certInputNominal');
  const inCoupons = document.getElementById('certInputCoupons');
  const inBarrier = document.getElementById('certInputBarrierPct');
  const inBuffer = document.getElementById('certInputBufferPct');

  if (inPrice) inPrice.value = price.toFixed(2);
  if (inNominal) inNominal.value = nominal.toFixed(2);
  if (inCoupons) inCoupons.value = coupons.toFixed(2);
  if (inBarrier) inBarrier.value = barrierPct;
  if (inBuffer) inBuffer.value = bufferPct;

  const presetSel = document.getElementById('certPresetSelect');
  if (presetSel && Array.from(presetSel.options).some(o => o.value === isin)) {
    presetSel.value = isin;
  }

  calculateCertificatesOutput();
}

function renderCertificatesRadar() {
  const container = document.getElementById('certRadarList');
  if (!container) return;

  const certs = AppState.assets.filter(a => a.type === 'certificate');
  const countEl = document.getElementById('certRadarCount');
  if (countEl) countEl.textContent = `${certs.length} Strumenti`;

  container.innerHTML = certs.map(cert => {
    const data = cert.certificateData || {};
    const priceStr = cert.price != null ? `${cert.price.toFixed(2)} €` : '—';
    const barrierStr = data.barrierPct ? `Barriera ${data.barrierPct}%` : 'Cap. Protetto';
    const yieldStr = data.coupon ? `Cedola ${(data.coupon * 12).toFixed(1)}% p.a.` : (data.bonusAmount ? `Bonus ${data.bonusAmount}€` : (data.leverage || 'Leva'));

    return `
      <div class="cert-radar-item" data-isin="${cert.symbol}">
        <div class="cert-radar-info">
          <span class="cert-radar-isin">${cert.symbol} <span class="asset-type-badge type-certificate">CERT</span></span>
          <span class="cert-radar-sub">${cert.name}</span>
        </div>
        <div class="cert-radar-metrics">
          <div class="cert-radar-yield">${priceStr} • ${yieldStr}</div>
          <div class="cert-radar-barrier">${barrierStr}</div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.cert-radar-item').forEach(item => {
    item.addEventListener('click', () => {
      const isin = item.getAttribute('data-isin');
      const found = AppState.assets.find(a => a.symbol === isin);
      if (found) {
        selectAsset(found);
        populateCertificateDetails(found);
      }
    });
  });
}

// --- Pre-Trade Checklist Logic ---
function updateChecklistScore() {
  const checkboxes = document.querySelectorAll('.chk-item');
  let checkedCount = 0;
  checkboxes.forEach(chk => { if (chk.checked) checkedCount++; });

  const pct = (checkedCount / checkboxes.length) * 100;
  document.getElementById('chkScoreFill').style.width = `${pct}%`;

  const labelEl = document.getElementById('chkScoreVal');
  if (pct === 100) {
    labelEl.textContent = '100% • Setup Perfetto';
    labelEl.style.color = 'var(--color-up)';
  } else if (pct >= 80) {
    labelEl.textContent = `${pct}% • Setup Valido`;
    labelEl.style.color = 'var(--color-up)';
  } else if (pct >= 60) {
    labelEl.textContent = `${pct}% • Moderato Rischio`;
    labelEl.style.color = 'var(--color-warning)';
  } else {
    labelEl.textContent = `${pct}% • Non Eseguire (Rischio Alto)`;
    labelEl.style.color = 'var(--color-down)';
  }
}

// --- Notes & Journal Per Asset ---
function loadNotesForAsset(asset) {
  document.getElementById('notesActiveSymbol').textContent = asset.symbol;
  const saved = localStorage.getItem(`marketpulse_notes_${asset.symbol}`) || '';
  document.getElementById('tickerNotesInput').value = saved;
}

function saveNotesForAsset() {
  const asset = AppState.selectedAsset;
  if (!asset) return;

  const content = document.getElementById('tickerNotesInput').value;
  localStorage.setItem(`marketpulse_notes_${asset.symbol}`, content);
  triggerCloudSync();

  const indicator = document.getElementById('notesSavedIndicator');
  indicator.style.display = 'inline';
  setTimeout(() => { indicator.style.display = 'none'; }, 2000);
}

// --- Event Listeners & Interaction ---
function setupEventListeners() {
  // Category Chips Filter + Smooth Horizontal Scroll (Wheel, Drag & Arrow Buttons)
  const chipsBar = document.getElementById('categoryChipsBar');
  const chipsLeftBtn = document.getElementById('chipsScrollLeft');
  const chipsRightBtn = document.getElementById('chipsScrollRight');

  const updateChipsScrollButtons = () => {
    if (!chipsBar) return;
    const maxScroll = Math.max(0, chipsBar.scrollWidth - chipsBar.clientWidth);
    if (chipsLeftBtn) chipsLeftBtn.classList.toggle('hidden', chipsBar.scrollLeft <= 2);
    if (chipsRightBtn) chipsRightBtn.classList.toggle('hidden', maxScroll <= 2 || chipsBar.scrollLeft >= maxScroll - 2);
  };

  if (chipsBar) {
    let momentumRaf = null;
    let dragRaf = null;
    let scrollButtonsRaf = null;
    const stopMomentum = () => {
      if (momentumRaf) {
        cancelAnimationFrame(momentumRaf);
        momentumRaf = null;
      }
    };

    const scheduleScrollButtonsUpdate = () => {
      if (scrollButtonsRaf) return;
      scrollButtonsRaf = requestAnimationFrame(() => {
        scrollButtonsRaf = null;
        updateChipsScrollButtons();
      });
    };

    // Smooth wheel horizontal scrolling anywhere over the chips bar
    chipsBar.addEventListener('wheel', (e) => {
      if (chipsBar.scrollWidth <= chipsBar.clientWidth) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta !== 0) {
        e.preventDefault();
        stopMomentum();
        chipsBar.scrollLeft += delta;
      }
    }, { passive: false });

    // Prevent native drag ghost on buttons inside the bar
    chipsBar.addEventListener('dragstart', (e) => e.preventDefault());

    // 60/120fps rAF-synced click-and-drag scrolling even when starting directly on a .chip-btn
    let isDragging = false;
    let didDrag = false;
    let startX = 0;
    let startScrollLeft = 0;
    let latestClientX = 0;
    let lastSampleX = 0;
    let lastSampleTime = 0;
    let velocity = 0;

    chipsBar.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      stopMomentum();
      isDragging = true;
      didDrag = false;
      startX = e.clientX;
      latestClientX = e.clientX;
      lastSampleX = e.clientX;
      lastSampleTime = performance.now();
      velocity = 0;
      startScrollLeft = chipsBar.scrollLeft;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      latestClientX = e.clientX;
      const dx = latestClientX - startX;
      if (!didDrag && Math.abs(dx) > 4) {
        didDrag = true;
        chipsBar.classList.add('dragging');
      }
      if (!didDrag || dragRaf) return;

      dragRaf = requestAnimationFrame(() => {
        dragRaf = null;
        if (!isDragging) return;
        const now = performance.now();
        const dt = Math.max(1, now - lastSampleTime);
        const stepX = latestClientX - lastSampleX;
        const instVel = (stepX / dt) * 16;
        velocity = velocity * 0.4 + instVel * 0.6;
        lastSampleX = latestClientX;
        lastSampleTime = now;
        chipsBar.scrollLeft = startScrollLeft - (latestClientX - startX);
      });
    }, { passive: true });

    const finishDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (dragRaf) {
        cancelAnimationFrame(dragRaf);
        dragRaf = null;
      }
      chipsBar.classList.remove('dragging');
      if (didDrag) {
        chipsBar.scrollLeft = startScrollLeft - (latestClientX - startX);
        let v = -velocity;
        const glide = () => {
          if (Math.abs(v) < 0.25) {
            momentumRaf = null;
            scheduleScrollButtonsUpdate();
            return;
          }
          chipsBar.scrollLeft += v;
          v *= 0.93;
          momentumRaf = requestAnimationFrame(glide);
        };
        if (Math.abs(v) > 0.6) {
          momentumRaf = requestAnimationFrame(glide);
        }
        setTimeout(() => { didDrag = false; }, 50);
      }
    };

    window.addEventListener('mouseup', finishDrag);
    window.addEventListener('blur', finishDrag);

    chipsBar.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    chipsBar.addEventListener('scroll', scheduleScrollButtonsUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollButtonsUpdate);
    window.addEventListener('mp-columns-resized', scheduleScrollButtonsUpdate);
    requestAnimationFrame(updateChipsScrollButtons);
  }

  if (chipsLeftBtn && chipsBar) {
    chipsLeftBtn.addEventListener('click', () => {
      chipsBar.scrollBy({ left: -140, behavior: 'smooth' });
    });
  }
  if (chipsRightBtn && chipsBar) {
    chipsRightBtn.addEventListener('click', () => {
      chipsBar.scrollBy({ left: 140, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.activeFilter = btn.getAttribute('data-filter');
      btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      renderAssetList();
      if (TOP_PICKS_TYPES.includes(AppState.activeFilter)) refreshTopPicks();
    });
  });

  // Portfolio Sorting Toggle
  document.querySelectorAll('.port-sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sortMode = btn.getAttribute('data-sort');
      if (sortMode && (sortMode === 'pnl' || sortMode === 'alpha')) {
        AppState.portfolioSort = sortMode;
        try {
          localStorage.setItem('marketpulse_portfolio_sort', sortMode);
        } catch (e) {}
        triggerCloudSync();
        document.querySelectorAll('.port-sort-btn').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-sort') === sortMode);
        });
        renderAssetList();
      }
    });
  });

  // Global Search Input
  const searchInput = document.getElementById('globalSearch');
  searchInput.addEventListener('input', () => {
    renderAssetList();
  });

  // Favorite Star Toggle
  const favBtn = document.getElementById('favoriteToggleBtn');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      if (!AppState.selectedAsset) return;
      AppState.selectedAsset.favorite = !AppState.selectedAsset.favorite;
      saveAssetsToStorage();
      updateSelectedAssetHeader();
      renderAssetList();
    });
  }

  const gemAssetBtn = document.getElementById('btnGeminiAssetEval');
  if (gemAssetBtn) {
    gemAssetBtn.addEventListener('click', () => {
      runGeminiAssetEvaluation();
    });
  }

  // Timeframe Buttons
  document.querySelectorAll('[data-timeframe]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-timeframe]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.activeTimeframe = btn.getAttribute('data-timeframe');
      if (AppState.selectedAsset) {
        loadAndRenderChart(AppState.selectedAsset, AppState.activeTimeframe);
      }
    });
  });

  // Chart Type Toggles
  document.getElementById('btnToggleCandles').addEventListener('click', (e) => {
    AppState.chartType = 'candles';
    e.target.classList.add('active');
    document.getElementById('btnToggleLine').classList.remove('active');
    redrawCurrentChart();
  });

  document.getElementById('btnToggleLine').addEventListener('click', (e) => {
    AppState.chartType = 'line';
    e.target.classList.add('active');
    document.getElementById('btnToggleCandles').classList.remove('active');
    redrawCurrentChart();
  });

  // Indicator Toggles
  document.getElementById('btnToggleEma').addEventListener('click', (e) => {
    AppState.indicators.ema = !AppState.indicators.ema;
    e.target.classList.toggle('active', AppState.indicators.ema);
    redrawCurrentChart();
  });

  document.getElementById('btnToggleBands').addEventListener('click', (e) => {
    AppState.indicators.bands = !AppState.indicators.bands;
    e.target.classList.toggle('active', AppState.indicators.bands);
    redrawCurrentChart();
  });

  document.getElementById('btnToggleRsi').addEventListener('click', (e) => {
    AppState.indicators.rsi = !AppState.indicators.rsi;
    e.target.classList.toggle('active', AppState.indicators.rsi);
    redrawCurrentChart();
  });

  document.getElementById('btnToggleMacd').addEventListener('click', (e) => {
    AppState.indicators.macd = !AppState.indicators.macd;
    e.target.classList.toggle('active', AppState.indicators.macd);
    redrawCurrentChart();
  });

  // Right Tools Tabs
  document.querySelectorAll('.tools-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tools-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tool-pane').forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const tool = tab.getAttribute('data-tool');
      if (tool === 'calculator') document.getElementById('paneCalculator').classList.add('active');
      if (tool === 'certificates') {
        document.getElementById('paneCertificates').classList.add('active');
        calculateCertificatesOutput();
      }
      if (tool === 'checklist') document.getElementById('paneChecklist').classList.add('active');
      if (tool === 'port-health') {
        document.getElementById('panePortfolioHealth').classList.add('active');
        renderPortfolioHealthPane();
      }
      if (tool === 'port-sim') {
        document.getElementById('panePortfolioSim').classList.add('active');
        renderPortfolioSimulatorPane();
      }
      if (tool === 'port-rules') {
        document.getElementById('panePortfolioRules').classList.add('active');
        renderPortfolioRulesPane();
      }
      if (tool === 'journal') document.getElementById('paneJournal').classList.add('active');
    });
  });

  // Certificate Inputs & Preset Selector
  ['certInputPrice', 'certInputNominal', 'certInputCoupons', 'certInputMonths', 'certInputBarrierPct', 'certInputBufferPct'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', calculateCertificatesOutput);
  });

  const certPresetSel = document.getElementById('certPresetSelect');
  if (certPresetSel) {
    certPresetSel.addEventListener('change', () => {
      const isin = certPresetSel.value;
      if (isin === 'custom') return;
      const targetCert = AppState.assets.find(a => a.symbol === isin) || DEFAULT_ASSETS.find(a => a.symbol === isin);
      if (targetCert) {
        populateCertificateDetails(targetCert);
        selectAsset(targetCert);
      }
    });
  }

  const btnViewUnderlying = document.getElementById('btnViewUnderlyingChart');
  if (btnViewUnderlying) {
    btnViewUnderlying.addEventListener('click', () => {
      const cert = AppState.selectedAsset && AppState.selectedAsset.type === 'certificate'
        ? AppState.selectedAsset
        : AppState.assets.find(a => a.type === 'certificate');
      if (cert) {
        selectAsset(cert);
        setMobileActivePage('page-analysis');
      }
    });
  }

  // Ripristino dei valori automatici dopo "Applica al Calcolatore Rischio"
  document.getElementById('calcOverrideReset')?.addEventListener('click', () => {
    const asset = AppState.selectedAsset;
    if (!asset) return;
    setRiskOverride(asset.symbol, null);
    updateRiskCalculatorPreloads(asset, true);
  });

  // Calculator Inputs
  ['calcCapital', 'calcRiskPct', 'calcEntryPrice', 'calcStopLoss', 'calcTakeProfit'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      if (id === 'calcEntryPrice' || id === 'calcStopLoss' || id === 'calcTakeProfit') {
        if (AppState.selectedAsset && !AppState.selectedAsset.isPortfolio) {
          AppState.riskCalcLockedSymbol = AppState.selectedAsset.symbol;
        }
      }
      calculateRiskOutput();
    });
  });

  // Calculator Quick Chips
  document.querySelectorAll('[data-capital]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-capital]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      document.getElementById('calcCapital').value = chip.getAttribute('data-capital');
      calculateRiskOutput();
    });
  });

  document.querySelectorAll('[data-risk]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-risk]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      document.getElementById('calcRiskPct').value = chip.getAttribute('data-risk');
      calculateRiskOutput();
    });
  });

  // Checklist Items
  document.querySelectorAll('.chk-item').forEach(chk => {
    chk.addEventListener('change', updateChecklistScore);
  });

  // Save Notes
  document.getElementById('saveNotesBtn').addEventListener('click', saveNotesForAsset);

  // Modals Toggles
  setupModals();

  // Crosshair on Chart Canvas
  setupChartCrosshair();

  // Responsive Resize
  window.addEventListener('resize', debounce(() => {
    redrawCurrentChart();
  }, 100));

  // Colonne ridimensionabili trascinando i bordi (desktop)
  setupColumnResizers();

  // Mobile Bottom Navigation
  setupMobileBottomNav();
}

// --- Colonne ridimensionabili (desktop) ---
// Le larghezze di Watchlist (sinistra) e Strumenti (destra) restano solo su questo dispositivo:
// schermi diversi vogliono larghezze diverse. La colonna centrale prende lo spazio che resta.
const COLUMN_WIDTHS_KEY = 'mp_column_widths';
const COLUMN_LIMITS = { left: [220, 600], right: [260, 640] };
const COLUMN_CENTER_MIN = 420;
const COLUMN_KEY_STEP = 16;

function loadColumnWidths() {
  try {
    const w = JSON.parse(localStorage.getItem(COLUMN_WIDTHS_KEY) || 'null');
    return w && typeof w === 'object' ? w : {};
  } catch (e) {
    return {};
  }
}

// Larghezze predefinite del CSS (.app-main e la sua media query 901-1200 px)
function getDefaultColumnWidths() {
  return window.matchMedia('(max-width: 1200px)').matches ? { left: 280, right: 300 } : { left: 320, right: 340 };
}

// Spazio minimo del grafico: 420 px, ma mai più di quanto lasciano le larghezze predefinite. Così su
// finestre strette le colonne predefinite restano raggiungibili e trascinamento e ricarica coincidono.
function getColumnCenterMin(total) {
  const d = getDefaultColumnWidths();
  return Math.max(0, Math.min(COLUMN_CENTER_MIN, total - d.left - d.right));
}

// Limiti della colonna e spazio minimo per quella centrale (con l'altra colonna alla sua larghezza)
function clampColumnWidth(side, width, otherWidth, total) {
  const [min, max] = COLUMN_LIMITS[side];
  const room = total - otherWidth - getColumnCenterMin(total);
  return Math.round(Math.max(min, Math.min(max, room, width)));
}

function getCurrentColumnWidths() {
  const left = document.getElementById('section-watchlist');
  const right = document.getElementById('section-tools');
  return {
    left: left ? left.getBoundingClientRect().width : 320,
    right: right ? right.getBoundingClientRect().width : 340
  };
}

// Applica le larghezze salvate entro i limiti della finestra attuale (senza cambiare quelle salvate)
function applyStoredColumnWidths() {
  const main = document.querySelector('.app-main');
  if (!main) return;
  const saved = loadColumnWidths();
  const total = main.getBoundingClientRect().width || window.innerWidth;
  // Prima si tolgono le larghezze non salvate, poi si applicano le altre una dopo l'altra: la seconda
  // colonna si misura sulla larghezza già applicata alla prima, così lo spazio non va sprecato
  ['left', 'right'].forEach(side => {
    if (!Number.isFinite(saved[side])) main.style.removeProperty(`--col-${side}`);
  });
  ['left', 'right'].forEach(side => {
    if (!Number.isFinite(saved[side])) return;
    const other = side === 'left' ? 'right' : 'left';
    const otherWidth = side === 'left' && Number.isFinite(saved.right)
      ? Math.min(saved.right, COLUMN_LIMITS.right[1])
      : getCurrentColumnWidths()[other];
    main.style.setProperty(`--col-${side}`, `${clampColumnWidth(side, saved[side], otherWidth, total)}px`);
  });
  updateColumnResizerAria();
}

function updateColumnResizerAria() {
  const widths = getCurrentColumnWidths();
  const total = document.querySelector('.app-main')?.getBoundingClientRect().width || window.innerWidth;
  document.querySelectorAll('.col-resizer').forEach(h => {
    const side = h.getAttribute('data-side');
    const other = side === 'left' ? 'right' : 'left';
    const now = Math.round(widths[side]);
    // Massimo effettivo: quello raggiungibile lasciando al grafico il suo spazio minimo
    const max = Math.max(now, clampColumnWidth(side, Infinity, widths[other], total));
    h.setAttribute('aria-valuenow', String(now));
    h.setAttribute('aria-valuemin', String(Math.min(now, COLUMN_LIMITS[side][0])));
    h.setAttribute('aria-valuemax', String(max));
  });
}

function setColumnWidth(side, width, persist) {
  const main = document.querySelector('.app-main');
  if (!main) return;
  const widths = getCurrentColumnWidths();
  const other = side === 'left' ? 'right' : 'left';
  const total = main.getBoundingClientRect().width;
  const w = clampColumnWidth(side, width, widths[other], total);
  main.style.setProperty(`--col-${side}`, `${w}px`);
  if (persist) {
    const saved = loadColumnWidths();
    saved[side] = w;
    // L'altra colonna, se personalizzata, si salva com'è a schermo: una larghezza salvata più grande
    // e ridotta dalla finestra tornerebbe fuori alla ricarica e cambierebbe il layout appena scelto
    if (Number.isFinite(saved[other])) saved[other] = Math.round(widths[other]);
    try {
      localStorage.setItem(COLUMN_WIDTHS_KEY, JSON.stringify(saved));
    } catch (e) {}
    updateColumnResizerAria();
  }
}

function resetColumnWidth(side) {
  const main = document.querySelector('.app-main');
  if (main) main.style.removeProperty(`--col-${side}`);
  const saved = loadColumnWidths();
  delete saved[side];
  try {
    localStorage.setItem(COLUMN_WIDTHS_KEY, JSON.stringify(saved));
  } catch (e) {}
  // La larghezza predefinita può togliere spazio al grafico: si ricontrollano i limiti dell'altra colonna
  applyStoredColumnWidths();
}

// Grafico e barra dei filtri si adattano alla nuova larghezza. Non si simula un 'resize' della finestra:
// riapplicherebbe le larghezze salvate e potrebbe spostare l'altra colonna.
const COLUMNS_RESIZED_EVENT = 'mp-columns-resized';
function notifyColumnLayoutChanged() {
  redrawCurrentChartFromCache();
  window.dispatchEvent(new Event(COLUMNS_RESIZED_EVENT));
}

function setupColumnResizers() {
  applyStoredColumnWidths();
  // Subito (è solo CSS): il ridisegno del grafico, ritardato di 100 ms, misura già la griglia finale
  window.addEventListener('resize', applyStoredColumnWidths);

  document.querySelectorAll('.col-resizer').forEach(handle => {
    const side = handle.getAttribute('data-side');
    let drag = null;
    let frame = 0;
    let lastRedraw = 0;

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      drag = { startX: e.clientX, startWidth: getCurrentColumnWidths()[side], x: e.clientX, applied: false };
      handle.setPointerCapture(e.pointerId);
      handle.classList.add('active');
      document.body.classList.add('col-resizing');
    });

    handle.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.x = e.clientX;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!drag) return;
        const delta = drag.x - drag.startX;
        setColumnWidth(side, drag.startWidth + (side === 'left' ? delta : -delta), false);
        drag.applied = true;
        // Il grafico si ridisegna durante il trascinamento, al massimo ogni 100 ms
        const now = Date.now();
        if (now - lastRedraw > 100) {
          lastRedraw = now;
          redrawCurrentChartFromCache();
        }
      });
    });

    const endDrag = (e) => {
      if (!drag) return;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      const delta = (e.clientX ?? drag.x) - drag.startX;
      // Anche se si torna al punto di partenza, la larghezza intermedia già mostrata va corretta
      const moved = Math.abs(delta) > 0 || drag.applied;
      if (moved) setColumnWidth(side, drag.startWidth + (side === 'left' ? delta : -delta), true);
      drag = null;
      handle.classList.remove('active');
      document.body.classList.remove('col-resizing');
      if (handle.hasPointerCapture?.(e.pointerId)) handle.releasePointerCapture(e.pointerId);
      if (moved) notifyColumnLayoutChanged();
    };
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);

    handle.addEventListener('dblclick', () => {
      resetColumnWidth(side);
      notifyColumnLayoutChanged();
    });

    // Tastiera: frecce per allargare o stringere (Maiusc per passi più grandi)
    handle.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      e.stopPropagation();
      const step = COLUMN_KEY_STEP * (e.shiftKey ? 3 : 1);
      const grow = (e.key === 'ArrowRight') === (side === 'left');
      setColumnWidth(side, getCurrentColumnWidths()[side] + (grow ? step : -step), true);
      notifyColumnLayoutChanged();
    });
  });
}

function redrawCurrentChart() {
  if (AppState.selectedAsset) {
    loadAndRenderChart(AppState.selectedAsset, AppState.activeTimeframe, { renderOnly: true });
  }
}

// Ridisegna il grafico con i soli dati già in memoria (cambio di larghezza delle colonne)
function redrawCurrentChartFromCache() {
  if (AppState.selectedAsset) {
    loadAndRenderChart(AppState.selectedAsset, AppState.activeTimeframe, { renderOnly: true, noFetch: true });
  }
}

// --- Mobile Specific Features & Vertical Scrolling Optimization ---
function renderMobileTickerCarousel() {
  const container = document.getElementById('mobileTickerCarousel');
  if (!container) return;

  const carouselSig = AppState.assets.map(a => a.symbol).join('|');
  if (container.dataset.carouselSig === carouselSig && container.querySelector('.mob-ticker-chip')) {
    AppState.assets.forEach(asset => {
      const chip = container.querySelector(`.mob-ticker-chip[data-symbol="${CSS.escape(asset.symbol)}"]`);
      if (!chip) return;
      const isSelected = Boolean(AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol);
      chip.classList.toggle('active', isSelected);
      const isUp = (asset.change ?? 0) >= 0;
      const curSym = getCurrencySymbol(asset).trim();
      const priceStr = asset.price != null ? `${curSym}${asset.price.toFixed(2)}` : '—';
      const changeStr = asset.change != null ? `${isUp ? '+' : ''}${asset.change.toFixed(1)}%` : '—';
      const changeClass = `mob-ticker-chg ${isUp ? 'mob-up' : 'mob-down'}`;
      const priceEl = chip.querySelector('.mob-ticker-price');
      const chgEl = chip.querySelector('.mob-ticker-chg');
      if (priceEl && priceEl.textContent !== priceStr) priceEl.textContent = priceStr;
      if (chgEl) {
        if (chgEl.textContent !== changeStr) chgEl.textContent = changeStr;
        if (chgEl.className !== changeClass) chgEl.className = changeClass;
      }
    });
    return;
  }

  container.dataset.carouselSig = carouselSig;
  const html = AppState.assets.map(asset => {
    const isSelected = AppState.selectedAsset && AppState.selectedAsset.symbol === asset.symbol;
    const isUp = (asset.change ?? 0) >= 0;
    const curSym = getCurrencySymbol(asset).trim();
    const priceStr = asset.price != null ? `${curSym}${asset.price.toFixed(2)}` : '—';
    const changeStr = asset.change != null ? `${isUp ? '+' : ''}${asset.change.toFixed(1)}%` : '—';
    const changeClass = isUp ? 'mob-up' : 'mob-down';

    return `
      <div class="mob-ticker-chip ${isSelected ? 'active' : ''}" data-symbol="${asset.symbol}">
        <span class="mob-ticker-sym">${asset.symbol}</span>
        <span class="mob-ticker-price">${priceStr}</span>
        <span class="mob-ticker-chg ${changeClass}">${changeStr}</span>
      </div>
    `;
  }).join('');

  container.innerHTML = html;

  container.querySelectorAll('.mob-ticker-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const sym = chip.getAttribute('data-symbol');
      const asset = AppState.assets.find(a => a.symbol === sym);
      if (asset) {
        selectAsset(asset);
      }
    });
  });
}

function updateMobileTickerCarouselActive(activeSymbol) {
  const container = document.getElementById('mobileTickerCarousel');
  if (!container) return;
  const chips = container.querySelectorAll('.mob-ticker-chip');
  chips.forEach(chip => {
    const sym = chip.getAttribute('data-symbol');
    const isTarget = (sym === activeSymbol);
    chip.classList.toggle('active', isTarget);
    if (isTarget) {
      chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function ensureRealAssetSelectedForMobile() {
  if (AppState.selectedAsset && !AppState.selectedAsset.isPortfolio) {
    return AppState.selectedAsset;
  }
  const candidate = AppState.lastRealAsset || (AppState.assets && AppState.assets[0]) || null;
  if (candidate) {
    selectAsset(candidate);
  }
  return candidate;
}

function syncCategoryChipActiveState(filterKey) {
  document.querySelectorAll('.chip-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-filter') === filterKey);
  });
}

function setMobileActivePage(targetId) {
  const validPages = ['page-watchlist', 'page-analysis', 'page-risk', 'page-portfolio'];
  const pageId = validPages.includes(targetId) ? targetId : 'page-watchlist';
  const isMobile = window.innerWidth <= 900;

  document.body.setAttribute('data-mobile-page', pageId);

  const navBtns = document.querySelectorAll('.mob-nav-btn');
  navBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-target') === pageId);
  });

  if (isMobile) {
    if (pageId === 'page-watchlist') {
      if (AppState.activeFilter === 'portfolio') {
        AppState.activeFilter = 'stock';
        syncCategoryChipActiveState('stock');
        renderAssetList();
        refreshTopPicks();
      }
    } else if (pageId === 'page-analysis') {
      ensureRealAssetSelectedForMobile();
      if (AppState.renderedBars && AppState.renderedBars.length > 0) {
        requestAnimationFrame(() => {
          if (typeof renderMainChart === 'function') renderMainChart(AppState.renderedBars);
          if (typeof renderRsiChart === 'function') renderRsiChart(AppState.renderedBars);
          if (typeof renderMacdChart === 'function') renderMacdChart(AppState.renderedBars);
        });
      }
    } else if (pageId === 'page-risk') {
      ensureRealAssetSelectedForMobile();
      updateRightPanelForSelection();
    } else if (pageId === 'page-portfolio') {
      if (AppState.activeFilter !== 'portfolio') {
        AppState.activeFilter = 'portfolio';
        syncCategoryChipActiveState('portfolio');
        renderAssetList();
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function setupMobileBottomNav() {
  const navBtns = document.querySelectorAll('.mob-nav-btn');
  if (!navBtns || navBtns.length === 0) return;

  const initialBtn = document.querySelector('.mob-nav-btn.active');
  const initialPage = initialBtn ? initialBtn.getAttribute('data-target') : 'page-watchlist';
  setMobileActivePage(initialPage);

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      setMobileActivePage(targetId);
    });
  });
}

// --- Chart Crosshair Interaction (Touch + Mouse) ---
function setupChartCrosshair() {
  const canvas = document.getElementById('mainChartCanvas');
  const tooltip = document.getElementById('chartTooltip');
  const ttO = document.getElementById('ttO');
  const ttH = document.getElementById('ttH');
  const ttL = document.getElementById('ttL');
  const ttC = document.getElementById('ttC');
  const ttV = document.getElementById('ttV');
  let rafId = null;
  let pendingClientX = null;

  const handlePointer = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const paddingRight = 65;
    const chartWidth = rect.width - paddingRight;

    const bars = AppState.renderedBars && AppState.renderedBars.length > 0
      ? AppState.renderedBars
      : AppState.cachedBars[`${AppState.selectedAsset?.symbol}_${AppState.activeTimeframe}`];
    if (!bars || bars.length === 0) return;

    const stepX = chartWidth / bars.length;
    const index = Math.floor(x / stepX);

    if (index >= 0 && index < bars.length) {
      if (AppState.crosshair && AppState.crosshair.index === index && tooltip.style.display === 'flex') {
        return;
      }
      AppState.crosshair = { index };
      renderMainChart(bars);

      // Tooltip values
      const b = bars[index];
      const curSym = getCurrencySymbol(AppState.selectedAsset);
      tooltip.style.display = 'flex';
      if (ttO) ttO.textContent = `${curSym}${b.open.toFixed(2)}`;
      if (ttH) ttH.textContent = `${curSym}${b.high.toFixed(2)}`;
      if (ttL) ttL.textContent = `${curSym}${b.low.toFixed(2)}`;
      if (ttC) ttC.textContent = `${curSym}${b.close.toFixed(2)}`;
      if (ttV) ttV.textContent = b.volume != null ? b.volume.toLocaleString() : '—';
    }
  };

  const schedulePointer = (clientX) => {
    pendingClientX = clientX;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      if (pendingClientX != null) {
        handlePointer(pendingClientX);
      }
    });
  };

  canvas.addEventListener('mousemove', (e) => schedulePointer(e.clientX));
  canvas.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) schedulePointer(e.touches[0].clientX);
  }, { passive: true });

  const hideCrosshair = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    pendingClientX = null;
    if (!AppState.crosshair) return;
    AppState.crosshair = null;
    tooltip.style.display = 'none';
    const bars = AppState.renderedBars && AppState.renderedBars.length > 0
      ? AppState.renderedBars
      : AppState.cachedBars[`${AppState.selectedAsset?.symbol}_${AppState.activeTimeframe}`];
    if (bars) renderMainChart(bars);
  };

  canvas.addEventListener('mouseleave', hideCrosshair);
  canvas.addEventListener('touchend', hideCrosshair);
}

// --- Asset Verification & Name Coherence Check ---
const KNOWN_CRYPTO_NAMES = {
  BTC: 'Bitcoin',
  ETH: 'Ethereum',
  SOL: 'Solana',
  BNB: 'BNB / Binance Coin',
  XRP: 'Ripple / XRP',
  ADA: 'Cardano',
  DOGE: 'Dogecoin',
  AVAX: 'Avalanche',
  DOT: 'Polkadot',
  LINK: 'Chainlink',
  TON: 'Toncoin',
  SHIB: 'Shiba Inu',
  SUI: 'Sui',
  LTC: 'Litecoin',
  BCH: 'Bitcoin Cash',
  UNI: 'Uniswap',
  PEPE: 'Pepe',
  NEAR: 'NEAR Protocol',
  APT: 'Aptos',
  ICP: 'Internet Computer',
  TRX: 'TRON',
  XLM: 'Stellar',
  ATOM: 'Cosmos',
  ARB: 'Arbitrum',
  OP: 'Optimism',
  FIL: 'Filecoin',
  HBAR: 'Hedera',
  INJ: 'Injective',
  AAVE: 'Aave',
  MATIC: 'Polygon',
  POL: 'Polygon',
  RNDR: 'Render',
  RENDER: 'Render',
  XMR: 'Monero',
  ETC: 'Ethereum Classic',
  ALGO: 'Algorand',
  VET: 'VeChain',
  FTM: 'Fantom',
  KAS: 'Kaspa'
};

function fetchWithTimeout(url, timeoutMs = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

function normalizeAssetNameTokens(str) {
  if (!str) return [];
  const stopwords = new Set([
    'inc', 'incorporated', 'corp', 'corporation', 'ltd', 'limited', 'plc', 'nv',
    'spa', 'sa', 'ag', 'se', 'oyj', 'ab', 'group', 'gruppo', 'holding', 'holdings',
    'company', 'co', 'the', 'and', 'etf', 'ucits', 'acc', 'dist', 'accumulation',
    'distributing', 'usd', 'eur', 'gbp', 'chf', 'usdt', 'trust', 'fund', 'shares',
    'class', 'common', 'stock', 'ordinary', 'adr', 'sponsored', 'index', 'token', 'coin'
  ]);
  const cleaned = String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’.,\/\-_()&+:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const rawTokens = cleaned.split(' ').filter(t => t.length >= 2 || /\d/.test(t));
  const coreTokens = rawTokens.filter(t => !stopwords.has(t));
  return coreTokens.length > 0 ? coreTokens : rawTokens;
}

function isAssetNameCoherent(enteredName, officialName, symbol = '') {
  if (!enteredName || !officialName) return false;
  const trimmedUser = enteredName.trim();
  if (trimmedUser.length < 2) return false;

  const userTokens = normalizeAssetNameTokens(trimmedUser);
  const officialTokens = normalizeAssetNameTokens(officialName);
  if (userTokens.length === 0 || officialTokens.length === 0) return false;

  // Expand well-known brand/rebrand synonyms
  const symUpper = String(symbol || '').toUpperCase().split(/[.\-^]/)[0];
  const expandedOfficial = new Set(officialTokens);
  if (symUpper === 'GOOGL' || symUpper === 'GOOG' || expandedOfficial.has('alphabet')) {
    expandedOfficial.add('google');
    expandedOfficial.add('alphabet');
  }
  if (symUpper === 'META' || expandedOfficial.has('meta')) {
    expandedOfficial.add('facebook');
    expandedOfficial.add('meta');
  }
  if (symUpper === 'XRP' || expandedOfficial.has('ripple')) {
    expandedOfficial.add('ripple');
    expandedOfficial.add('xrp');
  }
  if (symUpper === 'BNB' || expandedOfficial.has('bnb')) {
    expandedOfficial.add('binance');
    expandedOfficial.add('bnb');
  }

  // If the user only typed the raw ticker symbol (e.g. "AAPL") and the official name ("Apple Inc.") does not contain "aapl",
  // require the actual company/asset name instead of just repeating the ticker code.
  if (userTokens.length === 1 && userTokens[0] === symUpper.toLowerCase() && !expandedOfficial.has(userTokens[0])) {
    return false;
  }

  const userJoined = userTokens.join(' ');
  const officialJoined = Array.from(expandedOfficial).join(' ');
  if (userJoined.length >= 3 && (officialJoined.includes(userJoined) || userJoined.includes(officialTokens.join(' ')))) {
    return true;
  }

  // Space-stripped compact comparison (handles e.g. "JP Morgan" vs "JPMorgan", "United Health" vs "UnitedHealth", "Coca Cola" vs "CocaCola")
  const userCompact = userTokens.join('');
  const officialCompact = officialTokens.join('');
  if (userCompact.length >= 3 && officialCompact.length >= 3) {
    if (officialCompact.includes(userCompact) || userCompact.includes(officialCompact)) {
      return true;
    }
  }

  // Count how many user tokens match official tokens (exact match, prefix match >= 3 chars, or substring match >= 4 chars)
  let matchedCount = 0;
  for (const ut of userTokens) {
    let tokenMatched = false;
    for (const ot of expandedOfficial) {
      if (
        ut === ot ||
        (ut.length >= 3 && (ot.startsWith(ut) || ut.startsWith(ot))) ||
        (ut.length >= 4 && ot.includes(ut)) ||
        (ot.length >= 4 && ut.includes(ot))
      ) {
        tokenMatched = true;
        break;
      }
    }
    if (tokenMatched) matchedCount++;
  }

  const matchRatio = matchedCount / userTokens.length;
  return matchedCount >= 1 && matchRatio >= 0.6;
}

function isIsinCode(val) {
  return /^[A-Z]{2}[A-Z0-9]{9}[0-9]$/.test(String(val || '').trim().toUpperCase());
}

const ETF_NAME_REGEX = /\b(ETF|UCITS|ETC|ETN|ETP|SPDR|ISHARES|VANGUARD|INVESCO|XTRACKERS|AMUNDI|LYXOR|WISDOMTREE|PROSHARES|L&G|UBS|HSBC|FRANKLIN|FIDELITY|VANECK|GLOBAL X|FIRST TRUST|PIMCO|JPMORGAN|STATE STREET|DWS|21SHARES|COINSHARES|BITWISE|MSCI|FTSE|STOXX|LIFESTRATEGY|OVERNIGHT|TRACKER)\b/i;

const CURATED_EU_ETFS = [
  { symbol: 'SWDA.MI', alt: ['SWDA', 'IWDA', 'EUNL', 'EUNL.DE', 'IWDA.AS', 'SWDA.L'], isin: 'IE00B4L5Y983', name: 'iShares Core MSCI World UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'msci world ishares azionario globale' },
  { symbol: 'VWCE.DE', alt: ['VWCE', 'VWCE.MI', 'VWCE.AS'], isin: 'IE00BK5BQT80', name: 'Vanguard FTSE All-World UCITS ETF (Acc)', exchange: 'XETRA / Borsa Italiana', currency: 'EUR', kw: 'vanguard ftse all world globale' },
  { symbol: 'VWRL.MI', alt: ['VWRL', 'VWRL.DE', 'VWRL.AS', 'VGWL.DE'], isin: 'IE00B3RBWM25', name: 'Vanguard FTSE All-World UCITS ETF (Dist)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard ftse all world distribuzione dividendo' },
  { symbol: 'FWRA.MI', alt: ['FWRA', 'FWIA', 'FWIA.DE'], isin: 'IE000716YHJ7', name: 'Invesco FTSE All-World UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'invesco ftse all world globale' },
  { symbol: 'LCWD.MI', alt: ['LCWD', 'LCUW', 'LCUW.DE', 'MWRD', 'MWRD.MI'], isin: 'LU1781541179', name: 'Amundi MSCI World V UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi lyxor msci world globale' },
  { symbol: 'XDWD.MI', alt: ['XDWD', 'XDWD.DE'], isin: 'IE00BJ0KDQ92', name: 'Xtrackers MSCI World UCITS ETF 1C', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'xtrackers msci world globale' },
  { symbol: 'SWRD.MI', alt: ['SWRD', 'SPPW', 'SPPW.DE'], isin: 'IE00BFY0GT14', name: 'SPDR MSCI World UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'spdr state street msci world' },
  { symbol: 'IMIE.MI', alt: ['IMIE', 'SPYI', 'SPYI.DE', 'ACWI'], isin: 'IE00B3YLTY66', name: 'SPDR MSCI ACWI IMI UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'spdr acwi imi all country world' },
  { symbol: 'CSSPX.MI', alt: ['CSSPX', 'SXR8', 'SXR8.DE', 'CSPX', 'CSPX.L', 'CSPX.AS'], isin: 'IE00B5BMR087', name: 'iShares Core S&P 500 UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares sp500 s&p 500 usa america' },
  { symbol: 'VUAA.MI', alt: ['VUAA', 'VUAA.DE', 'VUAA.L'], isin: 'IE00BFMXXD54', name: 'Vanguard S&P 500 UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard sp500 s&p 500 usa america' },
  { symbol: 'VUSA.MI', alt: ['VUSA', 'VUSA.DE', 'VUSA.AS', 'VUSA.L'], isin: 'IE00B3XXRP09', name: 'Vanguard S&P 500 UCITS ETF (Dist)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard sp500 s&p 500 distribuzione' },
  { symbol: 'IUSE.MI', alt: ['IUSE', 'IUSE.DE'], isin: 'IE00B3ZW0K18', name: 'iShares S&P 500 EUR Hedged UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares sp500 eur hedged coperto' },
  { symbol: 'EQQQ.MI', alt: ['EQQQ', 'EQQQ.DE', 'EQQQ.L'], isin: 'IE0032077012', name: 'Invesco EQQQ Nasdaq-100 UCITS ETF (Dist)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'invesco nasdaq 100 tech usa' },
  { symbol: 'CSNDX.MI', alt: ['CSNDX', 'CNDX', 'SXRV', 'SXRV.DE', 'CNDX.AS'], isin: 'IE00B53SZB19', name: 'iShares Nasdaq 100 UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares nasdaq 100 tech usa' },
  { symbol: 'UST.MI', alt: ['UST', 'UST.PA', 'ANX', 'ANX.MI'], isin: 'LU1829221024', name: 'Amundi Nasdaq-100 II UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi lyxor nasdaq 100 tech' },
  { symbol: 'EIMI.MI', alt: ['EIMI', 'IS3N', 'IS3N.DE', 'EMIM', 'EMIM.AS'], isin: 'IE00BKM4GZ66', name: 'iShares Core MSCI EM IMI UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares emerging markets emergenti' },
  { symbol: 'XMME.MI', alt: ['XMME', 'XMME.DE'], isin: 'IE00BTJRMP35', name: 'Xtrackers MSCI Emerging Markets UCITS ETF 1C', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'xtrackers emerging markets emergenti' },
  { symbol: 'AEEM.MI', alt: ['AEEM', 'AEEM.PA'], isin: 'LU1681045370', name: 'Amundi MSCI Emerging Markets UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi emerging markets emergenti' },
  { symbol: 'MEUD.MI', alt: ['MEUD', 'MEUD.PA', 'LYP6', 'LYP6.DE'], isin: 'LU0908500753', name: 'Amundi Stoxx Europe 600 UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi lyxor stoxx europe 600 europa' },
  { symbol: 'EXSA.DE', alt: ['EXSA', 'EXSA.MI'], isin: 'DE0002635307', name: 'iShares STOXX Europe 600 UCITS ETF (DE)', exchange: 'XETRA', currency: 'EUR', kw: 'ishares stoxx europe 600 europa' },
  { symbol: 'CSSX5E.MI', alt: ['CSSX5E', 'SXRT', 'SXRT.DE'], isin: 'IE00B53L3W79', name: 'iShares Core EURO STOXX 50 UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares euro stoxx 50 europa' },
  { symbol: 'SMEA.MI', alt: ['SMEA', 'IMAE', 'EUNK', 'EUNK.DE'], isin: 'IE00B4K48X80', name: 'iShares Core MSCI Europe UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares msci europe europa' },
  { symbol: 'FTSEMIB.MI', alt: ['ETFMIB', 'ETFMIB.MI', 'IMIB', 'IMIB.MI'], isin: 'FR0010010827', name: 'Amundi FTSE MIB UCITS ETF (Dist)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ftse mib italia piazza affari' },
  { symbol: 'XEON.MI', alt: ['XEON', 'XEON.DE'], isin: 'LU0290358497', name: 'Xtrackers II EUR Overnight Rate Swap UCITS ETF 1C', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'xtrackers eur overnight monetario liquidita estr' },
  { symbol: 'C3M.MI', alt: ['C3M', 'C3M.PA'], isin: 'FR0010754200', name: 'Amundi Euro Government Bond 0-6M UCITS ETF (C3M)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi monetario liquidita bot 0-6m' },
  { symbol: 'SMART.MI', alt: ['SMART', 'CSH2', 'CSH2.PA', 'LEONIA.MI'], isin: 'LU1190417599', name: 'Amundi EUR Overnight Return UCITS ETF (SMART)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'amundi lyxor smart overnight monetario' },
  { symbol: 'AGGH.MI', alt: ['AGGH', 'EUNA', 'EUNA.DE'], isin: 'IE00BDBRDM35', name: 'iShares Core Global Aggregate Bond EUR Hedged UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares global aggregate bond obbligazioni' },
  { symbol: 'VAGF.MI', alt: ['VAGF', 'VAGF.DE'], isin: 'IE00BG47KH54', name: 'Vanguard Global Aggregate Bond EUR Hedged UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard global aggregate bond obbligazioni' },
  { symbol: 'XG7S.MI', alt: ['XG7S', 'XG7S.DE'], isin: 'LU0290355717', name: 'Xtrackers II Eurozone Government Bond UCITS ETF 1C', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'xtrackers eurozone government bond titoli stato' },
  { symbol: 'SEGA.MI', alt: ['SEGA', 'IEAG', 'EUNH', 'EUNH.DE'], isin: 'IE00B4WXJJ64', name: 'iShares Core Euro Govt Bond UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares euro govt bond titoli stato' },
  { symbol: 'EMBE.MI', alt: ['EMBE', 'EMBE.DE'], isin: 'IE00B9M6RS56', name: 'iShares J.P. Morgan EM Bond EUR Hedged UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares emerging bond obbligazioni emergenti' },
  { symbol: 'IHYG.MI', alt: ['IHYG', 'EUNW', 'EUNW.DE'], isin: 'IE00B66F4759', name: 'iShares Euro High Yield Corp Bond UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares high yield corporate bond' },
  { symbol: 'SGLD.MI', alt: ['SGLD', 'SGLD.L', '8PSG', '8PSG.DE'], isin: 'IE00B579F325', name: 'Invesco Physical Gold ETC', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'invesco oro fisico gold etc materie prime' },
  { symbol: 'PHAU.MI', alt: ['PHAU', 'PHAU.L', 'VZLD.DE'], isin: 'JE00B1VS3770', name: 'WisdomTree Physical Gold ETC', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'wisdomtree oro fisico gold etc' },
  { symbol: 'EGLN.MI', alt: ['EGLN', 'IGLN', 'PPFB', 'PPFB.DE', 'SGLN.L'], isin: 'IE00B4ND3602', name: 'iShares Physical Gold ETC', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares oro fisico gold etc' },
  { symbol: 'CMOD.MI', alt: ['CMOD', 'CMOD.DE'], isin: 'IE00BD6FTQ80', name: 'Invesco Bloomberg Commodity UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'invesco commodity materie prime' },
  { symbol: 'VNGA80.MI', alt: ['VNGA80', 'VNGA80.DE'], isin: 'IE00BMVB5R75', name: 'Vanguard LifeStrategy 80% Equity UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard lifestrategy 80 multiasset' },
  { symbol: 'VNGA60.MI', alt: ['VNGA60', 'VNGA60.DE'], isin: 'IE00BMVB5P51', name: 'Vanguard LifeStrategy 60% Equity UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard lifestrategy 60 multiasset' },
  { symbol: 'VNGA40.MI', alt: ['VNGA40', 'VNGA40.DE'], isin: 'IE00BMVB5M21', name: 'Vanguard LifeStrategy 40% Equity UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard lifestrategy 40 multiasset' },
  { symbol: 'VNGA20.MI', alt: ['VNGA20', 'VNGA20.DE'], isin: 'IE00BMVB5K07', name: 'Vanguard LifeStrategy 20% Equity UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard lifestrategy 20 multiasset' },
  { symbol: 'IUSN.DE', alt: ['IUSN', 'WSML', 'WSML.MI', 'WSML.L'], isin: 'IE00BF4RFH31', name: 'iShares MSCI World Small Cap UCITS ETF (Acc)', exchange: 'XETRA / Borsa Italiana', currency: 'EUR', kw: 'ishares msci world small cap' },
  { symbol: 'VHYL.MI', alt: ['VHYL', 'VGWD', 'VGWD.DE', 'VHYL.AS'], isin: 'IE00B8GKDB10', name: 'Vanguard FTSE All-World High Dividend Yield UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vanguard high dividend dividendi' },
  { symbol: 'TDIV.MI', alt: ['TDIV', 'TDIV.AS', 'TDIV.DE'], isin: 'NL0011683594', name: 'VanEck Morningstar Developed Markets Dividend Leaders UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vaneck dividend leaders dividendi' },
  { symbol: 'FUSD.MI', alt: ['FUSD', 'FUSD.DE', 'FUSD.L'], isin: 'IE00BYXVGX24', name: 'Fidelity US Quality Income UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'fidelity us quality income dividendi' },
  { symbol: 'SMH.MI', alt: ['VVSM', 'VVSM.DE', 'SMH.L'], isin: 'IE00BMC38736', name: 'VanEck Semiconductor UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vaneck semiconductor semiconduttori ai chip' },
  { symbol: 'IUIT.MI', alt: ['IUIT', 'QDVE', 'QDVE.DE'], isin: 'IE00B3WJKG14', name: 'iShares S&P 500 Information Technology Sector UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares information technology tech usa' },
  { symbol: 'DFNS.MI', alt: ['DFNS', 'DFEN', 'DFEN.DE'], isin: 'IE000YYE6WK5', name: 'VanEck Defense UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'vaneck defense difesa aerospazio' },
  { symbol: 'WDEF.MI', alt: ['WDEF', 'WDEF.DE'], isin: 'IE0002Y8CX98', name: 'WisdomTree Europe Defence UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'wisdomtree europe defence difesa europa' },
  { symbol: 'INRG.MI', alt: ['INRG', 'IQQH', 'IQQH.DE'], isin: 'IE00B1XNHC34', name: 'iShares Global Clean Energy UCITS ETF', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares clean energy energia pulita rinnovabili' },
  { symbol: 'SUSW.MI', alt: ['SUSW', '2B7K', '2B7K.DE'], isin: 'IE00BYX2JD69', name: 'iShares MSCI World SRI UCITS ETF (Acc)', exchange: 'Borsa Italiana', currency: 'EUR', kw: 'ishares msci world sri esg sostenibile' },
  { symbol: 'BTCE.DE', alt: ['BTCE', 'WBIT', 'WBIT.DE', '21XB.DE'], isin: 'DE000A27Z304', name: 'Bitwise Physical Bitcoin ETP (BTCE)', exchange: 'XETRA', currency: 'EUR', kw: 'bitcoin btc etp etn crypto' }
];

function findCuratedEtfByCode(code) {
  const clean = String(code || '').trim().toUpperCase();
  if (!clean) return null;
  for (const item of CURATED_EU_ETFS) {
    if (item.isin === clean || item.symbol === clean) return item;
    if (Array.isArray(item.alt) && item.alt.includes(clean)) return item;
  }
  return null;
}

function searchCuratedEuEtfs(query) {
  const q = String(query || '').trim().toUpperCase();
  if (q.length < 2) return [];
  const qLower = q.toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);
  const matches = [];
  for (const item of CURATED_EU_ETFS) {
    let score = 0;
    const baseSym = item.symbol.split('.')[0];
    if (item.isin === q) score += 300;
    else if (item.symbol === q || baseSym === q || (item.alt && item.alt.includes(q))) score += 260;
    else if (item.isin.startsWith(q) || baseSym.startsWith(q) || (item.alt && item.alt.some(a => a.startsWith(q)))) score += 160;
    const haystack = `${item.symbol} ${(item.alt || []).join(' ')} ${item.isin} ${item.name} ${item.kw || ''}`.toLowerCase();
    if (haystack.includes(qLower)) score += 110;
    else if (tokens.length > 1 && tokens.every(t => haystack.includes(t))) score += 95;
    if (score > 0) {
      matches.push({ item, score });
    }
  }
  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, 8).map(m => m.item);
}

function detectCertificateIssuerFromIsin(isin) {
  const s = String(isin || '').trim().toUpperCase();
  if (!isIsinCode(s)) return null;
  if (s.startsWith('NLBNPIT') || s.startsWith('NLBNP')) return 'BNP Paribas';
  if (s.startsWith('DE000VM') || s.startsWith('DE000VD') || s.startsWith('DE000VU') || s.startsWith('DE000VQ') || s.startsWith('DE000VX')) return 'Vontobel';
  if (s.startsWith('DE000HV') || s.startsWith('DE000HD') || s.startsWith('DE000HC') || s.startsWith('DE000HB') || s.startsWith('DE000UG')) return 'UniCredit';
  if (s.startsWith('DE000SJ') || s.startsWith('DE000SV') || s.startsWith('DE000SW') || s.startsWith('DE000SX') || s.startsWith('DE000SY') || s.startsWith('DE000SF')) return 'Société Générale';
  if (s.startsWith('DE000UM') || s.startsWith('DE000UK') || s.startsWith('DE000UL') || s.startsWith('DE000UP')) return 'UBS';
  if (s.startsWith('DE000GQ') || s.startsWith('DE000GP') || s.startsWith('DE000GG')) return 'Goldman Sachs';
  if (s.startsWith('DE000MS')) return 'Morgan Stanley';
  if (s.startsWith('IT00067')) return 'Marex / Banca Akros';
  if (s.startsWith('IT0005')) return 'Intesa Sanpaolo / Emittente Italia';
  if (s.startsWith('CH')) return 'Leonteq / EFG';
  if (s.startsWith('XS')) return 'EuroTLX / Cert-X (Barclays / Citi / SG / Intesa)';
  if (s.startsWith('FR00')) return 'Société Générale / Natixis';
  return 'Emittente SeDeX / EuroTLX';
}

function yahooSymbolToCnbcVariants(ySym) {
  const s = String(ySym || '').trim().toUpperCase();
  if (!s) return [];
  const out = [s];
  const dotIdx = s.lastIndexOf('.');
  if (dotIdx > 0) {
    const base = s.slice(0, dotIdx);
    const suf = s.slice(dotIdx + 1);
    const map = { MI: 'IT', DE: 'DE', PA: 'FR', AS: 'NL', L: 'GB', SW: 'CH', MC: 'ES', BR: 'BE', TO: 'CA', HK: 'HK', VI: 'AT' };
    if (map[suf]) out.push(`${base}-${map[suf]}`);
    out.push(base);
  }
  return out;
}

function normalizeSymbolToYahooFormat(rawSym) {
  const s = String(rawSym || '').trim().toUpperCase();
  if (!s) return '';
  if (s.includes('.')) return s;
  const hyphenMap = { '-IT': '.MI', '-DE': '.DE', '-FF': '.DE', '-FR': '.PA', '-NL': '.AS', '-GB': '.L', '-CH': '.SW', '-ES': '.MC', '-BE': '.BR', '-CA': '.TO', '-AT': '.VI' };
  for (const [h, dot] of Object.entries(hyphenMap)) {
    if (s.endsWith(h)) return s.slice(0, -h.length) + dot;
  }
  return s;
}

function inferTypeFromOpenFigi(item) {
  if (!item) return null;
  const st = `${item.securityType || ''} ${item.securityType2 || ''} ${item.marketSector || ''} ${item.name || ''}`.toUpperCase();
  if (/\b(CERTIFICATE|CERTIFICAT|WARRANT|STRUCTURED|BONUS|EXPRESS|DISCOUNT|TRACKER CERT|CASH COLLECT|TURBO)\b/.test(st)) return 'certificate';
  if (/\b(ETF|ETP|ETC|ETN|OPEN-END FUND|EXCHANGE TRADED)\b/.test(st) || ETF_NAME_REGEX.test(st)) return 'etf';
  if (/\b(GOVT|CORP|BOND|MUNI|MTGE|NOTE|DEBENTURE|BTP|BOT|CCT)\b/.test(st)) return 'bond';
  if (/\b(COMMON STOCK|EQUITY|ADR|GDR|REIT)\b/.test(st)) return 'stock';
  return null;
}

function mapOpenFigiToMarketSymbols(ticker, exchCode) {
  let t = String(ticker || '').trim().toUpperCase();
  let ex = String(exchCode || '').trim().toUpperCase();
  if (!t) return { cnbc: [], yahoo: [] };

  // Handle OpenFIGI tickers that embed exchange codes like "SWDA IM" or "VWCE GY"
  if (/\s+/.test(t)) {
    const parts = t.split(/\s+/).filter(Boolean);
    if (parts.length >= 2 && parts[0].length <= 12) {
      t = parts[0];
      if (!ex && parts[1].length <= 4) ex = parts[1];
    } else {
      return { cnbc: [], yahoo: [] };
    }
  }
  t = t.replace(/[^A-Z0-9.\-]/g, '');
  if (!t || t.length > 14) return { cnbc: [], yahoo: [] };

  const cnbc = [];
  const yahoo = [];
  if (['US', 'UN', 'UW', 'UQ', 'UA', 'UP', 'UR'].includes(ex)) {
    cnbc.push(t);
    yahoo.push(t);
  } else if (['IM', 'MI', 'MTA', 'SDX', 'TLX', 'ETLX'].includes(ex)) {
    cnbc.push(`${t}-IT`, `${t}.MI`);
    yahoo.push(`${t}.MI`);
  } else if (['GY', 'GR', 'GF', 'GD', 'GS', 'GM', 'GB', 'TG', 'EX', 'DE'].includes(ex)) {
    cnbc.push(`${t}-DE`, `${t}.DE`);
    yahoo.push(`${t}.DE`);
  } else if (['FP', 'PA'].includes(ex)) {
    cnbc.push(`${t}-FR`, `${t}.PA`);
    yahoo.push(`${t}.PA`);
  } else if (['NA', 'AS'].includes(ex)) {
    cnbc.push(`${t}-NL`, `${t}.AS`);
    yahoo.push(`${t}.AS`);
  } else if (['LN', 'LI', 'L'].includes(ex)) {
    cnbc.push(`${t}-GB`, `${t}.L`);
    yahoo.push(`${t}.L`);
  } else if (['SW', 'SE', 'VX', 'S'].includes(ex)) {
    cnbc.push(`${t}-CH`, `${t}.SW`);
    yahoo.push(`${t}.SW`);
  } else if (['SM', 'MC'].includes(ex)) {
    cnbc.push(`${t}-ES`, `${t}.MC`);
    yahoo.push(`${t}.MC`);
  } else if (['BB', 'BR'].includes(ex)) {
    cnbc.push(`${t}-BE`, `${t}.BR`);
    yahoo.push(`${t}.BR`);
  } else if (['AV', 'VI'].includes(ex)) {
    cnbc.push(`${t}-AT`, `${t}.VI`);
    yahoo.push(`${t}.VI`);
  } else {
    cnbc.push(t);
    yahoo.push(t);
  }
  return { cnbc, yahoo };
}

async function fetchYahooSearchRaw(query, quotesCount = 15) {
  const q = String(query || '').trim();
  if (!q) return null;

  // 1. Try local server.py /api/search first (zero CORS, no third-party proxy rate limits)
  if (await isLocalApiAvailable()) {
    try {
      const localUrl = `/api/search?q=${encodeURIComponent(q)}&quotesCount=${quotesCount}`;
      const res = await fetch(localUrl, { signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.quotes)) return data;
      }
    } catch (e) {}
  }

  // 2. Fallback via keyless CORS gateways across query1 & query2
  for (const host of ['query1.finance.yahoo.com', 'query2.finance.yahoo.com']) {
    const searchUrl = `https://${host}/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=${quotesCount}&newsCount=0&enableFuzzyQuery=true`;
    const payload = await fetchUrlViaKeylessGateways(
      searchUrl,
      true,
      (d) => d && Array.isArray(d.quotes)
    );
    if (payload && Array.isArray(payload.quotes)) {
      return payload;
    }
  }
  return null;
}

async function fetchOpenFigiByIsin(isin) {
  const cleanIsin = String(isin || '').trim().toUpperCase();
  if (!isIsinCode(cleanIsin)) return [];

  // 1. Try local server.py /api/openfigi first
  if (await isLocalApiAvailable()) {
    try {
      const res = await fetch(`/api/openfigi?isin=${encodeURIComponent(cleanIsin)}`, { signal: AbortSignal.timeout(4000) });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json[0]?.data) return json[0].data;
      }
    } catch (e) {}
  }

  // 2. Direct OpenFIGI v3 mapping
  try {
    const res = await fetchWithTimeout('https://api.openfigi.com/v3/mapping', 5000, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([{ idType: 'ID_ISIN', idValue: cleanIsin }])
    });
    if (res && res.ok) {
      const json = await res.json();
      if (Array.isArray(json) && json[0]?.data) return json[0].data;
    }
  } catch (e) {}

  return [];
}

async function resolveIsinCandidates(isin) {
  const cleanIsin = String(isin || '').trim().toUpperCase();
  const cnbcCandidates = [];
  const yahooCandidates = [];
  const figiNames = [];
  const figiRecords = [];
  let inferredType = null;
  const addUnique = (arr, val) => {
    const v = String(val || '').trim().toUpperCase();
    if (v && !arr.includes(v)) arr.push(v);
  };

  // 0. Instant check in curated European UCITS ETF catalog
  const curatedMatch = findCuratedEtfByCode(cleanIsin);
  if (curatedMatch) {
    inferredType = 'etf';
    addUnique(yahooCandidates, curatedMatch.symbol);
    yahooSymbolToCnbcVariants(curatedMatch.symbol).forEach(s => addUnique(cnbcCandidates, s));
    (curatedMatch.alt || []).forEach(a => {
      if (a.includes('.')) addUnique(yahooCandidates, a);
      yahooSymbolToCnbcVariants(a).forEach(s => addUnique(cnbcCandidates, s));
    });
    figiNames.push(curatedMatch.name);
  }

  const yahooSearchTask = (async () => {
    try {
      const payload = await fetchYahooSearchRaw(cleanIsin, 15);
      if (payload && Array.isArray(payload.quotes)) {
        for (const q of payload.quotes) {
          if (!q || !q.symbol) continue;
          addUnique(yahooCandidates, q.symbol);
          for (const cv of yahooSymbolToCnbcVariants(q.symbol)) {
            addUnique(cnbcCandidates, cv);
          }
          const qName = q.longname || q.shortname;
          if (qName && !figiNames.includes(qName)) figiNames.push(String(qName).trim());
          if (!inferredType) {
            const qt = String(q.quoteType || '').toUpperCase();
            if (qt === 'ETF' || qt === 'MUTUALFUND') inferredType = 'etf';
            else if (qt === 'EQUITY') inferredType = 'stock';
          }
        }
      }
    } catch (e) {}
  })();

  const openFigiTask = (async () => {
    try {
      const items = await fetchOpenFigiByIsin(cleanIsin);
      if (items.length > 0) {
        const priorityExch = ['IM', 'MI', 'GY', 'GR', 'FP', 'NA', 'LN', 'SW', 'US', 'UN', 'UW', 'UQ', 'TLX', 'ETLX', 'SDX'];
        const sorted = [...items].sort((a, b) => {
          const ia = priorityExch.indexOf(String(a?.exchCode || '').toUpperCase());
          const ib = priorityExch.indexOf(String(b?.exchCode || '').toUpperCase());
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
        for (const item of sorted.slice(0, 15)) {
          if (item?.name && !figiNames.includes(item.name)) figiNames.push(String(item.name).trim());
          if (item?.name || item?.ticker) figiRecords.push(item);
          if (!inferredType) {
            const inf = inferTypeFromOpenFigi(item);
            if (inf) inferredType = inf;
          }
          const mapped = mapOpenFigiToMarketSymbols(item?.ticker, item?.exchCode);
          mapped.cnbc.forEach(s => addUnique(cnbcCandidates, s));
          mapped.yahoo.forEach(s => addUnique(yahooCandidates, s));
        }
      }
    } catch (e) {}
  })();

  await Promise.all([yahooSearchTask, openFigiTask]);
  return { cnbcCandidates, yahooCandidates, figiNames, figiRecords, inferredType, curatedMatch };
}

async function verifyAndFetchAssetMetadata(rawSymbol, type, enteredName = '', options = {}) {
  const cleanSym = String(rawSymbol || '').trim().toUpperCase();
  if (!cleanSym) return { exists: false };

  const manualPriceNum = options.manualPrice != null && !isNaN(Number(options.manualPrice)) && Number(options.manualPrice) > 0
    ? Number(options.manualPrice)
    : null;
  const selectedResult = options.selectedResult || null;

  const isIsin = isIsinCode(cleanSym);
  if (isIsin && type === 'crypto') {
    return {
      exists: false,
      errorReason: 'Le criptovalute non supportano codici ISIN. Seleziona Azione, ETF, Obbligazione o Certificato.'
    };
  }

  const curatedHit = findCuratedEtfByCode(cleanSym);
  const isinResolution = isIsin
    ? await resolveIsinCandidates(cleanSym)
    : { cnbcCandidates: [], yahooCandidates: [], figiNames: [], figiRecords: [], inferredType: curatedHit ? 'etf' : null, curatedMatch: curatedHit };

  // 1. Cryptocurrency validation via Binance Spot API + CNBC crypto metadata
  if (type === 'crypto') {
    const wantsEur = /([-/_]EUR|EUR)$/i.test(cleanSym) && cleanSym.length > 3;
    const baseSym = cleanSym
      .replace(/[-/_](USDT|USD|EUR|BUSD)$/i, '')
      .replace(/(USDT|USD|EUR)$/i, '') || cleanSym;

    const candidatePairs = wantsEur
      ? [`${baseSym}EUR`, `${baseSym}USDT`]
      : [`${baseSym}USDT`, `${baseSym}EUR`];

    for (const pair of candidatePairs) {
      try {
        const res = await fetchWithTimeout(`https://api.binance.com/api/v3/ticker/24hr?symbol=${encodeURIComponent(pair)}`, 5000);
        if (!res.ok) continue;
        const data = await res.json();
        const lastPrice = parseFloat(data?.lastPrice);
        if (!data || isNaN(lastPrice) || lastPrice <= 0) continue;

        const isEurPair = pair.endsWith('EUR');
        const currency = isEurPair ? 'EUR' : 'USD';
        let officialBaseName = KNOWN_CRYPTO_NAMES[baseSym] || null;

        if (!officialBaseName) {
          try {
            const cnbcUrl = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${encodeURIComponent(baseSym + '.CM=')}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1`;
            const cRes = await fetchWithTimeout(cnbcUrl, 3500);
            if (cRes.ok) {
              const cData = await cRes.json();
              let q = cData?.FormattedQuoteResult?.FormattedQuote;
              if (Array.isArray(q)) q = q[0];
              if (q && q.name && String(q.code) !== '1') {
                officialBaseName = String(q.name).replace(/\s*\/?\s*USD.*$/i, '').trim();
              }
            }
          } catch (e) {}
        }

        const officialName = officialBaseName
          ? `${officialBaseName} (${isEurPair ? 'EUR' : 'USDT'})`
          : `${baseSym} (${isEurPair ? 'EUR' : 'USDT'})`;

        const rawVol = parseFloat(data.quoteVolume);
        return {
          exists: true,
          symbol: baseSym,
          marketSymbol: pair,
          officialName,
          exchange: 'Binance / Global',
          currency,
          price: lastPrice,
          change: parseFloat(data.priceChangePercent) || 0,
          high: parseFloat(data.highPrice) || null,
          low: parseFloat(data.lowPrice) || null,
          volume: formatVolumeCompact(rawVol)
        };
      } catch (e) {}
    }
    return { exists: false };
  }

  // 2. Stock, ETF, Bond & Certificate validation via Curated Catalog + ISIN resolution + CNBC + Yahoo
  const baseSym = cleanSym.split(/[.\-^]/)[0].trim();
  const cands = [];
  const addCand = (s) => {
    const u = String(s || '').trim().toUpperCase();
    if (u && !cands.includes(u)) cands.push(u);
  };

  if (curatedHit) {
    yahooSymbolToCnbcVariants(curatedHit.symbol).forEach(addCand);
    (curatedHit.alt || []).forEach(a => yahooSymbolToCnbcVariants(a).forEach(addCand));
  }

  if (isIsin) {
    isinResolution.cnbcCandidates.forEach(addCand);
  }

  // If user provided an exchange suffix (Yahoo .MI/.DE/.PA/.AS/.L/.SW or CNBC -IT/-DE/-FR/-NL/-GB/-CH), expand both formats first
  if (cleanSym.includes('.') || cleanSym.includes('-')) {
    const parts = cleanSym.replace('.', '-').split('-');
    const b = parts[0];
    const suf = parts[parts.length - 1];
    const sufPairs = {
      MI: ['-IT', '.MI'], IT: ['-IT', '.MI'],
      DE: ['-DE', '.DE', '-FF'], FF: ['-FF', '-DE', '.DE'],
      PA: ['-FR', '.PA'], FR: ['-FR', '.PA'],
      AS: ['-NL', '.AS'], NL: ['-NL', '.AS'],
      L: ['-GB', '.L'], GB: ['-GB', '.L'],
      SW: ['-CH', '.SW'], CH: ['-CH', '.SW'],
      MC: ['-ES', '.MC'], ES: ['-ES', '.MC'],
      BR: ['-BE', '.BR'], BE: ['-BE', '.BR'],
      VI: ['-AT', '.VI'], AT: ['-AT', '.VI'],
      TO: ['-CA', '.TO'], CA: ['-CA', '.TO'],
      AX: ['-AU', '.AX'], AU: ['-AU', '.AX']
    };
    const mapped = sufPairs[suf] || [`-${suf}`, `.${suf}`];
    for (const m of mapped) addCand(`${b}${m}`);
    addCand(cleanSym);
  }

  // Standard ticker candidates across EU & US exchanges
  if (!isIsin && baseSym && baseSym.length <= 8 && !baseSym.includes(' ')) {
    const orderedSuffixes = (type === 'etf')
      ? [
          cleanSym,
          `${baseSym}-IT`, `${baseSym}.MI`,
          `${baseSym}-DE`, `${baseSym}.DE`,
          `${baseSym}-NL`, `${baseSym}.AS`,
          `${baseSym}-FR`, `${baseSym}.PA`,
          `${baseSym}-GB`, `${baseSym}.L`,
          `${baseSym}-CH`, baseSym,
          `${baseSym}-ES`, `${baseSym}-CA`
        ]
      : [
          cleanSym, baseSym,
          `${baseSym}-IT`, `${baseSym}.MI`,
          `${baseSym}-DE`, `${baseSym}.DE`,
          `${baseSym}-FR`, `${baseSym}.PA`,
          `${baseSym}-NL`, `${baseSym}.AS`,
          `${baseSym}-GB`, `${baseSym}.L`,
          `${baseSym}-CH`, `${baseSym}-ES`, `${baseSym}-CA`
        ];
    orderedSuffixes.forEach(addCand);
  } else {
    addCand(cleanSym);
  }

  // Query CNBC Symbol Lookup (native CORS *) for both symbol and enteredName
  const searchPrefixes = [];
  if (!isIsin && baseSym && baseSym.length >= 1) searchPrefixes.push(baseSym);
  const trimmedName = (enteredName || '').trim();
  if (trimmedName.length >= 2 && trimmedName.toUpperCase() !== baseSym) {
    searchPrefixes.push(trimmedName);
    const firstWord = normalizeAssetNameTokens(trimmedName)[0];
    if (firstWord && firstWord.length >= 3 && firstWord.toLowerCase() !== trimmedName.toLowerCase()) {
      searchPrefixes.push(firstWord);
    }
  }

  if (searchPrefixes.length > 0 && type !== 'certificate') {
    try {
      await Promise.all(searchPrefixes.slice(0, 3).map(async (prefix) => {
        try {
          const lookupUrl = `https://symlookup.cnbc.com/symlookup.do?output=json&prefix=${encodeURIComponent(prefix)}`;
          const lRes = await fetchWithTimeout(lookupUrl, 3500);
          if (lRes.ok) {
            const arr = await lRes.json();
            if (Array.isArray(arr) && arr.length > 1) {
              for (const item of arr.slice(1, 10)) {
                if (item && item.symbolName) {
                  addCand(item.symbolName);
                }
              }
            }
          }
        } catch (e) {}
      }));
    } catch (e) {}
  }

  // Fetch live quotes from quote.cnbc.com for candidate symbols (skip if pure certificate ISIN with no mapped tickers)
  const shouldQueryCnbc = !(type === 'certificate' && isIsin && isinResolution.cnbcCandidates.length === 0);
  if (shouldQueryCnbc) {
    try {
      const validQuotes = [];
      const maxCands = cands.slice(0, 40);
      for (let i = 0; i < maxCands.length; i += 20) {
        const batch = maxCands.slice(i, i + 20);
        const symbolsParam = encodeURIComponent(batch.join('|'));
        const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${symbolsParam}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1`;
        const res = await fetchWithTimeout(url, 5500);
        if (res.ok) {
          const data = await res.json();
          let quotes = data?.FormattedQuoteResult?.FormattedQuote;
          if (quotes) {
            if (!Array.isArray(quotes)) quotes = [quotes];
            for (const q of quotes) {
              if (!q || !q.symbol || String(q.code) === '1') continue;
              const p = parseNumericClean(q.last) || parseNumericClean(q.previous_day_closing);
              if (p != null && p > 0 && Boolean(q.name || q.shortName)) {
                validQuotes.push(q);
              }
            }
          }
        }
      }

      if (validQuotes.length > 0) {
        const scoreQuote = (q) => {
          let score = 0;
          const qSym = String(q.symbol).trim().toUpperCase();
          const qBase = qSym.split(/[.\-^]/)[0];
          const qName = String(q.name || q.shortName || '').trim();
          const qExch = String(q.exchange || '').toUpperCase();
          const qPrice = parseNumericClean(q.last) || parseNumericClean(q.previous_day_closing) || 0;

          if (trimmedName.length >= 2 && isAssetNameCoherent(trimmedName, qName, qBase)) {
            score += 250;
          }
          if (cleanSym.length >= 4 && !isIsin && isAssetNameCoherent(cleanSym, qName, '')) {
            score += 90;
          }
          if (qSym === cleanSym) score += 110;
          if (qBase === baseSym) score += 65;

          const looksLikeEtf = String(q.type || '').toUpperCase() === 'ETF' ||
            String(q.issueType || '').toUpperCase() === 'ETF' ||
            ETF_NAME_REGEX.test(qName);
          if (type === 'etf') {
            score += looksLikeEtf ? 55 : -25;
            if (/\.(MI|DE|AS|PA|L|SW)$|-(IT|DE|NL|FR|GB|CH)$/.test(qSym)) score += 20;
          } else if (type === 'stock') {
            score += looksLikeEtf ? -25 : 35;
          }

          if (qPrice < 0.005) score -= 50;
          if (/NASDAQ|NYSE|MILAN|XETRA|EURONEXT|LONDON|TORONTO|BORSA ITALIANA/.test(qExch)) {
            score += 15;
          } else if (qSym.endsWith('-CH') && !cleanSym.endsWith('CH') && !cleanSym.endsWith('SW')) {
            score -= 5;
          }
          return score;
        };

        validQuotes.sort((a, b) => scoreQuote(b) - scoreQuote(a));
        const chosen = validQuotes[0];

        const matchedSym = String(chosen.symbol).trim().toUpperCase();
        const matchedBase = matchedSym.split(/[.\-^]/)[0];
        const displaySymbol = (!isIsin && baseSym.length <= 7 && matchedBase === baseSym) ? cleanSym : matchedBase;

        const lastPrice = parseNumericClean(chosen.last) || parseNumericClean(chosen.previous_day_closing);
        const prevClose = parseNumericClean(chosen.previous_day_closing);
        let changePct = parseNumericClean(chosen.change_pct);
        if (changePct == null && lastPrice != null && prevClose != null && prevClose > 0) {
          changePct = ((lastPrice - prevClose) / prevClose) * 100;
        }

        const exchangeName = chosen.exchange ? String(chosen.exchange).trim() : (curatedHit ? curatedHit.exchange : 'Stock Exchange');
        const currency = chosen.currencyCode
          ? String(chosen.currencyCode).trim().toUpperCase()
          : inferCurrencyFromSymbolOrExchange(matchedSym, exchangeName);

        const rawVol = parseNumericClean(chosen.volume);
        const bestOfficialName = (curatedHit && curatedHit.name)
          ? curatedHit.name
          : String(chosen.name || chosen.shortName).trim();
        return {
          exists: true,
          symbol: displaySymbol,
          marketSymbol: matchedSym,
          isin: isIsin ? cleanSym : (curatedHit ? curatedHit.isin : (selectedResult?.isin || null)),
          officialName: bestOfficialName,
          exchange: exchangeName,
          currency,
          price: lastPrice,
          change: changePct ?? 0,
          high: parseNumericClean(chosen.high),
          low: parseNumericClean(chosen.low),
          volume: formatVolumeCompact(rawVol),
          fundamentals: extractCnbcFundamentals(chosen)
        };
      }
    } catch (e) {}
  }

  // 3. Multi-exchange Yahoo Finance chart fallback (supports European ETFs, tickers without suffix, and ISIN-resolved tickers)
  const yahooSymbolsToTry = [];
  const addYahooCand = (s) => {
    const norm = normalizeSymbolToYahooFormat(s);
    if (norm && !yahooSymbolsToTry.includes(norm)) yahooSymbolsToTry.push(norm);
  };

  if (curatedHit) {
    addYahooCand(curatedHit.symbol);
    (curatedHit.alt || []).filter(a => a.includes('.')).forEach(addYahooCand);
  }
  if (isIsin) {
    isinResolution.yahooCandidates.forEach(addYahooCand);
  } else {
    // If user entered a ticker without suffix (e.g. SWDA, XEON, CSSPX), also ask Yahoo Search for exact exchange listings
    if (!cleanSym.includes('.') && !cleanSym.includes('-') && type !== 'certificate') {
      try {
        const ySearch = await fetchYahooSearchRaw(cleanSym, 10);
        if (ySearch && Array.isArray(ySearch.quotes)) {
          for (const q of ySearch.quotes) {
            if (!q || !q.symbol) continue;
            const qSym = String(q.symbol).toUpperCase();
            const qBase = qSym.split('.')[0];
            if (qBase === baseSym || (type === 'etf' && String(q.quoteType || '').toUpperCase() === 'ETF')) {
              addYahooCand(qSym);
            }
          }
        }
      } catch (e) {}
    }
    addYahooCand(cleanSym);
    if (!cleanSym.includes('.') && !cleanSym.includes('-') && baseSym.length <= 8 && !baseSym.includes(' ')) {
      const euSufs = (type === 'etf')
        ? ['.MI', '.DE', '.AS', '.PA', '.L', '.SW']
        : ['.MI', '.DE', '.PA', '.AS', '.L', '.SW'];
      euSufs.forEach(suf => addYahooCand(`${baseSym}${suf}`));
    }
  }

  // Test Yahoo chart candidates in small parallel waves (up to 9 candidates, 3 at a time)
  const yahooMatches = [];
  const cappedYahoo = yahooSymbolsToTry.slice(0, 9);
  for (let i = 0; i < cappedYahoo.length; i += 3) {
    const wave = cappedYahoo.slice(i, i + 3);
    const waveResults = await Promise.all(wave.map(async (ySym) => {
      try {
        const tempAsset = { symbol: ySym, type };
        const data = await fetchYahooChartRaw(tempAsset, '5d', '1d', true);
        if (isValidYahooChartPayload(data)) {
          const { resObj, parsed } = parseYahooBarsFromResponse(data);
          const meta = resObj?.meta || {};
          const price = meta.regularMarketPrice || (parsed.length > 0 ? parsed[parsed.length - 1].close : null);
          const officialName = (curatedHit && curatedHit.name) || meta.longName || meta.shortName || meta.symbol || isinResolution.figiNames[0];
          if (price != null && price > 0 && officialName) {
            applyYahooMetaToAsset(tempAsset, resObj, parsed, '1d', '5d');
            const resolvedSym = String(meta.symbol || ySym).trim().toUpperCase();
            return {
              resolvedSym,
              officialName: String(officialName).trim(),
              exchange: tempAsset.exchange || meta.exchangeName || 'Stock Exchange',
              currency: tempAsset.currency || inferCurrencyFromSymbolOrExchange(resolvedSym, meta.exchangeName),
              price: tempAsset.price,
              change: tempAsset.change ?? 0,
              high: tempAsset.high || null,
              low: tempAsset.low || null,
              volume: tempAsset.volume || null,
              instrumentType: String(meta.instrumentType || '').toUpperCase()
            };
          }
        }
      } catch (e) {}
      return null;
    }));
    waveResults.forEach(r => { if (r) yahooMatches.push(r); });
    if (yahooMatches.length > 0) break;
  }

  if (yahooMatches.length > 0) {
    yahooMatches.sort((a, b) => {
      const scoreY = (m) => {
        let s = 0;
        if (trimmedName.length >= 2 && isAssetNameCoherent(trimmedName, m.officialName, m.resolvedSym)) s += 150;
        if (m.resolvedSym === normalizeSymbolToYahooFormat(cleanSym)) s += 80;
        const isEtf = m.instrumentType === 'ETF' || ETF_NAME_REGEX.test(m.officialName);
        if (type === 'etf') s += isEtf ? 50 : -20;
        if (type === 'etf' && /\.(MI|DE|AS|PA)$/.test(m.resolvedSym)) s += 25;
        return s;
      };
      return scoreY(b) - scoreY(a);
    });
    const bestY = yahooMatches[0];
    return {
      exists: true,
      symbol: bestY.resolvedSym,
      marketSymbol: bestY.resolvedSym,
      isin: isIsin ? cleanSym : (curatedHit ? curatedHit.isin : (selectedResult?.isin || null)),
      officialName: bestY.officialName,
      exchange: bestY.exchange,
      currency: bestY.currency,
      price: bestY.price,
      change: bestY.change,
      high: bestY.high,
      low: bestY.low,
      volume: bestY.volume
    };
  }

  // 4. Graceful fallback for Certificates, Bonds, valid ISINs (including ETFs when live quote is unavailable), and verified search results
  const trimmedUserName = String(enteredName || '').trim();
  const supportsIsinType = ['stock', 'etf', 'bond', 'certificate'].includes(type);
  const firstFigi = isinResolution.figiRecords && isinResolution.figiRecords[0] ? isinResolution.figiRecords[0] : null;
  const hasVerifiedIsinData = Boolean(curatedHit || firstFigi || isinResolution.figiNames.length > 0);
  const detectedIssuer = type === 'certificate' ? detectCertificateIssuerFromIsin(cleanSym) : null;

  if (isIsin && supportsIsinType) {
    const canAddWithoutLiveQuote = hasVerifiedIsinData ||
      type === 'certificate' ||
      type === 'bond' ||
      (type === 'etf' && trimmedUserName.length >= 2);

    if (canAddWithoutLiveQuote) {
      const fallbackName = trimmedUserName ||
        (curatedHit ? curatedHit.name : null) ||
        firstFigi?.name ||
        isinResolution.figiNames[0] ||
        (type === 'certificate' ? `${detectedIssuer || 'Certificato'} (${cleanSym})` : (type === 'bond' ? `Obbligazione ${cleanSym}` : cleanSym));

      const fallbackTicker = curatedHit
        ? curatedHit.symbol
        : ((firstFigi?.ticker && !/\s/.test(firstFigi.ticker) && firstFigi.ticker.length <= 12)
            ? String(firstFigi.ticker).trim().toUpperCase()
            : cleanSym);
      const mappedSym = curatedHit
        ? { yahoo: [curatedHit.symbol] }
        : (firstFigi ? mapOpenFigiToMarketSymbols(fallbackTicker, firstFigi.exchCode) : { yahoo: [] });
      const marketSym = (mappedSym.yahoo && mappedSym.yahoo[0]) || fallbackTicker;
      const exchLabel = curatedHit
        ? curatedHit.exchange
        : (type === 'certificate'
            ? `SeDeX / EuroTLX${detectedIssuer ? ` • ${detectedIssuer}` : ''}`
            : (type === 'bond'
                ? (firstFigi?.exchCode ? `MOT / EuroTLX (${firstFigi.exchCode})` : 'MOT / EuroTLX (ISIN)')
                : (firstFigi?.exchCode ? `Exchange ${firstFigi.exchCode} (ISIN)` : 'Mercato ISIN')));
      const inferredCur = curatedHit
        ? curatedHit.currency
        : inferCurrencyFromSymbolOrExchange(marketSym, firstFigi?.exchCode || '');
      const isParPriced = type === 'certificate' || type === 'bond';
      const fallbackPrice = manualPriceNum != null ? manualPriceNum : (isParPriced ? 100 : null);

      return {
        exists: true,
        isCustomIsinAsset: true,
        isCustomCertificate: type === 'certificate',
        hasVerifiedIsinData,
        detectedIssuer,
        needsUserNameHint: !hasVerifiedIsinData && !trimmedUserName,
        symbol: isParPriced ? cleanSym : marketSym,
        marketSymbol: isParPriced ? cleanSym : marketSym,
        isin: cleanSym,
        officialName: fallbackName,
        exchange: exchLabel,
        currency: isParPriced ? 'EUR' : (inferredCur || 'EUR'),
        price: fallbackPrice,
        change: 0,
        high: null,
        low: null,
        volume: null
      };
    }
  }

  // 5. Fallback if user picked a curated ETF or a verified search result whose live quote temporarily timed out
  if (curatedHit || (selectedResult && String(selectedResult.symbol || '').toUpperCase() === cleanSym)) {
    const src = curatedHit || selectedResult;
    const sym = String(src.symbol || cleanSym).trim().toUpperCase();
    return {
      exists: true,
      isCustomIsinAsset: true,
      isCustomCertificate: type === 'certificate',
      symbol: sym,
      marketSymbol: sym,
      isin: src.isin || null,
      officialName: trimmedUserName || src.name || sym,
      exchange: src.exchange || 'Mercato',
      currency: src.currency || inferCurrencyFromSymbolOrExchange(sym, src.exchange || '') || 'EUR',
      price: manualPriceNum,
      change: 0,
      high: null,
      low: null,
      volume: null
    };
  }

  return { exists: false };
}

async function searchAssetsByName(query, type) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];

  const qUpper = q.toUpperCase();
  const qLower = q.toLowerCase();
  const results = [];
  const byNormKey = new Map();

  const normalizeDedupKey = (sym) => {
    const s = String(sym || '').trim().toUpperCase();
    return normalizeSymbolToYahooFormat(s);
  };

  const addResult = (symbol, name, exchange, inferredType = null, extra = {}) => {
    const cleanSym = String(symbol || '').trim().toUpperCase();
    const cleanName = String(name || '').trim();
    if (!cleanSym || !cleanName) return;
    const key = normalizeDedupKey(cleanSym);
    const existing = byNormKey.get(key);
    if (existing) {
      // Merge richer metadata (ISIN, currency, curated name) into existing entry
      if (!existing.isin && extra.isin) existing.isin = extra.isin;
      if (!existing.inferredType && inferredType) existing.inferredType = inferredType;
      if (!existing.currency && extra.currency) existing.currency = extra.currency;
      if (extra.priority && (!existing.priority || extra.priority > existing.priority)) {
        existing.priority = extra.priority;
        existing.symbol = cleanSym;
        existing.name = cleanName;
        existing.exchange = String(exchange || existing.exchange).trim();
      }
      return;
    }
    const entry = {
      symbol: cleanSym,
      name: cleanName,
      exchange: String(exchange || 'Mercato').trim(),
      inferredType,
      isin: extra.isin || null,
      currency: extra.currency || null,
      priority: extra.priority || 0,
      source: extra.source || 'web'
    };
    byNormKey.set(key, entry);
    results.push(entry);
  };

  // 1. Instant local Curated European UCITS ETF matches (for ETF or general searches)
  if (type !== 'crypto') {
    const curatedMatches = searchCuratedEuEtfs(q);
    for (const item of curatedMatches) {
      addResult(item.symbol, item.name, item.exchange, 'etf', {
        isin: item.isin,
        currency: item.currency,
        priority: 40,
        source: 'curated'
      });
    }
  }

  // 2. Local known crypto names
  if (type === 'crypto') {
    const knownCryptoNames = [
      ['BTC', 'Bitcoin'], ['ETH', 'Ethereum'], ['SOL', 'Solana'], ['BNB', 'BNB'],
      ['XRP', 'Ripple XRP'], ['ADA', 'Cardano'], ['DOGE', 'Dogecoin'], ['DOT', 'Polkadot'],
      ['AVAX', 'Avalanche'], ['LINK', 'Chainlink'], ['LTC', 'Litecoin'], ['UNI', 'Uniswap'],
      ['ATOM', 'Cosmos'], ['NEAR', 'NEAR Protocol'], ['APT', 'Aptos'], ['SUI', 'Sui'],
      ['ARB', 'Arbitrum'], ['OP', 'Optimism'], ['TON', 'Toncoin'], ['SHIB', 'Shiba Inu'],
      ['PEPE', 'Pepe'], ['TRX', 'TRON'], ['XLM', 'Stellar'], ['BCH', 'Bitcoin Cash']
    ];
    for (const [sym, cname] of knownCryptoNames) {
      if (cname.toLowerCase().includes(qLower) || sym.toLowerCase().includes(qLower)) {
        addResult(sym, `${cname} (USDT)`, 'Binance / Crypto', 'crypto', { currency: 'USD', priority: 35, source: 'curated' });
      }
    }
  }

  // 3. Yahoo Finance Search (supports tickers, European ETFs, names, and ISINs)
  const yahooTask = (async () => {
    try {
      const payload = await fetchYahooSearchRaw(q, 15);
      if (payload && Array.isArray(payload.quotes)) {
        for (const item of payload.quotes) {
          if (!item || !item.symbol) continue;
          const qt = String(item.quoteType || '').toUpperCase();
          if (type === 'crypto' && qt !== 'CRYPTOCURRENCY') continue;
          let inf = null;
          if (qt === 'ETF' || qt === 'MUTUALFUND') inf = 'etf';
          else if (qt === 'CRYPTOCURRENCY') inf = 'crypto';
          else if (qt === 'EQUITY') inf = 'stock';
          const nm = item.longname || item.shortname || item.symbol;
          if (!inf && ETF_NAME_REGEX.test(nm)) inf = 'etf';
          const ex = item.exchDisp || item.exchange || 'Yahoo';
          const cleanSym = (qt === 'CRYPTOCURRENCY')
            ? String(item.symbol).replace(/-(USD|EUR|USDT)$/i, '').toUpperCase()
            : item.symbol;
          const curatedInfo = findCuratedEtfByCode(cleanSym);
          addResult(cleanSym, nm, ex, inf, {
            isin: isIsinCode(qUpper) ? qUpper : (curatedInfo ? curatedInfo.isin : null),
            priority: 25,
            source: 'yahoo'
          });
        }
      }
    } catch (e) {}
  })();

  // 4. CNBC Symbol Lookup (fast native CORS)
  const cnbcTask = (async () => {
    if (type === 'crypto' || isIsinCode(qUpper)) return;
    try {
      const lookupUrl = `https://symlookup.cnbc.com/symlookup.do?output=json&prefix=${encodeURIComponent(q)}`;
      const res = await fetchWithTimeout(lookupUrl, 3500);
      if (res.ok) {
        const arr = await res.json();
        if (Array.isArray(arr) && arr.length > 1) {
          for (const item of arr.slice(1, 10)) {
            if (!item || !item.symbolName) continue;
            const sym = normalizeSymbolToYahooFormat(item.symbolName);
            const nm = item.companyName || item.name || sym;
            const ex = item.exchange || 'CNBC';
            const inf = ETF_NAME_REGEX.test(nm) ? 'etf' : null;
            addResult(sym, nm, ex, inf, { priority: 10, source: 'cnbc' });
          }
        }
      }
    } catch (e) {}
  })();

  // 5. OpenFIGI ISIN lookup when query is a valid ISIN
  const figiTask = (async () => {
    if (!isIsinCode(qUpper) || type === 'crypto') return;
    try {
      const items = await fetchOpenFigiByIsin(qUpper);
      for (const item of items.slice(0, 8)) {
        const inf = inferTypeFromOpenFigi(item) || (type === 'certificate' ? 'certificate' : null);
        const mapped = mapOpenFigiToMarketSymbols(item?.ticker, item?.exchCode);
        const bestSym = (inf === 'certificate' || inf === 'bond')
          ? qUpper
          : (mapped.yahoo[0] || qUpper);
        const nm = item?.name || bestSym;
        const ex = item?.exchCode ? `OpenFIGI (${item.exchCode})` : 'OpenFIGI (ISIN)';
        addResult(bestSym, nm, ex, inf, { isin: qUpper, priority: 30, source: 'openfigi' });
      }
    } catch (e) {}
  })();

  await Promise.all([yahooTask, cnbcTask, figiTask]);

  // Score & rank ALL combined results BEFORE slicing (fixes CNBC crowding out Yahoo/ETF results)
  const scoreResult = (r) => {
    let score = r.priority || 0;
    const symUp = r.symbol.toUpperCase();
    const baseUp = symUp.split(/[.\-]/)[0];
    const nameLow = r.name.toLowerCase();

    if (r.isin && r.isin === qUpper) score += 220;
    if (symUp === qUpper || baseUp === qUpper) score += 180;
    else if (baseUp.startsWith(qUpper)) score += 90;
    if (nameLow.includes(qLower)) score += 60;

    // Strong alignment with selected asset type
    if (type && r.inferredType) {
      if (r.inferredType === type) score += 85;
      else if (type === 'etf' && r.inferredType !== 'etf') score -= 45;
      else if (type === 'certificate' && r.inferredType !== 'certificate') score -= 35;
      else if (type === 'stock' && r.inferredType === 'etf') score -= 30;
    }

    // Prefer European listings for ETFs (Borsa Italiana, XETRA, Euronext, London, SIX)
    if (type === 'etf' || r.inferredType === 'etf') {
      if (/\.(MI|DE|AS|PA|L|SW)$/.test(symUp) || /MILAN|BORSA ITALIANA|XETRA|EURONEXT|FRANKFURT/i.test(r.exchange)) {
        score += 30;
      }
    }
    return score;
  };

  results.sort((a, b) => scoreResult(b) - scoreResult(a));
  return results.slice(0, 10);
}

// --- Modals Setup ---
function setupModals() {
  setupOnlineAiKeyUI();
  // Add Ticker Modal
  const modalAdd = document.getElementById('modalAddTicker');
  const symInput = document.getElementById('newTickerSymbol');
  const isinInput = document.getElementById('newTickerIsin');
  const nameInput = document.getElementById('newTickerName');
  const nameResultsEl = document.getElementById('addTickerNameResults');
  const typeSelect = document.getElementById('newTickerType');
  const manualPriceGroup = document.getElementById('newTickerManualPriceGroup');
  const manualPriceInput = document.getElementById('newTickerManualPrice');
  const feedbackEl = document.getElementById('addTickerFeedback');
  const submitBtn = document.getElementById('submitNewTickerBtn');

  let selectedSearchResult = null;
  let allowCustomNameKey = null;

  const showAddFeedback = (html, variant = 'info') => {
    if (!feedbackEl) return;
    feedbackEl.style.display = 'block';
    if (variant === 'error') {
      feedbackEl.style.background = 'rgba(244, 63, 94, 0.14)';
      feedbackEl.style.border = '1px solid rgba(244, 63, 94, 0.4)';
      feedbackEl.style.color = '#fda4af';
    } else if (variant === 'warning') {
      feedbackEl.style.background = 'rgba(245, 158, 11, 0.14)';
      feedbackEl.style.border = '1px solid rgba(245, 158, 11, 0.45)';
      feedbackEl.style.color = '#fde68a';
    } else if (variant === 'success') {
      feedbackEl.style.background = 'rgba(16, 185, 129, 0.14)';
      feedbackEl.style.border = '1px solid rgba(16, 185, 129, 0.4)';
      feedbackEl.style.color = '#6ee7b7';
    } else {
      feedbackEl.style.background = 'rgba(56, 189, 248, 0.12)';
      feedbackEl.style.border = '1px solid rgba(56, 189, 248, 0.35)';
      feedbackEl.style.color = '#bae6fd';
    }
    feedbackEl.innerHTML = html;
  };

  const hideAddFeedback = () => {
    if (feedbackEl) {
      feedbackEl.style.display = 'none';
      feedbackEl.innerHTML = '';
    }
  };

  const hideNameResults = () => {
    if (nameResultsEl) {
      nameResultsEl.style.display = 'none';
      nameResultsEl.innerHTML = '';
    }
  };

  const updateManualPriceVisibility = (forceShow = false) => {
    if (!manualPriceGroup) return;
    const t = typeSelect.value;
    const shouldShow = forceShow || t === 'certificate' || t === 'bond';
    manualPriceGroup.style.display = shouldShow ? 'block' : 'none';
  };

  const formatTypePillLabel = (t) => {
    if (t === 'etf') return 'ETF';
    if (t === 'certificate') return 'CERT';
    if (t === 'bond') return 'BOND';
    if (t === 'crypto') return 'CRYPTO';
    if (t === 'stock') return 'AZIONE';
    return '';
  };

  const renderNameResults = (items, applyAndPreview) => {
    if (!nameResultsEl) return;
    if (!items || items.length === 0) {
      hideNameResults();
      return;
    }
    nameResultsEl.innerHTML = items.map((item, idx) => {
      const typeLabel = formatTypePillLabel(item.inferredType);
      const typeBadgeHtml = typeLabel
        ? `<span class="asset-type-badge type-${escapePortfolioHtml(item.inferredType)}">${typeLabel}</span>`
        : '';
      const isinBadgeHtml = item.isin
        ? `<span class="add-ticker-res-isin">${escapePortfolioHtml(item.isin)}</span>`
        : '';
      return `
        <button type="button" class="add-ticker-result-item" data-res-idx="${idx}">
          <span class="add-ticker-res-main">
            <span class="add-ticker-res-head">
              <span class="add-ticker-res-sym">${escapePortfolioHtml(item.symbol)}</span>
              ${typeBadgeHtml}
              ${isinBadgeHtml}
            </span>
            <span class="add-ticker-res-name">${escapePortfolioHtml(item.name)}</span>
          </span>
          <span class="add-ticker-res-meta">
            <span class="add-ticker-res-exch">${escapePortfolioHtml(item.exchange)}</span>
          </span>
        </button>
      `;
    }).join('');
    nameResultsEl.style.display = 'flex';
    nameResultsEl.querySelectorAll('.add-ticker-result-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-res-idx'));
        const chosen = items[idx];
        if (!chosen) return;
        selectedSearchResult = chosen;
        allowCustomNameKey = null;
        symInput.value = chosen.symbol;
        nameInput.value = chosen.name;
        if (isinInput && chosen.isin && typeSelect.value !== 'crypto') {
          isinInput.value = chosen.isin;
        }
        if (chosen.inferredType && ['stock', 'etf', 'bond', 'crypto', 'certificate'].includes(chosen.inferredType)) {
          typeSelect.value = chosen.inferredType;
          updateIsinInputState();
        }
        hideNameResults();
        if (applyAndPreview) applyAndPreview();
      });
    });
  };

  const updateIsinInputState = () => {
    if (!isinInput) return;
    const isCrypto = typeSelect.value === 'crypto';
    isinInput.disabled = isCrypto;
    isinInput.placeholder = isCrypto ? 'Non disponibile per Criptovalute' : 'es. IE00B4L5Y983, LU0290358497 o NLBNPIT...';
    if (isCrypto) isinInput.value = '';
    updateManualPriceVisibility(false);
  };

  const openAddModalClean = (prefillQuery = '', preferredType = '') => {
    selectedSearchResult = null;
    allowCustomNameKey = null;
    hideAddFeedback();
    hideNameResults();
    if (manualPriceInput) manualPriceInput.value = '';
    if (['stock', 'etf', 'bond', 'crypto', 'certificate'].includes(preferredType)) {
      typeSelect.value = preferredType;
    } else if (['stock', 'etf', 'bond', 'crypto', 'certificate'].includes(AppState.activeFilter)) {
      typeSelect.value = AppState.activeFilter;
    }
    updateIsinInputState();
    modalAdd.classList.add('open');

    const q = String(prefillQuery || '').trim();
    if (q) {
      const qUp = q.toUpperCase();
      if (isIsinCode(qUp)) {
        symInput.value = qUp;
        if (isinInput && typeSelect.value !== 'crypto') isinInput.value = qUp;
        nameInput.value = '';
        if (detectCertificateIssuerFromIsin(qUp) && (qUp.startsWith('NLBNP') || qUp.startsWith('DE000VM') || qUp.startsWith('DE000HV') || qUp.startsWith('CH') || qUp.startsWith('XS'))) {
          const curated = findCuratedEtfByCode(qUp);
          if (!curated && preferredType !== 'etf' && preferredType !== 'bond') {
            typeSelect.value = 'certificate';
            updateIsinInputState();
          }
        }
      } else if (q.includes(' ') || q.length > 8) {
        symInput.value = '';
        if (isinInput) isinInput.value = '';
        nameInput.value = q;
      } else {
        symInput.value = qUp;
        if (isinInput) isinInput.value = '';
        nameInput.value = '';
      }
      triggerSymbolPreview();
    }
    symInput.focus();
  };

  window.openAddAssetModalWithQuery = (query, preferredType) => {
    openAddModalClean(query, preferredType);
  };

  document.getElementById('addCustomTickerBtn').addEventListener('click', () => {
    openAddModalClean('', '');
  });

  document.getElementById('closeAddTickerModal').addEventListener('click', () => {
    modalAdd.classList.remove('open');
    hideAddFeedback();
    hideNameResults();
  });

  // Live preview when user types symbol, ISIN, name, or changes asset type
  const triggerSymbolPreview = debounce(async () => {
    const rawSymField = symInput.value.trim().toUpperCase();
    const rawIsinField = isinInput ? isinInput.value.trim().toUpperCase() : '';
    if (isinInput && isIsinCode(rawSymField) && !rawIsinField && typeSelect.value !== 'crypto') {
      isinInput.value = rawSymField;
    }
    const queryKey = rawSymField || (isIsinCode(rawIsinField) ? rawIsinField : '');
    const enteredName = nameInput.value.trim();
    const type = typeSelect.value;
    const manualPriceVal = manualPriceInput ? manualPriceInput.value.trim() : '';

    // Clear stale selectedSearchResult if user edited the symbol manually
    if (selectedSearchResult && rawSymField && String(selectedSearchResult.symbol).toUpperCase() !== rawSymField) {
      selectedSearchResult = null;
    }

    // 1. Name-based search when Ticker & ISIN are empty
    if (!queryKey) {
      if (enteredName.length >= 2) {
        showAddFeedback(`🔎 Ricerca "<strong>${escapePortfolioHtml(enteredName)}</strong>" su cataloghi ETF, Yahoo e mercati...`, 'info');
        const matches = await searchAssetsByName(enteredName, type);
        if (symInput.value.trim() || nameInput.value.trim() !== enteredName) return;
        if (matches.length > 0) {
          renderNameResults(matches, triggerSymbolPreview);
          showAddFeedback(`✓ Trovati <strong>${matches.length}</strong> risultati: clicca quello desiderato qui sopra per compilare automaticamente Ticker, ISIN e Nome.`, 'info');
        } else {
          hideNameResults();
          const certHint = (type === 'certificate' || type === 'bond')
            ? ' Per Certificati e Obbligazioni inserisci il <strong>codice ISIN (12 caratteri)</strong> nel campo sopra.'
            : ' Prova con un altro nome oppure inserisci Ticker o ISIN.';
          showAddFeedback(`ℹ️ Nessun risultato automatico per "<strong>${escapePortfolioHtml(enteredName)}</strong>".${certHint}`, 'warning');
        }
      } else {
        hideNameResults();
        hideAddFeedback();
      }
      return;
    }

    // 2. If user typed a multi-word phrase or company/ETF name into the Ticker box, immediately run unified search
    if (!isIsinCode(queryKey) && (queryKey.includes(' ') || (queryKey.length >= 4 && !/[.\-]/.test(queryKey) && !selectedSearchResult))) {
      const quickMatches = await searchAssetsByName(queryKey, type);
      const curKeyNow = symInput.value.trim().toUpperCase() || (isinInput ? isinInput.value.trim().toUpperCase() : '');
      if (curKeyNow !== queryKey) return;
      if (quickMatches.length > 0) {
        renderNameResults(quickMatches, triggerSymbolPreview);
      } else {
        hideNameResults();
      }
      if (queryKey.includes(' ')) {
        if (quickMatches.length > 0) {
          showAddFeedback(`🔎 Trovati <strong>${quickMatches.length}</strong> risultati per "<strong>${escapePortfolioHtml(queryKey)}</strong>": cliccane uno qui sopra.`, 'info');
        } else {
          showAddFeedback(`ℹ️ Nessun risultato per "<strong>${escapePortfolioHtml(queryKey)}</strong>". Prova con il Ticker o il codice ISIN.`, 'warning');
        }
        return;
      }
    } else {
      hideNameResults();
    }

    showAddFeedback(`🔎 Verifica <strong>${escapePortfolioHtml(queryKey)}</strong> sui mercati...`, 'info');
    const meta = await verifyAndFetchAssetMetadata(queryKey, type, enteredName, {
      manualPrice: manualPriceVal,
      selectedResult: selectedSearchResult
    });
    const currentKey = symInput.value.trim().toUpperCase() || (isinInput ? isinInput.value.trim().toUpperCase() : '');
    if (currentKey !== queryKey) return;

    if (meta.exists) {
      const curSym = getCurrencySymbol(meta.currency);
      const safeOfficial = meta.officialName.replace(/"/g, '&quot;');
      if (isinInput && meta.isin && !isinInput.value.trim() && type !== 'crypto') {
        isinInput.value = meta.isin;
      }
      if ((isIsinCode(queryKey) || findCuratedEtfByCode(queryKey)) && !enteredName && meta.officialName && !meta.needsUserNameHint) {
        nameInput.value = meta.officialName;
      }
      updateManualPriceVisibility(Boolean(meta.isCustomIsinAsset));

      const currentName = nameInput.value.trim();
      const needsNameFill = !currentName || (!meta.isCustomIsinAsset && !selectedSearchResult && !isAssetNameCoherent(currentName, meta.officialName, meta.symbol));
      const resolvedIsin = meta.isin || (isIsinCode(rawIsinField) ? rawIsinField : null);
      const isinTag = resolvedIsin ? ` • ISIN: <strong>${resolvedIsin}</strong>` : '';
      const priceTag = (meta.price != null) ? ` • Prezzo: <strong>${formatCurrency(meta.price, meta.currency)}</strong>` : '';

      if (meta.isCustomIsinAsset && !meta.hasVerifiedIsinData) {
        const issuerNote = meta.detectedIssuer ? ` (${meta.detectedIssuer})` : '';
        showAddFeedback(
          `ℹ️ <strong>ISIN valido riconosciuto${issuerNote}</strong>: <strong>${escapePortfolioHtml(meta.isin || meta.symbol)}</strong>.<br>` +
          `Questo strumento non ha un feed live pubblico (normale per certificati SeDeX/EuroTLX e alcuni ETF/Bond): personalizza il <strong>Nome Asset</strong> e, se vuoi, il <strong>Prezzo di riferimento (€)</strong>, poi clicca "Aggiungi a MarketPulse".`,
          'info'
        );
      } else {
        showAddFeedback(
          `✓ ${meta.isCustomIsinAsset ? 'Asset ISIN verificato' : 'Asset rilevato sui mercati'}: <strong>${escapePortfolioHtml(meta.officialName)}</strong> (${escapePortfolioHtml(meta.marketSymbol)}${isinTag} • ${escapePortfolioHtml(meta.exchange)} • Valuta: <strong>${meta.currency} ${curSym.trim()}</strong>${priceTag})` +
          (needsNameFill
            ? `<br><button type="button" id="previewApplyNameBtn" style="margin-top: 6px; padding: 3px 9px; border-radius: 5px; border: 1px solid rgba(56, 189, 248, 0.5); background: rgba(56, 189, 248, 0.18); color: #fff; font-size: 0.72rem; cursor: pointer; font-weight: 600;">Imposta nome: "${safeOfficial}"</button>`
            : ''),
          'success'
        );
        const previewBtn = document.getElementById('previewApplyNameBtn');
        if (previewBtn) {
          previewBtn.addEventListener('click', () => {
            nameInput.value = meta.officialName;
            if (!isIsinCode(rawSymField) && symInput.value.trim().toUpperCase() !== meta.symbol) {
              symInput.value = meta.symbol;
            }
            showAddFeedback(
              `✓ Nome impostato a <strong>${escapePortfolioHtml(meta.officialName)}</strong> (${escapePortfolioHtml(meta.exchange)} • Valuta: <strong>${meta.currency} ${curSym.trim()}</strong>). Clicca su "Aggiungi a MarketPulse" per confermare.`,
              'success'
            );
          });
        }
      }
    } else {
      // Propose name/ticker matches if not already shown
      if (queryKey.length >= 2 && !isIsinCode(queryKey)) {
        const nameMatches = await searchAssetsByName(queryKey, type);
        if (nameMatches.length > 0) {
          renderNameResults(nameMatches, triggerSymbolPreview);
          showAddFeedback(`🔎 Nessuna corrispondenza diretta per "<strong>${escapePortfolioHtml(queryKey)}</strong>", ma ho trovato questi asset: selezionane uno qui sopra.`, 'info');
          return;
        }
      }
      if (isIsinCode(queryKey) && type === 'etf') {
        updateManualPriceVisibility(true);
        showAddFeedback(
          `ℹ️ ISIN <strong>${escapePortfolioHtml(queryKey)}</strong> non trovato nei feed automatici. Inserisci il <strong>Nome dell'ETF</strong> qui sopra (e opzionalmente il prezzo in €) per aggiungerlo comunque tramite ISIN.`,
          'warning'
        );
        return;
      }
      const errorMsg = meta.errorReason
        ? meta.errorReason
        : `✗ Nessun asset trovato per <strong>${escapePortfolioHtml(queryKey)}</strong> nella categoria selezionata.${isIsinCode(queryKey) ? '<br><span style="opacity:0.85;">Se è un Certificato (SeDeX/EuroTLX), un\'Obbligazione (MOT) o un ETF non quotato su Yahoo, seleziona la categoria corretta e inserisci il Nome Asset.</span>' : ''}`;
      showAddFeedback(errorMsg, 'error');
    }
  }, 380);

  symInput.addEventListener('input', () => {
    allowCustomNameKey = null;
    triggerSymbolPreview();
  });
  if (isinInput) {
    isinInput.addEventListener('input', () => {
      allowCustomNameKey = null;
      triggerSymbolPreview();
    });
  }
  nameInput.addEventListener('input', () => {
    allowCustomNameKey = null;
    triggerSymbolPreview();
  });
  typeSelect.addEventListener('change', () => {
    allowCustomNameKey = null;
    updateIsinInputState();
    triggerSymbolPreview();
  });

  submitBtn.addEventListener('click', async () => {
    const rawSymField = symInput.value.trim().toUpperCase();
    const rawIsinField = isinInput ? isinInput.value.trim().toUpperCase() : '';
    let rawSym = rawSymField || (isIsinCode(rawIsinField) ? rawIsinField : '');
    let enteredName = nameInput.value.trim();
    let type = typeSelect.value;
    const rawIsIsin = isIsinCode(rawSym) || isIsinCode(rawIsinField);
    const manualPriceVal = manualPriceInput ? manualPriceInput.value.trim() : '';

    if (rawIsinField && !isIsinCode(rawIsinField)) {
      showAddFeedback('⚠️ Il <strong>Codice ISIN</strong> inserito non è valido (formato atteso: 12 caratteri, es. <code>IE00BK5BQT80</code>).', 'warning');
      return;
    }

    if (!rawSym && enteredName.length < 2) {
      showAddFeedback('⚠️ Inserisci il <strong>Simbolo Ticker / ISIN</strong> oppure il <strong>Nome dell\'asset</strong> per cercarlo.', 'warning');
      return;
    }

    const origBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = !rawSym
      ? 'Ricerca per nome sui mercati...'
      : (rawIsIsin ? 'Risoluzione ISIN e verifica sui mercati...' : 'Verifica esistenza e coerenza sui mercati...');

    try {
      if (!rawSym && enteredName.length >= 2) {
        const matches = await searchAssetsByName(enteredName, type);
        if (matches.length === 0) {
          showAddFeedback(`❌ Nessun asset trovato per nome "<strong>${escapePortfolioHtml(enteredName)}</strong>". Prova con un altro nome oppure inserisci Ticker / ISIN.`, 'error');
          return;
        }
        if (matches.length > 1) {
          renderNameResults(matches, triggerSymbolPreview);
          showAddFeedback(`ℹ️ Trovati più risultati per "<strong>${escapePortfolioHtml(enteredName)}</strong>": seleziona quello corretto dalla lista qui sopra e poi clicca Aggiungi.`, 'info');
          return;
        }
        const best = matches[0];
        selectedSearchResult = best;
        rawSym = best.symbol;
        enteredName = best.name;
        symInput.value = best.symbol;
        nameInput.value = best.name;
        if (isinInput && best.isin && type !== 'crypto') isinInput.value = best.isin;
        if (best.inferredType && ['stock', 'etf', 'bond', 'crypto', 'certificate'].includes(best.inferredType)) {
          type = best.inferredType;
          typeSelect.value = best.inferredType;
          updateIsinInputState();
        }
      }

      const meta = await verifyAndFetchAssetMetadata(rawSym, type, enteredName, {
        manualPrice: manualPriceVal,
        selectedResult: selectedSearchResult
      });

      // 1. Check asset existence on real markets
      if (!meta.exists) {
        const extraHint = isIsinCode(rawSym)
          ? ' Inserisci anche il <strong>Nome Asset</strong> (e seleziona ETF, Certificato o Obbligazione) per aggiungerlo tramite ISIN.'
          : ' Prova a cercarlo per nome nel campo "Nome Asset" oppure inserisci il suo codice ISIN.';
        showAddFeedback(
          meta.errorReason
            ? `❌ ${meta.errorReason}`
            : `❌ <strong>Asset non trovato automaticamente:</strong> il codice <strong>${escapePortfolioHtml(rawSym)}</strong> non è stato risolto (${type.toUpperCase()}).${extraHint}`,
          'error'
        );
        return;
      }

      const finalName = enteredName || meta.officialName;
      if (!enteredName && finalName) {
        nameInput.value = finalName;
      }

      const resolvedIsin = type === 'crypto'
        ? null
        : (isIsinCode(rawIsinField) ? rawIsinField : (meta.isin || (isIsinCode(rawSym) ? rawSym : null)));

      // Check duplicate symbol or ISIN
      const existingAsset = AppState.assets.find(
        a => a.symbol.toUpperCase() === meta.symbol.toUpperCase() ||
             (a.marketSymbol && a.marketSymbol.toUpperCase() === meta.marketSymbol.toUpperCase()) ||
             (resolvedIsin && a.isin && a.isin.toUpperCase() === resolvedIsin.toUpperCase()) ||
             (resolvedIsin && a.certificateData && a.certificateData.isin && a.certificateData.isin.toUpperCase() === resolvedIsin.toUpperCase())
      );
      if (existingAsset) {
        showAddFeedback(
          `ℹ️ L'asset <strong>${escapePortfolioHtml(meta.symbol)}</strong> (${escapePortfolioHtml(existingAsset.name)}) è già presente nella tua lista.`,
          'warning'
        );
        return;
      }

      // 2. Check coherence between user-entered name and official asset name (allow user override with 1 click)
      const coherenceKey = `${meta.symbol}|${finalName}`;
      const skipCoherence = meta.isCustomIsinAsset || Boolean(selectedSearchResult) || allowCustomNameKey === coherenceKey;
      if (!skipCoherence && !isAssetNameCoherent(finalName, meta.officialName, meta.symbol)) {
        const safeOfficial = meta.officialName.replace(/"/g, '&quot;');
        const safeCustom = finalName.replace(/"/g, '&quot;');
        showAddFeedback(
          `⚠️ <strong>Nome diverso da quello ufficiale:</strong> il ticker <strong>${escapePortfolioHtml(meta.marketSymbol)}</strong> corrisponde a <strong>"${escapePortfolioHtml(meta.officialName)}"</strong> (${escapePortfolioHtml(meta.exchange)}, ${meta.currency}).<br>` +
          `<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;">` +
          `<button type="button" id="applyOfficialNameBtn" style="padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(245, 158, 11, 0.6); background: rgba(245, 158, 11, 0.22); color: #fff; font-size: 0.74rem; cursor: pointer; font-weight: 600;">Usa ufficiale: "${safeOfficial}"</button>` +
          `<button type="button" id="keepCustomNameBtn" style="padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(56, 189, 248, 0.55); background: rgba(56, 189, 248, 0.16); color: #e0f2fe; font-size: 0.74rem; cursor: pointer; font-weight: 600;">Mantieni: "${safeCustom}"</button>` +
          `</div>`,
          'warning'
        );
        const applyBtn = document.getElementById('applyOfficialNameBtn');
        if (applyBtn) {
          applyBtn.addEventListener('click', () => {
            nameInput.value = meta.officialName;
            allowCustomNameKey = null;
            showAddFeedback(
              `✓ Nome aggiornato a <strong>${escapePortfolioHtml(meta.officialName)}</strong> (Valuta: <strong>${meta.currency}</strong>). Clicca di nuovo su "Aggiungi a MarketPulse" per confermare.`,
              'success'
            );
          });
        }
        const keepBtn = document.getElementById('keepCustomNameBtn');
        if (keepBtn) {
          keepBtn.addEventListener('click', () => {
            allowCustomNameKey = coherenceKey;
            submitBtn.click();
          });
        }
        return;
      }

      // 3. Create asset with real market price, exchange, ISIN, and imported currency
      const newAsset = {
        symbol: meta.symbol,
        marketSymbol: meta.marketSymbol,
        isin: resolvedIsin,
        name: finalName,
        type: type,
        exchange: meta.exchange,
        currency: meta.currency,
        price: meta.price,
        change: meta.change,
        high: meta.high,
        low: meta.low,
        volume: meta.volume,
        fundamentals: meta.fundamentals || null,
        favorite: true
      };

      if (type === 'certificate') {
        const nominalVal = (meta.price != null && meta.price >= 500) ? 1000 : 100;
        newAsset.certificateData = {
          isin: resolvedIsin || meta.symbol,
          issuer: meta.detectedIssuer || detectCertificateIssuerFromIsin(resolvedIsin || meta.symbol) || 'Emittente SeDeX / EuroTLX',
          type: 'Certificato',
          underlying: 'Multi-Sottostante',
          nominal: nominalVal,
          barrierPct: 60,
          coupon: 0
        };
      }

      AppState.quoteLastUpdated[newAsset.symbol] = Date.now();
      AppState.assets.unshift(newAsset);
      saveAssetsToStorage();
      if (type === 'certificate' && typeof renderCertificatesRadar === 'function') {
        renderCertificatesRadar();
      }
      modalAdd.classList.remove('open');
      hideAddFeedback();
      hideNameResults();
      selectAsset(newAsset);

      // Clear form
      selectedSearchResult = null;
      allowCustomNameKey = null;
      symInput.value = '';
      if (isinInput) isinInput.value = '';
      nameInput.value = '';
      if (manualPriceInput) manualPriceInput.value = '';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origBtnText;
    }
  });

  // Help Guide Modal (?)
  const modalHelpGuide = document.getElementById('modalHelpGuide');
  const helpGuideBtn = document.getElementById('helpGuideBtn');
  const closeHelpGuideModal = document.getElementById('closeHelpGuideModal');
  if (helpGuideBtn && modalHelpGuide) {
    helpGuideBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openHelpGuideModal();
    });
  }
  if (closeHelpGuideModal && modalHelpGuide) {
    closeHelpGuideModal.addEventListener('click', () => {
      modalHelpGuide.classList.remove('open');
    });
  }

  // Shortcuts Modal
  const modalShortcuts = document.getElementById('modalShortcuts');
  document.getElementById('shortcutsBtn').addEventListener('click', () => {
    modalShortcuts.classList.add('open');
  });
  document.getElementById('closeShortcutsModal').addEventListener('click', () => {
    modalShortcuts.classList.remove('open');
  });

  // Settings Modal
  const modalSettings = document.getElementById('modalSettings');
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn && modalSettings) {
    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const curr = document.getElementById('settingCurrency');
      if (curr) curr.value = AppState.settings.currency || 'USD';

      const refresh = document.getElementById('settingRefreshRate');
      if (refresh) refresh.value = (AppState.settings.refreshRate || 5000).toString();

      modalSettings.classList.add('open');
    });
  }

  const closeSettings = document.getElementById('closeSettingsModal');
  if (closeSettings && modalSettings) {
    closeSettings.addEventListener('click', () => {
      modalSettings.classList.remove('open');
    });
  }

  const saveSettings = document.getElementById('saveSettingsBtn');
  if (saveSettings && modalSettings) {
    saveSettings.addEventListener('click', () => {
      const curr = document.getElementById('settingCurrency');
      if (curr) AppState.settings.currency = curr.value;

      const refresh = document.getElementById('settingRefreshRate');
      if (refresh) AppState.settings.refreshRate = parseInt(refresh.value, 10);

      localStorage.setItem('marketpulse_settings', JSON.stringify(AppState.settings));
      scheduleLivePollInterval();
      triggerCloudSync();
      modalSettings.classList.remove('open');

      // Keep saved historical bars and force an incremental sync for new data!
      if (AppState.selectedAsset) {
        updateSelectedAssetHeader();
        loadAndRenderChart(AppState.selectedAsset, AppState.activeTimeframe, { forceIncremental: true });
      }
      pollLivePrices();
    });
  }

  // --- Sincronizzazione Desktop ⇄ Mobile & Backup (Export / Import JSON) ---
  const exportDataBtn = document.getElementById('exportDataBtn');
  const importDataBtn = document.getElementById('importDataBtn');
  const importFileInput = document.getElementById('importFileInput');
  const syncFeedbackMsg = document.getElementById('syncFeedbackMsg');

  const showSyncFeedback = (msg, isError = false) => {
    if (!syncFeedbackMsg) return;
    syncFeedbackMsg.style.display = 'block';
    syncFeedbackMsg.style.background = isError ? 'rgba(244, 63, 94, 0.16)' : 'rgba(16, 185, 129, 0.16)';
    syncFeedbackMsg.style.border = isError ? '1px solid rgba(244, 63, 94, 0.45)' : '1px solid rgba(16, 185, 129, 0.45)';
    syncFeedbackMsg.style.color = isError ? '#fda4af' : '#6ee7b7';
    syncFeedbackMsg.textContent = msg;
    setTimeout(() => {
      if (syncFeedbackMsg) syncFeedbackMsg.style.display = 'none';
    }, 4500);
  };

  if (exportDataBtn) {
    exportDataBtn.addEventListener('click', () => {
      try {
        const backupData = getLocalBackupPayload();
        backupData.app = 'MarketPulse Pro';
        backupData.version = 2;
        backupData.exportedAt = new Date().toISOString();

        const jsonStr = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `marketpulse_backup_${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showSyncFeedback('✓ Backup scaricato! Invialo su mobile (WhatsApp/Drive/AirDrop) per importarlo.', false);
      } catch (err) {
        console.error('Export error:', err);
        showSyncFeedback('Errore durante l\'esportazione del backup.', true);
      }
    });
  }

  if (importDataBtn && importFileInput) {
    importDataBtn.addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });

    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (!imported || typeof imported !== 'object') {
            throw new Error('Formato non valido');
          }

          if (imported.settings && typeof imported.settings === 'object') {
            AppState.settings = Object.assign(AppState.settings, imported.settings);
            localStorage.setItem('marketpulse_settings', JSON.stringify(AppState.settings));
          }

          if (imported.portfolio && typeof imported.portfolio === 'object') {
            AppState.portfolio = imported.portfolio;
            localStorage.setItem('marketpulse_portfolio', JSON.stringify(AppState.portfolio));
          }

          if (imported.portfolioSort) {
            AppState.portfolioSort = imported.portfolioSort;
            localStorage.setItem('marketpulse_portfolio_sort', AppState.portfolioSort);
          }

          if (Array.isArray(imported.assets) && imported.assets.length > 0) {
            AppState.assets = imported.assets;
            localStorage.setItem('marketpulse_assets', JSON.stringify(AppState.assets));
          }

          if (imported.notes && typeof imported.notes === 'object') {
            Object.keys(imported.notes).forEach(k => {
              if (k.startsWith('marketpulse_notes_')) {
                localStorage.setItem(k, imported.notes[k]);
              }
            });
          }

          showSyncFeedback('✓ Dati sincronizzati con successo! Aggiornamento interfaccia...', false);
          triggerCloudSync(true);
          setTimeout(() => {
            renderAssetList();
            renderCertificatesRadar();
            updateSelectedAssetHeader();
            if (modalSettings) modalSettings.classList.remove('open');
          }, 600);
        } catch (err) {
          console.error('Import error:', err);
          showSyncFeedback('Errore: file JSON non valido o non compatibile.', true);
        }
      };
      reader.onerror = () => {
        showSyncFeedback('Errore nella lettura del file.', true);
      };
      reader.readAsText(file);
    });
  }

  // --- MODAL AUTH: Firebase Account & Cloud Sync Setup ---
  const modalAuth = document.getElementById('modalAuth');
  const authBtn = document.getElementById('authBtn');
  const openAuthFromSettings = document.getElementById('openAuthModalFromSettings');
  const closeAuthModal = document.getElementById('closeAuthModal');
  const authTabLogin = document.getElementById('authTabLogin');
  const authTabRegister = document.getElementById('authTabRegister');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const authRegisterExtra = document.getElementById('authRegisterExtra');
  const authFeedback = document.getElementById('authFeedback');
  const authForm = document.getElementById('authForm');
  const authEmail = document.getElementById('authEmail');
  const authPassword = document.getElementById('authPassword');
  const authPasswordConfirm = document.getElementById('authPasswordConfirm');
  const authGoogleBtn = document.getElementById('authGoogleBtn');
  const authForgotPasswordLink = document.getElementById('authForgotPasswordLink');
  const authLogoutBtn = document.getElementById('authLogoutBtn');
  const authSyncNowBtn = document.getElementById('authSyncNowBtn');
  const toggleFirebaseConfigBtn = document.getElementById('toggleFirebaseConfigBtn');
  const firebaseConfigSection = document.getElementById('firebaseConfigSection');
  const firebaseConfigInput = document.getElementById('firebaseConfigInput');
  const saveFirebaseConfigBtn = document.getElementById('saveFirebaseConfigBtn');
  const configChevron = document.getElementById('configChevron');

  let authMode = 'login'; // 'login' or 'register'

  const showAuthFeedback = (msg, variant = 'error') => {
    if (!authFeedback) return;
    authFeedback.style.display = 'block';
    if (variant === 'error') {
      authFeedback.style.background = 'rgba(244, 63, 94, 0.16)';
      authFeedback.style.border = '1px solid rgba(244, 63, 94, 0.45)';
      authFeedback.style.color = '#fda4af';
    } else if (variant === 'success') {
      authFeedback.style.background = 'rgba(16, 185, 129, 0.16)';
      authFeedback.style.border = '1px solid rgba(16, 185, 129, 0.45)';
      authFeedback.style.color = '#6ee7b7';
    } else {
      authFeedback.style.background = 'rgba(56, 189, 248, 0.16)';
      authFeedback.style.border = '1px solid rgba(56, 189, 248, 0.45)';
      authFeedback.style.color = '#bae6fd';
    }
    authFeedback.textContent = msg;
  };

  const clearAuthFeedback = () => {
    if (authFeedback) {
      authFeedback.style.display = 'none';
      authFeedback.textContent = '';
    }
  };

  const setAuthMode = (mode) => {
    authMode = mode;
    clearAuthFeedback();
    if (mode === 'register') {
      authTabRegister?.classList.add('active');
      authTabLogin?.classList.remove('active');
      if (authRegisterExtra) authRegisterExtra.style.display = 'block';
      if (authSubmitBtn) authSubmitBtn.textContent = 'Crea Account';
    } else {
      authTabLogin?.classList.add('active');
      authTabRegister?.classList.remove('active');
      if (authRegisterExtra) authRegisterExtra.style.display = 'none';
      if (authSubmitBtn) authSubmitBtn.textContent = 'Accedi';
    }
  };

  if (authTabLogin) authTabLogin.addEventListener('click', () => setAuthMode('login'));
  if (authTabRegister) authTabRegister.addEventListener('click', () => setAuthMode('register'));

  if (authBtn && modalAuth) {
    authBtn.addEventListener('click', () => {
      modalAuth.classList.add('open');
    });
  }

  if (openAuthFromSettings && modalAuth) {
    openAuthFromSettings.addEventListener('click', () => {
      if (modalSettings) modalSettings.classList.remove('open');
      modalAuth.classList.add('open');
    });
  }

  if (closeAuthModal && modalAuth) {
    closeAuthModal.addEventListener('click', () => {
      modalAuth.classList.remove('open');
      clearAuthFeedback();
    });
  }

  // Toggle Firebase Configuration Accordion
  if (toggleFirebaseConfigBtn && firebaseConfigSection) {
    toggleFirebaseConfigBtn.addEventListener('click', () => {
      const isHidden = firebaseConfigSection.style.display === 'none';
      firebaseConfigSection.style.display = isHidden ? 'block' : 'none';
      if (configChevron) configChevron.textContent = isHidden ? '▲' : '▼';
      if (isHidden && firebaseConfigInput && !firebaseConfigInput.value) {
        const saved = localStorage.getItem('marketpulse_firebase_config');
        if (saved) firebaseConfigInput.value = saved;
      }
    });
  }

  if (saveFirebaseConfigBtn && firebaseConfigInput) {
    saveFirebaseConfigBtn.addEventListener('click', async () => {
      try {
        const text = firebaseConfigInput.value.trim();
        if (!text) throw new Error('Inserisci la configurazione JSON');
        const parsed = JSON.parse(text);
        if (!parsed.apiKey || !parsed.projectId) {
          throw new Error('La configurazione deve contenere almeno apiKey e projectId');
        }
        localStorage.setItem('marketpulse_firebase_config', JSON.stringify(parsed));
        showAuthFeedback('✓ Configurazione salvata! Inizializzazione Firebase...', 'success');
        const mod = await getFirebaseModule();
        if (mod) {
          await mod.initFirebaseSync({
            onAuthUpdate: handleAuthStateUpdate,
            onDataUpdate: handleRemoteCloudData,
            getLocalState: getLocalBackupPayload
          });
        }
      } catch (err) {
        showAuthFeedback('Errore: formato JSON non valido (' + err.message + ')', 'error');
      }
    });
  }

  // Submit Email / Password
  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthFeedback();
      const email = authEmail?.value.trim();
      const pass = authPassword?.value;
      if (!email || !pass) {
        showAuthFeedback('Inserisci sia email che password.', 'error');
        return;
      }
      if (authMode === 'register') {
        const confirm = authPasswordConfirm?.value;
        if (pass !== confirm) {
          showAuthFeedback('Le due password non coincidono.', 'error');
          return;
        }
        if (pass.length < 6) {
          showAuthFeedback('La password deve avere almeno 6 caratteri.', 'error');
          return;
        }
      }

      const mod = await getFirebaseModule();
      if (!mod) {
        showAuthFeedback('Modulo Firebase non disponibile. Verifica la connessione.', 'error');
        return;
      }

      authSubmitBtn.disabled = true;
      const origText = authSubmitBtn.textContent;
      authSubmitBtn.textContent = 'Attendere...';

      try {
        if (authMode === 'register') {
          await mod.registerWithEmail(email, pass);
          showAuthFeedback('✓ Account creato con successo! Sincronizzazione in corso...', 'success');
        } else {
          await mod.loginWithEmail(email, pass);
          showAuthFeedback('✓ Accesso effettuato! Sincronizzazione in corso...', 'success');
        }
        setTimeout(() => {
          if (modalAuth) modalAuth.classList.remove('open');
          clearAuthFeedback();
        }, 800);
      } catch (err) {
        console.error('Auth error:', err);
        let msg = err.message || 'Errore durante l\'autenticazione';
        if (msg.includes('user-not-found') || msg.includes('wrong-password') || msg.includes('invalid-credential')) {
          msg = 'Credenziali non valide o utente non trovato.';
        } else if (msg.includes('email-already-in-use')) {
          msg = 'Questa email è già registrata. Clicca sul tab "Accedi".';
        } else if (msg.includes('operation-not-allowed')) {
          msg = 'Il metodo Email/Password non è ancora abilitato su Firebase (vai su Authentication > Provider di accesso > Email/Password e attivalo).';
        } else if (msg.includes('unauthorized-domain')) {
          msg = `Dominio "${location.hostname}" non autorizzato su Firebase. Aggiungi "${location.hostname}" in Authentication > Impostazioni > Domini autorizzati.`;
        } else if (msg.includes('Firebase non configurato')) {
          msg = 'Progetto Firebase non ancora configurato. Apri "⚙️ Configurazione Progetto Firebase" qui sotto per inserire le tue credenziali.';
        }
        showAuthFeedback(msg, 'error');
      } finally {
        authSubmitBtn.disabled = false;
        authSubmitBtn.textContent = origText;
      }
    });
  }

  // Google Sign-In
  if (authGoogleBtn) {
    authGoogleBtn.addEventListener('click', async () => {
      clearAuthFeedback();
      const mod = await getFirebaseModule();
      if (!mod) return;
      try {
        await mod.loginWithGoogle();
        showAuthFeedback('✓ Accesso con Google effettuato!', 'success');
        setTimeout(() => {
          if (modalAuth) modalAuth.classList.remove('open');
          clearAuthFeedback();
        }, 800);
      } catch (err) {
        console.error('Google Sign-In error:', err);
        let msg = err.message || 'Errore accesso con Google';
        if (msg.includes('popup-closed-by-user')) {
          msg = 'Finestra di accesso chiusa prima del completamento.';
        } else if (msg.includes('operation-not-allowed')) {
          msg = 'Il provider Google non è ancora abilitato su Firebase (vai su Authentication > Provider di accesso > Google e attivalo).';
        } else if (msg.includes('unauthorized-domain')) {
          msg = `Dominio "${location.hostname}" non autorizzato su Firebase. Aggiungi "${location.hostname}" in Authentication > Impostazioni > Domini autorizzati.`;
        } else if (msg.includes('Firebase non configurato')) {
          msg = 'Inserisci prima la configurazione del tuo progetto Firebase qui sotto.';
        }
        showAuthFeedback(msg, 'error');
      }
    });
  }

  // Forgot Password
  if (authForgotPasswordLink) {
    authForgotPasswordLink.addEventListener('click', async (e) => {
      e.preventDefault();
      clearAuthFeedback();
      const email = authEmail?.value.trim();
      if (!email) {
        showAuthFeedback('Inserisci prima la tua email nel campo sopra.', 'error');
        authEmail?.focus();
        return;
      }
      const mod = await getFirebaseModule();
      if (!mod) return;
      try {
        await mod.resetPasswordEmail(email);
        showAuthFeedback('✓ Email di reimpostazione inviata! Controlla la tua casella di posta.', 'success');
      } catch (err) {
        showAuthFeedback('Errore invio email: ' + err.message, 'error');
      }
    });
  }

  // Logout
  if (authLogoutBtn) {
    authLogoutBtn.addEventListener('click', async () => {
      const mod = await getFirebaseModule();
      if (mod) {
        await mod.logoutUser();
        // Resetta il portafoglio locale a vuoto alla disconnessione
        AppState.portfolio = {};
        localStorage.setItem('marketpulse_portfolio', '{}');
        renderAssetList();
        updateSelectedAssetHeader();
        if (modalAuth) modalAuth.classList.remove('open');
      }
    });
  }

  // Sync Now (Forza invio)
  if (authSyncNowBtn) {
    authSyncNowBtn.addEventListener('click', async () => {
      authSyncNowBtn.disabled = true;
      const origText = authSyncNowBtn.innerHTML;
      authSyncNowBtn.innerHTML = '<span>⏳ Salvataggio sul Cloud in corso...</span>';
      try {
        await triggerCloudSync(true);
        authSyncNowBtn.innerHTML = '<span>✓ Dati salvati sul Cloud con successo!</span>';
        setTimeout(() => {
          authSyncNowBtn.innerHTML = origText;
          authSyncNowBtn.disabled = false;
        }, 2500);
      } catch (err) {
        console.error('Manual sync error:', err);
        let errorMsg = err.message || 'Errore salvataggio';
        if (errorMsg.includes('permission-denied') || errorMsg.includes('Missing or insufficient permissions')) {
          errorMsg = 'Permesso negato: verifica le regole Firestore nella console Firebase.';
        }
        authSyncNowBtn.innerHTML = `<span style="color: #fda4af; font-size: 0.72rem;">❌ ${errorMsg}</span>`;
        setTimeout(() => {
          authSyncNowBtn.innerHTML = origText;
          authSyncNowBtn.disabled = false;
        }, 6000);
      }
    });
  }

  // Portfolio Modal
  const modalPort = document.getElementById('modalPortfolio');
  const headerPortBtn = document.getElementById('headerPortfolioBtn');
  const closePortBtn = document.getElementById('closePortfolioModal');
  const cancelPortBtn = document.getElementById('cancelPortfolioBtn');
  const savePortBtn = document.getElementById('savePortfolioBtn');
  const deletePortBtn = document.getElementById('deletePortfolioBtn');
  const portUseCurrentPriceBtn = document.getElementById('portUseCurrentPriceBtn');
  const portInputShares = document.getElementById('portInputShares');
  const portInputBuyPrice = document.getElementById('portInputBuyPrice');
  const portInputTaxRegime = document.getElementById('portInputTaxRegime');

  initPortfolioTaxPopoverSupport();

  if (headerPortBtn) {
    headerPortBtn.addEventListener('click', () => {
      if (AppState.selectedAsset) {
        openPortfolioModal(AppState.selectedAsset.symbol);
      }
    });
  }
  if (closePortBtn) closePortBtn.addEventListener('click', closePortfolioModal);
  if (cancelPortBtn) cancelPortBtn.addEventListener('click', closePortfolioModal);
  if (savePortBtn) savePortBtn.addEventListener('click', savePortfolioPosition);

  const closePfProfBtn = document.getElementById('closePortfolioProfileModal');
  const skipPfProfBtn = document.getElementById('skipPortfolioProfileBtn');
  const savePfProfBtn = document.getElementById('savePortfolioProfileBtn');
  if (closePfProfBtn) closePfProfBtn.addEventListener('click', closePortfolioProfileModal);
  if (skipPfProfBtn) skipPfProfBtn.addEventListener('click', closePortfolioProfileModal);
  if (savePfProfBtn) savePfProfBtn.addEventListener('click', savePortfolioProfileModal);
  if (deletePortBtn) deletePortBtn.addEventListener('click', () => deletePortfolioPosition());
  if (portInputShares) portInputShares.addEventListener('input', () => updatePortfolioModalPreview());
  if (portInputBuyPrice) portInputBuyPrice.addEventListener('input', () => updatePortfolioModalPreview());
  if (portInputTaxRegime) portInputTaxRegime.addEventListener('change', () => updatePortfolioModalPreview());
  if (portUseCurrentPriceBtn) {
    portUseCurrentPriceBtn.addEventListener('click', () => {
      const sym = currentPortfolioModalSymbol;
      const asset = AppState.assets.find(a => a.symbol === sym);
      if (asset && asset.price != null && portInputBuyPrice) {
        portInputBuyPrice.value = asset.price;
        updatePortfolioModalPreview(asset);
      }
    });
  }

  // Close modals on clicking backdrop
  [modalAdd, modalShortcuts, modalSettings, modalPort, modalAuth].forEach(m => {
    if (m) {
      m.addEventListener('click', (e) => {
        if (e.target === m) m.classList.remove('open');
      });
    }
  });
}

// --- Firebase Auth & Cloud Sync State Handlers ---
function handleAuthStateUpdate(user, meta) {
  const authLoggedOutView = document.getElementById('authLoggedOutView');
  const authLoggedInView = document.getElementById('authLoggedInView');
  const authIndicatorDot = document.getElementById('authIndicatorDot');
  const authUserName = document.getElementById('authUserName');
  const authUserEmail = document.getElementById('authUserEmail');
  const authUserAvatar = document.getElementById('authUserAvatar');
  const settingsAuthLabel = document.getElementById('settingsAuthLabel');
  const settingsAuthSub = document.getElementById('settingsAuthSub');

  setOnlineAiUser(user ? user.uid : null);

  if (user) {
    if (authLoggedOutView) authLoggedOutView.style.display = 'none';
    if (authLoggedInView) authLoggedInView.style.display = 'block';
    if (authIndicatorDot) authIndicatorDot.style.background = '#10b981';

    const name = user.displayName || user.email?.split('@')[0] || 'Utente';
    const email = user.email || 'Utente Autenticato';
    if (authUserName) authUserName.textContent = name;
    if (authUserEmail) authUserEmail.textContent = email;
    if (authUserAvatar) authUserAvatar.textContent = name[0].toUpperCase();

    if (settingsAuthLabel) settingsAuthLabel.textContent = `☁️ Connesso: ${name}`;
    if (settingsAuthSub) settingsAuthSub.textContent = 'Sincronizzazione in tempo reale attiva';
  } else {
    if (authLoggedOutView) authLoggedOutView.style.display = 'block';
    if (authLoggedInView) authLoggedInView.style.display = 'none';
    if (authIndicatorDot) authIndicatorDot.style.background = '#64748b';

    if (settingsAuthLabel) settingsAuthLabel.textContent = '☁️ Sincronizzazione Cloud';
    if (settingsAuthSub) {
      if (meta && meta.configured === false) {
        settingsAuthSub.textContent = 'Configura Firebase per sincronizzare tra device';
      } else {
        settingsAuthSub.textContent = 'Accedi per sincronizzare in automatico';
      }
    }
  }
}

function handleRemoteCloudData(remoteData) {
  if (!remoteData || typeof remoteData !== 'object') return;
  console.log('[MarketPulse Cloud] Aggiornamento remoto ricevuto:', remoteData);

  isRemoteUpdateInProgress = true;
  try {
    let changed = false;

    if (remoteData.settings && typeof remoteData.settings === 'object') {
      AppState.settings = Object.assign(AppState.settings, remoteData.settings);
      localStorage.setItem('marketpulse_settings', JSON.stringify(AppState.settings));
      changed = true;
    }

    if (Array.isArray(remoteData.portfolios) && remoteData.portfolios.length > 0) {
      AppState.portfolios = remoteData.portfolios;
      AppState.activePortfolioId = remoteData.activePortfolioId || remoteData.portfolios[0].id;
      getActivePortfolioObj();
      localStorage.setItem('marketpulse_portfolios', JSON.stringify(AppState.portfolios));
      localStorage.setItem('marketpulse_active_portfolio_id', AppState.activePortfolioId);
      localStorage.setItem('marketpulse_portfolio', JSON.stringify(AppState.portfolio));
      changed = true;
    } else if (remoteData.portfolio && typeof remoteData.portfolio === 'object') {
      const remoteHasPositions = Object.keys(remoteData.portfolio).length > 0;
      const active = getActivePortfolioObj();
      const localHasPositions = active.positions && Object.keys(active.positions).length > 0;
      if (remoteHasPositions || !localHasPositions) {
        active.positions = remoteData.portfolio;
        AppState.portfolio = active.positions;
        localStorage.setItem('marketpulse_portfolios', JSON.stringify(AppState.portfolios));
        localStorage.setItem('marketpulse_portfolio', JSON.stringify(AppState.portfolio));
        changed = true;
      }
    }

    if (remoteData.portfolioSort) {
      AppState.portfolioSort = remoteData.portfolioSort;
      localStorage.setItem('marketpulse_portfolio_sort', AppState.portfolioSort);
      document.querySelectorAll('.port-sort-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-sort') === AppState.portfolioSort);
      });
      changed = true;
    }

    if (Array.isArray(remoteData.assets) && remoteData.assets.length > 0) {
      AppState.assets = remoteData.assets;
      localStorage.setItem('marketpulse_assets', JSON.stringify(AppState.assets));
      changed = true;
    }

    if (remoteData.notes && typeof remoteData.notes === 'object') {
      Object.keys(remoteData.notes).forEach(k => {
        if (k.startsWith('marketpulse_notes_')) {
          localStorage.setItem(k, remoteData.notes[k]);
        }
      });
      if (AppState.selectedAsset) {
        loadNotesForAsset(AppState.selectedAsset);
      }
    }

    if (changed) {
      renderAssetList();
      renderCertificatesRadar();
      updateSelectedAssetHeader();
    }
  } finally {
    setTimeout(() => { isRemoteUpdateInProgress = false; }, 300);
  }
}

function getLocalBackupPayload() {
  const notesObj = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('marketpulse_notes_')) {
      notesObj[key] = localStorage.getItem(key);
    }
  }
  return {
    settings: AppState.settings,
    portfolio: AppState.portfolio,
    portfolios: AppState.portfolios,
    activePortfolioId: AppState.activePortfolioId,
    portfolioSort: AppState.portfolioSort || localStorage.getItem('marketpulse_portfolio_sort') || 'best',
    assets: AppState.assets,
    notes: notesObj
  };
}

function initFirebaseBackground() {
  getFirebaseModule().then(mod => {
    if (mod) {
      mod.initFirebaseSync({
        onAuthUpdate: handleAuthStateUpdate,
        onDataUpdate: handleRemoteCloudData,
        getLocalState: getLocalBackupPayload
      });
    }
  });
}

// --- Keyboard Shortcuts ---
function setupKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    const isInputFocused = document.activeElement &&
      (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'SELECT');

    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
      // La finestra della chiave IA va chiusa dalla sua funzione: annulla la richiesta e la verifica in corso
      closeAiKeyModal(null);
      if (isInputFocused) document.activeElement.blur();
      return;
    }

    if (isInputFocused) return;

    if (e.key === '/') {
      e.preventDefault();
      document.getElementById('globalSearch').focus();
    } else if (e.key === '1') {
      document.querySelector('[data-timeframe="1D"]')?.click();
    } else if (e.key === '2') {
      document.querySelector('[data-timeframe="1W"]')?.click();
    } else if (e.key === '3') {
      document.querySelector('[data-timeframe="1M"]')?.click();
    } else if (e.key === '4') {
      document.querySelector('[data-timeframe="3M"]')?.click();
    } else if (e.key === '5') {
      document.querySelector('[data-timeframe="1Y"]')?.click();
    } else if (e.key.toLowerCase() === 'c') {
      if (AppState.chartType === 'candles') document.getElementById('btnToggleLine')?.click();
      else document.getElementById('btnToggleCandles')?.click();
    } else if (e.key.toLowerCase() === 'r') {
      document.getElementById('btnToggleRsi')?.click();
    } else if (e.key.toLowerCase() === 'm') {
      document.getElementById('btnToggleMacd')?.click();
    } else if (e.key.toLowerCase() === 'f') {
      document.getElementById('favoriteToggleBtn')?.click();
    } else if (e.key === '?') {
      document.getElementById('shortcutsBtn')?.click();
    }
  });
}

let helpGuideParsedData = null;

const HELP_SECTION_ICONS = ['📋', '📈', '🛡️', '💼'];

function formatHelpInlineMarkdown(text) {
  return escapePortfolioHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function renderSimpleHelpMarkdown(mdText) {
  const lines = String(mdText || '').replace(/\r/g, '').split('\n');
  const html = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { html.push('</ul>'); inUl = false; }
    if (inOl) { html.push('</ol>'); inOl = false; }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    if (trimmed === '---') {
      closeLists();
      html.push('<hr>');
      continue;
    }
    if (trimmed.startsWith('# ')) {
      closeLists();
      html.push(`<h1>${formatHelpInlineMarkdown(trimmed.slice(2))}</h1>`);
      continue;
    }
    if (trimmed.startsWith('## ')) {
      closeLists();
      html.push(`<h2>${formatHelpInlineMarkdown(trimmed.slice(3))}</h2>`);
      continue;
    }
    if (trimmed.startsWith('### ')) {
      closeLists();
      html.push(`<h3>${formatHelpInlineMarkdown(trimmed.slice(4))}</h3>`);
      continue;
    }
    if (/^\d+\.\s+/.test(trimmed)) {
      if (inUl) { html.push('</ul>'); inUl = false; }
      if (!inOl) { html.push('<ol>'); inOl = true; }
      html.push(`<li>${formatHelpInlineMarkdown(trimmed.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      if (inOl) { html.push('</ol>'); inOl = false; }
      if (!inUl) { html.push('<ul>'); inUl = true; }
      html.push(`<li>${formatHelpInlineMarkdown(trimmed.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }
    closeLists();
    html.push(`<p>${formatHelpInlineMarkdown(trimmed)}</p>`);
  }
  closeLists();
  return html.join('');
}

function parseHelpGuideMarkdown(mdText) {
  const lines = String(mdText || '').replace(/\r/g, '').split('\n');
  const introLines = [];
  const sections = [];
  let current = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      if (current) sections.push(current);
      current = {
        title: trimmed.slice(3).trim(),
        summary: '',
        bodyLines: []
      };
      continue;
    }
    if (!current) {
      if (trimmed && !trimmed.startsWith('# ') && trimmed !== '---') {
        introLines.push(trimmed);
      }
      continue;
    }
    if (trimmed === '---') continue;
    if (!current.summary && trimmed && !trimmed.startsWith('#')) {
      current.summary = trimmed;
    }
    current.bodyLines.push(line);
  }
  if (current) sections.push(current);

  return {
    intro: introLines.join(' '),
    sections
  };
}

function renderHelpGuideIndexPage() {
  const body = document.getElementById('helpGuideContent');
  if (!body || !helpGuideParsedData) return;

  const { intro, sections } = helpGuideParsedData;
  body.innerHTML = `
    ${intro ? `<p class="help-guide-intro">${formatHelpInlineMarkdown(intro)}</p>` : ''}
    <div class="help-index-list">
      ${sections.map((sec, idx) => `
        <button type="button" class="help-index-row" data-help-index="${idx}">
          <span class="help-index-icon">${HELP_SECTION_ICONS[idx] || '📘'}</span>
          <span class="help-index-text">
            <div class="help-index-title">${escapePortfolioHtml(sec.title)}</div>
            <div class="help-index-summary">${escapePortfolioHtml(sec.summary)}</div>
          </span>
          <span class="help-index-arrow">›</span>
        </button>
      `).join('')}
    </div>
  `;
  body.scrollTop = 0;

  body.querySelectorAll('.help-index-row[data-help-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-help-index'));
      if (!isNaN(idx)) renderHelpGuideDetailPage(idx);
    });
  });
}

function renderHelpGuideDetailPage(index) {
  const body = document.getElementById('helpGuideContent');
  if (!body || !helpGuideParsedData) return;
  const sections = helpGuideParsedData.sections || [];
  const sec = sections[index];
  if (!sec) {
    renderHelpGuideIndexPage();
    return;
  }

  const icon = HELP_SECTION_ICONS[index] || '📘';
  const detailMd = `## ${icon} ${sec.title}\n\n${sec.bodyLines.join('\n')}`;

  body.innerHTML = `
    <div class="help-detail-topbar">
      <button type="button" class="help-back-btn" id="helpGuideBackBtn">← Torna alle Istruzioni</button>
      <div class="help-detail-nav">
        <button type="button" class="help-nav-mini-btn" id="helpGuidePrevBtn" ${index <= 0 ? 'disabled' : ''}>‹ Prec</button>
        <button type="button" class="help-nav-mini-btn" id="helpGuideNextBtn" ${index >= sections.length - 1 ? 'disabled' : ''}>Succ ›</button>
      </div>
    </div>
    <div class="help-detail-content">
      ${renderSimpleHelpMarkdown(detailMd)}
    </div>
  `;
  body.scrollTop = 0;

  document.getElementById('helpGuideBackBtn')?.addEventListener('click', () => renderHelpGuideIndexPage());
  document.getElementById('helpGuidePrevBtn')?.addEventListener('click', () => {
    if (index > 0) renderHelpGuideDetailPage(index - 1);
  });
  document.getElementById('helpGuideNextBtn')?.addEventListener('click', () => {
    if (index < sections.length - 1) renderHelpGuideDetailPage(index + 1);
  });
}

const HELP_GUIDE_FULL_MD = `# Guida Completa a MarketPulse Pro

Seleziona una delle **4 aree principali** qui sotto per aprire la pagina di dettaglio con la spiegazione completa di tutte le funzionalità e delle procedure d'uso.

---

## 1. Watchlist & Ricerca Asset
Monitora Azioni, ETF, Obbligazioni, Crypto e Certificati, filtra per categoria, gestisci i Preferiti e aggiungi nuovi titoli per nome, ticker o ISIN.

### Cosa Mostra la Watchlist
La **Watchlist** è l'elenco principale degli strumenti monitorati (colonna di sinistra su Desktop, primo tab **Watchlist** su Mobile). Per ciascun titolo puoi vedere a colpo d'occhio:
- **Simbolo (Ticker)**, **nome completo** dello strumento e **badge di categoria** (*Azione*, *ETF*, *Obbligazione*, *Crypto*, *Certificato*).
- **Prezzo aggiornato** nella valuta selezionata e **variazione percentuale** rispetto alla chiusura precedente (verde se positiva, rossa se negativa).
- **Icona stella (\`★\`)** per aggiungere o rimuovere rapidamente il titolo dai *Preferiti*.
- **Pulsante \`+\`** per inserire o aggiornare velocemente la posizione nel portafoglio attivo.

### Come Filtrare e Selezionare gli Asset
1. Usa la barra dei filtri in alto (**Portafoglio**, **Azioni**, **ETF**, **Obbligazioni**, **Crypto**, **Certificati**, **Preferiti ⭐**) per mostrare solo la categoria desiderata; sugli schermi stretti puoi scorrere i filtri con le frecce laterali.
2. Clicca su qualsiasi riga della watchlist per **selezionare l'asset**: tutte le altre sezioni (*Analisi Asset*, *Grafico*, *Valutazione IA* e *Rischio*) si aggiorneranno istantaneamente su quel titolo.
3. Su Desktop puoi usare il tasto **\`F\`** per aggiungere o rimuovere l'asset selezionato dai Preferiti.

### I Migliori 10 del Giorno
Aprendo le schede **Azioni**, **ETF**, **Obbligazioni** o **Crypto**, in cima alla lista trovi il riquadro **🏆 Migliori 10**: i dieci strumenti della categoria più interessanti da acquistare in questo momento, sopra ai titoli della tua watchlist.
- **Da dove vengono**: ogni notte un calcolo automatico analizza **oltre mille strumenti** liquidi e acquistabili da un risparmiatore italiano (le azioni dell'S&P 500, le principali azioni dell'area euro e della Svizzera, gli ETF e gli ETF obbligazionari UCITS più scambiati su Xetra, le crypto principali) e li ordina con un **punteggio d'acquisto da 0 a 100**. Il punteggio premia il rendimento corretto per il rischio (Sortino), il rendimento a 1 anno e il trend sopra la media a 200 sedute, e penalizza volatilità e ribasso massimo. È lo stesso punteggio del profilo *Bilanciato* della proposta di portafoglio. Sono esclusi i titoli con meno di un anno di storico e, tra gli ETF, i prodotti a leva; se più ETF seguono in pratica lo stesso indice compare solo il migliore. In fondo al riquadro leggi quanti strumenti sono stati analizzati.
- **Cosa vedi in ogni riga**: posizione in classifica, simbolo e nome, **rendimento a 1 anno**, volatilità annua, direzione del trend (\`trend ↑\` o \`trend ↓\`) e punteggio.
- **Aggiornamento una volta al giorno**: la classifica si calcola nella notte, a mercati chiusi, e l'app la scarica già pronta: è la stessa su tutti i dispositivi e resta ferma fino alla notte dopo. In alto a destra del riquadro trovi la data; finché il nuovo calcolo non è pronto vedi quella del giorno prima, e l'app ricontrolla ogni 30 minuti.
- **Se la classifica della notte non è disponibile** (o è troppo vecchia), l'app la calcola da sola su un elenco più piccolo, di circa 90 strumenti: serve qualche decina di secondi, e la nota in fondo al riquadro dice *su questo dispositivo*.
- **Aprire un titolo**: tocca una riga per aggiungerlo alla watchlist e aprirne subito grafico e analisi. Il segno \`✓\` indica che è già nella tua watchlist, il \`+\` che verrà aggiunto; il \`!\` segnala che nella watchlist c'è già un altro strumento con lo stesso simbolo (per esempio un'azione con il ticker di una crypto), e la riga non si può aprire. Gli ETF obbligazionari aggiunti compaiono nella scheda **ETF**.
- **Ridurre il riquadro**: tocca l'intestazione **🏆 Migliori 10** per chiuderlo o riaprirlo; la scelta viene ricordata. Durante una ricerca il riquadro è nascosto.
- La classifica non viene sincronizzata nel Cloud, non dipende dai tuoi dati o dal tuo portafoglio, e non è un consiglio d'investimento.

### Ricerca Rapida e Aggiunta di Nuovi Titoli (\`+ Aggiungi\`)
- **Ricerca immediata**: usa la casella in alto (oppure premi **\`/\`** da tastiera) e digita parte del **nome** (es. *Ferrari*, *Apple*, *Nvidia*), il **Ticker** (es. *NVDA*, *VWCE.DE*) oppure il codice **ISIN** per filtrare o trovare subito un titolo.
- **Aggiungere un nuovo strumento con \`+ Aggiungi\`**:
  1. Premi il pulsante **\`+ Aggiungi\`** nella barra della watchlist.
  2. Digita il **nome dell'azienda/ETF**, il **Ticker** oppure il codice **ISIN** e avvia la ricerca.
  3. Scegli lo strumento corretto dall'elenco dei risultati: l'app importa automaticamente nome, simbolo, borsa e categoria.
  4. Se stai inserendo un **Certificato** (o uno strumento non presente nelle ricerche standard), puoi compilare manualmente i campi dedicati (ISIN, emittente, sottostante, barriera, cedola e scadenza).
- I titoli aggiunti vengono salvati automaticamente nel tuo profilo locale (e sincronizzati nel Cloud se hai effettuato l'accesso).

---

## 2. Analisi Asset, Grafici & Valutazione IA
Analizza il grafico interattivo, attiva gli indicatori tecnici (EMA, Bollinger, RSI, MACD) e consulta la Valutazione IA completa di livelli operativi.

### Intestazione e Barra Controlli dell'Asset
Nella parte alta della sezione **Analisi Asset** trovi sempre il nome e il ticker del titolo selezionato, il prezzo corrente, la variazione giornaliera e il pulsante **Preferiti (\`★\`)**. Da qui puoi controllare l'intero grafico tecnico.

### Grafico Interattivo, Timeframe e Crosshair
1. **Tipo di Grafico**: alterna tra **Candele giapponesi** (che mostrano apertura, massimo, minimo e chiusura di ogni barra) e **Grafico a Linea / Area** (pulsante dedicato o tasto **\`C\`**).
2. **Timeframe**: scegli l'intervallo temporale tra **\`1G\`** (intraday), **\`1S\`** (1 settimana), **\`1M\`** (1 mese), **\`3M\`** (3 mesi) e **\`1A\`** (1 anno) — da tastiera puoi usare i tasti **\`1\` – \`5\`**.
3. **Crosshair Interattivo**: sposta il mouse sul grafico (o scorri con il dito su Mobile) per leggere i valori precisi di **Open, High, Low, Close, Volume** e il valore puntuale degli indicatori alla data selezionata.

### Indicatori Tecnici Integrati (Come Attivarli e Leggerli)
- **EMA 20 & EMA 50**: medie mobili esponenziali a 20 e 50 periodi. Quando la EMA 20 incrocia al rialzo la EMA 50 (*Golden Cross*) segnala forza del trend; quando i prezzi restano sopra le medie, il trend di fondo è positivo.
- **Bande di Bollinger (20, 2)**: mostrano la fascia dinamica di volatilità attorno alla media a 20 periodi. Bande molto strette indicano bassa volatilità in attesa di un movimento direzionale; il tocco della banda superiore o inferiore segnala possibili eccessi di breve periodo.
- **RSI (14)** (attivabile/disattivabile anche con **\`R\`**): oscillatore da \`0\` a \`100\`. Valori sotto **\`30\`** indicano area di *ipervenduto* (possibile rimbalzo), valori sopra **\`70\`** indicano *ipercomprato* (possibile pausa o ritracciamento).
- **MACD (12, 26, 9)** (attivabile/disattivabile anche con **\`M\`**): mostra la linea MACD, la linea Signal e l'istogramma. L'incrocio della MACD sopra la Signal con istogramma crescente conferma momentum rialzista.

### Come Usare la Valutazione IA
La scheda **Valutazione IA: Conviene Investire?** elabora in tempo reale i dati tecnici e fondamentali disponibili sull'asset selezionato:
- **Grado di Fiducia (\`0–100\`) e Barra Visiva**: sintetizza la coerenza complessiva del quadro tecnico.
- **Badge Verdetto e Livello di Rischio**: riassume l'orientamento (*es. Acquisto, Accumulo Graduale, Neutro, Cautela*) e la fascia di volatilità (*Basso, Moderato, Alto*).
- **Riepilogo Operativo**: spiega in linguaggio chiaro **perché può convenire**, **a cosa fare attenzione** e **cosa fare** in conclusione.
- **Livelli Operativi Suggeriti**: mostra i prezzi indicativi di **Ingresso**, **Stop Loss** e **Target** con il relativo rapporto Rischio/Rendimento. Lo **Stop Loss** tiene conto dell'escursione media giornaliera (ATR): se il supporto è troppo vicino al prezzo, lo stop viene allargato a 2 ATR (entro il 12%) per non uscire sul normale rumore di mercato. Il **Target** è limitato a 3 volte il rischio (R/R massimo \`1 : 3\`), così un massimo lontano non diventa un obiettivo irrealistico.
- **🔬 Metriche Avanzate** (calcolate sul dispositivo dai prezzi giornalieri, anche senza IA online; la sezione si apre e chiude cliccando sul titolo):
  - **Trend lungo (media 200 sedute)**: distanza % del prezzo dalla media a 200 sedute e stato *golden cross* / *death cross* (media 50 sopra o sotto la 200).
  - **Forza del trend (ADX 14)**: sopra **\`25\`** il trend è forte; **+DI / −DI** indicano se la spinta è rialzista o ribassista.
  - **Momentum 12-1 mesi**: rendimento da 12 mesi fa a 1 mese fa, escludendo l'ultimo mese più rumoroso.
  - **Volatilità annua** e **Escursione media (ATR 14)**: quanto oscilla il prezzo in un anno e in una singola seduta; il regime indica se la volatilità recente è in aumento.
  - **Ribasso massimo 1 anno** (*drawdown*) e distanza attuale dal massimo del periodo.
  - **Perdita giornaliera 1 su 20 (VaR 95%)** e **CVaR**: la perdita superata in una seduta negativa su 20 e la perdita media in quei giorni; se possiedi il titolo è stimata anche in euro sulla tua posizione.
  - **Sortino e Calmar**: rendimento dell'ultimo anno rapportato ai ribassi subiti (valori sopra **\`1\`** sono buoni).
  - **Sedute positive** e **Pressione volumi**: quota di chiusure in rialzo e di volumi scambiati nelle sedute in rialzo (accumulo) o in ribasso (distribuzione).
  - Il **Grado di Fiducia** combina analisi tecnica (25%), andamento della curva (25%), fondamentali (20%), trend di lungo periodo (15%) e rischio (15%); se lo storico non basta per una metrica, il suo peso viene ridistribuito.
- **✦ IA ONLINE (dopo l'accesso, con la tua chiave API)**: quando hai effettuato l'accesso al tuo account compare il pulsante **\`✦ IA ONLINE\`**, che aggiunge un commento sull'asset scritto da un modello di intelligenza artificiale esterno (comprare, mantenere o alleggerire, oppure solo l'andamento per i titoli quotati da meno di un mese). Si distingue dall'**IA LOCAL**, cioè le valutazioni calcolate sul dispositivo senza chiave.
  - Puoi scegliere il provider: **Gemini** (Google), **Claude** (Anthropic) o **ChatGPT** (OpenAI). La prima volta che premi il pulsante l'app ti chiede la **tua chiave API** del provider scelto, con le istruzioni per ottenerla:
    - **Gemini**: su **Google AI Studio** (\`aistudio.google.com/apikey\`) premi *Create API key*; c'è un livello gratuito, ma nei momenti di forte richiesta Google scarta per prime quelle richieste e l'IA online può non rispondere: per un servizio affidabile attiva la fatturazione (*Billing*) in AI Studio, con pagamento a consumo;
    - **Claude**: sulla **Claude Console** (\`platform.claude.com/settings/keys\`) premi *Create Key*; l'uso è a pagamento con credito aggiunto in *Billing* (l'account è diverso da quello di claude.ai);
    - **ChatGPT**: sulla pagina **API keys di OpenAI** (\`platform.openai.com/api-keys\`) premi *Create new secret key*; l'uso è a pagamento con credito prepagato (l'abbonamento ChatGPT Plus non include l'API).
  - La chiave viene verificata (senza costi) e salvata **solo su questo dispositivo**, legata al tuo account: non va nel cloud né nel backup, quindi su un altro dispositivo va inserita di nuovo. Puoi salvare una chiave per ogni provider.
  - Costi e limiti sono quelli del tuo account presso il provider. Se il provider è sovraccarico o non risponde entro 90 secondi, l'app si ferma, ti avvisa e resta l'analisi locale: riprova più tardi. Se il provider rifiuta la chiave, l'app la dimentica e te la richiede al tentativo successivo; puoi anche cambiare provider, cambiare o rimuovere la chiave dalle **Impostazioni**.
- **Collegamenti Rapidi**: sotto il grafico trovi i pulsanti rapidi per aprire lo stesso titolo su piattaforme esterne di analisi o broker.

---

## 3. Gestione del Rischio & Certificati
Calcola la dimensione esatta della posizione (Position Sizing), verifica il rapporto Rischio/Rendimento (R:R), compila la checklist pre-trade e analizza i Certificati.

### Riferimento Sempre Chiaro all'Asset Selezionato
La scheda **Rischio** lavora sempre sull'asset selezionato nella Watchlist (su Mobile il nome e il ticker dell'asset attivo sono mostrati in evidenza in cima alla scheda), così puoi pianificare l'operazione con i numeri reali dello strumento.

### Calcolatore di Position Sizing (Passo-Passo)
Serve a stabilire **quante quote comprare** senza mai rischiare più di una percentuale prefissata del tuo capitale:
1. **Capitale di Trading**: inserisci il capitale totale dedicato all'operatività, **sempre in euro** (es. \`10.000 €\`).
2. **Rischio Massimo (%)**: indica la % massima che accetti di perdere se l'operazione tocca lo Stop Loss (di norma tra **\`1%\`** e **\`2%\`**).
3. **Prezzo d'Ingresso (Entry)**: viene precompilato automaticamente con il prezzo attuale dell'asset, ma puoi modificarlo se vuoi entrare con un ordine limite.
4. **Stop Loss**: inserisci il livello di uscita protettiva; accanto al nome del campo viene mostrata automaticamente la **distanza percentuale** dall'ingresso. Deve essere **sotto** l'ingresso: il calcolatore serve solo per operazioni di acquisto.
5. **Take Profit (Target)**: inserisci l'obiettivo di prezzo per visualizzare il potenziale guadagno percentuale.
6. **Lettura dei Risultati**:
   - **Quantità / Quote da Acquistare**: numero esatto di azioni, quote ETF o token da comprare.
   - **Controvalore Operazione**: importo totale richiesto per aprire la posizione.
   - **Rischio Monetario Massimo**: perdita massima in euro che accetti se scatta lo Stop Loss. La quantità è arrotondata per difetto, quindi la perdita calcolata può essere un po' più bassa.
   - **Guadagno Potenziale**: profitto atteso al raggiungimento del Take Profit.
   - **Rapporto Rischio/Rendimento (\`R:R\`)**: confronta guadagno potenziale e rischio (es. \`1 : 2.50\`). Un rapporto pari o superiore a \`1 : 2\` indica un'operazione statisticamente equilibrata.
7. **Titoli in valuta estera**: ingresso, stop e target restano nella valuta del titolo, mentre quantità e risultati sono calcolati **in euro**. Una nota sotto i risultati mostra il cambio usato: quello euro/dollaro è aggiornato dal mercato (finché non arriva si usa un valore indicativo, segnalato nella nota), quelli di sterlina e franco svizzero sono sempre indicativi. Per le altre valute il cambio non è disponibile e il calcolatore lo segnala invece di dare una quantità sbagliata.
8. **Avvisi**: un riquadro giallo segnala se lo stop non è sotto l'ingresso, se il target non è sopra l'ingresso, se un campo è vuoto o a zero, se il rischio scelto non basta per una sola quota o se la posizione costa più del tuo capitale. In quest'ultimo caso indica anche quante quote puoi comprare al massimo e con quale rischio.

Se nella **Valutazione IA** premi **⚡ Applica al Calcolatore Rischio**, Ingresso, Stop Loss e Take Profit vengono sostituiti dai livelli suggeriti per quel titolo e restano validi **per tutta la sessione corrente**, anche se cambi titolo o ricarichi la pagina; una nota in cima al calcolatore lo segnala. Premi **Ripristina automatici** per tornare subito ai valori calcolati dall'app; alla successiva apertura dell'app tornano comunque i valori automatici.

### Checklist Disciplinare Pre-Trade & Note Operative
- **Checklist Pre-Trade**: spunta le verifiche essenziali prima di eseguire l'ordine (allineamento al trend, conferma volumi, presenza dello Stop Loss, rispetto del rischio massimo). L'app calcola un **Discipline Score** percentuale per evitare ingressi impulsivi.
- **Diario e Note Operative**: scrivi e salva appunti personalizzati per ogni singolo titolo (es. livelli chiave, date trimestrali, motivazione dell'ingresso). Le note restano associate all'asset.

### Sezione Analisi Certificati
Quando l'asset selezionato è un **Certificato** (oppure inserisci i parametri manualmente), puoi analizzare:
- **Distanza dalla Barriera (%)**: calcola il margine di sicurezza (*buffer*) tra il prezzo attuale del sottostante e il livello di barriera a scadenza.
- **Sottostante, Cedola e Scadenza**: verifica l'impatto della barriera sulla protezione del capitale e il rendimento cedolare annuo stimato rispetto al prezzo corrente.

---

## 4. Gestione Portafogli, Composizione & Impostazioni
Crea più portafogli, monitora P&L e pesi percentuali, verifica sovrapposizioni settoriali, simula nuovi acquisti e gestisci backup e sincronizzazione.

### Creare e Configurare Più Portafogli
1. Nel pannello **Portafoglio** puoi gestire più portafogli separati (es. *Core*, *Tattico*, *Dividendi*, *Crypto*).
2. Usa il pulsante **\`+ Nuovo\`** per creare un portafoglio, oppure l'icona di modifica/profilo per impostare:
   - **Composizione target** (*Misto, Azionario, ETF, Obbligazioni, Certificati, Crypto*).
   - **Orizzonte temporale** (*es. Breve, 6–12 mesi, >12 mesi*).
   - **Budget previsto (€)** da allocare.
   - **Profilo di rischio** (*Conservativo, Bilanciato, Aggressivo*).
3. Selezionando un portafoglio vedi nella parte inferiore l'elenco completo degli asset in esso contenuti; puoi anche **ordinare** le posizioni per rendimento (\`🏆 Migliori\`) o alfabeticamente (\`A-Z\`).
4. **Proposta automatica per un portafoglio vuoto**: apri il portafoglio e premi **\`📐 IA LOCAL\`** nel riquadro sotto il grafico. L'app analizza il mercato e propone 3 asset con la divisione del budget, calcolati sul dispositivo senza chiave API e senza costi:
   - **Universo analizzato** (non la tua Watchlist): una selezione di strumenti liquidi e acquistabili dall'Italia, cioè grandi azioni USA ed europee, ETF UCITS azionari e sull'oro, ETF obbligazionari UCITS (titoli di Stato, societari, monetario) e le crypto principali. I **certificati** non hanno una fonte di mercato pubblica: per loro si usano quelli della tua Watchlist;
   - per ogni strumento scarica l'ultimo anno di prezzi giornalieri e calcola volatilità, ribasso massimo, rendimento a 1 anno, indice di Sortino e posizione rispetto alla media a 200 sedute. I risultati restano validi 12 ore, poi vengono ricalcolati. Uno strumento non scaricato viene riprovato dopo 30 minuti; se le fonti rispondono lentamente, dopo 45 secondi la proposta usa gli strumenti già pronti;
   - pesa queste misure secondo il **Profilo di rischio**: *Conservativo* privilegia bassa volatilità e ribassi contenuti, *Bilanciato* il rapporto tra rendimento e rischio, *Aggressivo* rendimento e trend. Con orizzonte di 3 o 6 mesi penalizza gli asset molto volatili;
   - forma un **pool con i migliori 5 per categoria**, mostrato nel riquadro con il rendimento a 1 anno. Le categorie dipendono dalla **Composizione target**: una sola se scegli *Azionario, ETF, Obbligazioni, Certificati* o *Crypto*; in *Misto* obbligazioni, ETF e azioni (*Conservativo*), più le crypto (*Bilanciato*), oppure ETF, azioni e crypto (*Aggressivo*);
   - dal pool sceglie i 3 asset. Il primo è il **nucleo**: in *Misto* un ETF obbligazionario (*Conservativo*), un ETF azionario (*Bilanciato*) o il migliore in assoluto (*Aggressivo*). Gli altri due vengono, se possibile, da categorie o comparti diversi, purché il loro punteggio non sia molto più basso. Le quote sono 50/30/20 (*Conservativo*), 60/25/15 (*Bilanciato*) o 40/35/25 (*Aggressivo*), con l'importo in € calcolato sul budget;
   - premi **\`+\`** su una scheda per aggiungere l'asset alla Watchlist (se non c'è già; gli ETF obbligazionari entrano come ETF) e aprire subito l'inserimento nel portafoglio, oppure **\`📐 Ricalcola\`** dopo aver cambiato il profilo.

### Aggiungere, Modificare o Rimuovere Posizioni
- Clicca sul pulsante **\`+\`** su qualsiasi titolo nella Watchlist (o nella scheda portafoglio).
- Inserisci il **Numero di Quote** possedute, il **Prezzo Medio di Carico (PMC)** (puoi premere *Usa prezzo attuale* per compilarlo in un clic) e, se necessario, personalizza il **Regime Fiscale Italia** (altrimenti impostato automaticamente).
- L'app calcola subito per ogni asset e per l'intero portafoglio: **Controvalore Lordo**, **Controvalore Netto (al netto delle tasse sulle plusvalenze in Italia: 12,5% Titoli di Stato/White List, 26% Azioni/ETF/Certificati, 33% Cripto-attività)**, **Capitale Investito**, **P&L (€ e %)** e **Peso %** sul totale. Premi **\`ⓘ\`** su ogni posizione per vedere il dettaglio fiscale completo.

### Valutazione IA Composizione & Simulatore "What-If"
- **1. Sovrapposizioni**: analizza automaticamente se stai accumulando esposizione sugli stessi titoli o indici tra azioni singole, ETF e certificati.
- **2. Bilanciamento per Comparto**: mostra le percentuali di esposizione per settore/asset class e segnala eventuali squilibri eccessivi.
- **✦ IA ONLINE** (dopo l'accesso, con la tua chiave API del provider scelto, come per l'analisi dell'asset): approfondisce sovrapposizioni e bilanciamento, dà un consiglio operativo e propone fino a 3 asset da aggiungere, scelti tra il pool di mercato della proposta automatica. Con un portafoglio vuoto propone come iniziare in base a composizione, orizzonte, budget e rischio.
- **Simulatore "What-If"**:
  1. Inserisci l'importo di **nuova liquidità (€)** da investire (o usa i pulsanti rapidi \`250€\`, \`500€\`, \`1.000€\`, \`2.500€\`).
  2. Seleziona dal menu a tendina un titolo candidato non ancora presente in portafoglio.
  3. Verifica in anteprima il **nuovo peso** del titolo principale e la **nuova distribuzione settoriale** prima di effettuare l'acquisto reale.

### Impostazioni, Backup, Cloud & Installazione App
- **Impostazioni (icona ingranaggio)**: scegli la **Valuta Base** (\`EUR €\` / \`USD $\`), la **Frequenza di aggiornamento automatico** (\`5s\`, \`15s\`, \`60s\`) e usa **Esporta / Importa Dati** per creare o ripristinare un backup completo in locale. Dopo l'accesso trovi anche la sezione **IA ONLINE: provider e chiave API**: scegli il provider usato dal pulsante \`✦ IA ONLINE\` (Gemini, Claude o ChatGPT), leggi come ottenere la sua chiave e inseriscila, cambiala o rimuovila da questo dispositivo.
- **Account (icona profilo)**: effettua l'accesso per sincronizzare automaticamente portafogli, watchlist, note e impostazioni tra Desktop e Mobile, oppure forza il salvataggio manuale con **Sincronizza Adesso**.
- **Larghezza delle colonne (Desktop)**: trascina con il mouse il bordo tra la *Watchlist* e il grafico, o tra il grafico e il pannello degli strumenti, per allargare o stringere le colonne laterali; la colonna centrale prende lo spazio che resta. Puoi anche selezionare il bordo con \`Tab\` e usare le frecce \`←\` \`→\` (con \`Maiusc\` per passi più grandi). Un doppio clic sul bordo ripristina la larghezza predefinita. Le larghezze restano solo su questo dispositivo.
- **Installa App**: usa il pulsante **Installa App** nella barra superiore (o l'opzione del browser) per installare MarketPulse Pro come applicazione autonoma su PC, Mac, Chromebook, iOS e Android.`;

async function openHelpGuideModal() {
  const modal = document.getElementById('modalHelpGuide');
  const body = document.getElementById('helpGuideContent');
  if (!modal || !body) return;
  modal.classList.add('open');

  if (helpGuideParsedData && helpGuideParsedData.sections.length > 0) {
    renderHelpGuideIndexPage();
    return;
  }

  let md = HELP_GUIDE_FULL_MD;
  try {
    const res = await fetch('./ISTRUZIONI.md', { cache: 'no-store' });
    if (res.ok) {
      const fetched = await res.text();
      if (fetched && !fetched.trim().startsWith('<') && fetched.includes('## 1.')) {
        md = fetched;
      }
    }
  } catch (err) {
    // Fallback automatico al contenuto completo integrato
  }

  helpGuideParsedData = parseHelpGuideMarkdown(md);
  if (helpGuideParsedData.sections.length > 0) {
    renderHelpGuideIndexPage();
  } else {
    body.innerHTML = renderSimpleHelpMarkdown(md);
  }
}

// --- PWA Installation & Service Worker (Zero-Cache Mode) ---
function setupPWA() {
  // Purge any residual CacheStorage immediately on startup to keep device zero-cache
  if ('caches' in window) {
    caches.keys().then(keys => {
      keys.forEach(k => {
        console.log('[MarketPulse] Purging residual cache from window:', k);
        caches.delete(k);
      });
    }).catch(() => {});
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js?v=26').then(reg => {
      console.log('[MarketPulse PWA] Zero-cache service worker active:', reg.scope);
      reg.update().catch(() => {});
      if (reg.waiting) {
        reg.waiting.postMessage('SKIP_WAITING');
      }
    }).catch(err => {
      console.log('[MarketPulse PWA] Service worker registration failed:', err);
    });
  }

  // ChromeOS install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    AppState.deferredPrompt = e;
    const installBtn = document.getElementById('installBtn');
    if (installBtn) {
      installBtn.style.display = 'inline-flex';
      installBtn.addEventListener('click', async () => {
        if (AppState.deferredPrompt) {
          AppState.deferredPrompt.prompt();
          const { outcome } = await AppState.deferredPrompt.userChoice;
          console.log('[PWA] User choice:', outcome);
          AppState.deferredPrompt = null;
          installBtn.style.display = 'none';
        }
      });
    }
  });
}

// --- Utility Functions ---
function debounce(fn, ms) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}
