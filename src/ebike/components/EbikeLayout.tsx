import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SkipLink } from "../../components/SkipLink";
import { business, hasPhone, locationLabel, telHref } from "../data/business";
import { pricingDisclaimer } from "../data/services";
import { EbikeLogo } from "./EbikeLogo";

const nav = [
  { to: "/ebike", label: "Home", end: true },
  { to: "/ebike/services", label: "Services & Pricing", end: false },
  { to: "/ebike/about", label: "About", end: false },
  { to: "/ebike/contact", label: "Book a repair", end: false },
];

export function EbikeLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="ebike-site">
      <SkipLink />
      <header className="ebike-header">
        <div className="ebike-header-inner">
          <EbikeLogo />
          <button
            type="button"
            className="ebike-nav-toggle"
            aria-expanded={open}
            aria-controls="ebike-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="ebike-burger" aria-hidden="true" />
          </button>
          <nav id="ebike-nav" className={open ? "ebike-nav is-open" : "ebike-nav"} aria-label="E-bike">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/" className="ebike-switch">
              What brings you in today?
            </Link>
            <Link to="/merch" className="ebike-switch">
              OG Productions
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="ebike-footer">
        <div className="ebike-wrap ebike-footer-grid">
          <div>
            <p className="ebike-footer-name">{business.name}</p>
            <p>
              {business.serviceArea}. {business.serviceMode}.
            </p>
          </div>
          <div>
            <p className="ebike-footer-label">Contact</p>
            <address>
              {business.owner}
              <br />
              {locationLabel()}
              <br />
              <a href={`mailto:${business.email}`}>{business.email}</a>
              {hasPhone() ? (
                <>
                  <br />
                  <a href={telHref(business.phone)}>{business.phone}</a>
                </>
              ) : null}
            </address>
          </div>
          <div>
            <p className="ebike-footer-label">Shop</p>
            <ul className="ebike-footer-links">
              <li>
                <Link to="/ebike/services">Services &amp; pricing</Link>
              </li>
              <li>
                <Link to="/ebike/services#estimate">Estimate builder</Link>
              </li>
              <li>
                <Link to="/ebike/contact">Book a repair</Link>
              </li>
              <li>
                <Link to="/">What brings you in today?</Link>
              </li>
              <li>
                <Link to="/merch">OG Productions merch</Link>
              </li>
              <li>
                <Link to="/shops">Online shops</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="ebike-wrap ebike-footer-fine">
          <p>{pricingDisclaimer}</p>
          <p>
            © {new Date().getFullYear()} {business.name}. {business.owner}, {locationLabel()}.
          </p>
        </div>
      </footer>
    </div>
  );
}
