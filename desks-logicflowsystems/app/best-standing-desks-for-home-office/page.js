export const metadata = {
  title: 'Best Standing Desks for Home Office 2026 — WFH Tested',
  description: 'The best standing desks for home offices in 2026. Evaluated for aesthetics, cable management, noise, and integration with WFH setups.',
}
const T = 'mrcharlestjr-20'
const P = [
  { rank:'01 — Best for Home Office', name:'Fully Jarvis Bamboo', price:'$599',
    desc:'The Jarvis Bamboo is the desk most home offices deserve. The natural bamboo desktop looks warm and professional on video calls — a genuine aesthetic upgrade over generic laminate. Cable management grommets keep cords organized. The motor is quiet enough to adjust during calls without your mic picking it up. Four programmable presets let you switch between sitting, standing, and any height in between with one touch. It fits naturally into any home decor style.',
    specs:[{label:'Desktop',value:'Bamboo'},{label:'Noise',value:'~45 dB'},{label:'Presets',value:'4 Memory'},{label:'Warranty',value:'15 years'}],
    pros:['Beautiful bamboo aesthetic','Quiet motor for calls','4 height presets','15-year warranty'],
    cons:['Bamboo can dent','Assembly required','Premium for bamboo finish'],
    q:'Fully+Jarvis+Bamboo+Standing+Desk'},
  { rank:'02 — Best Cable Management', name:'VARI Electric Standing Desk', price:'$695',
    desc:'If tangled cables under your desk drive you crazy, VARI solved it. The integrated cable management tray is the best we\'ve tested — it runs the full length of the desk and hides every cable completely. The commercial-grade laminate resists coffee stains, scratches, and daily wear better than any home-office desk we tested. Minimal assembly means you\'re working at it within 30 minutes of opening the box. The clean, professional look works for any home office.',
    specs:[{label:'Desktop',value:'Commercial Laminate'},{label:'Cable Mgmt',value:'Integrated Tray'},{label:'Assembly',value:'~30 min'},{label:'Warranty',value:'5 years'}],
    pros:['Best cable management','Scratch-resistant surface','Fast setup','Clean professional look'],
    cons:['Lower weight capacity','Shorter warranty','Fewer customization options'],
    q:'VARI+Electric+Standing+Desk'},
  { rank:'03 — Best for Small Spaces', name:'FlexiSpot E7 Pro (48")', price:'$479',
    desc:'Not every home office has room for a 60-inch desk. The E7 Pro in the 48-inch configuration fits neatly into bedrooms, corners, and small dedicated office spaces while still accommodating a monitor, laptop, and accessories. The dual motor handles the smaller desktop with ease, and the compact footprint means it works in spaces where larger desks simply won\'t fit. All the performance of the full-size E7 Pro in a more home-friendly package.',
    specs:[{label:'Desktop',value:'48" × 24"'},{label:'Weight Cap',value:'355 lbs'},{label:'Motor',value:'Dual'},{label:'Warranty',value:'10 years'}],
    pros:['Fits small spaces','Full dual-motor performance','Great value','10-year warranty'],
    cons:['Limited surface area','May need monitor arm to save space','Desktop can feel cramped with dual setup'],
    q:'FlexiSpot+E7+Pro+48+Standing+Desk'},
  { rank:'04 — Best L-Shaped', name:'Uplift V2 L-Shaped', price:'$1,199',
    desc:'For home offices where you need maximum workspace, the Uplift L-shaped standing desk provides a massive corner setup that adjusts height electronically. Both sides raise and lower together with three motors working in sync. The corner design maximizes desk space while fitting efficiently into room corners. Ideal for multi-monitor setups, side-by-side work areas, or anyone who needs space for both computer work and physical materials.',
    specs:[{label:'Shape',value:'L-Shaped Corner'},{label:'Motors',value:'Triple'},{label:'Weight Cap',value:'535 lbs'},{label:'Warranty',value:'15 years'}],
    pros:['Massive workspace','Triple motor synchronization','535lb capacity','Corner-efficient'],
    cons:['Expensive','Requires significant space','Heavy and difficult to move','Complex assembly'],
    q:'Uplift+V2+L-Shaped+Standing+Desk'},
  { rank:'05 — Best Looking', name:'Branch Standing Desk', price:'$649',
    desc:'Branch designed their desk for people who care about aesthetics as much as function. The powder-coated steel frame has a refined, minimalist look that belongs in design magazines. The desktop edges are chamfered for a clean finish. Available in matte white or dark walnut, both options photograph beautifully for video calls and social media. Performance is solid with a quiet dual motor and good stability. If your home office is also your living space, Branch blends in beautifully.',
    specs:[{label:'Design',value:'Minimalist'},{label:'Motor',value:'Dual Quiet'},{label:'Finishes',value:'White / Walnut'},{label:'Warranty',value:'10 years'}],
    pros:['Best-looking desk','Minimalist design','Quiet motor','Video-call friendly aesthetics'],
    cons:['Fewer size options','Less customizable','Occasional stock issues'],
    q:'Branch+Standing+Desk'},
]
export default function Page() {
  return (
    <>
      <section className="hero">
        <span className="hero-label">Home Office Optimized</span>
        <h1>Best Standing Desks for Home Office</h1>
        <p>Your home office desk needs to do more than go up and down. It needs to look good on video calls, manage cables cleanly, operate quietly during meetings, and fit your space. These five nail the home office experience.</p>
        <p className="hero-updated">Last updated: May 2026</p>
      </section>
      <section className="products-grid">
        {P.map((p,i)=>(<article key={i} className="product-card"><div className="product-rank">{p.rank}</div><h2 className="product-name">{p.name}</h2><div className="product-price">{p.price}</div><p className="product-desc">{p.desc}</p><div className="product-specs">{p.specs.map((s,j)=>(<div key={j} className="spec"><div className="spec-label">{s.label}</div><div className="spec-value">{s.value}</div></div>))}</div><div className="product-pros-cons"><div className="pros"><h4>What We Like</h4><ul>{p.pros.map((x,j)=><li key={j}>{x}</li>)}</ul></div><div className="cons"><h4>What We Don't</h4><ul>{p.cons.map((x,j)=><li key={j}>{x}</li>)}</ul></div></div><a href={`https://www.amazon.com/s?k=${p.q}&tag=${T}`} target="_blank" rel="noopener noreferrer nofollow" className="product-cta">Check Price on Amazon →</a></article>))}
      </section>
      <section className="content-section">
        <h2>Home Office Standing Desk Essentials</h2>
        <p>A standing desk in a home office faces different demands than a corporate environment. Noise matters more because you\'re on calls from the same room. Aesthetics matter because it might be in your living space. Cable management matters because there's no IT team hiding wires for you.</p>
        <h3>Monitor Arms Save Space</h3>
        <p>Pairing a standing desk with a monitor arm frees up significant desktop space and lets you position your screen at the perfect ergonomic height regardless of desk height. A $30-50 monitor arm is the single best accessory upgrade for any standing desk setup.</p>
        <h3>Anti-Fatigue Mats</h3>
        <p>Standing on hard floors causes foot and leg fatigue within an hour. An anti-fatigue mat with contoured features encourages subtle foot movement that reduces fatigue dramatically. Consider it a required accessory, not optional. Budget $30-50 for a quality mat that will last years.</p>
      </section>
    </>
  )
}
