import './WelcomeHero.css'

function WelcomeHero() {
  return (
    <section className="dashboard-hero">
      <div className="hero-content">
        <span className="eyebrow">CHECKMATE WORKSPACE</span>
        <h1>
          Check digit validation,
          <br />
          <span>made clear.</span>
        </h1>
        <p>
          Validate identification numbers, generate check digits and explore
          the mathematical methods used to detect data-entry errors.
        </p>
        <div className="hero-meta">
          <span>Discrete Mathematics</span>
          <span className="hero-meta-divider" />
          <span>P4 Project</span>
        </div>
      </div>
      <div className="hero-side">
        <span className="hero-side-label">CHECK DIGIT TOOLKIT</span>
        <strong>6</strong>
        <span className="hero-side-caption">supported algorithms</span>
        <div className="hero-side-rule" />
        <p>One workspace for validation, generation and error-detection analysis.</p>
      </div>
    </section>
  )
}

export default WelcomeHero
