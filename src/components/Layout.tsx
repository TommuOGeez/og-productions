import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SLOGAN, business } from "../data/catalog";
import { BrandLockup } from "./Logo";
import { SkipLink } from "./SkipLink";

const nav = [
  { to: "/merch", label: "Home", end: true },
  { to: "/merch/catalog", label: "Catalog & Pricing", end: false },
  { to: "/merch/about", label: "About", end: false },
  { to: "/merch/contact", label: "Contact", end: false },
];

export function Layout() {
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
    <div className="site">
      <SkipLink />
      <header className="site-header">
        <div className="header-inner">
          <BrandLockup />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="burger" aria-hidden="true" />
          </button>
          <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Primary">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/merch/contact" className="nav-cta">
              Request a Quote
            </Link>
            <Link to="/" className="nav-switch">
              What brings you in today?
            </Link>
            <Link to="/ebike" className="nav-switch">
              E-Bike Repair
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-slogan">{SLOGAN}</p>
            <p className="footer-place">
              {business.name} · {business.place}
            </p>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <address>
              {business.owner}
              <br />
              {business.name}
              <br />
              {business.place}
              <br />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </address>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <ul className="footer-links">
              <li>
                <Link to="/merch/catalog">Catalog & pricing</Link>
              </li>
              <li>
                <Link to="/merch/catalog#estimate">Quote estimator</Link>
              </li>
              <li>
                <Link to="/merch/about">About</Link>
              </li>
              <li>
                <Link to="/merch/contact">Request a quote</Link>
              </li>
              <li>
                <Link to="/">What brings you in today?</Link>
              </li>
              <li>
                <Link to="/shops">Online shops</Link>
              </li>
              <li>
                <Link to="/ebike">E-Bike Repair</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-fine">
          <p>
            Orders can start at one shirt, jacket, mug, or hat. Shipping is included on shirts,
            jackets, mugs, hats, and die-cut sticker packs. Shipping for custom decals, bumper
            stickers, car door decals, and magnetic door signs is confirmed on the quote. Sizes
            2XL and up add $3 per size step on shirts and jackets.
          </p>
          <p>
            Smaller orders, such as 3 orders of 5 instead of one order of 15, keep more money local.
            We support local businesses and the local economy.
          </p>
          <p>© {new Date().getFullYear()} OG Productions, Florence, Oregon.</p>
        </div>
      </footer>
    </div>
  );
}
