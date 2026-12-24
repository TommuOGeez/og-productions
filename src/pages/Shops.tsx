import { Link } from "react-router-dom";
import { gumroadPicks, shops } from "../data/shops";
import { usePageMeta } from "../lib/usePageMeta";

export function ShopsPage() {
  usePageMeta(
    "Online Shops | OG Productions, Florence, Oregon",
    "OG Productions online shops: original designs on Redbubble and TeePublic, and printable planners, checklists, and Oregon Coast guides on Gumroad.",
  );

  return (
    <div className="chooser">
      <header className="chooser-top">
        <p className="chooser-place">Thomas Penacho · Florence, Oregon</p>
      </header>
      <main id="main" className="chooser-main shops-main" tabIndex={-1}>
        <p className="chooser-kicker">OG Productions online shops</p>
        <h1>Shop OG Productions online</h1>
        <p className="chooser-lede">
          Original designs and printable planners from Florence, Oregon. For custom merch with your
          own logo, or e-bike repair, use the links at the bottom.
        </p>
        <ul className="shops-list">
          {shops.map((shop) => (
            <li key={shop.name} className="shops-item">
              <a href={shop.url} rel="noopener">
                <strong>{shop.name}</strong>
              </a>
              <span>{shop.what}</span>
            </li>
          ))}
        </ul>
        <h2>Popular printables on Gumroad</h2>
        <ul className="shops-picks">
          {gumroadPicks.map((item) => (
            <li key={item.url}>
              <a href={item.url} rel="noopener">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="shops-local">
          <Link to="/merch">Custom merch with your logo (OG Productions)</Link>
          {" · "}
          <Link to="/ebike">Florence E-Bike Repair</Link>
          {" · "}
          <Link to="/">What brings you in today?</Link>
        </p>
      </main>
      <footer className="chooser-foot">
        <p>
          OG Productions is run by Thomas Penacho in Florence, Oregon. Email{" "}
          <a href="mailto:thomas.penacho@gmail.com">thomas.penacho@gmail.com</a>.
        </p>
      </footer>
    </div>
  );
}
