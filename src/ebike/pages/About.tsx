import { Link } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { business, hasPhone, locationLabel, telHref } from "../data/business";

const work = [
  "Controllers, displays, throttles, pedal assist, and brake cutoffs",
  "Battery voltage, load, chargers, and connectors",
  "Tires and tubes, including fat tires and rear hub-motor wheels",
  "Brakes, chains, cassettes, and derailleurs",
  "Full safety tune-ups, then a test ride when the bike can be ridden",
  "Hub, brushed, and mid-drive builds, including controller wiring",
];

export function EbikeAboutPage() {
  usePageMeta(
    `About ${business.owner} · ${business.name}`,
    `${business.owner} repairs e-bikes in ${locationLabel()} — controllers, batteries, brakes, and custom electric builds, with an upfront estimate before work starts.`,
  );

  return (
    <div className="ebike-wrap ebike-page">
      <div className="ebike-about-grid">
        <div>
          <p className="ebike-kicker">
            {business.owner} · {locationLabel()}
          </p>
          <h1>On the tools, not behind a counter.</h1>
          <p className="ebike-lede">
            {business.name} is a one-person shop. The person who answers the email is the person who
            works on the bike.
          </p>
          <div className="ebike-prose">
            <p>
              {business.owner} runs {business.name} in {locationLabel()}. He is a hands-on electrical
              and mechanical problem solver. The work happens on the bike in front of him: controllers,
              motors, wiring, batteries, brakes, wheels, and custom electric builds.
            </p>
            <p>
              There is no big-shop overhead in the rate, and no push to replace parts that still work.
              If a problem needs a diagnostic visit, that visit is allowed to end with a clear answer
              and no parts order.
            </p>
            <p>
              Drop-off is in {business.city}. Mobile service covers the surrounding Oregon Coast when a
              visit is the practical way to do the job. Both are by appointment. Email to set a time and
              a place. There is no published storefront address.
            </p>
          </div>
          <h2>What he takes on</h2>
          <ul className="ebike-work">
            {work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="ebike-actions">
            <Link className="ebike-btn ebike-btn-rust" to="/ebike/services">
              Services &amp; pricing
            </Link>
            <Link className="ebike-btn ebike-btn-line" to="/ebike/contact">
              Book a repair
            </Link>
          </div>
        </div>
        <aside className="ebike-aside">
          <dl>
            <div>
              <dt>Technician</dt>
              <dd>{business.owner}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{locationLabel()}</dd>
            </div>
            <div>
              <dt>Service</dt>
              <dd>{business.serviceMode}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{business.serviceArea}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </dd>
            </div>
            {hasPhone() ? (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={telHref(business.phone)}>{business.phone}</a>
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>
      </div>
    </div>
  );
}
