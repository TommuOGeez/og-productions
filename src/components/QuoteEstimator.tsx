import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProduct, products, type GradeId } from "../data/catalog";
import {
  SIZE_STEPS,
  describeLine,
  formatEstimate,
  initialSelection,
  money,
  normalizeSelection,
  selectionToLine,
  shippingNote,
  tierLabel,
  type Selection,
} from "../data/pricing";

export interface EstimateSeed {
  nonce: number;
  productId: string;
  gradeId?: GradeId;
  placementId?: string;
  packId?: string;
  optionId?: string;
}

const quickQuantities = [1, 6, 12, 24];

export function QuoteEstimator({ seed }: { seed: EstimateSeed | null }) {
  const navigate = useNavigate();
  const [selection, setSelection] = useState<Selection>(initialSelection);

  useEffect(() => {
    if (!seed) return;
    setSelection((current) =>
      normalizeSelection({
        ...current,
        productId: seed.productId,
        gradeId: seed.gradeId ?? current.gradeId,
        placementId: seed.placementId ?? current.placementId,
        packId: seed.packId ?? current.packId,
        optionId: seed.optionId ?? current.optionId,
      }),
    );
  }, [seed]);

  const product = getProduct(selection.productId) ?? products[0];
  const line = selectionToLine(selection);
  const described = describeLine(line);

  function patch(partial: Partial<Selection>) {
    setSelection((current) => normalizeSelection({ ...current, ...partial }));
  }

  function requestQuote() {
    const estimate = formatEstimate(selectionToLine(selection));
    if (!estimate.ok) return;
    const params = new URLSearchParams({ draft: estimate.value.block });
    navigate({ pathname: "/merch/contact", search: params.toString() });
  }

  if (!product) return null;

  return (
    <div className="estimator">
      <div className="estimator-head">
        <h2>Quote estimator</h2>
        <p>Pick an item, a quality level, and a quantity. The total uses the catalog prices.</p>
      </div>
      <div className="estimator-body">
        <div className="estimator-fields">
          <label className="field">
            <span>Item</span>
            <select
              value={product.id}
              onChange={(event) => patch({ productId: event.target.value })}
            >
              {products.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <p className="hint">{product.summary}</p>

          {product.kind === "priced" ? (
            <>
              <fieldset className="field">
                <legend>Standard or Premium</legend>
                <div className="segment">
                  {product.grades.map((grade) => (
                    <label key={grade.id}>
                      <input
                        type="radio"
                        name="grade"
                        value={grade.id}
                        checked={selection.gradeId === grade.id}
                        onChange={() => patch({ gradeId: grade.id })}
                      />
                      {grade.label}
                    </label>
                  ))}
                </div>
                <p className="hint">
                  {product.grades.find((grade) => grade.id === selection.gradeId)?.description}
                </p>
              </fieldset>

              {product.placements.length > 1 ? (
                <fieldset className="field">
                  <legend>Print placement</legend>
                  <div className="segment">
                    {product.placements.map((placement) => (
                      <label key={placement.id}>
                        <input
                          type="radio"
                          name="placement"
                          value={placement.id}
                          checked={selection.placementId === placement.id}
                          onChange={() => patch({ placementId: placement.id })}
                        />
                        {placement.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <p className="hint">One logo per item.</p>
              )}

              <label className="field">
                <span>Quantity</span>
                <input
                  type="number"
                  min={1}
                  max={999}
                  inputMode="numeric"
                  value={selection.qty}
                  onChange={(event) => patch({ qty: numberValue(event.target.value) })}
                />
              </label>
              <div className="quick-row">
                {quickQuantities.map((qty) => (
                  <button key={qty} type="button" className="chip" onClick={() => patch({ qty })}>
                    {qty}
                  </button>
                ))}
              </div>

              {product.sizeStepUsd ? (
                <SizeFields
                  stepUsd={product.sizeStepUsd}
                  sizes={selection.sizes}
                  onChange={(sizes) => patch({ sizes })}
                />
              ) : null}
            </>
          ) : null}

          {product.kind === "pack" ? (
            <>
              <fieldset className="field">
                <legend>Pack</legend>
                <div className="segment">
                  {product.packs.map((pack) => (
                    <label key={pack.id}>
                      <input
                        type="radio"
                        name="pack"
                        value={pack.id}
                        checked={selection.packId === pack.id}
                        onChange={() => patch({ packId: pack.id })}
                      />
                      {pack.label}
                      <small>{money(pack.price)}</small>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span>Number of packs</span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  inputMode="numeric"
                  value={selection.packCount}
                  onChange={(event) => patch({ packCount: numberValue(event.target.value) })}
                />
              </label>
            </>
          ) : null}

          {product.kind === "choice" ? (
            <>
              {product.options.length > 1 ? (
                <fieldset className="field">
                  <legend>Option</legend>
                  <div className="segment">
                    {product.options.map((option) => (
                      <label key={option.id}>
                        <input
                          type="radio"
                          name="option"
                          value={option.id}
                          checked={selection.optionId === option.id}
                          onChange={() => patch({ optionId: option.id })}
                        />
                        {option.label}
                        <small>{money(option.price)}</small>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : (
                <p className="hint">
                  {money(product.options[0]?.price ?? 0)} {product.options[0]?.priceLabel.toLowerCase()}.
                </p>
              )}
              <label className="field">
                <span>
                  {product.options.find((option) => option.id === selection.optionId)?.countLabel ??
                    "Quantity"}
                </span>
                <input
                  type="number"
                  min={1}
                  max={999}
                  inputMode="numeric"
                  value={selection.optionCount}
                  onChange={(event) => patch({ optionCount: numberValue(event.target.value) })}
                />
              </label>
            </>
          ) : null}

          {product.kind === "pair" ? (
            <label className="field">
              <span>Number of pairs ({product.sizeLabel})</span>
              <input
                type="number"
                min={1}
                max={50}
                inputMode="numeric"
                value={selection.pairs}
                onChange={(event) => patch({ pairs: numberValue(event.target.value) })}
              />
            </label>
          ) : null}
        </div>

        <div className="total-panel" aria-live="polite">
          {described.ok ? (
            <>
              <p className="total-kicker">
                {described.value.shipping === "included" ? "Estimated total" : "Estimated product total"}
              </p>
              <p className="total-figure">{money(described.value.productTotal)}</p>
              <p className="total-name">{described.value.heading}</p>
              <ul className="breakdown">
                {described.value.detail.map((row) => (
                  <li key={row}>{row}</li>
                ))}
              </ul>
              {product.kind === "priced" ? (
                <p className="hint">Quantity tier {tierLabel(selection.qty)}.</p>
              ) : null}
              <p className="hint">{shippingNote(described.value.shipping)}.</p>
            </>
          ) : (
            <p className="issues" role="alert">
              {described.error}
            </p>
          )}
          <button type="button" className="btn btn-copper" disabled={!described.ok} onClick={requestQuote}>
            Use this estimate in a quote request
          </button>
        </div>
      </div>
    </div>
  );
}

function numberValue(raw: string): number {
  if (raw.trim() === "") return 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.floor(parsed) : 0;
}

function SizeFields({
  stepUsd,
  sizes,
  onChange,
}: {
  stepUsd: number;
  sizes: Selection["sizes"];
  onChange: (sizes: Selection["sizes"]) => void;
}) {
  return (
    <fieldset className="field">
      <legend>Big sizes inside that quantity</legend>
      <p className="hint">
        These counts are part of the quantity. Each size step from 2XL up adds {money(stepUsd)}.
      </p>
      <div className="size-grid">
        {SIZE_STEPS.map((step) => (
          <label key={step.id}>
            <span>{step.label}</span>
            <input
              type="number"
              min={0}
              max={999}
              inputMode="numeric"
              value={sizes[step.id]}
              onChange={(event) =>
                onChange({
                  ...sizes,
                  [step.id]: numberValue(event.target.value),
                })
              }
            />
            <small>+{money(step.steps * stepUsd)}</small>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
