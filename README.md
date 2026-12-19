# relevers-landing

Home page pubblica, guida d'uso e file informativi per motori di ricerca e bot AI di **Relevers** (Torino).

Sito statico puro (HTML, CSS, JS vanilla): zero build step, caricamento immediato, pronto per Netlify, Vercel, Cloudflare Pages o GitHub Pages.

## Contenuto

- `index.html` — Landing page, guida passo-passo ("Come si usa"), installazione PWA iOS/Android, regole Sparks, spiegazione Mover, sezione locali, FAQ e dati strutturati JSON-LD.
- `styles.css` — Tema scuro editoriale, mobile-first, nessun framework esterno.
- `script.js` — Menu mobile, tab iOS/Android e accordion FAQ.
- `favicon.svg` — Icona del brand.
- `llms.txt` — Scheda informativa in Markdown per crawler e assistenti AI.
- `robots.txt` — Direttive per i motori di ricerca.
- `sitemap.xml` — Mappa URL indicizzabili.
- `privacy.html` e `termini.html` — Bozze legali da completare con ragione sociale / P.IVA prima della pubblicazione definitiva.
- `netlify.toml` — Header di sicurezza e `Content-Type` corretto per `llms.txt`.

## Prima del collegamento all'hosting

1. Sostituisci gli URL `https://relevers.app` se la PWA principale girerà su un sottodominio (es. `https://app.relevers.app`) lasciando la home su `https://relevers.app`.
2. Completa i campi `[Inserire ...]` in `privacy.html` e revisiona `termini.html`.
3. Aggiungi un'immagine Open Graph (`og-image.png`, 1200×630) e il tag `og:image` in `index.html` per migliorare l'anteprima quando condividi il link su WhatsApp/Instagram.
4. Verifica la mail di contatto `info@relevers.app`.

## Deploy rapido

- **Netlify / Cloudflare Pages / Vercel:** importa la repository senza alcun comando di build e imposta la directory pubblica alla root (`.`).
