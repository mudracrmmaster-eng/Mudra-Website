import Image from "next/image";

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
const Spark = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2ZM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" /></svg>;
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;

const capabilities = [
  { number: "01", title: "Customer relationships", copy: "A connected view of every lead, customer, conversation and opportunity—so your team always knows what should happen next.", tags: ["Lead management", "Sales pipeline", "Customer 360"] },
  { number: "02", title: "Intelligent automation", copy: "Turn repetitive follow-ups and manual hand-offs into consistent workflows that keep work moving.", tags: ["Workflow automation", "AI assistance", "Smart reminders"] },
  { number: "03", title: "Business intelligence", copy: "Move beyond scattered reports with clear visibility into pipeline health, team performance and business outcomes.", tags: ["Live dashboards", "Performance insights", "Forecasting"] }
];

const industries = [
  { no: "01", title: "Real estate", copy: "Manage enquiries, property interest, site visits and sales journeys in one connected workspace.", icon: "⌂" },
  { no: "02", title: "Education", copy: "Connect student enquiries, counselling, admissions, courses and fee follow-ups.", icon: "▤" },
  { no: "03", title: "Growing businesses", copy: "Bring sales activity, customer information and operational visibility together.", icon: "↗" }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}</div>;
}

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Mudra home">
            <Image src="/images/mudra-logo.webp" alt="Mudra — CRM + Analytics + Innovation" width={250} height={90} priority />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#intelligence">AI & Analytics</a><a href="#team">Our team</a>
          </nav>
          <div className="nav-actions">
            <a className="login-link" href="https://admin.mudracrm.in/">Login</a>
            <a className="button button-small button-dark" href="#contact">Talk to our team <Arrow /></a>
          </div>
          <details className="mobile-nav">
            <summary aria-label="Open navigation"><span></span><span></span></summary>
            <nav><a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#intelligence">AI & Analytics</a><a href="#team">Our team</a><a href="#contact">Talk to our team</a><a href="https://admin.mudracrm.in/">Login</a></nav>
          </details>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <SectionLabel>THE CONNECTED BUSINESS PLATFORM</SectionLabel>
            <h1>Run your business with <span>more clarity.</span></h1>
            <p className="hero-lede">Customer relationships, intelligent automation and actionable analytics—working together in one platform built around the way your business operates.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Explore Mudra <Arrow /></a>
              <a className="button button-quiet" href="#platform">Discover the platform <span>↓</span></a>
            </div>
            <div className="hero-proof"><span className="proof-mark"><Check /></span><span>CRM <b>+</b> AI <b>+</b> Analytics</span><i></i><span>One connected view of your business</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of Mudra business intelligence dashboard">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="dashboard-window">
              <div className="dash-top"><div className="dash-brand"><span className="dash-dot"></span> mudra <small>workspace</small></div><div className="dash-avatar">SA</div></div>
              <div className="dash-content">
                <div className="dash-welcome"><div><small>BUSINESS OVERVIEW</small><h3>Good morning.</h3></div><span className="period">Last 30 days⌄</span></div>
                <div className="metric-grid">
                  <div className="metric-card"><small>OPEN OPPORTUNITIES</small><strong>248</strong><em>↗ 12.8%</em></div>
                  <div className="metric-card"><small>CONVERSION RATE</small><strong>32.6%</strong><em>↗ 4.2%</em></div>
                  <div className="metric-card"><small>FOLLOW-UPS DUE</small><strong>18</strong><em className="metric-neutral">Today</em></div>
                </div>
                <div className="dash-lower">
                  <div className="chart-card"><div className="chart-heading"><b>Pipeline performance</b><small>Activity overview</small></div><div className="chart-bars"><i style={{height:"36%"}}/><i style={{height:"53%"}}/><i style={{height:"45%"}}/><i style={{height:"70%"}}/><i style={{height:"62%"}}/><i style={{height:"88%"}}/><i style={{height:"76%"}}/><i style={{height:"100%"}}/></div><div className="chart-axis"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div></div>
                  <div className="activity-card"><b>AI activity</b><div className="activity-item"><span className="activity-icon">✦</span><p><strong>Lead summary ready</strong><small>New enquiry · 2 min ago</small></p></div><div className="activity-item"><span className="activity-icon teal">↗</span><p><strong>Follow-up suggested</strong><small>Opportunity · 14 min ago</small></p></div><div className="activity-item"><span className="activity-icon gold">✓</span><p><strong>Task completed</strong><small>Sales team · 26 min ago</small></p></div></div>
                </div>
              </div>
            </div>
            <div className="float-note note-ai"><span><Spark /></span><div><b>AI that assists</b><small>Insights where work happens</small></div></div>
            <div className="float-note note-data"><span className="note-data-icon">↗</span><div><b>One source of truth</b><small>Connected business data</small></div></div>
          </div>
        </div>
        <div className="hero-bottom"><span>BUILT FOR THE WAY BUSINESS MOVES</span><div><b>CRM</b><i></i><b>AI AUTOMATION</b><i></i><b>ANALYTICS</b><i></i><b>INDUSTRY WORKFLOWS</b></div></div>
      </section>

      <section className="intro-section" id="platform">
        <div className="section-shell intro-grid">
          <div><SectionLabel>ONE PLATFORM. CONNECTED WORK.</SectionLabel><h2>Less switching.<br/><span>More momentum.</span></h2></div>
          <div className="intro-copy"><p>Business tools should make work simpler—not create more places to look. Mudra brings your customer data, everyday processes and performance insights into a shared workspace.</p><a className="text-link" href="#intelligence">See how it comes together <Arrow /></a></div>
        </div>
        <div className="section-shell capability-grid">
          {capabilities.map((item) => <article className="capability-card" key={item.number}><div className="card-number">{item.number}</div><h3>{item.title}</h3><p>{item.copy}</p><div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}
        </div>
      </section>

      <section className="intelligence-section" id="intelligence">
        <div className="section-shell intelligence-grid">
          <div className="intelligence-copy"><SectionLabel>INTELLIGENCE BUILT INTO THE FLOW</SectionLabel><h2>Make better moves,<br/><span>not just more moves.</span></h2><p>Give your team useful context at the moment it matters. Mudra brings AI assistance and business analytics closer to everyday customer work.</p><div className="intelligence-points"><div><span className="point-icon"><Spark /></span><p><b>AI-assisted work</b><small>Summaries, recommendations and next-step support for your team.</small></p></div><div><span className="point-icon point-teal">▥</span><p><b>Analytics with context</b><small>Understand what is happening across leads, opportunities and teams.</small></p></div><div><span className="point-icon point-gold">↻</span><p><b>Workflows that keep moving</b><small>Automate routine actions and reduce missed hand-offs.</small></p></div></div></div>
          <div className="insight-panel"><div className="insight-panel-top"><span>✦ MUDRA INTELLIGENCE</span><span className="live-pill"><i></i> CONNECTED VIEW</span></div><div className="insight-main"><small>YOUR BUSINESS, AT A GLANCE</small><h3>Turn activity into<br/>actionable insight.</h3><p>Bring customer signals, team activity and performance trends into one clear picture.</p></div><div className="insight-stat-row"><div><small>Customer context</small><b>360°</b><span>Connected records</span></div><div><small>Team visibility</small><b>Live</b><span>Shared progress</span></div><div><small>Next steps</small><b>AI</b><span>Useful assistance</span></div></div><div className="insight-footer"><span>CRM DATA</span><i></i><span>WORKFLOWS</span><i></i><span>BUSINESS INSIGHTS</span></div></div>
        </div>
      </section>

      <section className="solutions-section" id="solutions">
        <div className="section-shell"><div className="solutions-heading"><div><SectionLabel>DESIGNED AROUND YOUR INDUSTRY</SectionLabel><h2>Different businesses.<br/><span>One smarter way to work.</span></h2></div><p>Start with workflows that reflect your business, then shape the platform as your operations grow.</p></div>
          <div className="industry-grid">{industries.map((item) => <article className="industry-card" key={item.no}><div className="industry-top"><span>{item.no} / INDUSTRY SOLUTION</span><b>{item.icon}</b></div><h3>{item.title}</h3><p>{item.copy}</p><a href="#contact">Explore solution <Arrow /></a></article>)}</div>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="section-shell"><div className="team-heading"><div><SectionLabel>THE PEOPLE BEHIND MUDRA</SectionLabel><h2>Built with purpose.<br/><span>Led by people.</span></h2></div><p>A team bringing together business understanding, product thinking and technology to make work better.</p></div>
          <div className="team-grid">
            <article className="team-card"><div className="team-photo"><Image src="/images/sanskar-awasthi.webp" alt="Sanskar Awasthi" width={640} height={760}/></div><div className="team-info"><div><h3>Sanskar Awasthi</h3><p>Founder</p></div><span>01</span></div></article>
            <article className="team-card"><div className="team-photo"><Image src="/images/shambhavi-srivastava.webp" alt="Shambhavi Srivastava" width={640} height={760}/></div><div className="team-info"><div><h3>Shambhavi Srivastava</h3><p>CEO</p></div><span>02</span></div></article>
            <article className="team-card"><div className="team-photo"><Image src="/images/arya-agarwal.webp" alt="Arya Agarwal" width={640} height={760}/></div><div className="team-info"><div><h3>Arya Agarwal</h3><p>CTO</p></div><span>03</span></div></article>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-shell contact-inner"><div><SectionLabel>LET'S BUILD WHAT'S NEXT</SectionLabel><h2>Ready to bring your<br/>business into <span>focus?</span></h2><p>See how Mudra can connect your customer operations, automation and analytics.</p></div><div className="contact-actions"><a className="button button-light" href="mailto:hello@mudracrm.in?subject=Explore%20Mudra">Talk to the Mudra team <Arrow /></a><a className="contact-login" href="https://admin.mudracrm.in/">Already using Mudra? Login <Arrow /></a></div></div></section>

      <footer className="site-footer"><div className="section-shell footer-main"><div className="footer-brand"><Image src="/images/mudra-logo.webp" alt="Mudra" width={210} height={76}/><p>CRM + Analytics + Innovation</p></div><div className="footer-links"><div><b>Explore</b><a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#intelligence">AI & Analytics</a></div><div><b>Company</b><a href="#team">Our team</a><a href="#contact">Contact</a><a href="https://admin.mudracrm.in/">Login</a></div></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Mudra. All rights reserved.</span><span>Built for clearer business decisions.</span></div></footer>
    </main>
  );
}
