# Changelog

## v2.47.7 - 2026-12-10
### Description
Avoided a full reveal timeout when an image has already failed.

### Type
patch

### Notes
- Treat an already-completed failed image as settled rather than waiting for an event that has already fired.
- Updated versioned application and service worker URLs.

---

## v2.47.6 - 2026-12-10
### Description
Started saved visual assets earlier and removed synchronous cache writes from fetch responses.

### Type
patch

### Notes
- Begin loading saved tile images and the cached weather icon before application initialization.
- Return network responses without waiting for service worker cache writes.
- Keep code and service worker URLs versioned to avoid stale mixed releases.

---

## v2.47.5 - 2026-12-10
### Description
Prevented stale Cloudflare and service worker caches from mixing application versions.

### Type
patch

### Notes
- Version application stylesheet and script URLs and service worker registration.
- Precache the matching versioned application shell.
- Bypass previously cached service worker script URLs when installing this version.

---

## v2.47.4 - 2026-12-10
### Description
Coordinated the initial reveal of the background, tiles, and weather icon.

### Type
patch

### Notes
- Start loading the selected background early and reveal after visible images are ready.
- Load tile images eagerly and use cached weather or a local fallback icon.
- Limit the wait to one second if an asset cannot load.

---

## v2.47.3 - 2026-12-10
### Description
Reduced the transfer size of the selected built-in color background.

### Type
patch

### Notes
- Use the existing JPEG for the built-in color background in place of its much larger PNG.
- Interpret the previous saved PNG selection as the JPEG without changing custom backgrounds.

---

## v2.47.2 - 2026-12-10
### Description
Removed the forced blank-screen wait from startpage startup.

### Type
patch

### Notes
- Render the page immediately rather than waiting for every tile or a timeout.
- Start the crypto widget and service worker registration after initialization.
- Retain the locally hosted weather icons and cached weather improvements.

---

## v2.47.1 - 2026-12-10
### Description
Reduced startup blocking and the delay before the weather icon appears.

### Type
patch

### Notes
- Shortened the first-reveal safety timeout and stopped external font and icon scripts from blocking initialization.
- Host weather icons locally and show the last cached weather immediately while refreshing it.
- Refresh the service worker shell when installing the new cache version.

---

## v2.47.0 - 2026-12-10
### Description
Rebranded the site as LTF Startpage and improved its initial presentation and caching.

### Type
minor

### Notes
- Reveal the page together after the tiles and background are ready, with a bounded fallback.
- Reduce service worker installation requests and avoid automatic reloads.
- Restrict cache cleanup and interception to the application, preserving existing settings.
- Use host-relative internal links and correct Cloudflare cache headers.

---

## v2.46 - 2026-07-11
### Description
Fixed tile dragging being available outside edit mode.

### Type
minor

### Notes
- JS drawer.js: drag tracking now exits immediately when edit mode is disabled.
- JS drawer.js: added a safety guard in onItemDown() so tile reordering can only start in edit mode.
- Normal tile clicks and iframe navigation behavior remain unchanged.

---

## v2.45 - 2026-07-11
### Description
Fixed weather icon visibility, stale placeholders, iframe navigation, and cache refresh behavior.

### Type
minor

### Notes
- index.html: changed weather icon warming from preload to prefetch to avoid unused-preload console warnings.
- index.html and JS weather.js: attach weather icon load handlers before setting the icon URL and handle cached images immediately.
- index.html: delays custom background swaps until the selected image has loaded and decoded when possible.
- JS script.js: initializes the search placeholder from Resources/placeholders.js immediately.
- JS drawer.js: preserves `_top` navigation and adds a top-level navigation fallback for iframe-based new-tab extensions.
- JS drawer.js: avoids preventing default mouse behavior until a real tile drag starts.
- sw.js: uses versioned cache `ltf-v2.45` and precaches Resources/placeholders.js.

---

## v2.44 - 2026-07-11
### Description
Fixed Firefox new-tab iframe tile navigation without opening links in a new tab.

### Type
minor

### Notes
- JS drawer.js: tile anchors now target the top-level browsing context with `_top`.
- JS drawer.js: normal tile clicks now use the anchor's default navigation instead of JavaScript same-frame navigation.
- Prevents iframe-blocked sites from failing inside Firefox new-tab extensions while keeping navigation in the current tab.

---

## v2.43 - 2026-07-11
### Description
Improved first-load performance while preserving the instant complete-page render strategy.

### Type
minor

### Notes
- index.html: added an explicit Google Fonts stylesheet link and removed the duplicate CSS import path.
- index.html: deferred Iconify script parsing to reduce head blocking.
- CSS style.css: replaced broad transition rules with property-specific transitions.
- JS weather.js: keeps cached weather rendering immediate, then delays network refresh until after first paint.
- JS weather.js: throttles weather tooltip movement with requestAnimationFrame and transform updates.

---

## v2.42 - 2026-06-23
### Descrizione
Fixed placeholders loading - switched from JSON fetch to JS script tag.

### Tipo
minor

### Note
- Created Resources/placeholders.js with PLACEHOLDERS array
- JS script.js: uses global PLACEHOLDERS variable instead of fetch()
- index.html: added script tag for placeholders.js before script.js
- index_with_d3_crypto_chart.html: same script tag added
- Removed Resources/placeholders.json (not needed)
- Works with file:// protocol (no CORS issues)

---

## v2.41 - 2026-06-23
### Descrizione
Removed hardcoded Italian placeholders, now uses only JSON file.

### Tipo
minor

### Note
- JS script.js: removed fallback Italian placeholders array
- Array starts empty, populated only from placeholders.json
- Added check to prevent interval execution before JSON loads

---

## v2.40 - 2026-06-22
### Descrizione
Moved search bar placeholders to external JSON file loaded asynchronously.

### Tipo
minor

### Note
- Created Resources/placeholders.json with 21 new pop culture quotes
- JS script.js: fetch() loads placeholders.json async on page load
- Fallback to original Italian placeholders if fetch fails
- Easy to edit quotes without modifying JavaScript code

---

## v2.39 - 2026-06-22
### Descrizione
Fixed drawer tile left-click navigation to open links in same tab.

### Tipo
minor

### Note
- JS drawer.js: changed window.open() to window.location.href for normal navigation
- Tiles now open in same tab as expected (middle-click still opens in new tab)
- Fixes issue where left-click on tiles did nothing due to preventDefault() in mousedown handler

---

## v2.38 - 2026-06-22
### Descrizione
Fixed drawer tile left-click navigation to open links in new tabs.

### Tipo
minor

### Note
- JS drawer.js: added explicit navigation handler in click event for normal mode tiles
- Tiles now open in new tabs using window.open(url, '_blank')
- Fixes issue where left-click on tiles did nothing due to preventDefault() in mousedown handler
- Resolves Firefox security error for sites with X-Frame-Options restrictions
- Edit mode behavior unchanged (tiles don't navigate in edit mode)

---

## v2.37 - 2026-06-22
### Descrizione
Cached weather icon URL in localStorage for instant loading alongside temperature.

### Tipo
minor

### Note
- JS weather.js: saveWeatherCache() now stores iconPath alongside weather data
- JS weather.js: getCachedWeather() returns full cache entry (data + iconPath)
- JS weather.js: updateWeatherUI() accepts iconPath parameter
- JS weather.js: fetchWeatherData() calculates iconPath and passes it to both updateWeatherUI and saveWeatherCache
- index.html: inline script reads iconPath from cache and sets it immediately with temperature
- Weather icon now loads instantly from cache, no network delay
- Eliminates perceived delay between temperature and icon appearance

---

## v2.36 - 2026-06-22
### Descrizione
Added smooth fade-in transition for weather icon to eliminate abrupt appearance.

### Tipo
minor

### Note
- CSS weather.css: added opacity: 0 and transition: opacity 0.3s ease-in to .weather-icon
- CSS weather.css: added .weather-icon.loaded class with opacity: 1
- index.html: inline script now adds onload handler to set 'loaded' class when icon loads
- JS weather.js: updateWeatherUI() now adds onload handler to set 'loaded' class when icon loads
- Icon fades in smoothly over 0.3s instead of appearing abruptly
- Eliminates perceived delay between temperature text and icon appearance

---

## v2.35 - 2026-06-22
### Descrizione
Fixed weather icon layout shift and delayed loading.

### Tipo
minor

### Note
- CSS weather.css: added height: 72px, aspect-ratio: 1/1, object-fit: contain to .weather-icon
- Prevents layout shift when icon loads by reserving space immediately
- index.html: added preload links for 10 common weather icons (clear-day, clear-night, partly-cloudy-day/night, overcast-day/night, fog, rain, snow, thunderstorms)
- Icons are fetched early and cached by Service Worker
- Weather icon now appears immediately with temperature from cache

---

## v2.34 - 2026-06-21
### Descrizione
Removed debug statements from weather cache script.

### Tipo
minor

### Note
- Removed alert() and console.log() statements from weather cache population script
- Script now runs silently in production
- Weather widget still populates from cache on page load

---

## v2.33 - 2026-06-21
### Descrizione
Bumped Service Worker cache version to v2 to invalidate old cached pages.

### Tipo
minor

### Note
- Changed CACHE_NAME from 'ltf-v1' to 'ltf-v2' in sw.js
- Forces SW to delete old cache and re-cache all assets
- Fixes issue where normal refresh served old index.html without weather cache script
- Hard refresh was needed to bypass SW cache and load new page

---

## v2.32 - 2026-06-21
### Descrizione
Fixed weather widget cache population by moving script after widget HTML.

### Tipo
minor

### Note
- Moved weather cache population script from top of body to after weather widget HTML
- Script now runs after DOM elements exist, so querySelector finds the elements
- Weather widget now properly populates from cache on page load
- Eliminates layout shift and abrupt loading of weather data

---

## v2.31 - 2026-06-21
### Descrizione
Fixed weather widget loading abruptly by populating from cache in inline script.

### Tipo
minor

### Note
- Added weather data population to inline script in index.html
- Reads cached weather data from localStorage (ltf_weather_cache)
- Checks if cache is fresh (less than 10 minutes old)
- Populates weather icon, temperature, and all weather info elements immediately
- Weather widget now loads together with the rest of the page from cache
- Eliminates layout shift caused by delayed weather data loading

---

## v2.30 - 2026-06-21
### Descrizione
Moved Service Worker to root directory to fix GitHub Pages registration error.

### Tipo
minor

### Note
- Moved service_worker.js from JS/ to root as sw.js
- Updated all paths in sw.js from ../ to ./ (relative to root)
- Updated registration in index.html to point to ./sw.js
- Removed Service-Worker-Allowed header from _headers (no longer needed)
- Fixes "The operation is insecure" error on GitHub Pages

---

## v2.28 - 2026-06-21
### Descrizione
Fixed folder icon sizing to use font-size instead of width/height.

### Tipo
minor

### Note
- Changed .url-row-btn iconify-icon from width/height to font-size: 24px
- Iconify icons scale properly with font-size, not width/height properties

---

## v2.27 - 2026-06-21
### Descrizione
Increased folder icon size to 24px.

### Tipo
minor

### Note
- Increased .url-row-btn iconify-icon from 20×20px to 24×24px
- Icon remains centered due to flexbox alignment on parent button

---

## v2.26 - 2026-06-21
### Descrizione
Increased folder icon size inside the local image button.

### Tipo
minor

### Note
- Reverted .url-row-btn back to 42px width (removed 48px height)
- Added .url-row-btn iconify-icon rule to increase icon size to 20×20px

---

## v2.25 - 2026-06-21
### Descrizione
Fixed text cursor on input fields.

### Tipo
minor

### Note
- Added cursor: text to .modal-body input for proper text cursor on all input fields

---

## v2.24 - 2026-06-21
### Descrizione
Fixed color swatch and hex input alignment and sizing consistency.

### Tipo
minor

### Note
- Increased .color-swatch from 36×36px to 40×40px to match input computed height
- Set .color-hex to margin: 0 !important and height: 40px for exact alignment
- Eliminated flexbox misalignment caused by input margin-top: 4px
- Settings menu inputs now match modal inputs at 40px height for consistent swatch pairing

---

## v2.23 - 2026-06-21
### Descrizione
Aligned color swatch styling with hex input field.

### Tipo
minor

### Note
- Set .color-swatch to 36×36px with border-box for exact height match with input
- Updated border-radius to 8px and border to 1px solid #ddd
- Added background: #fafafa for consistent visual treatment
- Matched hover/focus states with input focus styling (border-color #007bff, blue glow)
- Aligned dark-mode swatch styles with dark input styles

---

## v2.22 - 2026-06-21
### Descrizione
Backup before color swatch styling alignment fix.

### Tipo
minor

### Note
- Snapshot of current state before CSS modifications

---

## v2.21 - 2026-06-21
### Descrizione
Fixed color swatch height to match hex input field.

### Tipo
minor

### Note
- Changed .color-swatch dimensions from 28×28px to 32×32px
- With 2px border, total height is now 36px matching the hex input field
- Proper vertical alignment between swatch and hex input

---

## v2.20 - 2026-06-21
### Descrizione
Cleaned up pickImageAsDataUrl() function signature.

### Tipo
minor

### Note
- Removed unused maxDim parameter from pickImageAsDataUrl()
- Simplified to pickImageAsDataUrl(inputEl, skipResize)
- Tiles: resizes to 512px max (default)
- Backgrounds: skipResize=true preserves original resolution

---

## v2.19 - 2026-06-21
### Descrizione
Background images now preserve original resolution when uploaded from local files.

### Tipo
minor

### Note
- Modified pickImageAsDataUrl() to accept skipResize parameter
- Background upload passes skipResize=true to maintain full resolution
- Tile upload still resizes to 512px max for performance

---

## v2.18 - 2026-06-21
### Descrizione
Fixed background image compression - now uses 1920px max dimension instead of 512px.

### Tipo
minor

### Note
- Modified pickImageAsDataUrl() to accept maxDim parameter
- Tile images: 512px max (small, fast loading)
- Background images: 1920px max (full screen quality)
- JPEG quality increased to 0.85 for better background quality

---

## v2.17 - 2026-06-21
### Descrizione
Fix button alignment and image compression for local image uploads.

### Tipo
minor

### Note
- CSS: Fixed folder button alignment - now stretches to match input height using flexbox stretch
- CSS: Adjusted margins and border-radius for consistent appearance
- JS: Added image compression before base64 conversion - resizes to max 512px and converts to JPEG 0.8 quality
- This prevents localStorage quota errors when uploading large images

---

## v2.16 - 2026-06-21
### Descrizione
Added folder/file-picker button next to URL input fields in tile and background modals for local image selection (base64).

### Tipo
minor

### Note
- drawer.js: Added pickImageAsDataUrl() helper function
- drawer.js: Tile modal — Logo URL field wrapped in url-row with folder button
- drawer.js: Background URL prompt — Image URL field wrapped in url-row with folder button
- style.css: Added .url-row and .url-row-btn styles with dark mode support

---

## v2.15 - 2026-06-21
### Descrizione
Spostato Service Worker nella cartella JS con nome service_worker.js.

### Tipo
minor

### Note
- sw.js → JS/service_worker.js: tutti i percorsi relativi aggiornati da ./ a ../
- index.html: registrazione SW aggiornata a ./JS/service_worker.js con scope: './'
- _headers: aggiunta regola Service-Worker-Allowed: / per JS/service_worker.js (necessario per controllare l'intero sito da sottocartella)
- Rimosso sw.js dalla root

---

## v2.14 - 2026-06-21
### Descrizione
Performance optimizations: event delegation, batch DOM updates, CSS containment.

### Tipo
minor

### Note
- JS/drawer.js: event delegation — rimosse tutte le listener per-tile da createItem() e createAddTile()
- JS/drawer.js: aggiunti listener delegati una tantum su #drawercontainer in renderDrawer()
- JS/drawer.js: onItemDown() ora usa e.target.closest('.item') invece di e.currentTarget
- JS/drawer.js: batch DOM updates — DocumentFragment in renderDrawer() invece di appendChild per ogni section
- CSS/style.css: aggiunto contain:layout style paint su section per isolare repaint durante lo scroll
- CSS/style.css: aggiunto contain:layout style su .drawergrid e .drawergridX3

---

## v2.13 - 2026-06-21
### Descrizione
Service Worker: cache app shell per caricamenti istantanei offline/slow network.

### Tipo
minor

### Note
- sw.js: creato Service Worker con cache-first per asset locali
- sw.js: network-first per CDN (font, icone, jsDelivr)
- sw.js: network-only per API (open-meteo, cryptocompare, cryptohopper)
- sw.js: install event pre-cache di tutti i file statici locali (HTML, CSS, JS, Resources)
- sw.js: activate event pulisce cache vecchie (ltf-v1)
- index.html: registrazione SW prima di </body>
- Backup v2.13

---

## v2.12 - 2026-06-21
### Descrizione
Rimozione conversione AVIF - mantenuti formati originali PNG/JPG.

### Tipo
minor

### Note
- Resources/Tiles/: rimossi tutti i file .avif convertiti
- JS/drawer.js: rimossa funzione getAvifSrc() e logica fallback AVIF
- JS/drawer.js: ripristinato caricamento diretto site.tile senza conversione
- _headers: rimossa regola cache per file .avif
- Motivo: le immagini AVIF presentavano differenze di colore rispetto agli originali

---

## v2.11 - 2026-06-21
### Descrizione
Ottimizzazioni performance: DNS prefetch, preload background, cache weather, conversione AVIF.

### Tipo
minor

### Note
- index.html: aggiunti dns-prefetch per api.open-meteo.com, geocoding-api.open-meteo.com, min-api.cryptocompare.com, static.cryptohopper.com
- index.html: script inline ora preloaded background image con new Image() per rendering più veloce
- JS/weather.js: implementato caching stale-while-revalidate con localStorage (chiave ltf_weather_cache, durata 10 minuti)
- JS/drawer.js: aggiunta funzione getAvifSrc() per conversione percorsi tile in AVIF con fallback automatico
- Resources/Tiles/: convertiti 28 immagini da JPG/PNG a AVIF (riduzione 56.7%, da 249KB a 108KB)
- _headers: aggiunta regola cache per file .avif

---

## v2.10 - 2026-06-21
### Descrizione
Fix FOUC (Flash of Unstyled Content): colori e dark mode applicati prima del rendering.

### Tipo
minor

### Note
- index.html: aggiunto script inline sincrono dopo <body> che legge localStorage e applica --element-color e dark-mode prima che il browser renderizzi il contenuto
- Risolve il flash di colore default su temperatura e toggle dark mode

---

## v2.9 - 2026-06-20
### Descrizione
Cache strategy: 1 anno per tutto, senza immutable (hard refresh funziona).

### Tipo
minor

### Note
- _headers: rimosso `immutable` da tutte le risorse
- _headers: HTML ora ha cache 1 anno (era 1 ora)
- Hard refresh (Ctrl+F5) funziona comunque per aggiornare file modificati

---

## v2.8 - 2026-06-20
### Descrizione
Ottimizzazione performance: preload risorse critiche e cache strategy.

### Tipo
minor

### Note
- index.html: aggiunti preconnect per CDN (Iconify, Google Fonts, jsDelivr/Meteocons)
- index.html: aggiunto preload per font Nunito
- Creato file _headers per GitHub Pages con cache strategy:
  - Risorse statiche (jpg, png, svg, css, js, woff, woff2): cache 1 anno, immutable
  - HTML: cache 1 ora per permettere aggiornamenti
- Creato summary.md con struttura del sito

---

## v2.7 - 2026-06-17
### Descrizione
Settings modal: margin-top aumentato a 20vh.

### Tipo
minor

### Note
- CSS style.css: .modal-box-settings margin-top da 10vh a 20vh
- Modal posizionato più in basso, più spazio sopra

---

## v2.6 - 2026-06-17
### Descrizione
Settings modal ancorato in alto: tab bar fissa, contenuto cresce verso il basso.

### Tipo
minor

### Note
- CSS style.css: .modal-box-settings { align-self: flex-start; margin-top: 10vh }
- Il modal settings non è più centrato verticalmente, ma ancorato al 10% dall'alto
- La tab bar rimane sempre nella stessa posizione indipendentemente dal contenuto
- Gli altri modal (tile edit, confirm) rimangono centrati

---

## v2.5 - 2026-06-17
### Descrizione
Menu: font-size e font-weight uniformati alla temperatura.

### Tipo
minor

### Note
- CSS style.css: .menu font-size da 20px a 1.5rem (come .temperature)
- CSS style.css: .menu font-weight: bold (come .temperature)

---

## v2.4 - 2026-06-17
### Descrizione
Hover menu: opacità invertita (sottile normale, pieno all'hover).

### Tipo
minor

### Note
- CSS style.css: .menu a { opacity: 0.6 } — testo leggermente sbiadito di default
- CSS style.css: .menu a:hover { opacity: 1 } — testo pieno all'hover
- Effetto più evidente rispetto al precedente (0.7 → 1 era troppo poco visibile)

---

## v2.3 - 2026-06-17
### Descrizione
Colore testo menu di navigazione personalizzabile come temperatura e toggle.

### Tipo
minor

### Note
- CSS style.css: .menu a usa color: var(--element-color) invece di nero
- CSS style.css: body.dark-mode .menu a { color: #ffffff } (come toggle-icon)
- CSS style.css: hover con opacity: 0.7 (universale, funziona con qualsiasi colore)
- CSS style.css: rimosso text-shadow nero dall'hover
- index.html: rimossa classe "dark" dal menu (non serve più filter invert)
- index.html: rimosso inline style text-shadow dal link NewTab

---

## v2.2 - 2026-06-17
### Descrizione
Fix menu di navigazione a scomparsa non visibile.

### Tipo
minor

### Note
- CSS style.css: .menu z-index cambiato da 1 a 2
- Risolve problema menu non raggiungibile con hover (coperto da .wrapper con stesso z-index)

---

## v2.1 - 2026-06-16
### Descrizione
Versione stabile con fix completo per background image preset e custom.

### Tipo
major

### Note
- Fix percorsi relativi per sfondi preset (../Resources/Backgrounds/...)
- Fix z-index per corretta visualizzazione sfondo dietro al contenuto
- Sfondi custom URL funzionano correttamente
- Sfondi preset dalla griglia funzionano correttamente

---

## v1.138 - 2026-06-16
### Descrizione
Fix background image: percorsi relativi corretti rispetto al CSS.

### Tipo
minor

### Note
- JS drawer.js riga 73: percorso default background corretto da Resources/ a ../Resources/ (relativo al CSS)
- JS drawer.js riga 940: percorso background built-in corretto da Resources/ a ../Resources/
- Risolve problema percorsi relativi risolti rispetto al file CSS invece che all'HTML

---

## v1.137 - 2026-06-16
### Descrizione
Fix background image: z-index body::after da -1 a 0.

### Tipo
minor

### Note
- CSS style.css: body::after z-index cambiato da -1 a 0 (sfondo non più dietro al body)
- Risolve problema sfondi preset non visibili (sfondo stava dietro al body bianco)

---

## v1.136 - 2026-06-16
### Descrizione
Fix background image: z-index wrapper per mostrare sfondo.

### Tipo
minor

### Note
- CSS style.css: .wrapper ora ha z-index: 1 (era assente, causando sovrapposizione allo sfondo)
- Risolve problema sfondi preset non visibili (wrapper copriva lo sfondo)

---

## v1.135 - 2026-06-16
### Descrizione
Fix background image: percorsi relativi senza slash iniziale.

### Tipo
minor

### Note
- JS drawer.js riga 73: percorso default background corretto da /Resources/ a Resources/ (senza slash iniziale)
- JS drawer.js riga 935: percorso anteprima default tile corretto da /Resources/ a Resources/
- JS drawer.js riga 940: percorso background built-in corretto da /Resources/ a Resources/
- Risolve problema percorsi assoluti che non funzionano da file locale (file://)

---

## v1.134 - 2026-06-16
### Descrizione
Fix background image: percorsi JavaScript corretti.

### Tipo
minor

### Note
- JS drawer.js riga 73: percorso default background corretto da ./Resources/ a Resources/ (relativo all'HTML)
- JS drawer.js riga 935: percorso anteprima default tile corretto da ./Resources/ a Resources/
- JS drawer.js riga 940: percorso background built-in corretto da ./Resources/ a Resources/
- CSS style.css: body::after z-index mantenuto a -1 (sfondo dietro al contenuto)
- CSS style.css: percorso default background corretto da ./Resources/ a ../Resources/ (relativo al file CSS)
- Risolve problema sfondi preset non visibili (JavaScript sovrascriveva CSS con percorso sbagliato)

---

## v1.133 - 2026-06-16
### Descrizione
Fix background image: body e wrapper trasparenti.

### Tipo
minor

### Note
- CSS style.css: body ora ha background: transparent (rimuove layer bianco di default del browser)
- CSS style.css: .wrapper ora ha background: transparent (elemento fixed che copre tutto lo schermo)
- Risolve problema sfondi preset non visibili (layer bianco sopra lo sfondo)

---

## v1.132 - 2026-06-16
### Descrizione
Fix background image: z-index e percorsi relativi.

### Tipo
minor

### Note
- CSS style.css: percorso sfondo default corretto da ./Resources/ a ../Resources/ (relativo al file CSS)
- CSS style.css: body::after z-index cambiato da 0 a -1 (lo sfondo ora sta dietro al contenuto)
- Risolve problema sfondo custom che copriva tutto il contenuto della pagina

---

## v1.131 - 2026-06-15
### Descrizione
Selezione sfondi da griglia visuale con array hardcoded in defaults.js.

### Tipo
minor

### Note
- Creata cartella Resources/Backgrounds/ per gli sfondi personalizzati
- Aggiunto array BACKGROUNDS in defaults.js (vuoto, con commenti esempio)
- Sostituito campo URL testuale con griglia visuale di miniature selezionabili
- Miniatura "Default" mostra anteprima di Resources/new.png
- Miniature dinamiche generate da BACKGROUNDS con anteprima da Resources/Backgrounds/
- Click su miniatura seleziona lo sfondo (bordo blu, classe active)
- Save handler legge data-bg dalla miniatura attiva
- CSS: griglia responsive con auto-fill, hover, active state, dark mode
- Rimosso vecchio CSS .settings-bg-row (input testuale)

---

## v1.130 - 2026-06-15
### Descrizione
Backup pre-modifiche: selezione sfondi da cartella Resources/Backgrounds/ con array hardcoded.

### Tipo
minor

### Note
- Backup prima delle modifiche per implementare selezione sfondi da griglia

---

## v1.129 - 2026-06-15
### Descrizione
Semplificato Background URL: un solo campo invece di due (light/dark).

### Tipo
minor

### Note
- Rimosso `bgUrlDark` da DEFAULT_SETTINGS, rinominato `bgUrlLight` in `bgUrl`
- Aggiornato applySettings() per usare un solo URL che si applica a entrambi i modi
- Aggiornato settings modal: un solo campo "URL" invece di "Light mode URL" e "Dark mode URL"
- Aggiornato save handler per salvare un solo campo bgUrl
- URL vuoto = sfondi di default

---

## v1.128 - 2026-06-15
### Descrizione
Backup pre-semplificazione: un solo campo Background URL (rimosso distinzione light/dark).

### Tipo
minor

### Note
- Backup prima delle modifiche per semplificazione background URL

---

## v1.127 - 2026-06-15
### Descrizione
Aggiunti Background URL e Element color nel settings menu.

### Tipo
minor

### Note
- Aggiunta sezione "Background" nel settings modal con campi URL per light mode e dark mode
- Aggiunta sezione "Element color" con color picker per testo meteo e toggle dark mode
- Aggiunti 3 nuovi campi in DEFAULT_SETTINGS: bgUrlLight, bgUrlDark, elementColor
- Implementata funzione hexToCssFilter() per convertire colore hex in filtro CSS per il toggle
- Aggiornato applySettings() per applicare background URL e element color dinamicamente
- Aggiornato weather.css per usare variabile CSS --element-color per .temperature
- Aggiornato style.css con variabili --element-color e --bg-url-dark
- Aggiunto filtro CSS a #toggle per colorare l'icona SVG
- Aggiunti stili CSS per i nuovi campi settings (.settings-bg-row, .settings-element-color)

---

## v1.126 - 2026-06-15
### Descrizione
Backup pre-modifiche: aggiunta Background URL e Element color nel settings menu.

### Tipo
minor

### Note
- Backup prima delle modifiche per background URL e element color

---

## v1.125 - 2026-06-14
### Descrizione
Uniformate dimensioni icone popup meteo con object-fit e aspect-ratio.

### Tipo
patch

### Note
- Aggiunto `height: 36px` e `aspect-ratio: 1/1` a `.weather-info img` per creare box quadrato fisso
- Aggiunto `object-fit: contain` per adattare SVG al box mantenendo proporzioni
- Uniforma dimensioni visive di tutte le icone nel popup indipendentemente dal viewBox originale
- Mantiene utilizzo CDN Meteocons (nessun file locale necessario)

---

## v1.124 - 2026-06-14
### Descrizione
Ridotto scale icone e migrate icone popup a CDN Meteocons.

### Tipo
patch

### Note
- Ridotto `transform: scale(1.3)` a `scale(1.2)` per `.weather-icon`
- Modificate icone popup (weather-info) per usare CDN Meteocons invece di file locali
- Icone popup ora: thermometer-celsius, uv-index, humidity, wind, barometer da CDN
- Uniformato stile icone tra widget principale e popup

---

## v1.123 - 2026-06-14
### Descrizione
Fix spazio vuoto icone meteo con transform scale.

### Tipo
patch

### Note
- Aggiunto `transform: scale(1.3)` a `.weather-icon` per ingrandire l'icona del 30%
- Aggiunto `transform-origin: center` per mantenere il centraggio
- Riduce lo spazio vuoto trasparente attorno alle icone Meteocons

---

## v1.122 - 2026-06-14
### Descrizione
Fix URL CDN Meteocons: versione corretta e struttura percorso.

### Tipo
patch

### Note
- Corretta versione da 0.1.0 a 3.0.0-next.10 (versione next con tutte le icone)
- Corretta struttura percorso: `fill/{icon}.svg` (non root)
- URL ora puntano a `https://cdn.jsdelivr.net/npm/@meteocons/svg@3.0.0-next.10/fill/{icon}.svg`
- Tutte le icone dovrebbero caricarsi correttamente

---

## v1.121 - 2026-06-14
### Descrizione
Fix URL CDN Meteocons: corretta struttura percorso e versione.

### Tipo
patch

### Note
- Corretto URL CDN da `@meteocons/svg@1.0.0/fill/` a `@meteocons/svg@0.1.0/`
- I file sono nella root del pacchetto npm, non in sottocartella `fill/`
- Versione corretta: 0.1.0 (non 1.0.0)
- URL ora puntano correttamente a `https://cdn.jsdelivr.net/npm/@meteocons/svg@0.1.0/{nome-file}.svg`

---

## v1.120 - 2026-06-14
### Descrizione
Fix CORS: migrazione CDN Meteocons da cdn.meteocons.com a jsDelivr.

### Tipo
patch

### Note
- Risolto errore "OpaqueResponseBlocking" per icone meteo
- Cambiata CDN da `cdn.meteocons.com` a `cdn.jsdelivr.net/npm/@meteocons/svg@1.0.0/fill/`
- jsDelivr supporta CORS correttamente
- Mantenute icone animate SVG con stile fill

---

## v1.119 - 2026-06-14
### Descrizione
Migrazione icone meteo da file locali a CDN Meteocons animata.

### Tipo
minor

### Note
- Sostituiti tutti i path locali `Resources/Meteocons/*.svg` con URL CDN `https://cdn.meteocons.com/1.0.0/svg/fill/*.svg`
- Usate icone animate (SVG con animazioni SMIL) invece di statiche
- `thunderstorm.svg` → `thunderstorms.svg` (nome corretto su CDN)
- Versione pinnata 1.0.0 per stabilità
- Stile `fill` (colori ricchi)
- Nessun riferimento a file locali rimasto

---

## v1.118 - 2026-06-14
### Descrizione
Migrazione completa weather.js da OpenWeatherMap a Open-Meteo API.

### Tipo
minor

### Note
- Rimossa costante apiKey (OpenWeatherMap)
- Rewrite fetchWeatherData(): singola chiamata Open-Meteo per tutti i dati (temp, feels like, umidità, vento, pressione, UV, codice meteo, alba/tramonto)
- Rewrite getWeatherIconPath(): mapping basato su codici WMO di Open-Meteo
- rimosso commento OWM e seconda fetch per UV Index
- wind_speed_10m in km/h, surface_pressure, apparent_temperature, sunrise/sunset ISO 8601
- Tooltip e setInterval invariati

---

## v1.117 - 2026-06-14
### Descrizione
Autocomplete città nel settings meteo con Open-Meteo Geocoding API.

### Tipo
minor

### Note
- Aggiunto contenitore dropdown per risultati autocomplete nel campo città
- Sostituito geocoding al blur con autocomplete con debounce di 300ms
- Mostra fino a 5 risultati con formato "Città, Regione, Paese"
- Le coordinate vengono salvate alla selezione di una città
- Autocomplete si nasconde cliccando fuori dal dropdown
- Aggiunti stili CSS per dropdown autocomplete (supporto dark mode)

---

## v1.116 - 2026-06-14
### Descrizione
Backup pre-modifiche: sessione autocomplete città.

### Tipo
minor

### Note
- Backup prima delle modifiche per autocomplete città

---

## v1.115 - 2026-06-13
### Descrizione
[Backup non documentato]

### Tipo
minor

### Note
- Backup intermedio

---

## v1.111 - 2026-06-13
### Descrizione
Geocoding automatico: rimossi campi lat/lon e pulsante, geocoding al blur del campo città.

### Tipo
minor

### Note
- Rimossi campi Latitude e Longitude dall'interfaccia
- Rimosso pulsante di ricerca con icona
- Aggiunto geocoding automatico al blur del campo città
- Le coordinate vengono salvate automaticamente nelle settings quando si perde il focus dal campo città
- Semplificata l'interfaccia: solo il campo città è visibile

---

## v1.110 - 2026-06-13
### Descrizione
UI geocoding: pulsante con icona e campi lat/lon readonly.

### Tipo
minor

### Note
- Sostituito pulsante "Cerca" con icona search (ICONS.search)
- Aggiunto `title="Cerca coordinate"` per tooltip
- Aggiunto `readonly` ai campi Latitude e Longitude
- I campi lat/lon sono ora non modificabili ma visibili e copiabili

---

## v1.109 - 2026-06-13
### Descrizione
Fix geocoding: coordinate ora si aggiornano immediatamente nei campi input.

### Tipo
minor

### Note
- Spostate variabili `cityInput`, `latInput`, `lonInput` fuori dall'event listener "Save"
- Ora le variabili sono accessibili sia da "Save" che da "Geocode"
- Le coordinate si aggiornano visivamente nei campi input quando si clicca "Cerca"

---

## v1.108 - 2026-06-13
### Descrizione
Geocoding ora usa OpenWeatherMap invece di Open-Meteo per coordinate coerenti.

### Tipo
minor

### Note
- Modificato geocoding per usare OpenWeatherMap API (stessa API del widget meteo)
- Le coordinate `coord.lat` e `coord.lon` sono ora coerenti con la città usata per il meteo
- Rimosso `weatherTimezone` da defaults.js (non necessario, sunrise/sunset sono già nel fuso orario corretto)
- Rimosso salvataggio timezone dal save handler

---

## v1.107 - 2026-06-13
### Descrizione
Implementato geocoding con Open-Meteo API e salvataggio timezone.

### Tipo
minor

### Note
- Aggiunto `weatherTimezone: 'Europe/Rome'` a DEFAULT_SETTINGS
- Aggiunto pulsante "Cerca" accanto al campo città nella sezione Weather location
- Implementato geocoding con Open-Meteo API (gratuita, senza API key, include timezone)
- Le coordinate lat/lon si aggiornano automaticamente quando si clicca "Cerca"
- Il timezone viene salvato nelle settings per calcoli giorno/notte corretti
- Aggiunto `align-items: flex-end` a `.settings-coords-row` per allineare il pulsante

---

## v1.106 - 2026-06-13
### Descrizione
Rimosso geocoding automatico (non funzionava correttamente).

### Tipo
minor

### Note
- Rimosso il sistema di geocoding con Nominatim API
- Tornato alla versione precedente con inserimento manuale delle coordinate
- Il geocoding restituiva coordinate errate e il metodo blur era macchinoso

---

## v1.105 - 2026-06-13
### Descrizione
Aggiunto geocoding automatico per la città nel settings meteo.

### Tipo
minor

### Note
- Aggiunta funzione di geocoding con Nominatim API (OpenStreetMap)
- Quando l'utente inserisce una città e perde il focus, le coordinate lat/lon vengono calcolate automaticamente
- Feedback visivo: gli input lat/lon diventano semi-trasparenti durante il caricamento
- Debounce di 300ms per evitare richieste multiple
- Gestione errori: se la città non viene trovata o c'è un errore di rete, i campi rimangono invariati

---

## v1.104 - 2026-06-13
### Descrizione
Rimosso padding override da coords-row input per uniformare altezza agli input hex.

### Tipo
minor

### Note
- Rimosso `padding: 6px 8px` da `.settings-coords-row input`
- Ora gli input coords-row usano il padding di default di `.modal-body input` (10px 12px)
- Altezza uniforme con gli input hex

---

## v1.103 - 2026-06-13
### Descrizione
Uniformata altezza input coords-row agli input hex e resi lat/long più corti.

### Tipo
minor

### Note
- Aggiunto `box-sizing: border-box` a `.settings-coords-row input` per coerenza
- Aggiunto `flex: 1.5` al primo label (City) per renderlo più largo di lat/long
- Ora gli input hanno la stessa altezza degli input hex (padding 6px 8px, font-size 12px)

---

## v1.102 - 2026-06-13
### Descrizione
Fix overflow e altezza input nella sezione Weather location.

### Tipo
minor

### Note
- Aggiunto `margin: 0` a `.settings-coords-row input` per sovrascrivere il margine di `.modal-body input`
- Aggiunto `display: flex; flex-direction: column; gap: 4px` a `.settings-coords-row label` per struttura corretta
- Aggiunto `width: 100%; display: block` a `.settings-coords-row input` per coerenza
- Ora gli input hanno altezza corretta e la riga rimane contenuta nella sezione

---

## v1.101 - 2026-06-13
### Descrizione
Fix margin collapse sezione Weather location con display: flow-root.

### Tipo
minor

### Note
- Aggiunto `display: flow-root` a `.settings-section` per contenere correttamente i margini del contenuto
- Rimosso `margin-bottom: 12px` da `.settings-coords-row` (non più necessario)
- Il margine inferiore della sezione ora parte correttamente dalla fine dei campi

---

## v1.100 - 2026-06-13
### Descrizione
Fix margin-bottom sezione Weather location.

### Tipo
minor

### Note
- Aggiunto `margin-bottom: 12px` a `.settings-coords-row` per allineare il margine della sezione con la fine della riga dei campi

---

## v1.99 - 2026-06-13
### Descrizione
Campi meteo con stessa altezza dei campi hex.

### Tipo
minor

### Note
- Aggiunto CSS per `.settings-coords-row input` con `font-size: 12px` e `padding: 6px 8px`
- Stessa altezza dei campi hex del color picker

---

## v1.98 - 2026-06-13
### Descrizione
Campi meteo (città, lat, lon) in una riga nel settings modal.

### Tipo
minor

### Note
- Modificato drawer.js: campo città spostato dentro .settings-coords-row insieme a latitudine e longitudine
- Modificato CSS: rimosso margin-top da .settings-coords-row (non più necessario)
- I 3 campi ora appaiono affiancati in una singola riga

---

## v1.97 - 2026-06-13
### Descrizione
Creato defaults.js, coordinate meteo configurabili dai settings.

### Tipo
minor

### Note
- Creato JS/defaults.js con ICONS, DEFAULT_SETTINGS, DEFAULT_SITES
- Aggiunti campi weatherCity, weatherLat, weatherLon in DEFAULT_SETTINGS
- Aggiunta sezione "Weather location" nel settings modal con campi città, latitudine, longitudine
- Aggiornato weather.js per leggere coordinate dai settings invece che hardcoded
- Aggiornato applySettings() per chiamare fetchWeatherData() dopo il salvataggio
- Aggiunto CSS per .settings-coords-row (latitudine e longitudine affiancate)
- defaults.js caricato prima di drawer.js e weather.js in index.html

---

## v1.96 - 2026-06-13
### Descrizione
Separati i reset: settings resetta solo impostazioni, tiles reset resetta solo tiles.

### Tipo
minor

### Note
- `resetGlobal()` ora resetta solo le tiles (non le impostazioni)
- `resetSettings()` resetta solo le impostazioni (non le tiles)
- Messaggi di conferma aggiornati per chiarezza

---

## v1.95 - 2026-06-13
### Descrizione
Reset nel settings modal resetta solo le impostazioni, non i siti.

### Tipo
minor

### Note
- Aggiunta funzione `resetSettings()` che resetta solo le impostazioni
- `resetGlobal()` rimane invariato (resetta tutto: siti + impostazioni)
- Pulsante Reset nel settings modal ora usa `resetSettings()` invece di `resetGlobal()`
- Messaggio di conferma aggiornato: "This will restore the default settings. Your tiles will not be affected."

---

## v1.94 - 2026-06-13
### Descrizione
Widget cards: icone più grandi e 5 card su una riga.

### Tipo
minor

### Note
- Grid cambiata da 4 a 5 colonne per far stare tutti i widget su una riga
- Icone aumentate da 24px a 32px
- Selettori CSS aggiornati da `.widget-card i` a `.widget-card iconify-icon`
- Responsive invariato: 2 colonne su mobile (<640px)

---

## v1.93 - 2026-06-13
### Descrizione
Rinominati nomi variabili ICONS e cambiate alcune icone.

### Tipo
minor

### Note
- `dismiss` → `close`
- `arrowSync` → `reset`
- `weatherRain` → `weather`
- `dataLine` → `chart`
- Icone cambiate: `arrow-sync-24-filled` → `arrow-reset-24-filled`, `weather-rain-24-filled` → `weather-sunny-low-24-filled`, `data-line-24-filled` → `material-symbols:area-chart-rounded`, `text-field-24-filled` → `solar:text-field-focus-bold`
- Aggiornate tutte le 11 referenze nel codice

---

## v1.92 - 2026-06-13
### Descrizione
Definite costanti ICONS per tutte le icone Fluent, sostituite tutte le stringhe hardcoded.

### Tipo
minor

### Note
- Aggiunto oggetto `ICONS` all'inizio di drawer.js con 13 icone Fluent
- Sostituite tutte le 21 occorrenze di stringhe hardcoded con riferimenti a ICONS
- Per cambiare lo stile delle icone (filled/regular/altro), basta modificare l'oggetto ICONS
- Le stringhe fluent: ora esistono solo nell'oggetto ICONS (linee 6-18)

---

## v1.91 - 2026-06-13
### Descrizione
Tutte le icone Fluent cambiate da regular a filled.

### Tipo
minor

### Note
- Sostituite tutte le 26 icone Fluent da "-24-regular" a "-24-filled"
- File modificati: index.html (5 icone), JS/drawer.js (21 icone)
- Icone aggiornate: settings, arrow-upload, arrow-download, arrow-sync, edit, edit-off, dismiss, checkmark, weather-rain, search, grid, data-line, text-field

---

## v1.90 - 2026-06-13
### Descrizione
Cambiata icona FAB in modalità edit da settings a edit-off-filled.

### Tipo
minor

### Note
- Modificata funzione `updateFab()` per usare icona "fluent:edit-off-24-filled" in modalità edit
- In modalità normale rimane "fluent:edit-24-regular"
- L'icona edit-off-filled indica chiaramente l'uscita dalla modalità di modifica

---

## v1.89 - 2026-06-13
### Descrizione
Fix FAB in edit mode e aggiunta uscita con tasto ESC.

### Tipo
minor

### Note
- Fix: click handler FAB principale semplificato, ora chiama sempre toggleEditMode()
- Fix: in modalità edit il FAB principale esce correttamente dalla edit mode
- Aggiunto: tasto ESC per uscire dalla edit mode (listener keydown su document)
- Il sub-button settings è visibile solo in modalità normale
- I sub-button import/export/reset sono visibili solo in modalità edit

---

## v1.88 - 2026-06-13
### Descrizione
Invertito il pulsante settings con edit mode nel FAB.

### Tipo
minor

### Note
- Modalità normale: FAB principale mostra icona edit, click entra in edit mode
- Modalità edit: FAB principale mostra icona settings, click apre settings modal
- Sostituito sub-button "edit" con sub-button "settings" (id: fabSettings)
- Aggiornato CSS: fab-sub-settings visibile solo in modalità normale
- Aggiornato updateFab() per invertire le icone
- Aggiornato click handler mainBtn per invertire le azioni

---

## v1.87 - 2026-06-13
### Descrizione
DuckDuckGo come prima opzione nel context menu, aggiunto setting focus searchbar on page load.

### Tipo
minor

### Note
- Riordinato context menu: DuckDuckGo ora è la prima opzione
- Aggiunto setting focusSearchbar in DEFAULT_SETTINGS (default: false)
- Aggiunta card "Auto-focus" nella sezione Widgets del settings modal
- Aggiunta icona fluent:text-field-24-regular per Auto-focus
- Aggiunto settFocusSearchbar al toggleMap
- Aggiunta logica di focus in script.js al DOMContentLoaded se focusSearchbar è true

---

## v1.86 - 2026-06-13
### Descrizione
Aggiunto DuckDuckGo come motore di ricerca per la searchbar.

### Tipo
minor

### Note
- Scaricata icona DuckDuckGo in Resources/Icons/DuckDuckGo.svg
- Aggiunto pulsante DuckDuckGo nel context menu della searchbar
- Aggiunta funzione swapDuckDuckGo() in JS/script.js
- Aggiornata engineCheck() per gestire DuckDuckGo
- Cambiato searchengine da const a let per permettere la modifica
- Tutte le funzioni swap aggiornano il fontWeight di tutti e 3 i motori

---

## v1.85 - 2026-06-13
### Descrizione
Fix validazione: ora evidenzia tutti i campi obbligatori mancanti, non solo il primo.

### Tipo
minor

### Note
- JS: validazione ora controlla tutti i campi obbligatori prima di fare return
- JS: usa flag `hasError` per tracciare se ci sono errori
- JS: evidenzia sia Name che URL se entrambi vuoti
- JS: focus sul primo campo con errore dopo aver evidenziato tutti

---

## v1.84 - 2026-06-13
### Descrizione
Fix placeholder URL e validazione visiva per campi obbligatori.

### Tipo
minor

### Note
- Modal: placeholder campo URL ora mostra "https://example.com" per nuove tile invece di "Default"
- Modal: in edit mode, placeholder mostra l'URL attuale della tile
- Validazione visiva: se si prova a salvare senza nome o URL, il campo viene evidenziato in rosso con animazione shake
- CSS: aggiunto stile `.input-error` con bordo rosso, sfondo rosa, e animazione shake
- CSS: aggiunto stile dark mode per `.input-error`
- JS: rimozione automatica classe errore quando l'utente inizia a digitare

---

## v1.83 - 2026-06-13
### Descrizione
Tile: placeholder logoUrl mostra nome file, supporto nomi file locali.

### Tipo
minor

### Note
- JS: aggiunta funzione `resolveLogoUrl(value)` che converte nomi file locali in percorsi completi
- JS: se il valore è un URL completo (http/https), lo restituisce così com'è
- JS: se il valore ha già un path (contiene /), lo restituisce così com'è
- JS: se il valore è solo un nome file (es. "Google.jpg"), lo converte in "Resources/Tiles/Google.jpg"
- Modal: cambiato tipo input logoUrl da "url" a "text" per accettare nomi file
- Modal: placeholder ora mostra il nome del file dal campo `tile` (es. "Google.jpg") invece di "Default"
- Modal: per nuove tile, placeholder è "Filename or URL"

---

## v1.82 - 2026-06-13
### Descrizione
Fix Enter nei settings: listener su document invece che overlay.

### Tipo
minor

### Note
- JS: keydown listener ora su `document` invece che `overlay` per catturare eventi da qualsiasi input
- JS: salvato riferimento `overlay._keydownHandler` per rimozione in `closeOverlay()`
- JS: `closeOverlay()` ora rimuove il keydown listener quando il modal viene chiuso
- Fix applicato a tutti e 3 i modal

---

## v1.81 - 2026-06-13
### Descrizione
Fix X centering e Enter nei settings.

### Tipo
minor

### Note
- JS: sostituiti tutti i `&times;` con `<iconify-icon icon="fluent:dismiss-24-regular">` nei button close
- CSS: `.modal-close` padding: 0, aggiunto `.modal-close iconify-icon` con width/height 18px per centrare l'icona
- JS: keydown Enter handler ora controlla `!e.repeat` e chiama `e.stopPropagation()` per prevenire doppio trigger
- Fix applicato a tutti e 3 i modal

---

## v1.80 - 2026-06-13
### Descrizione
Fix modal: Enter key guard, X centering, settings animation.

### Tipo
minor

### Note
- CSS: `.modal-close` line-height: 0 per centrare icona Iconify (non più testo ×)
- JS: keydown Enter handler ora controlla `!overlay.classList.contains('modal-closing')` per prevenire doppio trigger
- Fix applicato a tutti e 3 i modal (showModal, showSettingsModal, showConfirmModal)

---

## v1.79 - 2026-06-13
### Descrizione
Modal animations (open/close), red hover on close button, Enter key handling, animated closeOverlay helper.

### Tipo
minor

### Note
- CSS: Added @keyframe animations for modal overlay (fade) and modal box (scale+translate) — modalOverlayIn/Out, modalBoxIn/Out
- CSS: .modal-overlay now has animation: modalOverlayIn, .modal-overlay.modal-closing uses modalOverlayOut forwards
- CSS: .modal-box now has animation: modalBoxIn, .modal-closing .modal-box uses modalBoxOut forwards
- CSS: .modal-close:hover changed to red-tinted background/text (rgba(220,53,69,0.1) / #dc3545)
- CSS: .dark-mode .modal-close:hover changed to red-tinted (rgba(220,53,69,0.2) / #e44556)
- JS: closeModal() rewritten to call closeOverlay() on each overlay (animated close)
- JS: Added closeOverlay(overlay) helper — adds .modal-closing class, listens for animationend, removes on completion, with 200ms setTimeout fallback
- JS: showSettingsModal — all 7 overlay.remove() calls replaced with closeOverlay(overlay)
- JS: showConfirmModal — all 4 overlay.remove() calls replaced with closeOverlay(overlay)
- JS: showModal — added Enter key handler (triggers .modal-btn-primary click)
- JS: showSettingsModal — added Enter key handler (triggers #settSave click)
- JS: showConfirmModal — added Enter key handler (triggers .modal-btn-danger click)

---

## v1.78 - 2026-06-13
### Descrizione
Sostituito Tabler Icons con Iconify Fluent icons.

### Tipo
minor

### Note
- Rimosso link CSS Tabler Icons, aggiunto script Iconify web component
- Sostituite tutte le icone `<i class="ti ti-...">` con `<iconify-icon icon="fluent:...">`
- Icone Fluent usate: settings, edit, arrow-upload, arrow-download, arrow-sync, dismiss, checkmark, weather-rain, search, grid, data-line, save, arrow-circle-up/down
- Aggiornati: index.html (5 icone FAB), JS/drawer.js (18 icone), JS/crypto.js (icone dinamiche)
- Set icone default: Fluent Regular 24px

---

## v1.77 - 2026-06-13
### Descrizione
Fix: popup color picker ora esce correttamente dal modal tile.

### Tipo
minor

### Note
- Impostato `overflow: visible` sia su `.modal-body` che su `.modal-box` quando il picker è aperto
- Il `.modal-box` aveva `overflow: hidden` che tagliava il popup
- Quando il picker si chiude, ripristina i valori originali

---

## v1.76 - 2026-06-13
### Descrizione
Fix: popup color picker nel modal tile non viene più tagliato dall'overflow.

### Tipo
minor

### Note
- Quando il picker si apre, il `.modal-body` genitore imposta `overflow-y: visible`
- Quando il picker si chiude (click swatch o click fuori), ripristina il valore originale
- Funziona sia nel modal tile che nel settings modal

---

## v1.75 - 2026-06-13
### Descrizione
Bug fix: color picker popup non chiude sibling picker. Feature: toggle switches sostituiti con widget cards icona.

### Tipo
minor

### Note
- Fix: color picker popup — aggiunto _openPickerRows globale, swatch click chiude tutti gli altri picker prima di aprirsi
- Fix: document click handler aggiornato per pulire _openPickerRows
- Feature: sostituiti toggle switch (.settings-toggle-row/.toggle-switch/.toggle-slider) con widget cards (.widget-card) con icone Tabler
- Feature: aggiunto click handler per widget cards (toggle classe .active + hidden checkbox)
- Feature: CSS widget card con grid 4 colonne, active state blu, dark mode, responsive 2 colonne a 640px
- Rimosso CSS obsoleto toggle switch e .settings-toggle-row

---

## v1.74 - 2026-06-13
### Descrizione
Color picker compact: swatch colorato + popup al click, picker non più sempre visibile.

### Tipo
minor

### Note
- Aggiunto `.color-swatch` (28×28px, border-radius 6px, bordo, hover con scale)
- `.picker-area` nascosta di default, visibile come popup assoluto al click sullo swatch
- Click fuori dal picker lo chiude automaticamente
- Swatch si aggiorna in tempo reale durante la selezione del colore
- Funziona sia nel modal tile (1 picker) che nel settings modal (4 picker)
- Dark mode: bordo swatch adattato, sfondo popup scuro con ombra

---

## v1.73 - 2026-06-13
### Descrizione
Aggiunto pulsante Save/Cancel al settings modal. Nessun salvataggio automatico.

### Tipo
minor

### Note
- Aggiunto footer con pulsanti Cancel e Save al modal settings
- Rimosso salvataggio automatico su cambio colore (debounced save)
- Rimosso salvataggio automatico su toggle switch
- Tutto viene salvato solo al click su Save
- Cancel e × chiudono il modal senza salvare
- Export/Import/Reset rimangono azioni immediate

---

## v1.72 - 2026-06-13
### Descrizione
Fix settings modal: toggle senza sfondo, export stesso colore di import, modal più alto senza scroll.

### Tipo
minor

### Note
- Toggle: rimosso background #f5f5f5 e border-radius, ora puliti senza sfondo diverso
- Export: cambiato da modal-btn-primary a modal-btn-cancel, stesso stile di Import
- Modal: max-height:none e overflow:visible sul body per evitare scroll
- Modal: width 600→620px, max-width 92→94vw

---

## v1.71 - 2026-06-13
### Descrizione
Migliorato layout settings modal: toggle su una riga, canvas più alti, pulsanti distribuiti.

### Tipo
minor

### Note
- SV canvas: 90px → 110px, hue bar: 14px → 16px
- Toggle: da grid 2 colonne a flex row, tutti su una riga con sfondo arrotondato
- Toggle: flex:1 per distribuire uniformemente, min-width:120px
- Pulsanti Data: flex:1 per riempire lo spazio, padding aumentato a 12px 16px
- Dark mode: sfondo toggle #2a2a2a
- Responsive: toggle e pulsanti collassano a colonna sotto 640px

---

## v1.70 - 2026-06-13
### Descrizione
Redesign settings modal: wider layout, 2×2 color picker grid, compact widgets grid.

### Tipo
minor

### Note
- Modal width increased from 440px to 600px (max 92vw)
- 4 color pickers arranged in 2×2 grid: Light mode column (BG + Text) and Dark mode column (BG + Text)
- Color pickers are compact: hue bar 14px, SV canvas 90px, full-width hex input
- Widgets toggles in 2-column grid for better space usage
- Added responsive breakpoint at 640px: single column on mobile
- Preserved setupColorPicker() JS function and all existing IDs/settings keys
- Preserved dark mode support and Tabler Icons

---

## v1.69 - 2026-06-13
### Descrizione
Settings modal: sostituiti color picker nativi con custom HSV picker (stesso dell'edit tile).

### Tipo
minor

### Note
- Rimossi input[type=color] nativi e pulsanti clear
- Ogni colore ha il suo color picker custom (hue bar + SV canvas + hex input)
- 4 picker separati: Light bg, Light text, Dark bg, Dark text
- Layout grid 2 colonne per i picker (settings-color-pair)
- Salvataggio debounced (300ms) per evitare troppi renderDrawer
- setupColorPicker riutilizzato dalla funzione esistente

---

## v1.68 - 2026-06-13
### Descrizione
Implementato menu Settings completo con default tile, widget toggles, export/import/reset globale.

### Tipo
major

### Note
- Nuovo modal Settings accessibile cliccando il FAB settings in modalità normale
- Default tile settings: 4 color picker (light/dark bg + text) con pulsante clear
- Widget toggles: Meteo, Searchbar, Tile drawers, Crypto chart (toggle switch CSS)
- Export global config: esporta JSON con sites + settings
- Import global config: importa JSON con sites + settings (backward compatible con vecchi formati)
- Reset to defaults: modal di conferma + reset sites + settings
- CSS custom properties --default-tile-bg e --default-tile-text applicate via JS
- createItem() usa var(--default-tile-bg) per sfondo e var(--default-tile-text) per testo
- MutationObserver su body per ri-applicare settings al toggle dark mode
- FAB click in modalità normale ora apre settings modal (non toggle sub-buttons)
- FAB sub-buttons in edit mode: import/export/reset (collegati a exportGlobal/importGlobal/resetGlobal)
- Aggiunto .modal-box-settings per width maggiore (440px)
- Aggiunto .toggle-switch e .toggle-slider per toggle switches
- Aggiunto .settings-section, .settings-color-group, .settings-toggle-row, .settings-actions

---

## v1.67 - 2026-06-12
### Descrizione
Ridisegnati pulsanti edit/delete tile: stile pulito senza glassmorphism.

### Tipo
minor

### Note
- Rimossi backdrop-filter, bordi, sfondi semi-trasparenti glass
- Nuovo stile: sfondo solido rgba(0,0,0,0.45), bord-radius:6px (rounded square), icona bianca
- Dark mode: sfondo rgba(255,255,255,0.15), icona chiara
- Hover: edit → #007bff solido, delete → #dc3545 solido, con glow shadow + scale(1.1)
- Dimensioni: 24×24px (20×20 su tile piccole via container query)
- Animazione ingresso mantenuta (controlsIn)

---

## v1.65 - 2026-06-12
### Descrizione
Miglioramento grafico pulsanti edit/delete nelle tile in edit mode.

### Tipo
minor

### Note
- Glassmorphism: backdrop-filter blur + sfondi semi-trasparenti con bordi luminosi
- Pulsanti più grandi (26px) e proporzionati, con icona 14px
- .item-controls come flex container con gap:5px, posizionato top:6px right:6px
- Animazione controlsIn: fade-in + slide-down + scale all'ingresso in edit mode
- Hover: edit → blu con glow shadow + scale(1.1), delete → rosso con glow + scale(1.1)
- Transizione cubic-bezier per hover fluido
- pointer-events:none sul wrapper, pointer-events:auto sui bottoni (drag-safe)
- Dark mode: sfondi scuri con bordi chiari, stessi hover colorati
- Container query @container(max-width:140px) per tile responsive (22px su mobile)

---

## v1.64 - 2026-06-12
### Descrizione
Sostituito pulsante edit con FAB (Floating Action Button) con sottomenu a hover.

### Tipo
major

### Note
- Rimossi #editToggle e relativo CSS/JS
- Nuovo FAB in basso a destra con animazione sottomenu a hover
- Modalità normale: icona settings, hover mostra pulsante edit mode
- Modalità edit: icona floppy/save, click esce da edit mode; hover mostra import/export/reset
- Aggiunta funzione export: download JSON dei siti
- Aggiunta funzione import: caricamento file JSON dei siti
- Aggiunta funzione reset: modal di conferma + ripristino siti default
- Supporto mobile: click sul FAB principale toggla sottomenu
- CSS: .modal-btn-danger per pulsante reset nel modal di conferma
- Animazione stagger sui sottomenu del FAB

---

## v1.62 - 2026-06-12
### Descrizione
Aggiunta drop-shadow al logo emblem uguale a quella del testo.

### Tipo
minor

### Note
- .emblem-logo ora ha filter: drop-shadow(0 1px 3px rgba(0,0,0,0.3)) uguale al text-shadow del testo

---

## v1.61 - 2026-06-12
### Descrizione
Emblem mode: logo e testo scalano proporzionalmente e si adattano allo spazio disponibile.

### Tipo
minor

### Note
- Logo e testo usano unità em relative al font-size del wrap → scalano insieme
- Font-size dinamico basato su lunghezza nome: ≤3 char=28cqh, ≤5=24cqh, ≤8=20cqh, ≤12=18cqh, >12=16cqh
- Logo: 1.4em (sempre proporzionale al testo, non più fisso 38px)
- Gap: 0.3em (scala con il testo)
- Testo: font-size:inherit dal wrap, flex:1 per riempire spazio disponibile
- Nomi corti (es. "BBC") ora appaiono grandi e riempiono la tile

---

## v1.60 - 2026-06-12
### Descrizione
Emblem mode: logo e testo si adattano allo spazio disponibile della tile usando container query units.

### Tipo
minor

### Note
- Sostituiti stili inline con classi CSS (.emblem, .emblem-wrap, .emblem-logo, .emblem-text)
- Logo: da 38px fisso a 38cqh (38% dell'altezza contenitore)
- Testo: rimosso max-width:80px, usa flex:1 + min-width:0 per occupare spazio disponibile
- Font-size: da 15px fisso a 15cqh (15% dell'altezza contenitore)
- Gap: da 8px fisso a 5cqh
- Aggiunto max-width:calc(100% - 12cqh) al wrap per margine laterale
- Il contenitore .item ha container-type:size, quindi cqh/cqw si adattano automaticamente ai breakpoint responsive

---

## v1.39 - 2026-06-12
### Descrizione
Modal ridisegnato: campi Nome/URL/Logo URL/Colore sfondo + color picker custom.

### Tipo
minor

### Note
- showModal riscritto: campi Nome, URL, Logo URL, Colore sfondo
- Color picker custom con Canvas API: hue bar orizzontale + sat/val canvas + hex input
- HSV → hex con formula standard, drag su hue e sv canvas
- createItem: se logoUrl → logo centrato con object-fit:contain; se bgColor senza logoUrl → nome centrato
- getSites: migra dati vecchi (aggiunge logoUrl:'', bgColor:'')
- CSS: .color-row, .color-preview, .color-hex, .picker-row, .hue-canvas, .sv-canvas
- Fix bug: rimosso new Color() (non esiste in vanilla JS), sostituito con HSV formula

---

## v1.26 - 2026-06-12
### Descrizione
Fix neighborEdge: stesso grid, sovrapposizione verticale corretta, midpoint preciso.

### Tipo
minor

### Note
- neighborEdge filtra per stesso parentElement (stessa grid/sezione)
- Vertical overlap: Math.min(r.bottom,or.bottom)-Math.max(r.top,or.top) > 0
- Lato destro: smallest left edge > item.right; lato sinistro: largest right edge < item.left
- Midpoint: (item.right + neighbor.left)/2 per right, (neighbor.right + item.left)/2 per left
- Fix bug: midpoint left usava r.right invece di r.left

---

## v1.27 - 2026-06-12
### Descrizione
Raggruppamento per riga (Y position) per evitare linea sulla riga sbagliata.

### Tipo
minor

### Note
- Rimosso neighborEdge, sostituito con raggruppamento per riga
- items raggruppati per Y position (Math.round(r.top))
- Scelta la riga con overlap massimo rispetto al cursore (Y ± 60px)
- hovered: se tile nella riga selezionata e entro 16px da bordo → linea nel gap (o edge ± 8)
- !hovered: scansiona riga selezionata, gap tra due consecutivi o prima/dopo la riga
- Gap center calcolato come midpoint tra right e left di due tile adiacenti

---

## v1.29 - 2026-06-12
### Descrizione
Sostituito outline/box-shadow con overlay ::after per drop-target (niente gap).

### Tipo
minor

### Note
- item.drop-target::after { inset:0; background:rgba(0,123,255,0.18); border-radius:inherit }
- Nessun gap (overlay interno, non esterno alla tile)
- transition rimossa da drop-target

---

### Descrizione
Ghost semitrasparente + linea blu solo dentro i bound del drawer.

### Tipo
minor

### Note
- ghost: aggiunto opacity:0.6 alla style.cssText
- insert-line: controllo bound container (getBoundingClientRect) prima di mostrare
- Se cursore fuori dal drawer (es. sopra crypto widget) → hideInsertLine + dropTarget=null

---

## v1.29 - 2026-06-12
### Descrizione
Insert-line inside drawer container (position:absolute) invece che su body (position:fixed).

### Tipo
minor

### Note
- showInsertLine: append line a #drawercontainer non a body
- line.style: position:absolute invece di fixed
- Top: y - cr.top + container.scrollTop (conversione viewport → container coordinates)
- z-index:1 (contenuto nel drawer)

---

## v1.31 - 2026-06-12
### Descrizione
Ripristinato bordo blu (.drop-target) per swap su tile.

### Tipo
minor

### Note
- hovered center: hideInsertLine + hovered.classList.add('drop-target') + dropTarget={swap:true}
- cleanup drop-target all'inizio di ogni onDocMove active + onDocUp
- CSS: ripristinato .item.drop-target { outline:3px solid #007bff }

---

## v1.30 - 2026-06-12
### Descrizione
Swap on tile drop + insert on line drop.

### Tipo
minor

### Note
- hovered middle of tile: dropTarget = { swap: true } invece di null
- onDocUp: branch swap con destructuring [a,b]=[b,a]
- Linea (gap/edge) → insert (comportamento invariato)
- Sopra tile (centro) → swap posizioni

---
- Container overflow auto clippa la linea → non invade crypto widget

---

## v1.26 - 2026-06-12
### Descrizione
Linea di inserimento al CENTRO del gap tra due tile (non più all'edge).

### Tipo
minor

### Note
- Aggiunta funzione neighborEdge(item, side): trova il tile vicino nella stessa riga
- Se trova vicino → midpoint = (item.edge + neighbor.oppositeEdge) / 2
- Se non trova vicino → edge + 8px (half gap fallback)
- onDocMove: showInsertLine al midpoint calcolato, non più al bordo della tile
- onDocMove gap: stessa logica neighborEdge per il caso "tra due tile" (not over item)

---

## v1.24 - 2026-06-12
### Descrizione
Linea di inserimento flottante tra le tile (gap) invece di bordi sinistro/destro.

### Tipo
minor

### Note
- Rimosso drop-before/drop-after (bordi sulle tile)
- Aggiunto .insert-line: div fixed creato dinamicamente, linea blu 3px nel gap tra tile
- showInsertLine(x,y,height) / hideInsertLine()
- Rilevamento gap: se cursore entro 16px dal bordo tile → mostra linea nel gap
- Se cursore nel gap tra due tile (non sopra alcuna tile) → trova il bordo più vicino
- add tile: dropTarget = {id:'add'} sempre
- CSS: rimossi .drop-before, .drop-after

---

## v1.23 - 2026-06-12
### Descrizione
Inserimento tile prima/dopo il target basato su posizione cursore (metà sinistra/destra).

### Tipo
minor

### Note
- Rimosso drop-target (outline uniforme)
- drop-before / drop-after: bordo sinistro/destro blu in base a dove è il cursore sulla tile target
- onDocUp: insertAfter calcolato da clientX rispetto a target.getBoundingClientRect()
- Posizione inserimento: formula con from/to shift per insertBefore e insertAfter
- CSS: .item.drop-before { border-left:4px solid #007bff }, .item.drop-after { border-right }

---

## v1.22 - 2026-06-12
### Descrizione
Fix: link non cliccabili in edit mode + auto-scroll meno sensibile.

### Tipo
minor

### Note
- Aggiunto click handler su item in edit mode: e.preventDefault() blocca navigazione link
- Edit/delete button con stopPropagation(), non interferiti
- Auto-scroll: edge da 80 a 40px, speed da 10 a 6

---

## v1.21 - 2026-06-12
### Descrizione
Aggiunto ghost visivo che segue il cursore durante il drag.

### Tipo
minor

### Note
- cloneNode(true) della tile al momento dell'attivazione drag
- Ghost: rimossi item-controls, scale(1.05), box-shadow, pointer-events:none
- ghost segue il cursore con offset (dove l'utente ha cliccato)
- dragCtx.ghost rimosso in onDocUp
- CSS: .drag-ghost { filter:brightness(1.05); transition:none }

---

## v1.20 - 2026-06-12
### Descrizione
Drag & drop con eventi mouse puri. mousedown/mousemove/mouseup, no HTML5 DnD.

### Tipo
minor

### Note
- onItemDown (mousedown): salva posizione iniziale, previene selezione testo
- onDocMove (mousemove): se distanza > 5px attiva drag (dragging class, scroll-snap:none, auto-scroll)
- onDocUp (mouseup): se drag attivo → elementFromPoint + closest('.item') per target, sposta sito
- Non-drag: non interferisce con il click normale
- Auto-scroll con requestAnimationFrame: 80px bordo, velocità 10
- CSS: .edit-mode .item { user-select:none }, img { -webkit-user-drag:none }
- script.js: dragstart prevenuto su tutto (non serve più allow sugli item)
- Zero dipendenza da HTML5 DnD, ghost, o altre robe rotte

---

## v1.19 - 2026-06-12
### Descrizione
HTML5 DnD funzionante con auto-scroll via `drag` event.

### Tipo
minor

### Note
- Rimosso click-to-select (selectedId)
- HTML5 DnD con draggable="true" sulle tile in edit mode
- dragstart: salva ID, dragging class, rimuove scroll-snap-type
- dragover su document: preventDefault + drop-target highlight
- drop su document: sposta sito (con index shift fix), accetta tile "+", ripristina snap
- dragend: cleanup classi e snap
- **document.addEventListener('drag', handleDragMove)**: fornisce e.clientY durante il drag per auto-scroll (80px bordo, velocità 10)
- Rimossi .selected, .drop-zone dal CSS

---

## v1.18 - 2026-06-12
### Descrizione
Rimpiazzato drag & drop con click-to-select + click-to-place.

### Tipo
minor

### Note
- Rimosso tutto il drag custom (dragState, ghost, auto-scroll, mousemove/mouseup)
- Aggiunto selectedId: click su tile → seleziona (outline blu, scala 0.97, opacità 0.7)
- click stessa tile → deseleziona
- click altra tile → sposta la selezionata in quella posizione
- click tile "+" quando c'è una selezione → sposta in fondo
- click fuori dal drawer (document click) → deseleziona
- toggleEditMode resetta selectedId a null
- CSS: .item.selected, .item-add.drop-zone, rimossi .drag-ghost/.dragging/.item-grip
- zero mousemove, zero auto-scroll, funziona perfettamente con scroll-snap

---

## v1.17 - 2026-06-12
### Descrizione
Rewrite drag & drop: custom mouse events invece di HTML5 DnD. Ghost visivo, grip handle.

### Tipo
minor

### Note
- Rimosso HTML5 DnD (draggable, dragstart/dragover/drop/dragend)
- Nuovo drag custom su mousedown/mousemove/mouseup
- Ghost visivo: clone della tile con scale(1.08) rotate(2deg), opacity 0.85, ombra
- elementFromPoint() per rilevare il target al rilascio (non più closest su evento drop)
- Auto-scroll con requestAnimationFrame, zona 80px, velocità 10px
- clearDragState() pulisce RAF, ghost, listener, classi
- Aggiunto .item-grip (⠿) — impugnatura visibile per trascinare
- CSS: .drag-ghost (ombra, border-radius), .dragging opacità 0.3
- init(): rimossi listener globali dragover/drop (non più necessari)

---

## v1.16 - 2026-06-12
### Descrizione
Fix: drag & drop tra sezioni funzionante con auto-scroll e rimozione snap.

### Tipo
minor

### Note
- handleDragStart: rimuove scroll-snap-type dal container (imposta 'none')
- handleDragEnd: ripristina scroll-snap-type al valore originale
- startDragScroll: auto-scroll col mousemove quando il cursore è vicino ai bordi (60px)
- stopDragScroll: cancella il RAF e rimuove il listener mousemove
- Ora si può trascinare un sito da un drawer all'altro scrollando durante il drag

---

## v1.15 - 2026-06-12
### Descrizione
Fix: drag & drop tra sezioni (index shift bug) + drop su tile +.

### Tipo
minor

### Note
- handleDrop: fix index shift quando `from < to` dopo la rimozione dell'item trascinato
- handleDrop: drop su tile "+" ora sposta il sito in fondo all'array (ultima sezione)
- handleDragOver: tile "+" ora mostra highlight drop-target (non più bloccata)
- handleDrop semplificato: controllo item-add prima di cercare to index

---

## v1.14 - 2026-06-12
### Descrizione
Fix: tile + nel primo slot del nuovo drawer quando l'ultimo è pieno.

### Tipo
minor

### Note
- renderDrawer: se ultima sezione piena (12/12 o 18/18), tile + va in una NUOVA sezione vuota
- Se ultima sezione ha spazio, tile + va in fondo alla stessa sezione
- Se 0 siti in edit mode, una sezione con solo tile +
- Nessun overlap/accavallamento tra sezioni

---

## v1.13 - 2026-06-12
### Descrizione
Fix: tile + nella griglia (non pulsante testo), drag tra sezioni flat array.

### Tipo
minor

### Note
- drawer.js: tile "+" (.item-add) in fondo all'ultima griglia, non più pulsante testo per sezione
- Rimosse section-actions, section-add-btn dal JS e CSS
- Creata createAddTile() che produce una tile con "+" stile Android home
- Drag & drop: funziona tra sezioni diverse (array flat, posizione determina sezione)
- handleDrop: salta item-add (non si droppa sulla tile +)
- CSS: .edit-mode .drawergrid, .edit-mode .drawergridX3 con grid-auto-rows:100px per overflow tile +
- .item-add: display flex, border dashed, hover scala + colore blu, dark mode dedicato

---

## v1.12 - 2026-06-12
### Descrizione
Rewrite drawer: siti flat, sezioni calcolate da conteggio, edit-toggle flottante, modal pulito.

### Tipo
minor

### Note
- drawer.js riscritto: niente sezioni dinamiche (ltf_sections rimosso), siti ordinati in array flat
- Sezioni calcolate da conteggio siti: gruppi da 12 (drawergrid) o 18 (drawergridX3)
- DEFAULT_SITES identici ai 24 originali di index.html
- Edit toggle: pulsante fisso bottom-right (#editToggle), position:fixed, z-index:999
- Modal riscritto: niente backdrop-filter/blur/animazioni, solo CSS solido, z-index:10000
- Input modal con !important per override di input { all:unset } globale
- CSS: rimosse tutte sezioni dinamiche (section-name-row, drawer-add-section-btn, ecc.)
- HTML: edit-toggle spostato fuori dal drawer, prima di </body>

---

## v1.11 - 2026-06-12
### Descrizione
Redesign drawer: edit mode, sezioni dinamiche, layout fix, modal ridisegnato.

### Tipo
minor

### Note
- drawer.js riscritto: sezioni da localStorage (ltf_sections), siti con sectionId dinamico
- Edit mode toggle (pulsante ✎) : mostra bottoni elimina/modifica siti, aggiungi sito/sezione
- Drag & drop per riordinare siti dentro e tra sezioni (solo in edit mode)
- Modal ridisegnato: backdrop-filter blur, animazione fade+scale, form pulito, dark mode
- CSS: rimosse aggiunte rotte (item-add tile, overflow:hidden rotto), fix .item con position:relative + border-radius su a>img
- .item a { overflow:hidden; border-radius:inherit } — il border-radius non clipa più hover scale
- HTML: container drawer semplificato con id="drawercontainer", edit-toggle button dopo container
- min.html: classe `drawercontainerX3` preservata con id

---

## v1.10 - 2026-06-12
### Descrizione
Drawer dinamico: CRUD siti + drag & drop riordino via localStorage. Bug fix classe min.html.

### Tipo
minor

### Note
- Creato JS/drawer.js: rendering dinamico, CRUD (add/edit/delete), drag & drop nativo, modali inline
- DEFAULT_SITES in drawer.js con 24 siti, caricati se localStorage vuoto
- tile fallback: auto-rileva favicon via Google Favicons API
- script.js: dragstart permesso sugli item del drawer (non più bloccato globalmente)
- CSS: modal, .item-add (tile +), .item-delete (× su hover), .dragging/.drop-target
- index.html, tab.html, min.html, index_with_d3_crypto_chart.html: drawer statico → contenitori vuoti + drawer.js
- Snippets template.html, drawers.html, searchbardrawers.html: idem
- min.html: fix bug classe `.drawercontainerX3` → `drawercontainerX3` (punto nel nome)

---

## v1.9 - 2026-06-11
### Descrizione
Fix UV index: sostituito N/A hardcoded con fetch a Open-Meteo API (gratuita, senza API key).

### Tipo
minor

### Note
- weather.js: rimosso hardcoded 'N/A' per UV index
- weather.js: aggiunta fetch a api.open-meteo.com/v1/forecast con coordinate Torrevecchia Teatina (42.38, 14.14)
- weather.js: arrotondamento UV con Math.round(), fallback a 'N/A' su errore

---

## v1.8 - 2026-06-11
### Descrizione
Backup pre-modifiche: fix UV index con Open-Meteo API.

### Tipo
minor

### Note
- Backup sessione corrente prima delle modifiche

---

## v1.7 - 2026-06-11
### Descrizione
Spostato da progetto a globale: opencode.json + AGENTS.md in ~/.config/opencode/. Rimossi file progetto.

### Tipo
minor

### Note
- Creato ~/.config/opencode/opencode.json con `"instructions": ["~/.config/opencode/AGENTS.md"]`
- Creato ~/.config/opencode/AGENTS.md con regole backup, conseguenze e storico violazioni
- Rimosso opencode.json dal progetto
- Rimosso AGENTS.md dal progetto

---

## v1.6 - 2026-06-11
### Descrizione
Aggiunto opencode.json + AGENTS.md con regole backup obbligatorie caricate all'avvio di ogni sessione.

### Tipo
minor

### Note
- Creato opencode.json con `"instructions": ["AGENTS.md"]`
- Creato AGENTS.md con regole backup, conseguenze e storico violazioni

---

## v1.5 - 2026-06-11
### Descrizione
Ripristinato `#toggle.rotate { transform: rotate(360deg); }` in style.css. Moon.svg già flippato in v1.4.

### Tipo
minor

### Note
- style.css: aggiunto `#toggle.rotate { transform: rotate(360deg); }`
- toggle.js: classList.add/remove("rotate") già presenti

---

## v1.4 - 2026-06-10
### Descrizione
Fix reale: Moon.svg flippato orizzontalmente. Rimossi rotate/scaleX(-1) da CSS e JS (cagate mie).

### Tipo
minor

### Note
- Moon.svg: avvolto path in `<g transform="translate(48,0) scale(-1,1)">` per flip orizzontale
- style.css: rimosso `#toggle.rotate` (mai esistito originariamente)
- toggle.js: rimossi `classList.add/remove("rotate")` (erano dead code)

---

## v1.3 - 2026-06-10
### Descrizione
Fix flip luna: sostituito rotate(360deg) con scaleX(-1) per l'animazione del toggle dark mode.

### Tipo
minor

### Note
- style.css: `#toggle.rotate` cambiato da `rotate(360deg)` a `scaleX(-1)`
- toggle.js: ripristinate `classList.add/remove("rotate")`

---

## v1.2 - 2026-06-10
### Descrizione
Refactoring eventi, encodeURI, viewport, dark mode via CSS, .gitignore pulito, CSS morto in deprecated.css, media query responsive.

### Tipo
minor

### Note
- script.js: window.ondragstart/document.onclick/window.onload → addEventListener
- script.js: encodeURIComponent() sulla query di ricerca
- toggle.js: rimosse inline style, ora dark mode via classe CSS
- toggle.js: controllo robusto `isDarkModeEnabled === "true"`
- toggle.js: localStorage.setItem("false") invece di removeItem
- style.css: aggiunto `body.dark-mode .dark` + `#toggle.rotate`
- style.css: aggiunte 3 media query responsive (1100px, 820px, 550px)
- style.css: rimossi .meteo, .weatherwidget-io (→ deprecated.css)
- style.css: rimosso .chart-wrapper (→ deprecated.css)
- Creato CSS/deprecated.css con le classi spostate
- .gitignore ripulito (rimossi artefatti Haskell)
- index.html, tab.html, min.html: aggiunto viewport meta

---

## v1.1 - 2026-06-10
### Descrizione
Correzioni critiche: UV API deprecata, solidrgba, display duplicato, link vuoti, async→defer.

### Tipo
minor

### Note
- Rimosso fetch UV index (endpoint deprecato), mostrato "N/A"
- Aggiunto commento su restrizione API key via referrer
- Fix typo CSS: `solidrgba(` → `solid rgba(` (style.css:182, 263)
- Rimosso `display: flex` duplicato in `.contextmenu`
- Fix link vuoti `href=""` → `href="#"` in tab.html
- Sostituito `async` con `defer` sugli script locali in index.html, tab.html, min.html

---

## v1.0 - 2026-06-10
### Descrizione
Versione iniziale del progetto prima delle correzioni critiche.

### Tipo
major

### Note
- Backup iniziale pre-modifiche

---
