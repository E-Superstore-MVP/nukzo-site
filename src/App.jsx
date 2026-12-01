import { site } from "./site.config.js";

/* ------------------------------------------------------------------ icons */

const Icon = ({ children, size = 20 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Pin = (p) => (
  <Icon {...p}>
    <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </Icon>
);

const Bag = (p) => (
  <Icon {...p}>
    <path d="M4.5 8h15l-1.2 11.2a1.6 1.6 0 0 1-1.6 1.4H7.3a1.6 1.6 0 0 1-1.6-1.4L4.5 8Z" />
    <path d="M9 8V6.6A3 3 0 0 1 12 3.6a3 3 0 0 1 3 3V8" />
  </Icon>
);

const Clock = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M12 7.6V12l3 1.8" />
  </Icon>
);

const Store = (p) => (
  <Icon {...p}>
    <path d="M4 9.4V19a1.4 1.4 0 0 0 1.4 1.4h13.2A1.4 1.4 0 0 0 20 19V9.4" />
    <path d="M3.2 9.4 5 4.2h14l1.8 5.2a2.6 2.6 0 0 1-4.9 1.2 2.6 2.6 0 0 1-4.9 0 2.6 2.6 0 0 1-4.9 0 2.6 2.6 0 0 1-4.9-1.2Z" />
    <path d="M9.6 20.4v-4.6h4.8v4.6" />
  </Icon>
);

const Key = (p) => (
  <Icon {...p}>
    <circle cx="8.4" cy="15.6" r="3.6" />
    <path d="m11 13 8-8M16.4 7.6l2 2M19 5l1.8 1.8" />
  </Icon>
);

const Rupee = (p) => (
  <Icon {...p}>
    <path d="M7 4.5h10M7 9h10M15.5 4.5c0 3.4-2 6-5.5 6l6 9" />
  </Icon>
);

const Check = (p) => (
  <Icon {...p}>
    <path d="m5 12.6 4.4 4.4L19 7.4" />
  </Icon>
);

const Arrow = (p) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const Mail = (p) => (
  <Icon {...p}>
    <rect x="3" y="5.4" width="18" height="13.2" rx="2.2" />
    <path d="m4.4 7.2 7.6 5.6 7.6-5.6" />
  </Icon>
);

const Phone = (p) => (
  <Icon {...p}>
    <path d="M7.2 3.6h2.2l1.6 4-2 1.4a11 11 0 0 0 5.9 5.9l1.4-2 4 1.6v2.2a2.4 2.4 0 0 1-2.6 2.4C11.4 18.6 5.4 12.6 4.8 6.2A2.4 2.4 0 0 1 7.2 3.6Z" />
  </Icon>
);

const GooglePlay = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path
      fill="currentColor"
      d="M3.6 2.4a1.6 1.6 0 0 0-.5 1.2v16.8c0 .5.2.9.5 1.2l9.2-9.6-9.2-9.6Z"
      opacity=".75"
    />
    <path
      fill="currentColor"
      d="m15.2 14.4-2.4-2.4 2.4-2.4 3.9 2.2c.9.5.9 1.8 0 2.3l-3.9 2.3Z"
    />
    <path
      fill="currentColor"
      d="m4.4 2.1 10.1 5.8-2.1 2.1L4.4 2.1Zm0 19.8 8-7.9 2.1 2.1-10.1 5.8Z"
      opacity=".9"
    />
  </svg>
);

const Apple = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path
      fill="currentColor"
      d="M16.5 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.8-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.2 2.6 2.1 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.9-1.1 2.6-2.1.5-.8.8-1.6 1-2.3-.1 0-2.2-.8-2.2-3.2ZM14.4 6.2c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2Z"
    />
  </svg>
);

/* --------------------------------------------------------------- brand mark */

const Mark = ({ size = 40, radius = 0.28 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <rect width="64" height="64" rx={64 * radius} fill="#2C2967" />
    <path
      d="M42.5 22.4c-2-3-5.4-4.9-9.4-4.9-6.3 0-10.8 4.3-10.8 10 0 5.1 3.6 8 9.3 9.3l3 .7c3.4.8 4.6 1.8 4.6 3.5 0 2-2 3.4-5 3.4-3.4 0-6-1.6-7.6-4.3l-5.4 4.1c2.4 4 6.8 6.4 12.8 6.4 6.9 0 11.6-4.1 11.6-10.2 0-5.1-3.2-8.1-9.6-9.6l-3-.7c-3.2-.7-4.3-1.7-4.3-3.3 0-1.8 1.8-3.1 4.6-3.1 2.9 0 5 1.2 6.4 3.4l5.4-3.7Z"
      fill="#FFC443"
    />
  </svg>
);

/* ------------------------------------------------------------- phone mockups */

function CustomerPhone() {
  return (
    <div className="phone phone--customer" aria-hidden="true">
      <div className="phone__top">
        <Mark size={22} radius={0.3} />
        <div>
          <strong>Nukzo</strong>
          <span>Local shops, ready when you are.</span>
        </div>
      </div>

      <div className="phone__location">
        <span className="phone__pin">
          <Pin size={14} />
        </span>
        <div>
          <em>Current location</em>
          <b>MG Road, Ahmedabad</b>
        </div>
      </div>

      <div className="phone__search">
        <span>Search products and shops…</span>
        <i>
          <Arrow size={12} />
        </i>
      </div>

      <p className="phone__eyebrow">Popular near you</p>
      <div className="phone__grid">
        <div className="mini-card">
          <div className="mini-card__img mini-card__img--a" />
          <b>Fresh paneer</b>
          <span>Sharma Dairy</span>
          <strong>₹120</strong>
        </div>
        <div className="mini-card">
          <div className="mini-card__img mini-card__img--b" />
          <b>Basmati rice 5kg</b>
          <span>Patel Kirana</span>
          <strong>₹540</strong>
        </div>
      </div>

      <div className="phone__tabbar">
        <span className="is-active">Home</span>
        <span>Aisles</span>
        <span>Nearby</span>
        <span>Bookings</span>
        <span>Profile</span>
      </div>
    </div>
  );
}

function SellerPhone() {
  return (
    <div className="phone phone--seller" aria-hidden="true">
      <div className="phone__hero">
        <div>
          <em>Welcome back</em>
          <b>Patel Kirana</b>
        </div>
        <span className="pill pill--open">Open</span>
      </div>

      <div className="phone__toggle">
        <div>
          <b>Shop is open</b>
          <span>Customers can pre-book now</span>
        </div>
        <i className="switch" />
      </div>

      <div className="phone__stats">
        <div>
          <b>24</b>
          <span>Active products</span>
        </div>
        <div>
          <b>6</b>
          <span>New bookings</span>
        </div>
        <div>
          <b>2</b>
          <span>Low stock</span>
        </div>
        <div>
          <b>9</b>
          <span>Today's pickups</span>
        </div>
      </div>

      <p className="phone__eyebrow">Recent activity</p>
      <ul className="phone__feed">
        <li>
          <span className="dot" /> Booking <b>#NK-4821</b> marked ready
        </li>
        <li>
          <span className="dot" /> Stock updated: Atta 10kg
        </li>
        <li>
          <span className="dot" /> New booking from Riya S.
        </li>
      </ul>

      <div className="phone__tabbar">
        <span className="is-active">Home</span>
        <span>Products</span>
        <span>Bookings</span>
        <span>Stock</span>
        <span>Profile</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export default function App() {
  const { contact, playStore, appStore } = site;
  const mailto = `mailto:${contact.email}`;
  const reportMailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    "Nukzo — reporting a problem"
  )}`;

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <a className="nav__brand" href="#top">
            <Mark size={34} />
            <span>
              Nukzo<em>Neighbourhood marketplace</em>
            </span>
          </a>
          <nav className="nav__links" aria-label="Page sections">
            <a href="#concept">The idea</a>
            <a href="#how">How it works</a>
            <a href="#apps">The two apps</a>
            <a href="#download">Download</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav__cta" href="#download">
            Get the app
          </a>
        </div>
      </header>

      <main id="top">
        {/* ------------------------------------------------------------ hero */}
        <section className="hero">
          <div className="hero__glow" aria-hidden="true" />
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">Reserve now · Pick up at the counter</p>
              <h1>
                Local shops,
                <br />
                <span>ready when you are.</span>
              </h1>
              <p className="lede">
                Nukzo is a neighbourhood marketplace. Find a shop near you, pre-book what you need,
                pay a small advance, then collect it at the counter with a pickup code — no
                delivery wait, no standing in a queue.
              </p>
              <div className="hero__actions">
                <a className="store-btn" href={playStore.customer} target="_blank" rel="noreferrer">
                  <GooglePlay />
                  <span>
                    <em>Get it on</em>
                    Google Play
                  </span>
                </a>
                <a className="store-btn store-btn--ghost" href="#download">
                  <Apple />
                  <span>
                    <em>iPhone version</em>
                    In the works
                  </span>
                </a>
              </div>
              <ul className="hero__facts">
                <li>
                  <Check size={16} /> Two apps, one experience
                </li>
                <li>
                  <Check size={16} /> English · हिन्दी · ગુજરાતી
                </li>
                <li>
                  <Check size={16} /> Android &amp; iOS
                </li>
              </ul>
            </div>

            <div className="hero__art">
              <div className="hero__phone-wrap">
                <CustomerPhone />
              </div>
              <div className="hero__float">
                <span className="hero__float-icon">
                  <Key size={18} />
                </span>
                <div>
                  <b>Pickup code ready</b>
                  <span>4 8 2 1</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- concept */}
        <section id="concept" className="section">
          <div className="wrap">
            <div className="section__head">
              <p className="eyebrow">The idea in one line</p>
              <h2>Shops keep their shelves. You just skip the trip.</h2>
              <p className="section__sub">
                Everything you book is picked up in person, so shops never pack, ship or deliver.
                That is why prices stay local and collection is quick.
              </p>
            </div>

            <div className="cards cards--3">
              <article className="card">
                <span className="card__icon">
                  <Store size={22} />
                </span>
                <h3>Real shops, nearby</h3>
                <p>
                  Every shop on Nukzo is a physical store in your area, with its own photos,
                  address, business hours and live stock. Distance and open/closed are shown before
                  you tap in.
                </p>
              </article>
              <article className="card">
                <span className="card__icon">
                  <Bag size={22} />
                </span>
                <h3>Pre-book, not pre-pay</h3>
                <p>
                  Reserve items from one or several shops in a single cart. You pay the balance at
                  the counter when you collect, so what you see is what you pay.
                </p>
              </article>
              <article className="card">
                <span className="card__icon">
                  <Clock size={22} />
                </span>
                <h3>Collect on your time</h3>
                <p>
                  Choose a pickup slot that suits you. The shop gets the booking instantly and keeps
                  your items aside until you arrive with the pickup code.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ how */}
        <section id="how" className="section section--tint">
          <div className="wrap">
            <div className="section__head">
              <p className="eyebrow">How it works</p>
              <h2>Three steps from “I need it” to “it's in my bag”.</h2>
            </div>

            <ol className="steps">
              <li className="step">
                <span className="step__num">01</span>
                <div>
                  <h3>Find a shop near you</h3>
                  <p>
                    Sign in with your mobile number and a one-time code, or browse as a guest. Home,
                    Aisles and Nearby show the shops and products closest to your location.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step__num">02</span>
                <div>
                  <h3>Fill your cart and pick a slot</h3>
                  <p>
                    Add items from as many shops as you like. Choose a pickup time, confirm your name
                    and number, and add a note for the shopkeeper if it helps.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step__num">03</span>
                <div>
                  <h3>Show your pickup code and go</h3>
                  <p>
                    You get a booking reference and a six-digit pickup code. The shop verifies it,
                    you pay the balance at the counter, and the booking is complete.
                  </p>
                </div>
              </li>
            </ol>

            <div className="split">
              <div className="note-card">
                <span className="card__icon card__icon--gold">
                  <Rupee size={22} />
                </span>
                <div>
                  <h3>The 10% advance, explained</h3>
                  <p>
                    Orders above ₹2,000 ask for a 10% advance online so shops can hold high-value
                    stock with confidence. The advance is deducted from your total; everything else
                    is paid at pickup. Smaller orders need no advance at all.
                  </p>
                </div>
              </div>
              <div className="note-card">
                <span className="card__icon">
                  <Key size={22} />
                </span>
                <div>
                  <h3>One code per pickup</h3>
                  <p>
                    The pickup code is generated for your booking only. It appears in the app and in
                    your booking details, so nothing is shared by message or screenshotted around
                    the shop.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- apps */}
        <section id="apps" className="section">
          <div className="wrap">
            <div className="section__head">
              <p className="eyebrow">Two apps</p>
              <h2>One for shopping. One for selling.</h2>
              <p className="section__sub">
                Nukzo and Nukzo Seller are separate installs, so a customer never lands in
                shop-owner screens and a shopkeeper never has to look at a checkout flow.
              </p>
            </div>

            <div className="apps">
              <article className="app-card">
                <div className="app-card__head">
                  <Mark size={44} />
                  <div>
                    <h3>Nukzo</h3>
                    <p>For customers</p>
                  </div>
                  <span className="tag">com.nukzo.customer</span>
                </div>
                <p className="app-card__lede">
                  Browse the neighbourhood, build one cart across shops, and collect when it suits
                  you.
                </p>
                <ul className="ticks">
                  <li>Home feed, aisles, nearby shops and search</li>
                  <li>Product pages with live stock and shop details</li>
                  <li>Multi-shop cart, pickup slots and advance payment</li>
                  <li>Bookings, pickup codes, cancellations and notifications</li>
                  <li>Saved addresses, profile and three languages</li>
                </ul>
                <div className="app-card__tabs">
                  <span>Home</span>
                  <span>Aisles</span>
                  <span>Nearby</span>
                  <span>Bookings</span>
                  <span>Profile</span>
                </div>
              </article>

              <article className="app-card app-card--seller">
                <div className="app-card__head">
                  <Mark size={44} />
                  <div>
                    <h3>Nukzo Seller</h3>
                    <p>For shopkeepers</p>
                  </div>
                  <span className="tag">com.nukzo.seller</span>
                </div>
                <p className="app-card__lede">
                  Put your shop online in four short steps, then run products, stock and pickups from
                  one place.
                </p>
                <ul className="ticks">
                  <li>Shop onboarding with map-pinned address and hours</li>
                  <li>Products with photos, pricing and categories</li>
                  <li>Bookings you accept, mark ready and complete with a code</li>
                  <li>Stock levels, low-stock alerts and change history</li>
                  <li>Shop QR code, customer preview and payout status</li>
                </ul>
                <div className="app-card__tabs">
                  <span>Home</span>
                  <span>Products</span>
                  <span>Bookings</span>
                  <span>Stock</span>
                  <span>Profile</span>
                </div>
              </article>
            </div>

            <div className="seller-strip">
              <div className="seller-strip__copy">
                <p className="eyebrow">Own a shop?</p>
                <h3>Bring your counter online in an afternoon.</h3>
                <p>
                  Add your shop, upload a few products and set your hours. Bookings arrive with a
                  pickup time, so you know what to keep aside and when.
                </p>
              </div>
              <div className="seller-strip__art">
                <SellerPhone />
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ languages */}
        <section className="section section--ink">
          <div className="wrap langs">
            <div>
              <p className="eyebrow eyebrow--gold">Made for local counters</p>
              <h2>Your language, everywhere.</h2>
              <p>
                Nukzo ships in English, Hindi and Gujarati. Switch language from the sign-in screen
                or from Settings at any time — the app re-renders in place, and the language you pick
                is also used for OTP messages and support replies.
              </p>
            </div>
            <div className="langs__pills">
              <span>English</span>
              <span className="is-active">हिन्दी</span>
              <span>ગુજરાતી</span>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- download */}
        <section id="download" className="section">
          <div className="wrap">
            <div className="section__head">
              <p className="eyebrow">Download</p>
              <h2>Get Nukzo on your phone.</h2>
              <p className="section__sub">
                Android is available on Google Play today. The iPhone version is built from the same
                codebase and is on its way to the App Store.
              </p>
            </div>

            <div className="stores">
              <article className="store-card">
                <div className="store-card__top">
                  <span className="store-card__logo store-card__logo--play">
                    <GooglePlay size={26} />
                  </span>
                  <div>
                    <h3>Google Play</h3>
                    <p>Android 8.0 and above</p>
                  </div>
                  <span className="tag tag--live">Available</span>
                </div>
                <div className="store-card__actions">
                  <a className="store-btn" href={playStore.customer} target="_blank" rel="noreferrer">
                    <GooglePlay />
                    <span>
                      <em>Get it on</em>
                      Nukzo
                    </span>
                  </a>
                  <a
                    className="store-btn store-btn--ghost"
                    href={playStore.seller}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GooglePlay />
                    <span>
                      <em>Get it on</em>
                      Nukzo Seller
                    </span>
                  </a>
                </div>
                <p className="store-card__foot">
                  Opened the link before the listing went live? It will take you straight to the app
                  page as soon as Play publishes it.
                </p>
              </article>

              <article className="store-card store-card--soon">
                <div className="store-card__top">
                  <span className="store-card__logo store-card__logo--apple">
                    <Apple size={26} />
                  </span>
                  <div>
                    <h3>App Store</h3>
                    <p>iPhone and iPad</p>
                  </div>
                  <span className="tag tag--soon">{appStore.badgeMessage}</span>
                </div>
                <div className="soon-body">
                  <h4>We're working on it — properly.</h4>
                  <p>
                    The iPhone app is in the works. It isn't a rushed port either: it runs the same
                    screens, the same bookings and the same pickup codes as Android, and we're
                    polishing it for Apple's review before we hand it to you.
                  </p>
                  <p>
                    We'd rather ship it once, working, than early. Want a note the day it goes live?
                    Write to us and we'll tell you first.
                  </p>
                </div>
                <a className="text-link" href={mailto}>
                  <Mail size={17} /> Tell me when the iPhone app is out
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- faq */}
        <section className="section section--tint">
          <div className="wrap wrap--narrow">
            <div className="section__head">
              <p className="eyebrow">Good to know</p>
              <h2>Questions people ask first.</h2>
            </div>

            <div className="faq">
              <details>
                <summary>Is Nukzo a delivery app?</summary>
                <p>
                  No. Nukzo is pickup-only. You reserve items online and collect them from the shop
                  counter, which keeps prices local and collection quick.
                </p>
              </details>
              <details>
                <summary>Do I pay the full amount online?</summary>
                <p>
                  Only orders above ₹2,000 need a 10% advance to hold stock. Everything else — and
                  the remaining balance of any order — is paid at pickup.
                </p>
              </details>
              <details>
                <summary>How do I sign in?</summary>
                <p>
                  With your mobile number and a one-time code sent by SMS. There is no password to
                  remember. Customers can also browse as a guest before signing in.
                </p>
              </details>
              <details>
                <summary>What if a shop can't fulfil my booking?</summary>
                <p>
                  The shop can reject or cancel a booking before pickup. You are notified in the app,
                  the booking shows as cancelled, and any advance paid is returned.
                </p>
              </details>
              <details>
                <summary>How do I list my shop?</summary>
                <p>
                  Install Nukzo Seller, sign in with your mobile number, and complete the four-step
                  onboarding: shop details, map-pinned address, contact and business hours. You can
                  add products straight after.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- contact */}
        <section id="contact" className="section">
          <div className="wrap">
            <div className="contact">
              <div className="contact__copy">
                <p className="eyebrow">We're here to help</p>
                <h2>Talk to the Nukzo team.</h2>
                <p>
                  Bookings, payments, your account, a shop that looks off, or a partnership idea —
                  one inbox handles all of it. Tell us the booking reference if you have one and we
                  will pick it up from there.
                </p>
                <ul className="contact__list">
                  <li>
                    <Mail size={18} />
                    <a href={mailto}>{contact.email}</a>
                  </li>
                  {contact.phones.map((item) => (
                    <li key={item.href}>
                      <Phone size={18} />
                      <a href={`tel:${item.href}`}>{item.label}</a>
                    </li>
                  ))}
                  <li>
                    <Clock size={18} />
                    <span>{contact.hours}</span>
                  </li>
                </ul>
                <div className="contact__actions">
                  <a className="btn btn--primary" href={mailto}>
                    Email support
                  </a>
                  <a className="btn btn--outline" href={reportMailto}>
                    Report a problem
                  </a>
                </div>
                <p className="contact__note">{contact.replyTime}</p>
              </div>

              <aside className="contact__card">
                <h3>Faster answers</h3>
                <dl>
                  <div>
                    <dt>Booking issue</dt>
                    <dd>Include the booking reference (e.g. NK-4821) and the shop name.</dd>
                  </div>
                  <div>
                    <dt>Payment query</dt>
                    <dd>Mention the amount and whether it was the advance or the counter payment.</dd>
                  </div>
                  <div>
                    <dt>Shop owner</dt>
                    <dd>
                      Your shop mobile number is enough for us to find your listing. Or use Nukzo
                      Seller → Profile → Help &amp; support.
                    </dd>
                  </div>
                  <div>
                    <dt>Account access</dt>
                    <dd>Tell us the mobile number you sign in with; never send us an OTP.</dd>
                  </div>
                </dl>
                <p className="contact__warning">
                  Nukzo will never ask for your OTP or a payment to a personal account.
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__grid">
          <div className="footer__brand">
            <Mark size={36} />
            <div>
              <strong>Nukzo</strong>
              <span>{site.tagline}</span>
            </div>
          </div>
          <div className="footer__col">
            <h4>Product</h4>
            <a href="#concept">The idea</a>
            <a href="#how">How it works</a>
            <a href="#apps">Customer app</a>
            <a href="#apps">Seller app</a>
          </div>
          <div className="footer__col">
            <h4>Download</h4>
            <a href={playStore.customer} target="_blank" rel="noreferrer">
              Nukzo on Google Play
            </a>
            <a href={playStore.seller} target="_blank" rel="noreferrer">
              Nukzo Seller on Google Play
            </a>
            <a href="#download">App Store status</a>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <a href={mailto}>{contact.email}</a>
            {contact.phones.map((item) => (
              <a key={item.href} href={`tel:${item.href}`}>
                {item.label}
              </a>
            ))}
            <a href={reportMailto}>Report a problem</a>
          </div>
        </div>
        <div className="wrap footer__base">
          <span>© {new Date().getFullYear()} Nukzo. All rights reserved.</span>
          <span>
            Android apps: <code>com.nukzo.customer</code> · <code>com.nukzo.seller</code>
          </span>
        </div>
      </footer>
    </>
  );
}
