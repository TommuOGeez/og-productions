import { Link } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { business, locationLabel } from "../data/business";
import { highlightRateLabel, homeHighlights, rateLabel } from "../data/services";

const steps = [
  {
    title: "Describe the problem",
    text: `Tell ${business.owner} the brand and model, what the bike is doing, and any error code on the display. A photo of a connector or a damaged part helps.`,
  },
  {
    title: "Honest upfront estimate",
    text: "You get a labor number before work starts. Parts are quoted on their own. If the job turns into something else, that is a new estimate.",
  },
  {
    title: "Repair and test ride",
    text: "The work is finished with a test ride when the bike can be ridden. You hear what was found, what was replaced, and what was left alone.",
  },
];

export function EbikeHomePage() {
  usePageMeta(
    `${business.name} · ${locationLabel()}`,
    `E-bike repair, electrical diagnostics, and custom electric builds in ${business.serviceArea}. Upfront labor estimates. Parts quoted separately.`,
  );

  return (
    <>
      <section className="ebike-hero">
        <div className="ebike-wrap ebike-hero-grid">
          <div>
            <p className="ebike-kicker">{locationLabel()} · By appointment</p>
            <h1>E-bike repair for Florence and the coast</h1>
            <p className="ebike-lede">
              {business.owner} works on controllers, batteries, brakes, tires, and custom electric
              builds. You get a labor estimate before any work starts. Parts are quoted on their own.
            </p>
            <div className="ebike-actions">
              <Link className="ebike-btn ebike-btn-rust" to="/ebike/services">
                Services &amp; pricing
              </Link>
              <Link className="ebike-btn ebike-btn-line" to="/ebike/contact">
                Book a repair
              </Link>
            </div>
            <p className="ebike-hero-link">
              <Link to="/ebike/services#estimate">Or pick your services</Link>
            </p>
            <ul className="ebike-facts">
              <li>Drop-off in {business.city}</li>
              <li>Mobile service by appointment</li>
              <li>Oregon Coast</li>
            </ul>
          </div>
          <figure className="ebike-plate">
            <figcaption>
              <span>Hub motor</span>
              <span>Diagnostic</span>
            </figcaption>
            <svg viewBox="0 0 320 240" aria-hidden="true">
              <circle cx="160" cy="120" r="92" fill="none" stroke="#d7c4a3" strokeWidth="8" />
              <circle cx="160" cy="120" r="76" fill="none" stroke="#8a9a5b" strokeWidth="1.6" />
              {Array.from({ length: 12 }, (_, index) => {
                const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
                return (
                  <line
                    key={index}
                    x1={160 + Math.cos(angle) * 28}
                    y1={120 + Math.sin(angle) * 28}
                    x2={160 + Math.cos(angle) * 74}
                    y2={120 + Math.sin(angle) * 74}
                    stroke="#c9b79a"
                    strokeWidth="1.4"
                  />
                );
              })}
              <circle cx="160" cy="120" r="24" fill="#1a1816" stroke="#c45c26" strokeWidth="2.4" />
              <circle cx="160" cy="120" r="6" fill="#c45c26" />
            </svg>
            <ol>
              <li>Phase leads</li>
              <li>Pedal assist</li>
              <li>Brake cutoff</li>
              <li>Pack voltage</li>
            </ol>
          </figure>
        </div>
      </section>

      <section className="ebike-section">
        <div className="ebike-wrap">
          <div className="ebike-section-head">
            <p className="ebike-kicker">On the bench</p>
            <h2>Core services</h2>
            <p>
              Mechanical labor {rateLabel("mechanical")}. Electrical/electronic labor{" "}
              {rateLabel("electrical")}. There is a $20 minimum service fee for the first hour, no matter how little time the work takes. Test rides are free. Parts are quoted separately after the
              bike is seen.
            </p>
          </div>
          <div className="ebike-card-grid">
            {homeHighlights.map((item) => {
              return (
                <Link key={item.id} className="ebike-card" to={item.href}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <strong>
                    {highlightRateLabel(item.rate)}
                  </strong>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ebike-section">
        <div className="ebike-wrap">
          <div className="ebike-section-head">
            <p className="ebike-kicker">Three steps</p>
            <h2>How a repair goes</h2>
          </div>
          <ol className="ebike-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ebike-band">
        <div className="ebike-wrap">
          <h2>You talk to the person who does the work.</h2>
          <p>
            {business.owner} works on the bike himself in {business.city} and along the Oregon Coast.
            Drop-off and mobile visits are by appointment.
          </p>
          <div className="ebike-actions">
            <Link className="ebike-btn ebike-btn-rust" to="/ebike/services">
              Services &amp; pricing
            </Link>
            <Link className="ebike-btn ebike-btn-line" to="/ebike/contact">
              Book a repair
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
