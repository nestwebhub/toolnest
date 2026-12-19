# ToolNest — free online tools (static site)

Plain HTML/CSS/JS. No build step, no backend, no external APIs or CDNs.
Every tool runs client-side in the browser.

## Run locally
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000
    # then visit http://localhost:8000

## Publish on GitHub Pages
1. Push this folder's contents to a GitHub repository.
2. In the repo: Settings → Pages → Source: "Deploy from a branch",
   branch `main`, folder `/ (root)`. Save.
3. Your site appears at `https://<username>.github.io/<repo>/`.

## Before going live (SEO placeholders)
- Canonical and `og:url` tags currently use relative placeholder paths
  (e.g. `./age-calculator.html`). Replace them with absolute URLs once the
  final domain is known.
- Add an `og:image` (1200×630) and a Pinterest domain-verification meta tag
  (a commented placeholder is in each page's `<head>`) after claiming the
  site on Pinterest.
- Add `sitemap.xml` / `robots.txt` with absolute URLs once the domain is set.
- "ToolNest" is placeholder branding — rename in the header/footer of each
  page if desired.

## Tools
Age Calculator · BMI Calculator · Password Generator · Word Counter ·
QR Code Generator (self-contained encoder, EC level M, up to 213 bytes) ·
Unit Converter · Percentage Calculator · Image Compressor/Resizer ·
Loan/EMI Calculator · Random Name & Number Picker
