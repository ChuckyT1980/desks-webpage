export const metadata = {
  title: 'LogicFlow Desks — Standing Desk Reviews & Buyer\'s Guides 2026',
  description: 'Find the perfect standing desk. Stability tested, motor quality rated, and ergonomic value scored — honest reviews for every budget.',
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero-label">Updated May 2026</span>
        <h1>Standing Desks, Stability Tested</h1>
        <p>We load-test every desk, measure wobble at max height, time the motors, and work from each one for a full week. No desk gets recommended without proving it can handle real daily use.</p>
      </section>
      <section className="categories-grid">
        <a href="/best-standing-desks" className="category-card">
          <h3>Best Standing Desks</h3>
          <p>Top-rated electric standing desks across all price points. Tested for stability, speed, noise, and build quality over extended daily use.</p>
          <span className="category-link">View Rankings →</span>
        </a>
        <a href="/best-budget-standing-desks" className="category-card">
          <h3>Best Budget Standing Desks</h3>
          <p>Quality standing desks under $400. Proving you don't need to spend $800+ for a stable, reliable sit-stand experience.</p>
          <span className="category-link">View Rankings →</span>
        </a>
        <a href="/best-standing-desks-for-home-office" className="category-card">
          <h3>Best Standing Desks for Home Office</h3>
          <p>Optimized for remote workers. Evaluated on cable management, aesthetics, built-in features, and integration with home office setups.</p>
          <span className="category-link">View Rankings →</span>
        </a>
        <a href="/standing-desk-vs-sitting" className="category-card">
          <h3>Standing Desk vs. Sitting: The Evidence</h3>
          <p>What does the research actually say? We cut through the hype and examine the real health benefits, limitations, and best practices.</p>
          <span className="category-link">Read Guide →</span>
        </a>
      </section>
      <section className="guide-section">
        <h2>How We Test Desks</h2>
        <div className="guide-grid">
          <div className="guide-item"><h3>Stability Testing</h3><p>We measure lateral wobble at maximum height with a 50lb monitor and keyboard load. Any desk that wobbles noticeably during typing gets flagged.</p></div>
          <div className="guide-item"><h3>Motor Performance</h3><p>We time transitions from sitting to standing height, measure noise levels in decibels, and test responsiveness under full load. Speed and smoothness matter.</p></div>
          <div className="guide-item"><h3>Build Quality</h3><p>Frame materials, desktop thickness, edge finishing, cable management solutions, and overall fit-and-finish are all evaluated against the price point.</p></div>
          <div className="guide-item"><h3>Real-World Use</h3><p>Every recommended desk is used as a primary workstation for a minimum of one full work week. Comfort, ergonomics, and daily usability over time.</p></div>
        </div>
      </section>
    </>
  )
}
