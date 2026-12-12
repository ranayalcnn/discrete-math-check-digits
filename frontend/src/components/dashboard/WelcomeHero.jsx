
import './WelcomeHero.css'

function WelcomeHero() {
  return (
    <section className="dashboard-hero animate-fade-up">
      <div className="hero-content">
        <span className="eyebrow">CHECKMATE WORKSPACE</span>

        <h1>
          Check digits,
          <br />
          <span>made reliable.</span>
        </h1>

        <p>
          Validate numbers, explore mathematical algorithms
          and discover how check digits detect errors.
        </p>

        <div className="hero-label">
          <span className="hero-label-dot"></span>
          Discrete Mathematics · P4 Project
        </div>
      </div>

      <div className="hero-decoration animate-float">
        <div className="hero-circle circle-one"></div>
        <div className="hero-circle circle-two"></div>
        <div className="hero-symbol">✓</div>
        <span className="hero-small-symbol">01</span>
      </div>
    </section>
  )
}

export default WelcomeHero
