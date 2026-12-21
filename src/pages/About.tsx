import { Link } from "react-router-dom";
import { SLOGAN, business } from "../data/catalog";
import { usePageMeta } from "../lib/usePageMeta";

export function AboutPage() {
  usePageMeta(
    `About ${business.owner} | ${business.name}`,
    "Thomas Penacho runs OG Productions in Florence, Oregon, making custom merch for coastal businesses with no minimum order.",
  );

  return (
    <div className="wrap page">
      <div className="about-grid">
        <div>
          <p className="eyebrow ink">{business.place}</p>
          <h1>{business.owner}</h1>
          <p className="lede ink">
            {business.name} is {business.owner}&apos;s custom merchandise shop in {business.place}.
          </p>
          <blockquote className="pull">{SLOGAN}</blockquote>
          <div className="prose">
            <p>
              Thomas works directly with people on the Oregon Coast: marinas, campgrounds, shops,
              crews, and other local businesses that want a clean mark on their own gear. You talk
              to him, not a catalog desk.
            </p>
            <p>
              The work is shirts, zip hoodie jackets, ceramic mugs, embroidered hats, die-cut
              stickers, custom decals, bumper stickers, car door decals, and magnetic door signs.
              If you already have a logo,
              send the file. If you have a rough idea and no finished artwork, ask for an original
              design. Either way, a free mockup comes before any invoice.
            </p>
            <p>
              Prices are listed up front. You can order a single shirt, jacket, mug, or hat.
              Shipping is included on shirts, jackets, mugs, hats, and die-cut sticker packs.
              Shipping for custom decals, bumper stickers, car door decals, and magnetic door signs
              is confirmed on the quote. Sizes 2XL and up add $3 per size step on shirts and
              jackets. Oregon has no general statewide sales tax.
            </p>
            <p>
              Production starts after the invoice is paid. After that, shirts, jackets, hats, and
              mugs usually arrive in about one to three weeks. Sticker packs are often sooner,
              commonly within about a week. Vehicle signs are scheduled when the quote is confirmed.
              Those are working estimates, not guaranteed dates. When a piece ships, you get the
              tracking number.
            </p>
            <p>
              {business.name} prints a logo only after you confirm, in writing, that you own the
              artwork or have permission to use it. Send a PNG, SVG, or PDF.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="btn btn-navy" to="/merch/catalog">
              Catalog & pricing
            </Link>
            <Link className="btn btn-line" to="/merch/contact">
              Request a quote
            </Link>
          </div>
        </div>
        <aside className="about-aside">
          <figure className="shot">
            <img
              src="/mockups/jacket-og.jpg"
              alt="Navy OG Productions zip hoodie from the front and the back."
              width={1152}
              height={864}
            />
            <figcaption>A sample zip hoodie. Florence, Oregon is part of the mark.</figcaption>
          </figure>
          <div className="aside-card">
            <h2>How an order moves</h2>
            <ol>
              <li>You send the artwork, the item, and a rough quantity.</li>
              <li>You confirm in writing that you own the artwork or have permission to use it.</li>
              <li>You approve a free mockup, including sizes, colors, and placement.</li>
              <li>You receive an invoice. Production starts after it is paid.</li>
            </ol>
            <p>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
