import { useEffect } from "react";
import { site } from "./site.config.js";

/*
 * The page a shared shop link (`https://nukzo.in/shop/<id>`) lands on when the app is not
 * installed, or when its App Link is not verified yet. With Android App Links working, the
 * operating system opens the app before this page is ever fetched; the browser only gets here in
 * the "no app" case, so the page's job is to offer the app and the Play Store listing.
 */

const Mark = ({ size = 34, tone = "ink" }) => (
  <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
    <img src={tone === "light" ? "/nukzo-mark-light.png" : "/nukzo-mark.png"} alt="" />
  </span>
);

export default function ShopLinkPage({ shopId }) {
  const { playStore } = site;
  const linkUrl = `https://nukzo.in/shop/${shopId}`;
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  /*
   * Android: an `intent://` URL opens Nukzo when the package is installed and sends the browser
   * to the Play Store listing when it is not (`S.browser_fallback_url`). This path needs no
   * Firebase and no domain verification, so it also works while `assetlinks.json` is incomplete.
   * iOS: the app registers the `nukzo` scheme (`CFBundleURLSchemes`), which opens the shop when
   * it is installed; otherwise the App Store button below is what the reader has.
   */
  const openHref = isAndroid
    ? `intent://nukzo.in/shop/${shopId}#Intent;scheme=https;package=com.nukzo.customer;S.browser_fallback_url=${encodeURIComponent(
        playStore.customer,
      )};end`
    : isIos
      ? `nukzo://shop/${shopId}`
      : linkUrl;

  useEffect(() => {
    document.title = `Nukzo — shop ${shopId}`;
    window.scrollTo(0, 0);
  }, [shopId]);

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <a className="nav__brand" href="/">
            <Mark />
            <span>
              Nukzo<em>Neighbourhood marketplace</em>
            </span>
          </a>
          <a className="nav__cta" href="/">
            Back to the site
          </a>
        </div>
      </header>

      <main className="section">
        <div className="wrap">
          <div className="contact">
            <div className="contact__copy">
              <p className="eyebrow">Shop link</p>
              <h2>Open this shop in Nukzo.</h2>
              <p>
                This link opens a shop inside the Nukzo app, where you can see its live stock,
                prices and pickup times. If Nukzo is already on your phone, the button below takes
                you straight there. If it isn't, the listing is one tap away.
              </p>
              <p className="contact__note">
                Shop reference: <code>{shopId}</code>
              </p>
              <div className="contact__actions">
                {isAndroid || isIos ? (
                  <a className="btn btn--primary" href={openHref}>
                    Open in Nukzo
                  </a>
                ) : null}
                <a
                  className="btn btn--outline"
                  href={playStore.customer}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Nukzo on Google Play
                </a>
              </div>
              <p className="contact__note">
                Nukzo customer app · <code>com.nukzo.customer</code> · Android 8.0 and above. The
                iPhone app is on its way to the App Store.
              </p>
            </div>

            <aside className="contact__card">
              <h3>Why the shop didn't open</h3>
              <dl>
                <div>
                  <dt>The app opens the shop by itself</dt>
                  <dd>
                    When Nukzo is installed and Android has verified this site for it, tapping the
                    shared link opens the shop directly — this page is not shown at all.
                  </dd>
                </div>
                <div>
                  <dt>You are seeing this page</dt>
                  <dd>
                    Either Nukzo is not installed yet, or Android has not finished verifying the
                    link on this device. The buttons above work in both cases.
                  </dd>
                </div>
                <div>
                  <dt>Installed but still lands here</dt>
                  <dd>
                    Open the link from WhatsApp, Gmail or Messages rather than typing it into the
                    address bar. Reinstall the app once if it was installed before the site was set
                    up, so Android refreshes the association.
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="wrap footer__base">
          <span>© {new Date().getFullYear()} Nukzo. All rights reserved.</span>
          <span>
            <a href="/">nukzo.in</a> · <a href="/customer/privacy">Privacy</a> ·{" "}
            <a href="/customer/terms">Terms</a>
          </span>
        </div>
      </footer>
    </>
  );
}
