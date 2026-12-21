import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { usePageMeta } from "../../lib/usePageMeta";
import { business, hasPhone, locationLabel, telHref } from "../data/business";
import { issueCategoryOptions } from "../data/services";
import {
  buildRepairRequest,
  formFromSearch,
  validateForm,
  type RepairForm,
} from "../lib/repairRequest";

const fields: (keyof RepairForm)[] = ["name", "contact", "bike", "category", "details"];

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Try the selection fallback. */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function EbikeContactPage() {
  usePageMeta(
    `Book a Repair · ${business.name}`,
    `Request an e-bike repair in ${locationLabel()}. Email ${business.owner} or copy a repair request. Drop-off and mobile service by appointment.`,
  );

  const [searchParams] = useSearchParams();
  const prefillKey = searchParams.toString();
  const formId = useId();
  const previewRef = useRef<HTMLPreElement>(null);
  const mailRef = useRef<HTMLAnchorElement>(null);
  const [values, setValues] = useState<RepairForm>(() => formFromSearch(searchParams).values);
  const [fromEstimate, setFromEstimate] = useState(() => formFromSearch(searchParams).fromEstimate);
  const [errors, setErrors] = useState<Partial<Record<keyof RepairForm, string>>>({});
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const next = formFromSearch(searchParams);
    if (!next.fromEstimate) return;
    setValues(next.values);
    setFromEstimate(true);
    setErrors({});
    setCopyState("idle");
  }, [prefillKey, searchParams]);

  const request = buildRepairRequest(values);

  function update<K extends keyof RepairForm>(key: K, value: RepairForm[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setCopyState("idle");
  }

  function focusFirst(next: Partial<Record<keyof RepairForm, string>>) {
    const key = fields.find((field) => next[field]);
    if (!key) return;
    document.getElementById(`${formId}-${key}`)?.focus();
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validateForm(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirst(next);
      return;
    }
    mailRef.current?.click();
  }

  async function onCopy() {
    const next = validateForm(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirst(next);
      return;
    }
    const ok = await copyText(request.copyText);
    if (!ok) previewRef.current?.focus();
    setCopyState(ok ? "copied" : "error");
  }

  return (
    <div className="ebike-wrap ebike-page">
      <div className="ebike-contact-grid">
        <section>
          <p className="ebike-kicker">Request</p>
          <h1>Book a repair</h1>
          <p className="ebike-lede">
            Tell {business.owner} what the bike is doing. This page does not store the form. It opens
            an email, or copies the request so you can paste it into any message.
          </p>
          <address className="ebike-contact-card">
            <strong>{business.owner}</strong>
            <span>{business.name}</span>
            <span>{locationLabel()}</span>
            <span>{business.serviceMode}</span>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            {hasPhone() ? <a href={telHref(business.phone)}>{business.phone}</a> : null}
          </address>
          <p>
            There is no walk-in storefront. Email to set a drop-off or a mobile visit. If you need a
            mobile visit, say so in the details. Any travel cost is part of the estimate you confirm
            before work.
          </p>
        </section>

        <form className="ebike-form" noValidate onSubmit={onSubmit}>
          {fromEstimate ? (
            <p className="ebike-banner">
              Filled in from your estimate. Change anything that is off.{" "}
              <Link to={`/ebike/services?${prefillKey}#estimate`}>Edit the estimate</Link>
            </p>
          ) : null}
          <label className="ebike-field">
            <span>Name</span>
            <input
              id={`${formId}-name`}
              name="name"
              autoComplete="name"
              value={values.name}
              maxLength={80}
              aria-invalid={Boolean(errors.name)}
              onChange={(event) => update("name", event.target.value)}
            />
            {errors.name ? <small>{errors.name}</small> : null}
          </label>
          <label className="ebike-field">
            <span>Email or phone</span>
            <input
              id={`${formId}-contact`}
              name="contact"
              autoComplete="on"
              inputMode="email"
              placeholder="you@email.com or 541-555-0134"
              value={values.contact}
              maxLength={120}
              aria-invalid={Boolean(errors.contact)}
              onChange={(event) => update("contact", event.target.value)}
            />
            {errors.contact ? <small>{errors.contact}</small> : null}
          </label>
          <label className="ebike-field">
            <span>Bike brand and model</span>
            <input
              id={`${formId}-bike`}
              name="bike"
              placeholder="Aventon Aventure, or Not sure"
              value={values.bike}
              maxLength={120}
              aria-invalid={Boolean(errors.bike)}
              onChange={(event) => update("bike", event.target.value)}
            />
            {errors.bike ? <small>{errors.bike}</small> : null}
          </label>
          <label className="ebike-field">
            <span>Issue category</span>
            <select
              id={`${formId}-category`}
              name="category"
              value={values.category}
              aria-invalid={Boolean(errors.category)}
              onChange={(event) => update("category", event.target.value)}
            >
              <option value="">Select one</option>
              {issueCategoryOptions().map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.category ? <small>{errors.category}</small> : null}
          </label>
          <label className="ebike-field">
            <span>Details</span>
            <textarea
              id={`${formId}-details`}
              name="details"
              rows={8}
              maxLength={4000}
              value={values.details}
              aria-invalid={Boolean(errors.details)}
              onChange={(event) => update("details", event.target.value)}
            />
            {errors.details ? <small>{errors.details}</small> : null}
          </label>
          <a ref={mailRef} className="sr-only" href={request.mailto} tabIndex={-1}>
            Email {business.email}
          </a>
          <div className="ebike-actions">
            <button className="ebike-btn ebike-btn-rust" type="submit">
              Email this request
            </button>
            <button className="ebike-btn ebike-btn-line" type="button" onClick={() => void onCopy()}>
              Copy repair request
            </button>
          </div>
          {request.tooLong ? (
            <p className="ebike-hint">
              This request is long for some email apps. If the message arrives empty, use Copy repair
              request and paste it.
            </p>
          ) : null}
          <p className="ebike-status" role="status">
            {copyState === "copied"
              ? "Repair request copied."
              : copyState === "error"
                ? "Could not copy automatically. Select the preview below and copy it."
                : ""}
          </p>
          <div>
            <p className="ebike-kicker">What gets sent</p>
            <pre ref={previewRef} className="ebike-preview" tabIndex={0}>
              {request.copyText}
            </pre>
          </div>
        </form>
      </div>
    </div>
  );
}
