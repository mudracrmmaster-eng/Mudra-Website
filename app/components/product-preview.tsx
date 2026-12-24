const enquiries = [
  { name: "Asha Traders", source: "Website", owner: "Riya", status: "New", tone: "blue" },
  { name: "Nova Clinic", source: "Phone call", owner: "Karan", status: "Contacted", tone: "gold" },
  { name: "GreenLeaf Homes", source: "Referral", owner: "Riya", status: "Meeting set", tone: "teal" },
  { name: "BrightPath Academy", source: "Walk-in", owner: "Imran", status: "Contacted", tone: "gold" }
];

const followUps = [
  { time: "10:30", title: "Call Asha Traders", note: "First call, asked for details" },
  { time: "12:00", title: "Send quote to Nova Clinic", note: "Promised yesterday" },
  { time: "16:00", title: "Meet GreenLeaf Homes", note: "Confirm the address" }
];

const stages = [
  { name: "New", count: 24, width: "100%" },
  { name: "Contacted", count: 17, width: "71%" },
  { name: "Meeting", count: 9, width: "38%" },
  { name: "Won", count: 5, width: "21%" }
];

export default function ProductPreview() {
  return (
    <div className="preview-grid" role="group" aria-label="Sample view of Mudra CRM">
      <article className="preview-card preview-wide">
        <header><h3>Every enquiry, with an owner</h3><small>Sample view</small></header>
        <div className="preview-scroll">
          <table>
            <thead><tr><th>Customer</th><th>Came from</th><th>Owner</th><th>Status</th></tr></thead>
            <tbody>{enquiries.map((row) => <tr key={row.name}><td>{row.name}</td><td>{row.source}</td><td>{row.owner}</td><td><span className={`status status-${row.tone}`}>{row.status}</span></td></tr>)}</tbody>
          </table>
        </div>
      </article>
      <article className="preview-card">
        <header><h3>Today&apos;s follow-ups</h3><small>Sample view</small></header>
        <ul className="followups">{followUps.map((item) => <li key={item.time}><time>{item.time}</time><div><b>{item.title}</b><span>{item.note}</span></div></li>)}</ul>
      </article>
      <article className="preview-card">
        <header><h3>Where your sales stand</h3><small>Sample view</small></header>
        <ul className="stages">{stages.map((stage) => <li key={stage.name}><div><b>{stage.name}</b><span>{stage.count}</span></div><i style={{ width: stage.width }} /></li>)}</ul>
      </article>
    </div>
  );
}
