import { Link } from "react-router-dom";
import { SLOGAN, business, featured, gallery } from "../data/catalog";
import { usePageMeta } from "../lib/usePageMeta";

const steps = [
  {
    title: "Send your logo",
    text: "Email the artwork, the item, and a rough quantity. A single piece is enough. PNG, SVG, or PDF works.",
  },
  {
    title: "Approve the free mockup",
    text: "You see the piece before you pay. The approval covers the item, quantity, sizes, colors, and placement.",
  },
  {
    title: "Invoice and production",
    text: "An invoice comes next. Production starts after that invoice is paid, and you get tracking when it ships.",
  },
];

export function HomePage() {
  usePageMeta(
    `${business.name} — ${SLOGAN}`,
    "Custom shirts, jackets, mugs, hats, stickers, decals, and vehicle signs from OG Productions in Florence, Oregon.",
  );

  const photos = gallery.filter((item) => item.kind === "photo");

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{business.place}</p>
            <h1>{SLOGAN}</h1>
            <p className="lede">
              Custom merch and branded gear for Oregon Coast businesses, marinas, campgrounds,
              shops, and local crews. Shirts, zip hoodies, mugs, hats, stickers, custom decals, and
              vehicle signs, made to order by {business.name}.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-copper" to="/merch/catalog">
                Catalog & pricing
              </Link>
              <Link className="btn btn-ghost" to="/merch/contact">
                Request a quote
              </Link>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="/mockups/tshirt-og.jpg"
              alt="White t-shirt with the OG Productions wave and pine logo, Florence, Oregon."
              width={1024}
              height={1024}
              fetchPriority="high"
            />
            <figcaption>Sample mark on a tee. Your logo gets the same treatment.</figcaption>
          </figure>
        </div>
        <svg className="hero-wave" viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 36c120 28 240 28 360 0s240-28 360 0 240 28 360 0 240-28 360 0v36H0Z"
            fill="#f3efe6"
          />
        </svg>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What we make</h2>
            <p>Clear prices, a free mockup, and no minimum on shirts, jackets, mugs, or hats.</p>
          </div>
          <div className="category-grid">
            {featured.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className={item.wide ? "category-card wide" : "category-card"}
              >
                <span className={item.wide ? "frame wide" : "frame"}>
                  <img src={item.image} alt={item.alt} width={item.width} height={item.height} />
                </span>
                <span className="category-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <div className="section-head">
            <h2>How an order works</h2>
            <p>Three steps. Nothing goes into production until you approve the mockup and pay the invoice.</p>
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title} className="step">
                <span className="step-num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <ul className="facts">
            <li>Florence, Oregon</li>
            <li>Orders start at one piece</li>
            <li>Free mockup before payment</li>
            <li>Shipping included on apparel, hats, mugs, and stickers</li>
          </ul>
          <div className="hero-actions">
            <Link className="btn btn-navy" to="/merch/catalog">
              See prices
            </Link>
            <Link className="btn btn-line" to="/merch/contact">
              Contact {business.owner.split(" ")[0]}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Sample mockups</h2>
            <p>
              OG Productions samples sit next to Your Logo Here and Your Brand Here placements. Your
              quote includes a mockup of your own artwork before any invoice.
            </p>
          </div>
          <div className="sample-strip">
            {photos.map((photo) => (
              <figure key={photo.id} className="shot">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="section-link">
            <Link to="/merch/catalog#mockups">Open the full mockup gallery</Link>
          </p>
        </div>
      </section>
    </>
  );
}
