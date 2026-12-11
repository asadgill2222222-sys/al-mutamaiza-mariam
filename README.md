# Al Mutamaiza Mariam Tailoring & Embroidery

Static website for the tailoring and embroidery atelier in Al Rashidiya 3, Ajman.

## Pages

- `about.html`
- `atelier.html`
- `contact.html`
- `fabrics.html`
- `faq.html`
- `index.html`
- `lookbook.html`
- `services/alterations.html`
- `services/beadwork-embellishment.html`
- `services/hand-embroidery.html`
- `services/made-to-measure.html`
- `services.html`

The home URL is /. The sitemap includes all twelve content pages. Missing routes use 404.html.

## Deployment

In Vercel select the Other preset and the repository root. Leave install and build commands empty and use `.` for the output directory. The configured origin is https://al-mutamaiza-mariam.vercel.app/.

To change domains, run the command below and redeploy. It updates the HTML metadata, sitemap, robots.txt and this README. Repeated runs with the same origin leave file contents intact.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading

Responsive WebP images specify srcset, sizes, width and height. Each photo hero has a matching high-priority preload and image fetch priority. Below the hero, images load lazily and decode asynchronously. Above-the-fold font faces are preloaded. All fonts are self-hosted WOFF2 with font-display swap. Each page loads one shared stylesheet and defers the script. Use a new filename when updating an immutable cached asset.

## Publication details

The WhatsApp number 055 192 7331 awaits owner confirmation. The displayed Google rating of 4.6 was read live from Google Maps on 10 Dec 2026 and appears without a review count. Images labelled “Style inspiration” illustrate garment ideas and do not depict the client’s work.
