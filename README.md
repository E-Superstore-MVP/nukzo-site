# Nukzo — landing page

Published at [nukzo.in](https://nukzo.in). A push to `main` builds this site and deploys it
with GitHub Pages.

A single-page React site (plain JavaScript, no TypeScript, no router) that explains the Nukzo
concept, the customer and seller apps, the download links, and how to reach support.

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5174
```

`npm run build` writes a static bundle to `dist/` and copies `index.html` onto each legal path
so GitHub Pages can serve those URLs directly. Unknown paths, including `/shop/<id>`, are served
from `404.html` so the page can still read the address.

## Legal and about pages

Customers and shops get separate pages, because the apps collect different things and have
different rules:

| Path | Page |
| --- | --- |
| `/customer/about` | About Nukzo |
| `/customer/privacy` | Customer Privacy Policy |
| `/customer/terms` | Customer Terms & Conditions |
| `/seller/about` | About Nukzo Seller |
| `/seller/privacy` | Shop Privacy Policy |
| `/seller/terms` | Shop Terms & Conditions |

They are rendered by [`src/legal/LegalPage.jsx`](src/legal/LegalPage.jsx); their copy lives in
[`src/legal/legalContent.js`](src/legal/legalContent.js), where each page names its `role`
(`customer` / `seller`) and `kind` (`about` / `terms` / `privacy`) so the page switcher works.
The old single-role URLs `/privacy`, `/terms` and `/about` still resolve, to the customer pages.

There is no router: `src/App.jsx` reads `window.location.pathname` once and renders the landing
page for every other path.

Because of that, a static host must fall back to `index.html` for unknown paths, otherwise a direct
visit to `/customer/privacy` returns 404. Vite's dev server already does this; on a plain file server
add a rewrite (or copy `index.html` into each path's directory after a build).

## Shared shop links (`/shop/<id>`)

A shop link such as `https://nukzo.in/shop/<id>` is an **Android App Link**: once
`/.well-known/assetlinks.json` is served from that domain and lists the app's signing certificate,
Android opens the Nukzo customer app directly and this site is never fetched. When the app is not
installed, the link loads [`src/ShopLinkPage.jsx`](src/ShopLinkPage.jsx), which offers "Open in
Nukzo" and the Play Store listing.

- `public/.well-known/assetlinks.json` is copied to `dist/` by `npm run build`, so the site has to be
  what `nukzo.in` serves at the root (not the API gateway). It is `application/json`, no auth, no
  redirect.
- It contains the **debug** signing certificate of this machine. Every build that installs the app
  needs its own SHA-256 in that list — in particular the **Play App Signing** certificate, which is
  what Play-installed copies use (Play Console → *Test and release* → *Setup* → *App integrity* →
  *App signing key certificate* → SHA-256). A release build signed with your own upload keystore
  needs that certificate added too.
- `www.nukzo.in` is in the app's link filter as well. Serve the same file there (or drop the `www`
  hosts from the manifest and the iOS entitlement) so the `www` links are not half-configured.

No Firebase is involved: App Links and iOS Universal Links are free parts of the two operating
systems. Firebase Dynamic Links — the older way to do this — is deprecated and stops serving links on
25 August 2025, so it is not used here.

Verification, testing and the iOS side are documented in the app repository as `docs/DEEP_LINKS.md`.

## Edit the real-world details first

Everything that depends on live information is in [`src/site.config.js`](src/site.config.js):

| Field | What to change |
| --- | --- |
| `contact.email` | Support inbox (`getnukzo.in@gmail.com`) |
| `contact.phones` | Support numbers, in listing order (`+91 79904 70462`, `+91 79905 58210`) |
| `contact.hours` | Support hours |
| `playStore.customer` / `playStore.seller` | Play Store listing URLs (already point at the real package ids `com.nukzo.customer` / `com.nukzo.seller`; they resolve once each listing is published) |
| `appStore` | Set a real App Store URL when the iOS build ships |

Copy, sections and layout live in [`src/App.jsx`](src/App.jsx); colours and spacing are the
`--indigo` / `--gold` / `--lilac` tokens at the top of [`src/styles.css`](src/styles.css), taken
from the apps' own `AppColors.kt` (`#2C2967`, `#FFC443`, `#E9E8F7`).

## Brand mark

The pin logo in `public/` is cut from the same artwork the Android launcher icons use
(`shared/src/commonMain/composeResources/drawable/nukzo_mark.png`, ink `#161739`):

| File | Use |
| --- | --- |
| `public/nukzo-mark.png` | Navy pin for light surfaces (nav, phone mockups, app cards) |
| `public/nukzo-mark-light.png` | White pin for the dark footer |
| `public/favicon.png` | Browser tab / home-screen icon |

If the artwork changes, re-crop it from the shared drawable rather than editing these by hand.

## Fonts

The page loads **Plus Jakarta Sans** from Google Fonts, the same family the apps bundle. If the
page must work offline, self-host the font files instead of using the `<link>` in `index.html`.
