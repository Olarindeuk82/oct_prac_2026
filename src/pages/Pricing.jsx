import PricingPlans, { plans } from "../components/PricingPlans.jsx";
import CTA from "../components/CTA.jsx";

const rows = [
  ["Email and web form tickets", [true, true, true]],
  ["Shared inbox and internal notes", [true, true, true]],
  ["Help center", [true, true, true]],
  ["Live chat and messaging", [false, true, true]],
  ["Automations and SLA timers", [false, true, true]],
  ["Satisfaction surveys", [false, true, true]],
  ["Advanced analytics", [false, false, true]],
  ["Single sign-on", [false, false, true]],
  ["Audit log", [false, false, true]],
  ["Sandbox environments", [false, false, true]],
  ["Priority support", [false, false, true]],
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes. Every plan includes a 14-day free trial with no credit card required.",
  },
  {
    q: "Can I switch plans later?",
    a: "You can upgrade or downgrade at any time. Changes apply from your next billing date.",
  },
  {
    q: "How does per-agent pricing work?",
    a: "You pay for each agent who works on tickets. Customers and light collaborators are free.",
  },
  {
    q: "Do you offer discounts for nonprofits or schools?",
    a: "Yes. Contact our sales team and we'll set you up with an education or nonprofit rate.",
  },
  {
    q: "Is my data secure?",
    a: "Data is encrypted in transit and at rest, and Enterprise adds single sign-on and a full audit log.",
  },
];

export default function Pricing() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Pricing</p>
          <h1>Pick the plan that fits your team today.</h1>
          <p className="lede">Start free for 14 days. Upgrade when you're ready, cancel anytime.</p>
        </div>
      </section>

      <PricingPlans />

      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <h2>Compare plans</h2>
          </div>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th>Features</th>
                  {plans.map((p) => (
                    <th key={p.name}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, vals]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    {vals.map((v, i) => (
                      <td key={i} className={v ? "yes" : "no"}>
                        {v ? "✓" : "—"}
                        <span className="sr">{v ? "Included" : "Not included"}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="section__head">
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Not sure which plan is right?" sub="Our team will help you choose and set up a trial." />
    </>
  );
}
