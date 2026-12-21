import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { business } from "../data/catalog";
import { usePageMeta } from "../lib/usePageMeta";
import { buildQuoteRequest, mailtoHref, quoteIssues } from "../lib/quoteMessage";

const checklist = [
  "Logo file: PNG, SVG, or PDF.",
  "Item type and a rough quantity, plus sizes and colors if you know them.",
  "Written confirmation that you own the artwork or have permission to use it.",
];

export function ContactPage() {
  usePageMeta(
    `Request a Quote | ${business.name}`,
    "Request a quote from Thomas Penacho at OG Productions in Florence, Oregon. A free mockup comes before any invoice.",
  );

  const [params] = useSearchParams();
  const draft = params.get("draft") ?? "";
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState(draft);
  const [artwork, setArtwork] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [name, organization, email, notes, artwork]);

  const fields = useMemo(
    () => ({ name, business: organization, email, notes, artworkConfirmed: artwork }),
    [name, organization, email, notes, artwork],
  );
  const issues = quoteIssues(fields);
  const valid = issues.length === 0;
  const message = valid ? buildQuoteRequest(fields) : "";
  const mailto = valid ? mailtoHref(message) : undefined;

  async function copyRequest() {
    setAttempted(true);
    if (!valid) return;
    const text = buildQuoteRequest(fields);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "true");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setAttempted(true);
    if (!valid || !mailto) return;
    window.location.href = mailto;
  }

  return (
    <div className="wrap page">
      <div className="contact-grid">
        <section>
          <p className="eyebrow ink">{business.place}</p>
          <h1>Request a quote</h1>
          <p className="lede ink">
            Tell {business.owner} what you need. He will reply with a free mockup before any
            invoice.
          </p>
          <address className="contact-card">
            <strong>{business.owner}</strong>
            <span>{business.name}</span>
            <span>{business.place}</span>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </address>
          <h2>Include with your request</h2>
          <ul className="checklist">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            The form opens an email draft to {business.email}. If your mail app does not open, use
            Copy Quote Request and paste it into a message.
          </p>
        </section>

        <form className="quote-form" onSubmit={onSubmit} noValidate>
          {draft ? (
            <p className="hint">The catalog estimate is in the notes. Edit it before you send.</p>
          ) : null}
          {attempted && issues.length > 0 ? (
            <ul className="issues" role="alert">
              {issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          ) : null}
          <label className="field">
            <span>Name</span>
            <input
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label className="field">
            <span>Business / organization</span>
            <input
              name="organization"
              autoComplete="organization"
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="field">
            <span>Items, quantities, and notes</span>
            <textarea
              name="notes"
              rows={12}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Item, quantity, sizes, colors, and anything else we should know."
              required
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={artwork}
              onChange={(event) => setArtwork(event.target.checked)}
            />
            <span>I own this artwork, or I have permission to use it.</span>
          </label>
          <div className="hero-actions">
            {mailto ? (
              <a className="btn btn-copper" href={mailto}>
                Open email draft
              </a>
            ) : (
              <button className="btn btn-copper" type="submit">
                Open email draft
              </button>
            )}
            <button className="btn btn-line" type="button" onClick={() => void copyRequest()}>
              Copy Quote Request
            </button>
          </div>
          <p className="success" aria-live="polite">
            {copied ? "Quote request copied." : ""}
          </p>
          {message ? (
            <details className="preview">
              <summary>Preview the message</summary>
              <pre>{message}</pre>
            </details>
          ) : null}
        </form>
      </div>
    </div>
  );
}
