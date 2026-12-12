
import './WelcomeHero.css'

function WelcomeHero() {
  return (
    <section className="dashboard-hero animate-fade-up">
      <div className="hero-content">
        <span className="eyebrow">CHECKMATE WORKSPACE</span>

        <h1>
          Your validation
          <br />
          <span>dashboard.</span>
        </h1>

        <p>
          Monitor your check digit system, explore algorithms
          and manage your validation workflow.
        </p>

        <div className="hero-label">
          <span className="hero-label-dot"></span>
          Discrete Mathematics Project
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
