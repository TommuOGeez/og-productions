import { Link } from "react-router-dom";
import { SLOGAN } from "../data/catalog";

export function LogoMark({
  tone = "ink",
  size = 48,
}: {
  tone?: "ink" | "light";
  size?: number;
}) {
  const ink = tone === "light" ? "#f4efe6" : "#1e4b8c";
  const copper = tone === "light" ? "#f0c09a" : "#e07a2f";

  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="none" stroke={ink} strokeWidth="2.4" />
      <text
        x="32"
        y="29"
        textAnchor="middle"
        fill={ink}
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        fontSize="18"
        fontWeight={700}
      >
        OG
      </text>
      <path
        d="M13 44c4.5-8 10-8 14.5 0 2.2 3.4 5 3.2 8.2-1.2"
        fill="none"
        stroke={copper}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path d="M45.5 47.5 48.8 34.5 52.2 47.5Z" fill={ink} />
    </svg>
  );
}

export function BrandLockup({ tone = "light" }: { tone?: "ink" | "light" }) {
  return (
    <Link to="/merch" className={`brand brand-${tone}`}>
      <LogoMark tone={tone} size={52} />
      <span className="brand-text">
        <span className="brand-name">OG Productions</span>
        <span className="brand-slogan">{SLOGAN}</span>
      </span>
    </Link>
  );
}
