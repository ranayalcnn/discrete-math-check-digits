
import './WelcomeHero.css'

function WelcomeHero() {
  return (
    <section className="dashboard-hero animate-fade-up">
      <div className="hero-content">
        <span className="eyebrow">CHECKMATE WORKSPACE</span>

        <h1>
          Smart validation.
          <br />
          <span>Mathematical accuracy.</span>
        </h1>

        <p>
          Explore check digit algorithms, validate numbers
          and understand how mathematical rules detect errors.
        </p>

        <div className="hero-label">
          <span className="hero-label-dot"></span>
          Discrete Mathematics · P4 Project
        </div>
      </div>

      <div className="hero-demo">
        <div className="hero-demo-header">
          <div>
            <span className="demo-caption">VALIDATION SAMPLE</span>
            <strong>Check digit analysis</strong>
          </div>
          <span className="demo-status">VALID</span>
        </div>

        <div className="demo-number-row">
          <div className="demo-digit">
            <span>NUMBER BODY</span>
            <strong>4821</strong>
          </div>

          <span className="demo-plus">+</span>

          <div className="demo-digit check-digit">
            <span>CHECK DIGIT</span>
            <strong>7</strong>
          </div>
        </div>

        <div className="demo-divider"></div>

        <div className="demo-result">
          <span className="demo-result-icon">✓</span>
          <div>
            <strong>Validation successful</strong>
            <small>Checksum condition satisfied</small>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WelcomeHero
  