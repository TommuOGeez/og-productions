import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";

export function LandingPage() {
  usePageMeta(
    "What brings you in today? — Florence, Oregon",
    "Thomas Penacho in Florence, Oregon: custom stickers, decals, and merch from OG Productions, or e-bike repair and service from Florence E-Bike Repair.",
  );

  return (
    <div className="chooser">
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="chooser-top">
        <p className="chooser-place">Thomas Penacho · Florence, Oregon</p>
      </header>
      <main id="main" className="chooser-main" tabIndex={-1}>
        <p className="chooser-kicker">Two local shops, one door</p>
        <h1>What brings you in today?</h1>
        <p className="chooser-lede">
          Pick the work you need. Custom merch and e-bike repair stay on their own pages, with their
          own prices and contact forms.
        </p>
        <div className="chooser-grid">
          <Link className="chooser-card chooser-merch" to="/merch">
            <span className="chooser-option">Option 1</span>
            <span className="chooser-brand">OG Productions</span>
            <strong>Custom Stickers, Decals &amp; Merch</strong>
            <span className="chooser-copy">
              Decals, bumper stickers, car door decals, shirts, hoodies, hats, and mugs. Free mockup
              before you pay.
            </span>
            <span className="chooser-go">Open OG Productions</span>
          </Link>
          <Link className="chooser-card chooser-ebike" to="/ebike">
            <span className="chooser-option">Option 2</span>
            <span className="chooser-brand">Florence E-Bike Repair</span>
            <strong>E-Bike Repair &amp; Service</strong>
            <span className="chooser-copy">
              Diagnostics, tune-ups, flat repairs, and electrical or battery service. Labor estimate
              before any work starts.
            </span>
            <span className="chooser-go">Open E-Bike Repair</span>
          </Link>
        </div>
      </main>
      <footer className="chooser-foot">
        <p>
          <Link to="/shops">OG Productions online shops: Redbubble, TeePublic, Gumroad</Link>
        </p>
        <p>
          Both shops are run by Thomas Penacho in Florence, Oregon. Email{" "}
          <a href="mailto:thomas.penacho@gmail.com">thomas.penacho@gmail.com</a>.
        </p>
      </footer>
    </div>
  );
}
