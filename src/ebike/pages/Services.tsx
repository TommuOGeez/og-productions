import { Link } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { EbikeEstimator } from "../components/EbikeEstimator";
import { business } from "../data/business";
import { pricingDisclaimer, serviceCategories } from "../data/services";
import { formatMoney } from "../lib/format";

export function EbikeServicesPage() {
  usePageMeta(
    `Services & Pricing · ${business.name}`,
    "Starting labor rates for e-bike diagnostics, batteries, tires, brakes, tune-ups, and custom builds in Florence, Oregon. Build a rough estimate and request a repair.",
  );

  return (
    <div className="ebike-wrap ebike-page">
      <header className="ebike-page-intro">
        <p className="ebike-kicker">Rate card</p>
        <h1>Services &amp; pricing</h1>
        <p className="ebike-lede">
          Every number below is starting labor. Parts are quoted on their own, and the price is
          confirmed before any work begins.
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
                  <dt>Starting labor</dt>
                  <dd>{formatMoney(item.startingLabor)}</dd>
                </div>
                {item.fatLabor !== undefined ? (
                  <div>
                    <dt>Fat / hub</dt>
                    <dd>{formatMoney(item.fatLabor)}</dd>
                  </div>
                ) : null}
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
