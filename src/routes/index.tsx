import { createFileRoute } from "@tanstack/react-router";

import {
  collections,
  featuredGuides,
  formatUsd,
  mentorshipServices,
  subjectAreas,
} from "@/content/homepage";

const storeUrl = "https://www.estore700.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "eStore700 | Global Trade Knowledge" },
      {
        name: "description",
        content:
          "Practical global-trade knowledge, verified business guides and application-based executive mentorship from eStore700.",
      },
      { property: "og:title", content: "eStore700 | Global Trade Knowledge" },
      {
        property: "og:description",
        content:
          "Practical knowledge. Better decisions. Smarter global trade. Explore eStore700's verified trade guides and executive mentorship.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Homepage,
});

function Homepage() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="eStore700 home">
            <span className="wordmark-name">eStore<span>700</span></span>
            <span className="wordmark-caption">Global trade knowledge</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#library">Trade guides</a>
            <a href="#subjects">Knowledge areas</a>
            <a href="#mentorship">Mentorship</a>
            <a href="#insights">Insights</a>
          </nav>

          <a className="header-contact" href="mailto:support@estore700.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>

          <details
            className="mobile-menu"
            onClick={(event) => {
              if (event.target instanceof HTMLAnchorElement) {
                event.currentTarget.open = false;
              }
            }}
          >
            <summary aria-label="Open navigation menu">
              <span className="menu-bars" aria-hidden="true"><i></i><i></i></span>
              <span className="menu-label">Menu</span>
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#library">Trade guides</a>
              <a href="#subjects">Knowledge areas</a>
              <a href="#mentorship">Mentorship</a>
              <a href="#insights">Insights</a>
              <a href="mailto:support@estore700.com">Get in touch</a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-gridwash" aria-hidden="true"></div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span></span> A global trade knowledge centre</p>
              <h1 id="hero-title">Navigate global trade with <em>greater knowledge</em> and confidence.</h1>
              <p className="hero-description">
                Access practical global-trade knowledge, professional business resources and experienced executive mentorship designed to help you make better-informed commercial decisions.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#library">Explore trade guides <span aria-hidden="true">↘</span></a>
                <a className="button button-outline" href="#mentorship">Discover executive mentorship <span aria-hidden="true">↘</span></a>
              </div>
              <p className="hero-footnote">Practical knowledge. Better decisions. Smarter global trade.</p>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="atlas-topline"><span>EST. 700</span><span>TRADE / KNOWLEDGE / 01</span></div>
              <svg className="atlas-graphic" viewBox="0 0 540 500" fill="none">
                <circle cx="270" cy="250" r="183" stroke="currentColor" strokeOpacity=".18" />
                <circle cx="270" cy="250" r="140" stroke="currentColor" strokeOpacity=".3" strokeDasharray="2 7" />
                <ellipse cx="270" cy="250" rx="77" ry="183" stroke="currentColor" strokeOpacity=".24" />
                <ellipse cx="270" cy="250" rx="144" ry="64" transform="rotate(-28 270 250)" stroke="currentColor" strokeOpacity=".28" />
                <path d="M91 245c44-43 78-14 112-37 33-22 49-67 91-50 37 15 50 53 89 49 23-3 39-19 60-10M127 331c42-19 67 6 103-13 34-17 42-49 76-41 27 7 47 39 83 21 21-10 34-29 54-30" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.2" />
                <path d="M129 144 205 198 270 158 334 207 418 168M123 330l69-48 61 38 81-73 77 25" stroke="var(--gold)" strokeOpacity=".78" strokeWidth="1.2" />
                <path d="M205 198 192 282M270 158v162M334 207l-3 68M418 168l-7 32M129 144l-6 186" stroke="currentColor" strokeOpacity=".24" strokeDasharray="3 6" />
                <circle cx="129" cy="144" r="5" fill="var(--gold)" /><circle cx="205" cy="198" r="4" fill="var(--gold)" />
                <circle cx="270" cy="158" r="5" fill="var(--gold)" /><circle cx="334" cy="207" r="4" fill="var(--gold)" />
                <circle cx="418" cy="168" r="5" fill="var(--gold)" /><circle cx="192" cy="282" r="4" fill="var(--gold)" />
                <circle cx="270" cy="320" r="5" fill="var(--gold)" /><circle cx="331" cy="275" r="4" fill="var(--gold)" />
                <circle cx="411" cy="200" r="3" fill="var(--gold)" /><circle cx="123" cy="330" r="3" fill="var(--gold)" />
                <circle cx="270" cy="250" r="47" fill="var(--ink)" stroke="var(--gold)" strokeOpacity=".75" />
                <text x="270" y="246" textAnchor="middle" fill="var(--paper)" fontFamily="Georgia, serif" fontSize="25" letterSpacing="2">e700</text>
                <text x="270" y="270" textAnchor="middle" fill="var(--gold)" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="2.4">GLOBAL TRADE</text>
              </svg>
              <div className="atlas-label atlas-label-one"><i></i> Logistics</div>
              <div className="atlas-label atlas-label-two"><i></i> Capital</div>
              <div className="atlas-label atlas-label-three"><i></i> Markets</div>
              <div className="atlas-bottomline"><span>KNOWLEDGE FOR BETTER DECISIONS</span><span>01 — 04</span></div>
            </div>
          </div>
          <div className="hero-edge"><span>01</span><span>GLOBAL PERSPECTIVE / PRACTICAL KNOWLEDGE</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="principles section-pad" aria-labelledby="principles-title">
          <div className="container">
            <div className="section-heading principles-heading">
              <p className="eyebrow"><span></span> The eStore700 approach</p>
              <h2 id="principles-title">Clarity for the decisions<br className="desktop-break" /> that move business forward.</h2>
            </div>
            <div className="principle-grid">
              <article className="principle-card">
                <span className="card-index">01 / KNOWLEDGE</span>
                <div className="principle-mark mark-book" aria-hidden="true"><span></span><span></span></div>
                <h3>Practical trade knowledge</h3>
                <p>Professionally organised knowledge to help readers understand international trade and make informed decisions.</p>
                <a className="text-link" href="#library">Explore the library <span aria-hidden="true">↗</span></a>
              </article>
              <article className="principle-card">
                <span className="card-index">02 / RESOURCES</span>
                <div className="principle-mark mark-grid" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
                <h3>Business resources</h3>
                <p>Useful information, tools and resources for international business and commercial activities.</p>
                <a className="text-link" href="#subjects">Browse knowledge areas <span aria-hidden="true">↗</span></a>
              </article>
              <article className="principle-card">
                <span className="card-index">03 / GUIDANCE</span>
                <div className="principle-mark mark-orbit" aria-hidden="true"><span></span></div>
                <h3>Private executive mentorship</h3>
                <p>Application-based professional guidance for people and organisations seeking experienced global-trade insight.</p>
                <a className="text-link" href="#mentorship">Discover mentorship <span aria-hidden="true">↗</span></a>
              </article>
            </div>
          </div>
        </section>

        <section className="library section-pad" id="library" aria-labelledby="library-title">
          <div className="container">
            <div className="section-heading library-heading">
              <div>
                <p className="eyebrow"><span></span> The trade guide library</p>
                <h2 id="library-title">Knowledge, made<br className="desktop-break" /> practical.</h2>
              </div>
              <p className="section-intro">Explore verified eStore700 guides created for the questions, systems and decisions that shape international trade.</p>
            </div>

            <div className="guide-grid">
              {featuredGuides.map((guide, index) => (
                <article className="guide-card" key={guide.slug}>
                  <a
                    className={`guide-cover guide-cover--${guide.artwork}`}
                    href={`${storeUrl}/product/${guide.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${guide.title} in the official eStore700 store`}
                  >
                    <span className="cover-meta"><span>eStore700 / FIELD GUIDE</span><span>0{index + 1}</span></span>
                    <span className="cover-ornament" aria-hidden="true"></span>
                    <span className="cover-title">{guide.title}</span>
                    <span className="cover-series">{guide.series} / TRADE SERIES</span>
                    <span className="cover-bottom"><span>Practical knowledge</span><span>↗</span></span>
                  </a>
                  <div className="guide-details">
                    <div className="guide-title-row"><span className="guide-series">{guide.series}</span><span className="guide-price">{formatUsd(guide.priceUsd)} <small>USD</small></span></div>
                    <h3>{guide.title}</h3>
                    <p>{guide.description}</p>
                    <a className="guide-action" href={`${storeUrl}/product/${guide.slug}`} target="_blank" rel="noreferrer">
                      View guide &amp; purchase <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="collection-strip">
              <div className="collection-intro"><span className="eyebrow">Publication collections</span><span>Three collection names in the eStore700 publishing identity.</span></div>
              <div className="collection-list">
                {collections.map((collection) => <span className="collection-chip" key={collection.mark}><small>{collection.mark}</small>{collection.name}</span>)}
              </div>
            </div>
            <div className="library-bottom"><p>Guide descriptions and prices reflect the current official catalogue.</p><a className="text-link" href={storeUrl} target="_blank" rel="noreferrer">Visit the official store <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <section className="subjects section-pad" id="subjects" aria-labelledby="subjects-title">
          <div className="container subjects-layout">
            <div className="section-heading">
              <p className="eyebrow"><span></span> Areas of knowledge</p>
              <h2 id="subjects-title">A wider view<br className="desktop-break" /> of global trade.</h2>
              <p className="section-intro">Explore the subjects represented across the eStore700 catalogue.</p>
            </div>
            <div className="subject-list">
              {subjectAreas.map((subject, index) => (
                <div className="subject-row" key={subject}>
                  <span className="subject-index">0{index + 1}</span><span>{subject}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mentorship section-pad" id="mentorship" aria-labelledby="mentorship-title">
          <div className="container">
            <div className="mentorship-intro">
              <div className="section-heading">
                <p className="eyebrow eyebrow-light"><span></span> Private Executive Mentorship — Global Trade</p>
                <h2 id="mentorship-title">Experience for<br className="desktop-break" /> the decisions ahead.</h2>
              </div>
              <div className="mentorship-copy">
                <p>One-to-one professional guidance for individuals and organisations seeking experienced insight into global trade.</p>
                <p className="experience-note"><span>26</span><span>years of global trade experience</span></p>
                <a className="button button-gold" href="mailto:support@estore700.com?subject=Executive%20Mentorship%20Application">Apply for mentorship <span aria-hidden="true">↗</span></a>
              </div>
            </div>

            <div className="service-grid">
              {mentorshipServices.map((service, index) => (
                <article className="service-card" key={service.name}>
                  <div className="service-topline"><span>0{index + 1} / SERVICE</span><span>{service.duration}</span></div>
                  <h3>{service.name}</h3>
                  <div className="price-list">
                    {service.prices.map((price) => (
                      <div className="price-row" key={price.region}>
                        <span>{price.region}</span><strong>{formatUsd(price.amountUsd)} <small>USD</small></strong>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="application-note">Applications are reviewed. The founder determines suitability, final scope, quotation and appointment arrangements. Africa and Caribbean rates are listed separately.</p>
          </div>
        </section>

        <section className="insights section-pad" id="insights" aria-labelledby="insights-title">
          <div className="container insights-layout">
            <div className="section-heading">
              <p className="eyebrow"><span></span> Knowledge &amp; insights</p>
              <h2 id="insights-title">A place for considered ideas.</h2>
            </div>
            <div className="insights-note">
              <span className="insights-index">EDITORIAL / 001</span>
              <p>This preview does not feature published articles yet. For current publications, explore the verified trade guide catalogue.</p>
              <a className="text-link" href={storeUrl} target="_blank" rel="noreferrer">Explore current guides <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="closing-cta" aria-labelledby="closing-cta-title">
          <div className="container">
            <div className="closing-heading">
              <p className="eyebrow"><span></span> Your next informed step</p>
              <h2 id="closing-cta-title">Explore what moves you forward.</h2>
            </div>
            <div className="closing-actions">
              <a className="closing-action" href="#library">
                <span className="closing-action-label">01 / READ</span>
                <span className="closing-action-title">Explore trade guides</span>
                <span className="closing-action-arrow" aria-hidden="true">↘</span>
              </a>
              <a className="closing-action" href="#subjects">
                <span className="closing-action-label">02 / DISCOVER</span>
                <span className="closing-action-title">Discover business resources</span>
                <span className="closing-action-arrow" aria-hidden="true">↘</span>
              </a>
              <a className="closing-action" href="mailto:support@estore700.com?subject=Executive%20Mentorship%20Application">
                <span className="closing-action-label">03 / APPLY</span>
                <span className="closing-action-title">Apply for executive mentorship</span>
                <span className="closing-action-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="wordmark wordmark-footer" href="#top" aria-label="eStore700 home">
                <span className="wordmark-name">eStore<span>700</span></span>
                <span className="wordmark-caption">Global trade knowledge</span>
              </a>
              <p>Practical knowledge.<br />Better decisions.<br />Smarter global trade.</p>
            </div>
            <div className="footer-nav-block"><span className="footer-label">Explore</span><a href="#library">Trade guides</a><a href="#subjects">Knowledge areas</a><a href="#mentorship">Executive mentorship</a><a href="#insights">Insights</a></div>
            <div className="footer-nav-block"><span className="footer-label">Company</span><span>eStore700 Limited</span><a href="mailto:support@estore700.com">support@estore700.com</a><a href="https://www.estore700.com/policies/privacy" target="_blank" rel="noreferrer">Privacy Policy ↗</a><a href="https://www.estore700.com/policies/terms" target="_blank" rel="noreferrer">Terms and Conditions ↗</a></div>
            <div className="footer-cta"><span className="footer-label">Continue the conversation</span><h3>Make your next<br />trade decision<br /><em>more informed.</em></h3><a href="mailto:support@estore700.com">Contact eStore700 <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="footer-bottom"><span>© 2026 eStore700 Limited. All rights reserved.</span><a href="#top">Back to top ↑</a><span>GLOBAL TRADE KNOWLEDGE</span></div>
        </div>
      </footer>
    </div>
  );
}