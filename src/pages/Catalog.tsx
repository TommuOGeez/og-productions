import { useState } from "react";
import { Link } from "react-router-dom";
import { QuoteEstimator, type EstimateSeed } from "../components/QuoteEstimator";
import {
  gallery,
  groups,
  photosFor,
  productsInGroup,
  type PricedProduct,
  type Product,
  type TierPrices,
} from "../data/catalog";
import { money, shippingNote, sizeStepNote } from "../data/pricing";
import { usePageMeta } from "../lib/usePageMeta";

const jumps = [
  ["shirts", "Screen Printed Shirts"],
  ["jackets", "Screen Printed Jackets"],
  ["embroidered-shirts", "Embroidered Shirts"],
  ["embroidered-jackets", "Embroidered Jackets"],
  ["mugs", "Mugs"],
  ["hats", "Embroidered Hats"],
  ["stickers", "Stickers"],
  ["decals", "Decals"],
  ["signs", "Signs"],
  ["mockups", "Mockups"],
  ["estimate", "Estimate"],
] as const;

export function CatalogPage() {
  usePageMeta(
    "Catalog & Pricing | OG Productions",
    "Standard and Premium prices for OG Productions screen printed and embroidered shirts and zip hoodies, plus mugs, embroidered hats, stickers, custom decals, and vehicle signs in Florence, Oregon.",
  );
  const [seed, setSeed] = useState<EstimateSeed | null>(null);

  function onEstimate(next: EstimateSeed) {
    setSeed(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("estimate")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }

  const photos = gallery.filter((item) => item.kind === "photo");
  const guides = gallery.filter((item) => item.kind === "guide");

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow ink">Florence, Oregon</p>
        <h1>Catalog & pricing</h1>
        <p>
          Shirts and zip hoodie jackets are screen printed, and embroidered shirts and jackets
          are priced separately. Hats are embroidered. Shirt, jacket, mug, and hat prices are per
          item at three quantity breaks: 1–11, 12–23, and 24 or more. Stickers are priced by the pack. Custom decals are $5 each. Bumper
          stickers and car door decals are priced for one design. Magnetic door signs are priced
          by the pair. The estimator uses these same prices. The invoice, after you approve the
          mockup, is the amount you pay.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-navy" to="/merch/catalog#estimate">
            Build an estimate
          </Link>
          <Link className="btn btn-line" to="/merch/contact">
            Request a quote
          </Link>
        </div>
      </header>

      <nav className="subnav" aria-label="Catalog sections">
        {jumps.map(([id, label]) => (
          <Link key={id} to={`/merch/catalog#${id}`}>
            {label}
          </Link>
        ))}
      </nav>

      {groups.map((group) => {
        const groupProducts = productsInGroup(group.id);
        const photosHere = photosFor(group.id);
        const stepProduct = groupProducts.find(
          (item): item is PricedProduct => item.kind === "priced" && Boolean(item.sizeStepUsd),
        );
        return (
          <section key={group.id} id={group.id} className="catalog-block anchor">
            <div className="section-head">
              <h2>{group.title}</h2>
              <p>{group.lede}</p>
            </div>
            {photosHere.length > 0 ? (
              <div className={photosHere.length === 1 ? "section-photos single" : "section-photos"}>
                {photosHere.map((photo) => (
                  <figure key={photo.id} className="shot">
                    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
            {groupProducts.map((product) => (
              <ProductPrices key={product.id} product={product} onEstimate={onEstimate} />
            ))}
            <ul className="note-list">
              {stepProduct?.sizeStepUsd ? <li>{sizeStepNote(stepProduct.sizeStepUsd)}</li> : null}
              {group.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
              <li>{shippingSentence(groupProducts)}</li>
            </ul>
          </section>
        );
      })}

      <section id="mockups" className="catalog-block anchor">
        <div className="section-head">
          <h2>Mockup gallery</h2>
          <p>
            Product photos show OG Productions samples and Your Logo Here / Your Brand Here
            placements. Placement guides cover stickers, custom decals, vehicle signs, and the
            spots that do not have a photo yet. Your own artwork is mocked up free before you pay.
          </p>
        </div>
        <h3>Product photos</h3>
        <div className="gallery">
          {photos.map((item) => (
            <figure key={item.id} className="shot">
              <img src={item.src} alt={item.alt} width={item.width} height={item.height} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <h3>Placement guides</h3>
        <div className="gallery">
          {guides.map((item) => (
            <figure key={item.id} className="shot guide">
              <img src={item.src} alt={item.alt} width={item.width} height={item.height} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="estimate" className="catalog-block anchor">
        <QuoteEstimator seed={seed} />
      </section>
    </div>
  );
}

function shippingSentence(groupProducts: Product[]): string {
  const kinds = new Set(groupProducts.map((product) => product.shipping));
  if (kinds.size === 1 && kinds.has("included")) return "Shipping is included in these prices.";
  if (kinds.size === 1 && kinds.has("confirmed-on-quote")) {
    return "Shipping is confirmed on the quote and is not included in these prices.";
  }
  return "Shipping is noted on each item.";
}

function ProductPrices({
  product,
  onEstimate,
}: {
  product: Product;
  onEstimate: (seed: EstimateSeed) => void;
}) {
  if (product.kind === "priced") {
    return (
      <div className="price-stack">
        {product.grades.map((grade) => (
          <div key={grade.id} className="grade-block">
            <h3 className={`grade-kicker ${grade.id}`}>{grade.label}</h3>
            <p className="grade-desc">{grade.description}</p>
            {product.placements.map((placement) => (
              <article key={placement.id} className="price-row">
                <div>
                  <h4>{placement.label}</h4>
                  <p>{placement.description}</p>
                  <button
                    type="button"
                    className="linkish"
                    onClick={() =>
                      onEstimate({
                        nonce: Date.now(),
                        productId: product.id,
                        gradeId: grade.id,
                        placementId: placement.id,
                      })
                    }
                  >
                    Use in estimate
                  </button>
                </div>
                <TierList prices={placement.prices[grade.id]} />
              </article>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (product.kind === "choice") {
    return (
      <article className="price-row">
        <div>
          <h3>{product.name}</h3>
          <p>{product.summary}</p>
          <div className="inline-actions">
            {product.options.map((option) => (
              <button
                key={option.id}
                type="button"
                className="linkish"
                onClick={() =>
                  onEstimate({ nonce: Date.now(), productId: product.id, optionId: option.id })
                }
              >
                Estimate {option.priceLabel.toLowerCase()}
              </button>
            ))}
          </div>
        </div>
        <dl className={product.options.length === 1 ? "tiers tiers-single" : "tiers tiers-pair"}>
          {product.options.map((option) => (
            <div key={option.id}>
              <dt>{option.priceLabel}</dt>
              <dd>{money(option.price)}</dd>
            </div>
          ))}
        </dl>
      </article>
    );
  }

  if (product.kind === "pack") {
    return (
      <article className="price-row">
        <div>
          <h3>{product.name}</h3>
          <p>{product.summary}</p>
          <div className="inline-actions">
            {product.packs.map((pack) => (
              <button
                key={pack.id}
                type="button"
                className="linkish"
                onClick={() =>
                  onEstimate({ nonce: Date.now(), productId: product.id, packId: pack.id })
                }
              >
                Estimate {pack.label}
              </button>
            ))}
          </div>
        </div>
        <dl className="tiers">
          {product.packs.map((pack) => (
            <div key={pack.id}>
              <dt>{pack.label}</dt>
              <dd>{money(pack.price)}</dd>
            </div>
          ))}
        </dl>
      </article>
    );
  }

  return (
    <article className="price-row">
      <div>
        <h3>{product.name}</h3>
        <p>
          {product.sizeLabel}. {shippingNote(product.shipping)}.
        </p>
        <button
          type="button"
          className="linkish"
          onClick={() => onEstimate({ nonce: Date.now(), productId: product.id })}
        >
          Use in estimate
        </button>
      </div>
      <dl className="tiers tiers-single">
        <div>
          <dt>Per pair</dt>
          <dd>{money(product.pairPrice)}</dd>
        </div>
      </dl>
    </article>
  );
}

function TierList({ prices }: { prices: TierPrices }) {
  const columns = [
    ["1–11", prices.qty1],
    ["12–23", prices.qty12],
    ["24+", prices.qty24],
  ] as const;
  return (
    <dl className="tiers">
      {columns.map(([label, amount]) => (
        <div key={label}>
          <dt>
            {label} <span className="sr-only">each</span>
          </dt>
          <dd>{money(amount)}</dd>
        </div>
      ))}
    </dl>
  );
}
