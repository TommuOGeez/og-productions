import { Link } from "react-router-dom";
import { business } from "../data/business";

export function EbikeLogo() {
  return (
    <Link to="/ebike" className="ebike-brand">
      <svg className="ebike-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="4" fill="#2a2622" stroke="#c45c26" strokeWidth="2.4" />
        <circle cx="16" cy="30" r="7" fill="none" stroke="#d7c4a3" strokeWidth="2.2" />
        <circle cx="33" cy="30" r="7" fill="none" stroke="#d7c4a3" strokeWidth="2.2" />
        <path d="M16 30 24 16h8l-5 14" fill="none" stroke="#c45c26" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M24 16h-5" fill="none" stroke="#8a9a5b" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="ebike-brand-text">
        <span className="ebike-brand-name">{business.name}</span>
        <span className="ebike-brand-place">Florence, Oregon · Workshop</span>
      </span>
    </Link>
  );
}
