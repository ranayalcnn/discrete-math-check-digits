
import './QuickActions.css'

function QuickActions({ setActivePage }) {
  return (
    <article className="dashboard-panel actions-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">GET STARTED</span>
          <h2>Quick actions</h2>
        </div>

        <span className="panel-icon">✳</span>
      </div>

      <button
        className="action-item"
        onClick={() => setActivePage('Validator')}
      >
        <span className="action-icon action-purple">✓</span>

        <span className="action-text">
          <strong>Validate a number</strong>
          <small>Check whether a number is valid</small>
        </span>

        <span className="action-arrow">↗</span>
      </button>

      <button
        className="action-item"
        onClick={() => setActivePage('Generator')}
      >
        <span className="action-icon action-blue">＋</span>

        <span className="action-text">
          <strong>Generate a number</strong>
          <small>Create a check digit</small>
        </span>

        <span className="action-arrow">↗</span>
      </button>

      <button
        className="action-item"
        onClick={() => setActivePage('Experiments')}
      >
        <span className="action-icon action-peach">⌁</span>

        <span className="action-text">
          <strong>Explore experiments</strong>
          <small>Analyze error detection results</small>
        </span>

        <span className="action-arrow">↗</span>
      </button>
    </article>
  )
}

export default QuickActions
