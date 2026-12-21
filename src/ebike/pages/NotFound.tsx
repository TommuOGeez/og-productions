import { Link } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { business } from "../data/business";

export function EbikeNotFoundPage() {
  usePageMeta(`Page not found · ${business.name}`, "That page is not on the Florence E-Bike Repair site.");

  return (
    <div className="ebike-wrap ebike-page">
      <p className="ebike-kicker">404</p>
      <h1>That page is not on the bench</h1>
      <p className="ebike-lede">The rate card, the estimate builder, and the repair request are still here.</p>
      <div className="ebike-actions">
        <Link className="ebike-btn ebike-btn-rust" to="/ebike">
          E-bike home
        </Link>
        <Link className="ebike-btn ebike-btn-line" to="/ebike/services">
          Services &amp; pricing
        </Link>
        <Link className="ebike-btn ebike-btn-line" to="/">
          What brings you in today?
        </Link>
      </div>
    </div>
  );
}
