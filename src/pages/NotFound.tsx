import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Page not found | OG Productions", "That page is not on the OG Productions site.");

  return (
    <div className="wrap page">
      <h1>That page is not here</h1>
      <p>The catalog and the quote form are the useful stops.</p>
      <div className="hero-actions">
        <Link className="btn btn-navy" to="/">
          Home
        </Link>
        <Link className="btn btn-line" to="/catalog">
          Catalog & pricing
        </Link>
      </div>
    </div>
  );
}
