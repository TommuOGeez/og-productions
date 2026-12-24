import { Link } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { EbikeEstimator } from "../components/EbikeEstimator";
import { business } from "../data/business";
import {
  laborTypeLabels,
  minimumServiceFee,
  pricingDisclaimer,
  rateLabel,
  serviceCategories,
} from "../data/services";

export function EbikeServicesPage() {
  usePageMeta(
    `Services & Pricing · ${business.name}`,
    "E-bike repair in Florence, Oregon: mechanical labor $30/hr, electrical/electronic labor $50/hr, and free test rides. Parts quoted separately. Pick your services and request a repair.",
  );

  return (
    <div className="ebike-wrap ebike-page">
      <header className="ebike-page-intro">
        <p className="ebike-kicker">Rate card</p>
        <h1>Services &amp; pricing</h1>
        <p className="ebike-lede">
          Mechanical labor is a flat {rateLabel("mechanical")}, and electrical/electronic
          labor is a flat {rateLabel("electrical")}, for every bike type. There is a ${minimumServiceFee} minimum service fee for the first hour, no matter how little time the work takes. Test rides are free. Parts
          are quoted on their own, and the estimate is confirmed before any work begins.
        </p>
        <div className="ebike-actions">
          <Link className="ebike-btn ebike-btn-rust" to="/ebike/services#estimate">
            Build an estimate
          </Link>
          <Link className="ebike-btn ebike-btn-line" to="/ebike/contact">
            Book a repair
          </Link>
        </div>
      </header>

      <nav className="ebike-subnav" aria-label="Service sections">
        {serviceCategories.map((category) => (
          <Link key={category.id} to={`/ebike/services#${category.id}`}>
            {category.name}
          </Link>
        ))}
        <Link to="/ebike/services#estimate">Estimate builder</Link>
      </nav>

      <div className="ebike-card-grid" aria-label="Hourly rates">
        <div className="ebike-card">
          <h3>{laborTypeLabels.mechanical} labor</h3>
          <p>Tires, wheels, brakes, drivetrain, tune-ups, and mechanical kit installs.</p>
          <strong>{rateLabel("mechanical")}</strong>
        </div>
        <div className="ebike-card">
          <h3>{laborTypeLabels.electrical} labor</h3>
          <p>Diagnostics, controllers, wiring, batteries, chargers, and connectors.</p>
          <strong>{rateLabel("electrical")}</strong>
        </div>
        <div className="ebike-card">
          <h3>Test rides</h3>
          <p>Before or after the work, or on their own.</p>
          <strong>Free</strong>
        </div>
        <div className="ebike-card">
          <h3>Minimum service fee</h3>
          <p>Applies to the first hour, no matter how little time the work takes.</p>
          <strong>${minimumServiceFee} minimum</strong>
        </div>
      </div>

      <p className="ebike-note">{pricingDisclaimer}</p>

      {serviceCategories.map((category, index) => (
        <section key={category.id} id={category.id} className="ebike-block">
          <p className="ebike-index">{String(index + 1).padStart(2, "0")}</p>
          <h2>{category.name}</h2>
          <p className="ebike-summary">{category.summary}</p>
          {category.items.map((item) => (
            <article key={item.id} className="ebike-price-row">
              <div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
              <dl className="ebike-price-box">
                <div>
                  <dt>{item.laborType === "free" ? "Price" : `${laborTypeLabels[item.laborType]} labor`}</dt>
                  <dd>{rateLabel(item.laborType)}</dd>
                </div>
                {item.unit ? (
                  <div>
                    <dt>Unit</dt>
                    <dd className="ebike-unit">{item.unit}</dd>
                  </div>
                ) : null}
              </dl>
            </article>
          ))}
        </section>
      ))}

      <EbikeEstimator />
    </div>
  );
}
