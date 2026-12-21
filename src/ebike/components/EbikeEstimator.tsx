import { useMemo } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { bikeTypes, pricingDisclaimer, serviceCategories } from "../data/services";
import { buildEstimate, startingPriceLabel } from "../lib/estimate";
import { formatMoney } from "../lib/format";

function readIds(value: string | null): string[] {
  if (!value) return [];
  const known = new Set(serviceCategories.flatMap((category) => category.items.map((item) => item.id)));
  return [...new Set(value.split(",").filter((id) => known.has(id)))];
}

export function EbikeEstimator() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const bikeId = bikeTypes.some((bike) => bike.id === searchParams.get("bike"))
    ? (searchParams.get("bike") as (typeof bikeTypes)[number]["id"])
    : "standard";
  const selected = readIds(searchParams.get("items"));
  const estimate = useMemo(() => buildEstimate(bikeId, selected), [bikeId, selected]);

  function write(nextBike: string, nextItems: string[]) {
    const params = new URLSearchParams();
    if (nextBike !== "standard") params.set("bike", nextBike);
    if (nextItems.length > 0) params.set("items", nextItems.join(","));
    const search = params.toString();
    navigate(
      {
        pathname: "/ebike/services",
        search: search ? `?${search}` : "",
        hash: location.hash || "#estimate",
      },
      { replace: true },
    );
  }

  function toggle(id: string) {
    const next = selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id];
    write(bikeId, next);
  }

  function book() {
    if (!estimate) return;
    const params = new URLSearchParams();
    params.set("bike", bikeId);
    params.set("items", selected.join(","));
    navigate(`/ebike/contact?${params.toString()}`);
  }

  return (
    <section className="ebike-estimator" id="estimate" aria-labelledby="estimate-title">
      <div className="ebike-estimator-head">
        <p className="ebike-kicker">Estimate builder</p>
        <h2 id="estimate-title">Rough labor range</h2>
        <p>
          Check the work you need. Overlapping diagnostic checks in the same visit are charged once.
          The number is starting labor only. {pricingDisclaimer}
        </p>
      </div>
      <div className="ebike-estimator-body">
        <form>
          <fieldset className="ebike-fieldset">
            <legend>Bike type</legend>
            <div className="ebike-bike-grid">
              {bikeTypes.map((bike) => (
                <label key={bike.id} className="ebike-choice">
                  <input
                    type="radio"
                    name="bike-type"
                    value={bike.id}
                    checked={bikeId === bike.id}
                    onChange={() => write(bike.id, selected)}
                  />
                  <span>{bike.label}</span>
                  <small>{bike.detail}</small>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="ebike-hint">
            Fat-tire, cargo, and custom bikes use the higher wheel rate where a job lists two prices.
          </p>
          {serviceCategories.map((category) => (
            <fieldset key={category.id} className="ebike-fieldset">
              <legend>{category.name}</legend>
              <div className="ebike-check-grid">
                {category.items.map((item) => {
                  const checked = selected.includes(item.id);
                  return (
                    <label key={item.id} className="ebike-check">
                      <input
                        type="checkbox"
                        name="services"
                        value={item.id}
                        checked={checked}
                        onChange={() => toggle(item.id)}
                      />
                      <strong>{item.builderLabel}</strong>
                      {item.builderLabel.toLowerCase() === item.name.toLowerCase() ? null : (
                        <small>{item.name}</small>
                      )}
                      <span className="ebike-price-tag">{startingPriceLabel(item.id, bikeId)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </form>
        <aside className="ebike-summary" aria-live="polite">
          {estimate ? (
            <>
              <p className="ebike-range-label">Rough labor range</p>
              <p className="ebike-range">
                {formatMoney(estimate.low)}
                <span> to </span>
                {formatMoney(estimate.high)}
              </p>
              <ul className="ebike-lines">
                {estimate.lines.map((line) => (
                  <li key={line.id}>
                    <span>{line.label}</span>
                    <span>{formatMoney(line.amount)}</span>
                    {line.detail ? <small>{line.detail}</small> : null}
                  </li>
                ))}
              </ul>
              <ul className="ebike-notes">
                {estimate.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="ebike-hint">
                The top of the range leaves room for stuck hardware, access, and setup. It is not a
                promise to spend that much.
              </p>
              <div className="ebike-actions">
                <button type="button" className="ebike-btn ebike-btn-rust" onClick={book}>
                  Book this repair
                </button>
                <button type="button" className="ebike-clear" onClick={() => write(bikeId, [])}>
                  Clear selections
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="ebike-range-label">Rough labor range</p>
              <p className="ebike-empty">Select at least one service.</p>
              <p className="ebike-hint">{pricingDisclaimer}</p>
              <button type="button" className="ebike-btn ebike-btn-rust" disabled>
                Book this repair
              </button>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
