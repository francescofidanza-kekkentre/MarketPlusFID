# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

MarketPulse Pro: a no-build, vanilla-JS PWA for tracking stocks, ETFs, bonds, certificates and crypto, with charting, position sizing, multi-portfolio P&L (Italian tax regimes) and "IA ONLINE" analysis (Gemini, Claude or ChatGPT with each user's own API key). The UI, comments, logs and docs are in **Italian**. Keep new user-facing strings in Italian.

There is no package.json or bundler. Files are served as they are. `tools/check.py` runs every automated check, including the tests in `tools/tests/`.

## Workspace rules (from GEMINI.md)

1. **Bump the cache-busting versions with every change.** When you edit `style.css`, `app.js`, `firebase-sync.js` or `firebase-config.js`, update the `?v=NN` query string that loads it:
   - in `index.html` for `app.js` and `style.css`
   - in `app.js` for `firebase-sync.js`
   - in `firebase-sync.js` for `firebase-config.js`

   `firebase.json` sets `max-age=604800` on `.js` and `.css` files, so clients keep old copies until the URL changes.
2. **Run `python3 tools/check.py` after every code change**, and fix anything it reports before you finish. It checks:
   - the syntax of every file (JS with `node --check`, Python, JSON, CSS braces, HTML tags)
   - that every file changed since HEAD has a new `?v=` version
   - that the guide copy embedded in `app.js` matches `ISTRUZIONI.md`
   - that everything synced to Firestore is allowed by `firestore.rules`
   - that `tools/rankings.mjs` can still read the scoring code from `app.js`, and that the instrument list is valid
   - that the automated tests in `tools/tests/` pass
3. **Deploy only when the user asks for it in chat.** Never deploy on your own initiative. The user always commits and pushes themselves: never push. **A push to `main` publishes the test site** (see Deployment).
   - Stable site, Firebase Hosting: https://marketpulsepro-682ff.web.app/
   - Test site, GitHub Pages: https://francescofidanza-kekkentre.github.io/MarketPlusFID/
4. **Never start background scripts or watchers**, for example to monitor Git or `origin/main`.

## Commands

- **Consistency and syntax checks:** `python3 tools/check.py`. It exits with code 1 on failure and needs `node` on the PATH.
- **Automated tests only:** `node --test tools/tests/*.test.mjs` (Node 24 or later, standard library only, no network). `tools/check.py` runs them too. They cover the online-AI errors, timeouts and retries (`ia-online.test.mjs`), and the Italian number formats, keyboard shortcuts and manifest icons (`interfaccia.test.mjs`). They load the real code from `app.js` and `firebase-sync.js`: if you rename a function they use, update the test. Layout is not covered: check it in a browser.
- **Run locally (with the API proxy):** `python3 server.py`. It uses only the standard library and binds the first free port among 8080, 8000, 5000, 3000. At startup it refreshes every cached history.
- **Refresh the history cache only:** `python3 server.py --sync` (or `--update`)
- **Deploy to Firebase Hosting (only on request):** `gh workflow run firebase-deploy.yml`. It always publishes the pushed `main` branch, whichever branch it is started from. This is also the default VS Code build task.
- **Do not deploy Hosting from the local folder** with `firebase-tools deploy --only hosting`: it would publish uncommitted files and skip the workflow's checks.
- **Deploy Firestore rules (only on request):** `npx --yes firebase-tools deploy --only firestore:rules --project marketpulsepro-682ff`

## Architecture

**Frontend files** (all at the repo root, which is also the hosting `public` dir):
- `index.html`: all markup and modals.
- `app.js`: about 10k lines, one classic (non-module) script. It holds all logic: the global `AppState` object, `DEFAULT_ASSETS`, rendering, the canvas chart engine (main, RSI, MACD), indicators, the risk calculator, portfolios and the help guide.
- `style.css`
- `firebase-sync.js`: an ES module loaded lazily from `app.js` via `import('./firebase-sync.js?v=NN')`. It loads the Firebase SDK v11.9.1 from the gstatic CDN with dynamic imports and handles Auth, Firestore sync of the `/users/{uid}` doc, App Check (reCAPTCHA Enterprise), and the online-AI structured-JSON calls (`analyzePortfolioWithAi`, `analyzeAssetWithAi`, `verifyAiApiKey`).

**The "IA ONLINE" analysis uses each user's own API key, never the owner's project.** Users pick the provider: Gemini, Claude or ChatGPT. The calls go straight from the browser to the provider's REST API with the user's key, and all three return structured JSON from one JSON Schema (converted to Gemini's OpenAPI subset by `toGeminiSchema`):
  - Gemini: `generativelanguage.googleapis.com`, `gemini-3.8-flash`, key in `x-goog-api-key`.
  - Claude: `api.anthropic.com/v1/messages`, `claude-opus-5-5`, `anthropic-version: 2026-10-21`, `anthropic-dangerous-direct-browser-access: true`, structured output via `output_config.format`, server-side refusal fallback (`fallbacks: "default"` with the `server-side-fallback-2026-07-01` beta). No `temperature` (rejected on this API version).
  - ChatGPT: `api.openai.com/v1/chat/completions` with `response_format` `json_schema` `strict`. The model is chosen when the key is verified, from the key's `GET /v1/models` list (`pickOpenAiModel`), and stored with the key.
- Do not bring back Firebase AI Logic (`firebase-ai.js`, `getGenerativeModel`, `GoogleAIBackend`): it bills the owner's Firebase project, and the deploy workflow refuses to publish if it finds it.
- The `✦ IA ONLINE` buttons appear only after sign-in (`isOnlineAiAvailable()` in `app.js`). The first press opens `#modalAiKey` (provider menu, how-to text, key field), which verifies the key for free (`verifyAiApiKey`) and saves it. The settings modal has the same form (`#settingsAiRow`), where the menu also sets the active provider. The local, keyless analyses are labeled "IA LOCAL".
- Keys are stored only on the device, in localStorage under `mp_ai_api_keys` as `{ uid: { provider, keys: { provider: key }, models: { provider: model } } }`. They are never synced to Firestore and never included in the backup export. A key the provider rejects (`INVALID_KEY`) is deleted, so the app asks again.
- `firebase-config.js`: the default web config. A config saved in localStorage under `marketpulse_firebase_config` overrides it.

**Cache busting** is manual (see workspace rule 1). `sw.js` is a deliberate "zero-cache" pass-through service worker: it purges CacheStorage and fetches with `no-store`. Don't add asset caching to it.

**Market-data fetching uses layered fallbacks.** The same frontend runs both with and without `server.py`:
1. First it tries the local `server.py` endpoints: `/api/history`, `/api/search`, `/api/openfigi` (ISIN lookup).
   - `isLocalApiAvailable()` probes `/api/status` once per session and caches the result in `AppState.localApiAvailable`. On Firebase Hosting or any other static server the probe fails, so the local endpoints are skipped.
   - A failure on a single request only falls through to the next source for that request. Don't let one per-request error disable the local server globally.
2. Then it falls back to public CORS proxies (`fetchUrlViaKeylessGateways`: allorigins, corsproxy.io) that wrap Yahoo Finance.
3. Crypto comes directly from the Binance REST API. Fear & Greed comes from alternative.me.

`server.py` proxies Yahoo v8 chart and search, with CNBC as a fallback, and keeps an incremental per-symbol bar store in `history_cache.json`. That file is not committed and is excluded from hosting. Responses are rebuilt in the Yahoo v8 chart JSON shape, so the frontend parses one format whatever the source.

**Persistence:** state lives in localStorage under `marketpulse_*` keys (`marketpulse_assets`, `marketpulse_portfolios`, `marketpulse_active_portfolio_id`, `marketpulse_portfolio`, `marketpulse_settings`, `marketpulse_portfolio_sort`, plus `mp_portfolio_rules`). `mp_market_pool_v1` caches the market-pool metrics of the portfolio proposal for 12 hours. `mp_top_picks_v2` holds the daily "Migliori 10" lists shown at the top of the Azioni/ETF/Obbligazioni/Crypto tabs (see "Nightly rankings"); `mp_top_picks_collapsed` remembers whether that box is collapsed. `mp_column_widths` holds the desktop widths of the left/right columns set by dragging the `.col-resizer` handles (CSS vars `--col-left`/`--col-right` on `.app-main`). All of these stay local and are not synced. When the user is signed in, `triggerCloudSync()` pushes the same state to Firestore (debounced), and remote snapshots are applied back while `isRemoteUpdateInProgress` is set.

**Nightly rankings ("Migliori 10"):** `.github/workflows/classifiche.yml` runs `tools/rankings.mjs` every night on GitHub Actions and force-pushes one file, `classifiche.json`, to the data-only branch `classifiche`. Both sites read it from `raw.githubusercontent.com` (`TOP_PICKS_REMOTE_URL`), so new rankings need no deploy.
- `refreshTopPicks()` downloads the file first. For any category that is missing, invalid or older than 40 hours it falls back to scoring the small on-device list `MARKET_UNIVERSE`. `parseRemoteTopPicks` validates the file strictly: if you change its format, change both sides and the `version` field.
- The script does not copy the scoring code: it extracts it from `app.js`, from the blocks between `// @ranking-shared-start/end` and `// @advanced-metrics-start/end`. Keep those markers, and keep the code inside them free of DOM and app state. `node tools/rankings.mjs --check` (run by `tools/check.py`) verifies this offline.
- The instruments are in `tools/market_universe.json` (Yahoo symbols, EUR/USD/CHF only), merged with `MARKET_UNIVERSE`. It is a static list: refresh it by hand now and then. Symbols with no data are skipped and listed in the Actions log.
- Prices come from Yahoo's `spark` endpoint (20 symbols per request) and `data-api.binance.vision`. Do not use CNBC for bulk requests: it blocks the IP address after a few dozen.
- GitHub can disable scheduled workflows after 60 days without repository activity. If that happens, re-enable the workflow in the Actions tab; meanwhile the app uses the on-device list.

**`firestore.rules` validates the schema strictly** with `hasOnly` key whitelists and type and size checks on the user doc, settings, positions, assets and notes. If you add a field to any data that syncs to the cloud, update the matching validator and the header comment, which documents the data model. Otherwise, once the rules are deployed, every cloud write will be rejected.
- `saveUserDataToCloud` replaces the whole `/users/{uid}` document with `setDoc`, so every field of the payload built by `buildCloudPayload` (plus `updatedAt`, added in `writeCloudPayload`) must be in the `isValidUserDoc` whitelist.
- To limit Firestore writes, `saveUserDataToCloud` skips a document identical to the last one saved, and writes changes that touch only asset quotes (`price`, `change`, `high`, `low`, `volume`, `fundamentals`) at most once a minute. Every other change is written within 500 ms, as before. The comparison ignores `lastDevice` and `updatedAt`. An `immediate` save (for example "Sincronizza Adesso" or a deletion) always writes and cancels any pending delayed write. A remote snapshot becomes the comparison baseline and drops any queued quote write, so it cannot overwrite the other device's changes.
- **Deployed rules differ from this file.** As of 2026-11-20 the project runs a permissive owner-only ruleset, not the strict `firestore.rules` in this repo. Deploy it only on request, and only after `tools/check.py` passes.

**In-app help (`ISTRUZIONI.md`):** this file is the user guide, and it doubles as the most complete functional spec of the app. `app.js` fetches it at runtime and renders it with a small custom Markdown renderer (`renderSimpleHelpMarkdown`). It is deployed on purpose and is not in the hosting ignore list.
- **Structure:** each of its four `## N.` sections becomes an index card and a detail page. The sections are: Watchlist & Ricerca; Analisi, Grafici & Valutazione IA; Rischio & Certificati; Portafogli & Impostazioni. Keep that heading structure.
- **Keep it in sync:** when you change user-facing behavior, update the guide too. That includes keyboard shortcuts (`/`, `1`–`5`, `C`, `R`, `M`, `F`, `?`, `Esc`), category filters, the portfolio fields, the Italian capital-gains rates (12.5% government bonds/white list, 26% stocks/ETFs/certificates, 33% crypto-assets), the what-if simulator and the settings.
- **Before changing behavior,** read the relevant section to see how the feature is meant to work.
- **Embedded copy:** `app.js` keeps a full copy of the guide in `HELP_GUIDE_FULL_MD`, used as an offline fallback (and the fetched file is used only if it contains `## 1.`). Whenever you edit `ISTRUZIONI.md`, update that copy too. `tools/check.py` fails if they differ.

**Hosting:** `firebase.json` serves the repo root and ignores dotfiles, `.github/`, `.vscode/`, service-account key files, `server.py`, `README.md`, `GEMINI.md`, `CLAUDE.md`, `tools/`, `firestore.rules` and the cache. Any new file at the root gets deployed unless you add it to `ignore`. The `**/.*` pattern does not cover files inside a dot-directory, so list such directories explicitly (as done for `.github/**` and `.vscode/**`).

## Deployment

There are two independent sites, published in two steps:
1. **GitHub Pages is the test site.** GitHub rebuilds it from the root of `main` on every push. It does not use the `firebase.json` ignore list or headers.
2. **Firebase Hosting is the stable site, open to other people.** `.github/workflows/firebase-deploy.yml` publishes it only when started by hand (GitHub > Actions > Deploy Firebase > Run workflow, or `gh workflow run firebase-deploy.yml`), and always from the `main` branch. Do not add a `push` trigger back.

**One branch:** `main` is the only code branch and both sites publish it. (`classifiche` holds only the nightly rankings file and is rewritten every night: never merge it or commit to it by hand.) The former `senza-gemini` branch (Gemini switched off) was retired when the online AI moved to per-user API keys. **To release:** test on GitHub Pages, then the user starts the workflow.

**Both sites share the same Firestore data.** Signing in on the test site changes the user's real portfolios, and different versions can overwrite each other's data. Recommend testing signed out or with a second account, and a backup export before risky changes. After a deploy, check that the site serves the new `?v=` versions.

**Rules for the workflow:**
- **Hosting only.** Do not add `firestore:rules` to `--only`: the rules in this repo are stricter than the deployed ones and are published by hand, on request.
- **Keep credentials out of the workspace.** The workspace is the folder that gets published, and the repo and its Actions logs are public. The key is written to `$RUNNER_TEMP`. Do not use `google-github-actions/auth` with its default settings: it writes `gha-creds-*.json` into the workspace, and on 2026-12-11 that put a private key online (since revoked).
- **Keep the private-key check** that runs before the deploy command, and the check that stops the deploy if Firebase AI Logic is back in the code.
- The `FIREBASE_SERVICE_ACCOUNT` secret holds the JSON key of the `hosting-deploy` service account, whose only role is `roles/firebasehosting.admin`. Do not give it broader roles.
