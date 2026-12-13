export default function Home() {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Navigation principale">
          <a className="brand" href="#" aria-label="Agence Digitale - Accueil">
            <span className="brand-mark">A.</span>
            <span>Agence Digitale</span>
          </a>
          <div className="nav-links">
            <a href="#expertises">Expertises</a>
            <a href="#projets">Projets</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Démarrer un projet <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Studio créatif indépendant</p>
            <h1>Nous façonnons des marques <em>mémorables.</em></h1>
            <p className="hero-intro">
              Identité, stratégie et expériences digitales pensées pour faire grandir les entreprises ambitieuses.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#projets">Voir nos projets <span>→</span></a>
              <a className="text-link" href="#expertises">Découvrir nos expertises</a>
            </div>
          </div>

          <div className="hero-art" aria-label="Composition graphique abstraite">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orb orb-coral" />
            <div className="orb orb-violet" />
            <div className="art-card">
              <span>EST. 2026</span>
              <strong>Ideas<br />in motion.</strong>
            </div>
          </div>
        </section>

        <section className="trust-bar">
          <div className="shell trust-content">
            <p>Ils nous font confiance</p>
            <div className="logos">
              <span>NOVA</span>
              <span>atelier 26</span>
              <span>MONO</span>
              <span>STUDIO/NOIR</span>
              <span>VERTEX</span>
            </div>
          </div>
        </section>

        <section className="expertises shell" id="expertises">
          <div className="section-heading">
            <p className="eyebrow"><span /> Nos expertises</p>
            <h2>Une vision globale,<br />une exécution précise.</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-number">01</span>
              <div className="service-icon">◒</div>
              <h3>Brand Strategy</h3>
              <p>Positionnement, naming et architecture pour construire une marque juste et durable.</p>
              <a href="#contact" aria-label="En savoir plus sur la stratégie de marque">En savoir plus ↗</a>
            </article>
            <article className="service-card featured">
              <span className="service-number">02</span>
              <div className="service-icon">✦</div>
              <h3>Identité visuelle</h3>
              <p>Un univers cohérent, distinctif et vivant — du logo aux systèmes graphiques complets.</p>
              <a href="#contact" aria-label="En savoir plus sur l'identité visuelle">En savoir plus ↗</a>
            </article>
            <article className="service-card">
              <span className="service-number">03</span>
              <div className="service-icon">⌁</div>
              <h3>Expérience digitale</h3>
              <p>Sites et produits numériques où esthétique, ergonomie et performance se répondent.</p>
              <a href="#contact" aria-label="En savoir plus sur les expériences digitales">En savoir plus ↗</a>
            </article>
          </div>
        </section>

        <section className="projects shell" id="projets">
          <div className="section-heading project-heading">
            <div>
              <p className="eyebrow"><span /> Sélection récente</p>
              <h2>Des projets qui<br />font la différence.</h2>
            </div>
            <a className="text-link" href="#contact">Toutes nos réalisations ↗</a>
          </div>
          <div className="project-grid">
            <article className="project project-coral">
              <div className="project-visual">
                <div className="poster poster-one"><span>MAISON<br />SOLAIRE</span></div>
              </div>
              <div className="project-meta">
                <div><h3>Maison Solaire</h3><p>Identité &amp; digital</p></div>
                <span>2026</span>
              </div>
            </article>
            <article className="project project-blue">
              <div className="project-visual">
                <div className="poster poster-two"><span>THE<br />FUTURE<br />IS OPEN</span></div>
              </div>
              <div className="project-meta">
                <div><h3>NOVA Platform</h3><p>Stratégie &amp; expérience</p></div>
                <span>2025</span>
              </div>
            </article>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="shell contact-inner">
            <p className="eyebrow"><span /> Parlons-en</p>
            <h2>Un projet en tête ?<br /><em>Faisons-le exister.</em></h2>
            <a className="button-light" href="mailto:bonjour@agencedigitale.fr">bonjour@agencedigitale.fr <span>↗</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <a className="brand" href="#"><span className="brand-mark">A.</span><span>Agence Digitale</span></a>
          <p>© 2026 — Tous droits réservés</p>
          <div><a href="#">Instagram</a><a href="#">LinkedIn</a></div>
        </div>
      </footer>
    </>
  );
}
