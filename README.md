# Sarah Jhean — Kinésiologie & Design Humain (site redesign)

Static, multi-page website in HTML5 / CSS3 / vanilla JavaScript. No framework, no build step, no paid library.

## Pages

| File | Page |
|---|---|
| `index.html` | Accueil — hero, intro, audiences, services, session steps, about, reviews, fee, locations, FAQ |
| `kinesiologie.html` | La kinésiologie — what it is, muscle testing, all four audiences, session flow, FAQ |
| `design-humain.html` | Design Humain — presentation, mission, 5 readings with prices, free chart, gift card, podcast, FAQ |
| `a-propos.html` | Qui suis-je — Sarah's story, training & credentials, Human Design journey |
| `tarifs.html` | Tarifs — kinesiology €50/1 h, Human Design readings, booking info, FAQ |
| `avis.html` | Avis — all 30 Google reviews (Luzy 21 + Autun 9), copied as published |
| `contact.html` | Contact — phone, emails, booking links, form, both practices with Google Maps, directions, Street View 360° |
| `english.html` | English one-page version (kinesiology, Human Design, readings, about, reviews, contact) |

Also: `css/style.css`, `js/script.js`, `images/` (logo, favicons), `sitemap.xml`, `robots.txt`, `tools/localize-images.py`.

## Run locally

Open `index.html` in a browser, or serve the folder (recommended, so all links behave as on a real host):

```bash
cd sarah-jhean-site
python3 -m http.server 8000
# then open http://localhost:8000
```

## Images

- **Logo**: the original logo, made transparent and stored in `images/`. Favicons are cut from its mandala emblem.
- **Photos**: all stored locally in `images/` as optimised JPEGs (30–400 KB). They come from:
  - **the existing website**: Sarah's portraits (`sarah-jhean-*.jpg`), the muscle-test hands, the poppy-field hero, cherry blossom, forest, holding hands, and the four audience photos;
  - **Unsplash** (free licence): `riviere-morvan.jpg` (photo-1708382339625), `village-bourgogne.jpg` (photo-1708382221772), `coquelicots.jpg` (photo-1771838026270), `the-apaisant.jpg` (photo-1524449800578).
- For sharper retina images, replace any file with Sarah's original high-resolution version using the same file name.

## Needs a backend or third-party service

1. **Contact form**: there is no server. By default the form validates the fields and then opens the visitor's email app with the message pre-filled (it says so; no fake "sent" message). To send directly from the page, create a free form at Formspree / Getform / Basin and add the endpoint to the form tag, for example `<form ... data-endpoint="https://formspree.io/f/xxxx">`. The script then posts to it and shows a real confirmation.
2. **Booking**: handled by Sarah's existing tools: Resalib (kinesiology) and Acuity (`humandesignwithsarahjhean.as.me`, Human Design). Buttons link to them.
3. **Google Maps**: embedded with the keyless `output=embed` URL. Street View 360° and directions open Google Maps. A fully embedded Street View panorama would need a Google Maps Embed API key.
4. **Reviews**: copied once (December 2026). To keep them updated automatically, use a Google Places API key or a reviews widget service.
5. **Fonts**: Google Fonts (Cormorant Garamond, Jost, Ms Madi) are loaded from Google. They can be self-hosted if preferred for GDPR.

## Brand

| Token | Value | Source |
|---|---|---|
| Red | `#A20C0C` | Logo script |
| Rose | `#C46A63` | Logo mandala lines |
| Beige | `#EFE7DF` | Logo background |
| Display font | Cormorant Garamond | Free match for the current site's Kepler serif |
| Accent script | Ms Madi | Monoline signature script close to the logo lettering |

## SEO

One H1 per page, unique titles and meta descriptions, canonical and hreflang (fr/en), Open Graph, JSON-LD (Person + two `HealthAndBeautyBusiness` locations with geo, breadcrumbs, FAQPage), descriptive alt text, lazy-loaded images, sitemap and robots.

Update the domain in `sitemap.xml`, `robots.txt` and the `canonical`/`og:url` tags if it is not `www.sarahjhean.com`.
