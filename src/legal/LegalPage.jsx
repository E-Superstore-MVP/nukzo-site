import { Fragment, useEffect } from "react";
import { site } from "../site.config.js";
import { legalPages } from "./legalContent.js";

/* The pin logo is the same artwork the main page uses (`public/nukzo-mark.png`). */
const Mark = ({ size = 34, tone = "ink" }) => (
  <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
    <img src={tone === "light" ? "/nukzo-mark-light.png" : "/nukzo-mark.png"} alt="" />
  </span>
);

/* Renders **bold** inside a paragraph without pulling in a Markdown library. */
const Rich = ({ children }) => {
  const parts = String(children).split(/\*\*(.+?)\*\*/g);

  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
      )}
    </>
  );
};

export default function LegalPage({ doc }) {
  const { contact } = site;
  // Each page belongs to one side, so the switcher offers the same document for
  // the other side and the other two documents for this one.
  const otherRole = doc.role === "customer" ? "seller" : "customer";
  const pages = Object.values(legalPages);
  const crossRole = pages.filter((page) => page.role === otherRole);
  const sameRoleOthers = pages.filter(
    (page) => page.role === doc.role && page.kind !== doc.kind
  );
  const supportHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Nukzo — ${doc.title}`
  )}`;

  useEffect(() => {
    document.title = `${doc.title} — Nukzo`;
    // A deep link such as /customer/privacy#retention must keep that section in view; only a
    // plain page open starts at the top.
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [doc.title]);

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <a className="nav__brand" href="/">
            <Mark size={34} />
            <span>
              Nukzo<em>Neighbourhood marketplace</em>
            </span>
          </a>
          <nav className="nav__links" aria-label="Legal pages">
            <a href="/">Home</a>
            <a href={`/${doc.role}/about`}>About</a>
            <a href={`/${doc.role}/privacy`}>Privacy Policy</a>
            <a href={`/${doc.role}/terms`}>Terms &amp; Conditions</a>
          </nav>
          <a className="nav__cta" href="/#download">
            Get the app
          </a>
        </div>
      </header>

      <main className="legal">
        <div className="wrap legal__inner">
          <aside className="legal__aside">
            <h4>On this page</h4>
            {doc.sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.heading}
              </a>
            ))}
          </aside>

          <article className="legal__doc">
            <p className="eyebrow">{doc.eyebrow}</p>
            <h1>{doc.title}</h1>
            <p className="legal__meta">{doc.summary}</p>
            <p className="legal__intro">{doc.intro}</p>

            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="legal__section">
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((text) => (
                  <p key={text}>
                    <Rich>{text}</Rich>
                  </p>
                ))}
                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>
                        <Rich>{item}</Rich>
                      </li>
                    ))}
                  </ul>
                )}
                {section.paragraphsAfter?.map((text) => (
                  <p key={text} className="legal__after">
                    <Rich>{text}</Rich>
                  </p>
                ))}
              </section>
            ))}

            <div className="legal__foot">
              {doc.contactNote}{" "}
              <a href={supportHref}>{contact.email}</a> or{" "}
              {contact.phones.map((phone, index) => (
                <span key={phone.href}>
                  {index > 0 && " or "}
                  <a href={`tel:${phone.href}`}>{phone.display}</a>
                </span>
              ))}
              . {contact.hours},{" "}
              {contact.replyTime.replace(/\.$/, "").toLowerCase()}.
            </div>

            <div className="legal__switch">
              <p>
                {doc.role === "customer" ? "Run a shop on Nukzo?" : "Shopping on Nukzo?"}{" "}
                {crossRole.map((page, index) => (
                  <Fragment key={page.path}>
                    {index > 0 && " · "}
                    <a href={page.path}>{page.title}</a>
                  </Fragment>
                ))}
              </p>
              <p>
                More for {doc.role === "customer" ? "customers" : "shops"}:{" "}
                {sameRoleOthers.map((page, index) => (
                  <Fragment key={page.path}>
                    {index > 0 && " · "}
                    <a href={page.path}>{page.title}</a>
                  </Fragment>
                ))}
              </p>
            </div>
          </article>
        </div>
      </main>

      <footer className="footer">
        <div className="wrap footer__grid">
          <div className="footer__brand">
            <Mark size={36} tone="light" />
            <div>
              <strong>Nukzo</strong>
              <span>{site.tagline}</span>
            </div>
          </div>
          <div className="footer__col">
            <h4>Product</h4>
            <a href="/">Home</a>
            <a href="/#how">How it works</a>
            <a href="/#apps">The two apps</a>
            <a href="/#download">Download</a>
          </div>
          <div className="footer__col">
            <h4>Legal</h4>
            <a href="/customer/about">About Nukzo</a>
            <a href="/customer/privacy">Customer privacy</a>
            <a href="/customer/terms">Customer terms</a>
            <a href="/seller/about">About Nukzo Seller</a>
            <a href="/seller/privacy">Shop privacy</a>
            <a href="/seller/terms">Shop terms</a>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <a href={supportHref}>{contact.email}</a>
            {contact.phones.map((phone) => (
              <a key={phone.href} href={`tel:${phone.href}`}>
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent(
              "Nukzo — reporting a problem"
            )}`}>
              Report a problem
            </a>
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
