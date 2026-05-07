export const metadata = {
  title: 'Best Budget Standing Desks 2026 — Top 5 Under $400',
  description: 'The best standing desks under $400. Affordable options tested for stability, motor quality, and real-world daily use.',
}
const T = 'mrcharlestjr-20'
const P = [
  { rank:'01 — Best Budget Overall', name:'FlexiSpot E7 Pro', price:'$479',
    desc:'Slightly above our $400 target but worth every penny of the stretch. Dual motors, 355lb capacity, and a 10-year warranty at this price is unmatched. This is a desk that will last through multiple job changes and home moves. The oval steel legs give it a more premium look than typical budget frames. If you can stretch to $479, this is where the smart money goes.',
    specs:[{label:'Height Range',value:'22.8"–48.4"'},{label:'Weight Cap',value:'355 lbs'},{label:'Motor',value:'Dual'},{label:'Warranty',value:'10 years'}],
    pros:['Dual motor at near-budget price','355lb capacity','10-year warranty','Sleek oval legs'],
    cons:['Above $400 target','Some wobble at max height','Desktop sold separately on some configs'],
    q:'FlexiSpot+E7+Pro+Standing+Desk'},
  { rank:'02 — Best Under $300', name:'FlexiSpot EF1', price:'$279',
    desc:'The EF1 hits the sweet spot for true budget buyers. Single motor keeps the price down while still providing reliable electric adjustment. The 132lb weight capacity handles a standard monitor, laptop, and accessories without issue. It\'s not the fastest or quietest desk, but it works consistently day after day. The 5-year warranty is reasonable for the price. For basic sit-stand needs without excess, this delivers.',
    specs:[{label:'Height Range',value:'28"–47.6"'},{label:'Weight Cap',value:'132 lbs'},{label:'Motor',value:'Single'},{label:'Warranty',value:'5 years'}],
    pros:['Great price point','Reliable daily performance','Includes desktop','Simple setup'],
    cons:['Single motor is slower','Lower weight capacity','Some wobble standing','Basic controller'],
    q:'FlexiSpot+EF1+Standing+Desk'},
  { rank:'03 — Best Under $200', name:'FEZIBO Electric Standing Desk', price:'$189',
    desc:'The cheapest way to get an electric standing desk that actually functions. The FEZIBO removes the financial barrier to trying a standing desk. It won\'t wow anyone with build quality, but it raises and lowers reliably with a simple controller. The splice board desktop is wider than most at this price. Accept the limitations — slow motor, some wobble, basic materials — and you get a genuinely functional standing desk for less than a nice dinner out.',
    specs:[{label:'Height Range',value:'28"–47"'},{label:'Weight Cap',value:'154 lbs'},{label:'Motor',value:'Single'},{label:'Warranty',value:'3 years'}],
    pros:['Under $200','Actually works','Wide desktop option','Low risk entry'],
    cons:['Slow and loud motor','Noticeable wobble','Basic build','Short warranty'],
    q:'FEZIBO+Electric+Standing+Desk'},
  { rank:'04 — Best Converter', name:'FlexiSpot M7B Desk Converter', price:'$299',
    desc:'Don\'t want to replace your existing desk? A desk converter sits on top of your current desk and gives you a standing option. The M7B has a large 36-inch platform that fits dual monitors, a keyboard tray that moves independently, and a gas-spring lift that adjusts smoothly. It converts any desk into a sit-stand workstation in seconds. If you have a desk you love and just want the standing option, this is the move.',
    specs:[{label:'Type',value:'Desk Converter'},{label:'Platform',value:'36" wide'},{label:'Weight Cap',value:'33 lbs'},{label:'Lift',value:'Gas Spring'}],
    pros:['Keep your existing desk','No assembly of full desk','Smooth gas spring','Dual monitor support'],
    cons:['Takes up desk space when lowered','33lb limit is tight','No electric motor','Sits high even when lowered'],
    q:'FlexiSpot+M7B+Desk+Converter'},
  { rank:'05 — Best Manual', name:'VIVO Manual Crank Standing Desk', price:'$179',
    desc:'No motor, no electronics, no potential failure points — just a hand crank that smoothly raises and lowers your desk. The VIVO manual crank is the most reliable budget standing desk because there\'s almost nothing that can break. The trade-off is obvious: you\'re hand-cranking every transition, which takes about 30 seconds. For people who switch positions a few times a day rather than constantly, this is actually a smart choice that eliminates all the common failure points of electric desks.',
    specs:[{label:'Height Range',value:'29.5"–47"'},{label:'Weight Cap',value:'132 lbs'},{label:'Motor',value:'Manual Crank'},{label:'Warranty',value:'3 years'}],
    pros:['Most reliable mechanism','Nothing electronic to fail','$179 price','Smooth crank action'],
    cons:['Manual cranking required','Slower transitions','Basic aesthetics','Lower weight capacity'],
    q:'VIVO+Manual+Crank+Standing+Desk'},
]
export default function Page() {
  return (
    <>
      <section className="hero">
        <span className="hero-label">Budget Picks</span>
        <h1>Best Budget Standing Desks 2026</h1>
        <p>You don't need $700 for a good standing desk. We tested the best affordable options to find which budget desks deliver genuine sit-stand functionality without cutting corners that matter.</p>
        <p className="hero-updated">Last updated: May 2026</p>
      </section>
      <section className="products-grid">
        {P.map((p,i)=>(<article key={i} className="product-card"><div className="product-rank">{p.rank}</div><h2 className="product-name">{p.name}</h2><div className="product-price">{p.price}</div><p className="product-desc">{p.desc}</p><div className="product-specs">{p.specs.map((s,j)=>(<div key={j} className="spec"><div className="spec-label">{s.label}</div><div className="spec-value">{s.value}</div></div>))}</div><div className="product-pros-cons"><div className="pros"><h4>What We Like</h4><ul>{p.pros.map((x,j)=><li key={j}>{x}</li>)}</ul></div><div className="cons"><h4>What We Don't</h4><ul>{p.cons.map((x,j)=><li key={j}>{x}</li>)}</ul></div></div><a href={`https://www.amazon.com/s?k=${p.q}&tag=${T}`} target="_blank" rel="noopener noreferrer nofollow" className="product-cta">Check Price on Amazon →</a></article>))}
      </section>
      <section className="content-section">
        <h2>Making the Most of a Budget Standing Desk</h2>
        <p>Budget standing desks have trade-offs — slower motors, more wobble, shorter warranties. But with the right expectations and setup, they deliver the core health and productivity benefits of standing desks at a fraction of the cost.</p>
        <h3>Reduce Wobble</h3>
        <p>Place your desk on a hard, level surface. Carpet increases wobble. Use the included leveling feet and adjust them carefully. Position your desk against a wall if possible — it adds subtle stability. Keep your desktop load centered rather than weighted to one side.</p>
      </section>
    </>
  )
}
