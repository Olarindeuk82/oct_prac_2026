import CTA from "../components/CTA.jsx";

const modules = [
  { mark: "S", title: "Support", body: "Ticketing, shared inbox, views, macros and collision detection so two agents never answer the same request." },
  { mark: "C", title: "Chat", body: "Real-time messaging on web and mobile, with business hours, routing and a seamless handoff to email." },
  { mark: "G", title: "Guide", body: "A branded help center with search, article feedback and a gaps report that shows what to write next." },
  { mark: "V", title: "Voice", body: "A cloud phone system with call routing, voicemail transcription and recordings attached to the ticket." },
  { mark: "A", title: "Analytics", body: "Dashboards for response time, resolution time, satisfaction and workload, ready to share or export." },
  { mark: "I", title: "Integrations", body: "Connect your CRM, billing, chat and engineering tools through ready-made apps, webhooks and an open API." },
];

const steps = [
  { n: "1", t: "Connect your channels", d: "Point email, chat, phone and social accounts at Helpwell. Conversations arrive in one queue." },
  { n: "2", t: "Set the rules", d: "Define routing, priorities and SLAs once. Automations handle the sorting from then on." },
  { n: "3", t: "Answer and improve", d: "Agents reply with full context while dashboards show where to improve next." },
];

const security = [
  "Encryption in transit and at rest",
  "Single sign-on and role-based access",
  "Audit log of every admin action",
  "Data residency options",
  "99.99% uptime target",
  "Regular third-party security reviews",
];

const apps = ["CRM", "Billing", "Slack", "Email", "Calendar", "Issue tracker", "Analytics", "Webhooks"];

export default function Platform() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">The platform</p>
          <h1>Everything support needs, built to work together.</h1>
          <p className="lede">
            Six connected products on one customer record. Use one, or use them all.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards cards--3">
            {modules.map((m) => (
              <article key={m.title} className="card">
                <span className="card__mark">{m.mark}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">How it works</p>
            <h2>From first message to happy customer.</h2>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="steps__n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Security and scale</p>
            <h2>Built for teams that can't afford downtime.</h2>
            <p className="lede">
              From a five-person startup to a global enterprise, Helpwell keeps customer data safe and
              your queue moving.
            </p>
          </div>
          <ul className="checks checks--lg">
            {security.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Integrations</p>
            <h2>Works with the tools you already use.</h2>
          </div>
          <ul className="chips">
            {apps.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <CTA title="See the platform with your own workflow." sub="Book a walkthrough and we'll tailor it to your team." />
    </>
  );
}
