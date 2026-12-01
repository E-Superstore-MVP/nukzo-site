# Nukzo — landing page

A single-page React site (plain JavaScript, no TypeScript, no router) that explains the Nukzo
concept, the customer and seller apps, the download links, and how to reach support.

This is a standalone sub-project: it has its own `package.json` and does not take part in the
Gradle build.

## Run it

```bash
cd marketing-site
npm install
npm run dev      # http://127.0.0.1:5174
```

`npm run build` writes a static bundle to `marketing-site/dist/`.

## Edit the real-world details first

Everything that depends on live information is in [`src/site.config.js`](src/site.config.js):

| Field | What to change |
| --- | --- |
| `contact.email` | Support inbox (currently a placeholder, `support@nukzo.app`) |
| `contact.phone` / `phoneHref` | Support number |
| `contact.hours` | Support hours |
| `playStore.customer` / `playStore.seller` | Play Store listing URLs (already point at the real package ids `com.nukzo.customer` / `com.nukzo.seller`; they resolve once each listing is published) |
| `appStore` | Set a real App Store URL when the iOS build ships |

Copy, sections and layout live in [`src/App.jsx`](src/App.jsx); colours and spacing are the
`--indigo` / `--gold` / `--lilac` tokens at the top of [`src/styles.css`](src/styles.css), taken
from the apps' own `AppColors.kt` (`#2C2967`, `#FFC443`, `#E9E8F7`).

## Fonts

The page loads **Plus Jakarta Sans** from Google Fonts, the same family the apps bundle. If the
page must work offline, self-host the font files instead of using the `<link>` in `index.html`.
