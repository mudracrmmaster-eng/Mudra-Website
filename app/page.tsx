import Image from "next/image";
import BrandPreloader from "./components/brand-preloader";
import LeadCaptureForm from "./components/lead-capture-form";
import CountUp from "./components/count-up";
import MobileNav from "./components/mobile-nav";
import { CONTACT_EMAIL } from "./lib/email";

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;

const icons = {
  people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.500a4 4 0 0 1 0 7M18 14.500a6 6 0 0 1 4 5.500v1",
  spark: "M11 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM19 3v4M17 5h4",
  chart: "M4 21h16M6 17v-4M12 17V9M18 17V4",
  flow: "M4 4h6v6H4ZM14 14h6v6h-6ZM10 7h5a2 2 0 0 1 2 2v5M14 17H9a2 2 0 0 1-2-2v-5",
  capture: "M12 3v11M8 10l4 4 4-4M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
  link: "M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 6 6l1-1",
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4",
  growth: "M3 17l6-6 4 4 8-8M15 7h6v6",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 7l9 6 9-6",
  building: "M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 7h3M8 11h3M8 15h3",
  education: "M2 9l10-5 10 5-10 5L2 9ZM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6",
  business: "M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18M12 11v3"
};
const Icon = ({ name }: { name: keyof typeof icons }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>;

const platformAreas = [
  { n: "01", title: "Manage customer relationships", icon: "people", tone: "", text: "Keep enquiries, contacts, opportunities and customer conversations connected from first interaction to long-term relationship.", points: ["Lead and enquiry management", "Opportunity and sales tracking", "Customer 360° view", "Tasks, calls and follow-ups"] },
  { n: "02", title: "Bring intelligence into everyday work", icon: "spark", tone: "gold", text: "Give teams practical AI assistance that helps them understand conversations, prepare next steps and spend more time with customers.", points: ["AI call summaries and transcripts", "Suggested next actions", "Smart follow-up assistance", "Context-aware recommendations"] },
  { n: "03", title: "See the business more clearly", icon: "chart", tone: "teal", text: "Turn day-to-day activity into useful visibility for managers and decision-makers, without relying on disconnected spreadsheets.", points: ["Live operational dashboards", "Pipeline and revenue visibility", "Team performance insights", "Custom reports and analysis"] },
  { n: "04", title: "Automate repeatable processes", icon: "flow", tone: "", text: "Build consistent ways of working with rules, reminders and workflows that help reduce manual coordination.", points: ["Workflow automation", "Reminders and task assignment", "Stage and SLA tracking", "Approval and hand-off flows"] }
] as const;

const pillars = [
  { icon: "capture", tone: "", title: "Capture", text: "Bring enquiries and customer information together." },
  { icon: "people", tone: "teal", title: "Coordinate", text: "Give teams clear ownership and next steps." },
  { icon: "chart", tone: "gold", title: "Understand", text: "Turn activity into meaningful business visibility." },
  { icon: "spark", tone: "navy", title: "Improve", text: "Use automation and AI to keep work moving." }
] as const;

const reasons = [
  { icon: "link", tone: "", title: "Connected by design", text: "Keep customer information, daily activity and performance visibility connected across the business." },
  { icon: "sliders", tone: "teal", title: "Configurable for your process", text: "Shape fields, workflows and views around the way your teams actually operate." },
  { icon: "chart", tone: "gold", title: "Insight-led operations", text: "Give teams and managers a clearer view of progress, priorities and performance." },
  { icon: "growth", tone: "navy", title: "Ready to grow with you", text: "Build a consistent foundation that can evolve as your teams, processes and requirements grow." }
] as const;

const industries = [
  { n: "01", title: "Real estate", icon: "building", tone: "", kicker: "PROPERTY & SALES TEAMS", text: "Manage property enquiries, customer preferences, site visits, inventory interest and sales follow-through in one connected workspace.", tags: ["Lead capture", "Property journey", "Site visit follow-up"] },
  { n: "02", title: "Education", icon: "education", tone: "teal", kicker: "SCHOOLS & INSTITUTES", text: "Connect student enquiries, counselling, admissions, course packages, fee follow-ups and ongoing student relationships.", tags: ["Enquiry management", "Admissions", "Fee follow-ups"] },
  { n: "03", title: "General business", icon: "business", tone: "gold", kicker: "GROWING BUSINESSES", text: "Bring customer records, sales activity, team ownership and business reporting together with workflows shaped around your operations.", tags: ["Customer management", "Sales operations", "Business analytics"] }
] as const;

const faqs = [
  ["What is Mudra CRM?", "Mudra is a connected business platform that brings customer relationship management, AI assistance, workflow automation and business analytics into one workspace."],
  ["Which businesses can use Mudra?", "Mudra is designed for growing businesses and can be configured around different operating models. Our initial solution focus includes real estate, education and general business workflows."],
  ["Can Mudra be customised around our process?", "Yes. The platform is designed to support configurable fields, workflows, views and industry-specific processes. The right scope is defined around your team's requirements."],
  ["Does Mudra include AI capabilities?", "Mudra's AI capabilities are designed to assist with activities such as call transcripts, summaries, recommendations and follow-up support. Available functionality depends on the configured solution and integrations."],
  ["Can we see a product demonstration?", "Absolutely. Contact the Mudra team and we'll arrange a walkthrough focused on your business process and the capabilities most relevant to your team."]
];

// Small drawings of the product at the top of each capability card.
const previews: Record<string, React.ReactNode> = {
  people: <div className="pv-stages"><span>New</span><span>Contacted</span><span>Proposal</span><span className="won">Won</span></div>,
  spark: <div className="pv-note"><p><Icon name="phone" />Call summary</p><i /><i /><b><Icon name="spark" />Next step: send proposal</b></div>,
  chart: <div className="pv-bars"><i /><i /><i /><i /><i /><i /><i /></div>,
  flow: <div className="pv-flow"><span><Icon name="capture" />Enquiry</span><i /><span><Icon name="people" />Assign</span><i /><span><Icon name="spark" />Remind</span></div>
};

function Label({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}</div>;
}

export default function HomePage() {
  return (
    <main>
      <BrandPreloader />
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Mudra home"><Image src="/images/branding/logo.png" alt="Mudra — CRM + Analytics + Innovation" width={520} height={174} priority /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#platform">Platform</a><a href="#capabilities">Capabilities</a><a href="#industries">Industries</a><a href="#about">About</a><a href="#faq">FAQs</a>
          </nav>
          <div className="nav-actions"><a className="header-phone" href="tel:+918957232831">+91 89572 32831</a><a className="button button-small button-dark" href="#lead-capture">Book a demo <Arrow /></a></div>
          <MobileNav><a href="#platform">Platform</a><a href="#capabilities">Capabilities</a><a href="#industries">Industries</a><a href="#about">About</a><a href="#faq">FAQs</a><a href="#lead-capture">Book a demo</a><a href="tel:+918957232831">Call Mudra</a></MobileNav>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <Label>CRM · ANALYTICS · INNOVATION</Label>
            <h1>Bring your business into <span>clearer focus.</span></h1>
            <p className="hero-lede">Mudra connects customer relationships, intelligent workflows and business insights—helping teams work with clarity and leaders make informed decisions.</p>
            <div className="hero-actions"><a className="button button-primary" href="#lead-capture">Book a product demo <Arrow /></a><a className="button button-quiet" href="#platform">Explore the platform <span>↓</span></a></div>
            <div className="hero-proof"><span className="proof-mark"><Check /></span><span>One connected business workspace</span><i></i><span>Designed around your process</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustrative Mudra CRM dashboard preview">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="dash-stage">
            <div className="dashboard-window">
              <div className="dash-top"><div className="dash-brand"><span className="dash-dot"></span> mudra <small>workspace</small></div><div className="dash-avatar">M</div></div>
              <div className="dash-content">
                <div className="dash-welcome"><div><small>BUSINESS OVERVIEW · SAMPLE VIEW</small><h3>Your business at a glance</h3></div><span className="period">Overview⌄</span></div>
                <div className="metric-grid"><div className="metric-card"><small>OPEN ENQUIRIES</small><strong><CountUp target={248} /></strong><em>Customer pipeline</em></div><div className="metric-card"><small>ACTIVE DEALS</small><strong><CountUp target={86} /></strong><em>Sales progress</em></div><div className="metric-card"><small>FOLLOW-UPS</small><strong><CountUp target={18} /></strong><em className="metric-neutral">Due today</em></div></div>
                <div className="dash-lower"><div className="chart-card"><div className="chart-heading"><b>Pipeline overview</b><small>Illustrative data</small></div><div className="chart-bars"><i style={{height:"36%"}}/><i style={{height:"53%"}}/><i style={{height:"45%"}}/><i style={{height:"70%"}}/><i style={{height:"62%"}}/><i style={{height:"88%"}}/><i style={{height:"76%"}}/><i style={{height:"100%"}}/></div><div className="chart-axis"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div></div><div className="activity-card"><b>Intelligent assistance</b><div className="activity-item"><span className="activity-icon"><Icon name="phone" /></span><p><strong>Call summary</strong><small>Conversation insight</small></p></div><div className="activity-item"><span className="activity-icon teal"><Icon name="growth" /></span><p><strong>Next action</strong><small>Follow-up suggestion</small></p></div><div className="activity-item"><span className="activity-icon gold"><Icon name="flow" /></span><p><strong>Workflow update</strong><small>Task progression</small></p></div></div></div>
              </div>
            </div>
            <div className="float-note note-ai"><span><Icon name="spark" /></span><div><b>AI assistance</b><small>Context for better action</small></div></div>
            <div className="float-note note-data"><span className="note-data-icon"><Icon name="chart" /></span><div><b>Connected insights</b><small>One view across your work</small></div></div>
            </div>
          </div>
        </div>
        <div className="hero-bottom"><span>A CONNECTED WAY TO WORK</span><div><b><Icon name="people" />CUSTOMER CRM</b><b><Icon name="spark" />AI ASSISTANCE</b><b><Icon name="flow" />WORKFLOW AUTOMATION</b><b><Icon name="chart" />ANALYTICS</b></div></div>
      </section>

      <section className="intro-section" id="platform">
        <div className="section-shell intro-grid"><div><Label>THE MUDRA PLATFORM</Label><h2>Everything connected.<br/><span>Work made clearer.</span></h2></div><div className="intro-copy"><p>Customer information, team activity and business performance should work together. Mudra brings these essential parts of your operation into one structured platform—so teams can stay aligned and leaders can see what needs attention.</p><a className="text-link" href="#capabilities">Explore platform capabilities <Arrow /></a></div></div>
        <div className="section-shell platform-pillars">{pillars.map((item)=><div key={item.title}><span className={`tile ${item.tone}`}><Icon name={item.icon} /></span><b>{item.title}</b><small>{item.text}</small></div>)}</div>
      </section>

      <section className="capabilities-section" id="capabilities"><div className="section-shell"><div className="section-heading"><div><Label>ONE PLATFORM, PRACTICAL CAPABILITIES</Label><h2>Built for the work<br/><span>that moves business.</span></h2></div><p>Bring essential customer and operational activities together, with the flexibility to support the way your organisation works.</p></div><div className="capability-detail-grid">{platformAreas.map((area)=><article className={`capability-detail ${area.tone}`} key={area.n}><div className="preview" aria-hidden="true">{previews[area.icon]}</div><div className="detail-body"><span className={`tile ${area.tone}`}><Icon name={area.icon} /></span><h3>{area.title}</h3><p>{area.text}</p><ul>{area.points.map((point)=><li key={point}><Check />{point}</li>)}</ul></div></article>)}</div></div></section>

      <section className="intelligence-section" id="intelligence"><div className="section-shell intelligence-grid"><div className="intelligence-copy"><Label>INTELLIGENCE THAT SUPPORTS ACTION</Label><h2>More context for<br/><span>every decision.</span></h2><p>Move beyond manual updates and scattered reports. Mudra brings AI assistance and business analytics closer to everyday customer work—helping people understand activity and decide what to do next.</p><div className="intelligence-points"><div><span className="point-icon"><Icon name="spark" /></span><p><b>AI-assisted conversations</b><small>Transcripts, summaries and recommendations that help teams act on customer conversations.</small></p></div><div><span className="point-icon point-teal"><Icon name="chart" /></span><p><b>Business analytics</b><small>Visibility into enquiries, opportunities, sales activity and team performance.</small></p></div><div><span className="point-icon point-gold"><Icon name="flow" /></span><p><b>Workflow automation</b><small>Reminders, assignments and process rules that help reduce manual coordination.</small></p></div></div></div><div className="insight-panel"><div className="insight-panel-top"><span>MUDRA INTELLIGENCE</span><span className="live-pill">CONNECTED WORK</span></div><div className="insight-main"><small>FROM CUSTOMER ACTIVITY TO BUSINESS CLARITY</small><h3>See what is happening.<br/>Know what comes next.</h3><p>Bring customer context, team activity and performance trends into one clear picture.</p></div><div className="insight-stat-row"><div><small>Customer context</small><b>360°</b><span>Connected records</span></div><div><small>Team visibility</small><b>Live</b><span>Shared progress</span></div><div><small>Next steps</small><b>AI</b><span>Assisted action</span></div></div><div className="insight-footer"><span>CRM DATA</span><i></i><span>WORKFLOWS</span><i></i><span>BUSINESS INSIGHTS</span></div></div></div></section>

      <section className="solutions-section" id="industries"><div className="section-shell"><div className="solutions-heading"><div><Label>SOLUTIONS FOR YOUR INDUSTRY</Label><h2>Designed around<br/><span>how you operate.</span></h2></div><p>Different industries have different customer journeys. Mudra helps shape your workspace around the processes, information and outcomes that matter to your business.</p></div><div className="industry-grid">{industries.map((item)=><article className={`industry-card ${item.tone}`} key={item.n}><div className="industry-top"><span>{item.kicker}</span><b><Icon name={item.icon} /></b></div><h3>{item.title}</h3><p>{item.text}</p><div className="industry-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><a href="#lead-capture">Discuss this solution <Arrow /></a></article>)}</div></div></section>

      <section className="why-section" id="about"><div className="section-shell why-grid"><div><Label>WHY MUDRA</Label><h2>A platform that adapts<br/><span>to your way of working.</span></h2><p className="why-lede">Technology should fit the business—not force the business into disconnected tools and rigid processes.</p></div><div className="why-list">{reasons.map((item)=><article key={item.title}><span className={`tile ${item.tone}`}><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

      <section className="team-section" id="team"><div className="section-shell"><div className="team-heading"><div><Label>THE PEOPLE BEHIND MUDRA</Label><h2>Business understanding.<br/><span>Technology with purpose.</span></h2></div><p>A team bringing together business perspective, product thinking and technology to build practical solutions for growing organisations.</p></div><div className="team-grid"><article className="team-card"><div className="team-photo"><Image src="/images/team/Sanskar%20Professional.jfif" alt="Sanskar Awasthi" width={900} height={1200}/></div><div className="team-info"><div><h3>Sanskar Awasthi</h3><p>Founder</p></div><span>01</span></div></article><article className="team-card"><div className="team-photo"><Image src="/images/team/Shambhavi%20Professional.png" alt="Shambhavi Srivastava" width={900} height={1200}/></div><div className="team-info"><div><h3>Shambhavi Srivastava</h3><p>CEO</p></div><span>02</span></div></article><article className="team-card"><div className="team-photo"><Image src="/images/team/Arya%20Professional.png" alt="Arya Agarwal" width={900} height={1200}/></div><div className="team-info"><div><h3>Arya Agarwal</h3><p>CTO</p></div><span>03</span></div></article></div></div></section>

      <section className="faq-section" id="faq"><div className="section-shell faq-grid"><div><Label>QUESTIONS, ANSWERED</Label><h2>Get to know<br/><span>Mudra better.</span></h2><p>Have a question about the platform or how it could work for your business? Start here, or speak with our team.</p><a className="text-link" href="#lead-capture">Talk to our team <Arrow /></a></div><div className="faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="lead-section" id="lead-capture"><div className="section-shell lead-grid"><div><Label>LET'S START A CONVERSATION</Label><h2>Tell us what your business <span>needs next.</span></h2><p>Share a few details and the Mudra team can help you explore a solution around your business process.</p><div className="lead-contact"><span>Prefer to speak directly?</span><a href="tel:+918957232831"><span className="tile"><Icon name="phone" /></span>+91 89572 32831</a><a href={`mailto:${CONTACT_EMAIL}`}><span className="tile teal"><Icon name="mail" /></span>{CONTACT_EMAIL}</a></div></div><LeadCaptureForm /></div></section>
      <section className="contact-section" id="contact"><div className="section-shell contact-inner"><div><Label>CONNECT WITH MUDRA</Label><h2>Clearer work starts<br/>with a <span>conversation.</span></h2><p>Our team is happy to understand your requirements and walk you through the platform.</p></div><div className="contact-actions"><a className="button button-light" href="tel:+918957232831">Call +91 89572 32831 <Arrow /></a><a className="contact-login" href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL} <Arrow /></a></div></div></section>

      <footer className="site-footer"><div className="section-shell footer-main"><div className="footer-brand"><Image src="/images/branding/logo.png" alt="Mudra — CRM + Analytics + Innovation" width={520} height={174}/><p>CRM + ANALYTICS + INNOVATION</p><small>One connected workspace for clearer business decisions.</small></div><div className="footer-links"><div><b>Platform</b><a href="#platform">Overview</a><a href="#capabilities">Capabilities</a><a href="#intelligence">AI & Analytics</a><a href="#industries">Industry solutions</a></div><div><b>Company</b><a href="#about">Why Mudra</a><a href="#team">Our team</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div><div><b>Get started</b><a href="#lead-capture">Request a demo</a><a href="tel:+918957232831">+91 89572 32831</a><a href={`mailto:${CONTACT_EMAIL}`}>Email Mudra</a></div></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Mudra. All rights reserved.</span><span>CRM + Analytics + Innovation</span></div></footer>
    </main>
  );
}
