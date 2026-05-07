import './globals.css'

export const metadata = {
  metadataBase: new URL('https://desks.logicflowsystems.io'),
  title: { default: 'LogicFlow Desks — Standing Desk Reviews & Guides 2026', template: '%s | LogicFlow Desks' },
  description: 'Data-driven standing desk reviews. Tested for stability, motor quality, build durability, and ergonomic value.',
  openGraph: { siteName: 'LogicFlow Desks', type: 'website' },
  robots: { index: true, follow: true }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <nav className="nav">
          <div className="nav-inner">
            <a href="/" className="nav-logo">
              <span className="logo-mark">▬</span> LogicFlow<span className="logo-accent">Desk</span>
            </a>
            <div className="nav-links">
              <a href="/best-standing-desks">Standing Desks</a>
              <a href="/best-budget-standing-desks">Budget Picks</a>
              <a href="/best-standing-desks-for-home-office">Home Office</a>
              <a href="/standing-desk-vs-sitting">Standing vs Sitting</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="footer">
          <div className="footer-inner">
            <p className="footer-disclosure">
              <strong>Affiliate Disclosure:</strong> LogicFlow Desk participates in the Amazon Services LLC Associates Program. We earn commissions from qualifying purchases at no extra cost to you. All recommendations are based on hands-on testing and independent evaluation.
            </p>
            <div className="footer-links">
              <a href="/">Home</a>
              <a href="/best-standing-desks">Standing Desks</a>
              <a href="/best-budget-standing-desks">Budget</a>
              <a href="/best-standing-desks-for-home-office">Home Office</a>
              <a href="/standing-desk-vs-sitting">Standing vs Sitting</a>
            </div>
            <p className="footer-copy">&copy; 2026 LogicFlow Systems. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
