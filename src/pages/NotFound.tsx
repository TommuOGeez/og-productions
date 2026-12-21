import { Link, useLocation } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";

export function NotFoundPage() {
  const { pathname } = useLocation();
  const inMerch = pathname.startsWith("/merch");
  usePageMeta("Page not found", "That page is not on this Florence, Oregon site.");

  if (!inMerch) {
    return (
      <div className="chooser">
        <main className="chooser-main">
          <p className="chooser-kicker">404</p>
          <h1>That page is not here</h1>
          <p className="chooser-lede">Start from the chooser, or open one of the two shops.</p>
          <div className="chooser-grid">
            <Link className="chooser-card chooser-merch" to="/">
              <strong>What brings you in today?</strong>
              <span className="chooser-go">Back to the chooser</span>
            </Link>
            <Link className="chooser-card chooser-ebike" to="/ebike">
              <strong>E-Bike Repair</strong>
              <span className="chooser-go">Open the repair shop</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <h1>That page is not here</h1>
      <p>The catalog and the quote form are the useful stops.</p>
      <div className="hero-actions">
        <Link className="btn btn-navy" to="/merch">
          OG Productions home
        </Link>
        <Link className="btn btn-line" to="/merch/catalog">
          Catalog & pricing
        </Link>
        <Link className="btn btn-line" to="/">
          What brings you in today?
        </Link>
      </div>
    </div>
  );
}
