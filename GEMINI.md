# Regole di Workspace — MarketPulse Pro

## Cache-Busting e Deploy su Firebase Hosting

1. **Cache-busting prima del commit**: quando modifichi `style.css`, `app.js` o `firebase-sync.js`, aggiorna sempre la query string di versione (`?v=...`) in `index.html` e `app.js` (perché `firebase.json` imposta `max-age=604800` sui file `.js` e `.css`).
2. **Nessun monitoraggio o task in background**: non avviare mai script o watcher in background per monitorare Git o `origin/main`.
3. **Deploy su Firebase Hosting solo su richiesta esplicita**: esegui il deploy su Firebase Hosting (`https://marketpulsepro-682ff.web.app/`) **esclusivamente** quando è l'utente a chiederlo in chat, tramite:
   `gh workflow run firebase-deploy.yml`
   - **Pubblica sempre il branch `senza-gemini`**: è la versione pubblica, con Gemini disattivato (`GEMINI_ENABLED = false` in `app.js` e `firebase-sync.js`) per non consumare il credito del proprietario. Non usare `firebase-tools deploy` dalla cartella locale: da `main` rimetterebbe Gemini sul sito pubblico.
   - **Per pubblicare una novità**: prova su GitHub Pages, unisci `main` in `senza-gemini` (mai il contrario), tieni Gemini disattivato e usa numeri `?v=` più alti di quelli dei due branch.
   - **Prima la prova, poi il sito stabile**: un push su `main` aggiorna solo GitHub Pages (`https://francescofidanza-kekkentre.github.io/MarketPlusFID/`), usato come sito di prova. Firebase Hosting è il sito stabile e si pubblica solo a mano, dopo la prova. Commit e push li fa sempre l'utente.
   - **I due siti usano gli stessi dati Firestore**: le prove fatte con l'account principale modificano i portafogli veri.
   - **Regole Firestore escluse dal workflow**: non aggiungere `firestore:rules` al workflow; si pubblicano solo a mano e su richiesta.
   - **Nessuna chiave o credenziale nella cartella del progetto**: il suo contenuto viene pubblicato e il repository è pubblico. Nel workflow la chiave va scritta solo in `$RUNNER_TEMP`, e il controllo che blocca il deploy se trova una chiave privata non va rimosso.
4. **Controllo sintassi dopo ogni modifica al codice**: ogni volta che modifichi file del progetto, esegui sempre una verifica sintattica sui file coinvolti prima di concludere (es. `node --check` su `app.js`, `firebase-sync.js`, `firebase-config.js`, `sw.js`, `python3 -m py_compile server.py` per Python, verifica chiusura parentesi/tag su `style.css` e `index.html`).
