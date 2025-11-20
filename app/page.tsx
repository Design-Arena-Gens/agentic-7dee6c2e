import { ProductCard } from "./components/ProductCard";
import { products } from "@/lib/products";

const featured = products.slice(0, 3);
const rest = products.slice(3);

const editorialStories = [
  {
    id: 1,
    title: "Sculpted for Movement",
    description:
      "Every seam is mapped with motion capture to embrace the way real bodies move through real spaces."
  },
  {
    id: 2,
    title: "Radiant Color Lab",
    description:
      "Chromatic dyes refract ambient light, ensuring every look feels alive from sunrise to midnight."
  },
  {
    id: 3,
    title: "Conscious Craft",
    description:
      "We partner with regenerative farms and circular studios to bring you future-minded luxury."
  }
];

export default function Page() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="logo">Aurora</div>
        <nav>
          <a href="#collections">Collections</a>
          <a href="#features">Features</a>
          <a href="#stories">Stories</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="header-actions">
          <button type="button" className="ghost">
            Sign in
          </button>
          <button type="button" className="cta">
            Bag (2)
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="collections">
          <div className="hero-content">
            <span className="hero-badge">Dropping Now</span>
            <h1>
              Future-facing fashion engineered for <span>bold expression.</span>
            </h1>
            <p>
              Discover silhouettes sculpted with adaptive textiles, regenerative fabrics, and
              luminous palettes that travel seamlessly from day to night.
            </p>
            <div className="hero-actions">
              <button type="button" className="cta">
                Explore Collection
              </button>
              <button type="button" className="ghost">
                Shop Lookbook
              </button>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>98%</dt>
                <dd>Recycled materials across our core line.</dd>
              </div>
              <div>
                <dt>72h</dt>
                <dd>Made-to-order fulfillment window, worldwide.</dd>
              </div>
              <div>
                <dt>4.9/5</dt>
                <dd>Average rating from over 18K reviews.</dd>
              </div>
            </dl>
          </div>
          <div className="hero-visual">
            <div className="hero-portrait">
              <span className="portrait-backdrop" />
              <span className="portrait-glow" />
              <div className="portrait-label">
                <strong>New Horizons</strong>
                <span>Look 07</span>
              </div>
            </div>
            <div className="hero-swatch">
              <span>Palette</span>
              <div className="swatch-row">
                <span style={{ backgroundColor: "#f97316" }} />
                <span style={{ backgroundColor: "#6366f1" }} />
                <span style={{ backgroundColor: "#22d3ee" }} />
                <span style={{ backgroundColor: "#facc15" }} />
              </div>
            </div>
          </div>
        </section>

        <section className="collection-grid" id="features">
          <header>
            <span className="eyebrow">Signature Line</span>
            <h2>Curated edits, designed to move with your rhythm.</h2>
            <p>
              Fluid tailoring, precision knitwear, and adaptive accessories engineered with recycled
              fibers and luminous pigment technology.
            </p>
          </header>
          <div className="grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="highlight">
          <div className="highlight-copy">
            <span className="eyebrow">Why Aurora</span>
            <h2>Luxury that listens to the planet and your lifestyle.</h2>
            <ul>
              <li>
                <strong>Adaptive Textiles</strong>
                <span>Temperature-responsive fibers that adjust to your environment.</span>
              </li>
              <li>
                <strong>Responsive Fit</strong>
                <span>Motion-capture informed tailoring for a silhouette that honors every move.</span>
              </li>
              <li>
                <strong>Planet-first Craft</strong>
                <span>Zero-water dye cycles and regenerative sourcing across key fabrics.</span>
              </li>
            </ul>
            <button type="button" className="cta">
              Tour our studio
            </button>
          </div>
          <div className="highlight-showcase">
            <div className="chip">Studio 04 · Reykjavik</div>
            <div className="chip">Carbon neutral</div>
            <div className="highlight-card">
              <h3>Made to make waves</h3>
              <p>
                Every piece is finished inside our light-drenched atelier overlooking the North
                Atlantic, where designers and technologists prototype new textures daily.
              </p>
              <div className="highlight-metrics">
                <div>
                  <span>+63%</span>
                  <small>Longevity vs. industry standard garments.</small>
                </div>
                <div>
                  <span>92%</span>
                  <small>Of packaging composed from mycelium-based composites.</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="collection-grid secondary" id="stories">
          <header>
            <span className="eyebrow">Elevated Essentials</span>
            <h2>Build your modular wardrobe with planet-forward icons.</h2>
          </header>
          <div className="grid">
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="editorial" id="journal">
          <header>
            <span className="eyebrow">Journal</span>
            <h2>Stories from the Aurora Collective</h2>
            <p>Behind the seams with the makers, visionaries, and communities that shape our world.</p>
          </header>
          <div className="editorial-list">
            {editorialStories.map((story) => (
              <article key={story.id}>
                <span className="index">0{story.id}</span>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <button type="button" className="link">
                  Read story →
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <h3>Join the Aurora circle</h3>
          <p>Members receive early access drops, private styling, and immersive experiences.</p>
        </div>
        <form className="footer-form">
          <label htmlFor="email" className="visually-hidden">
            Email address
          </label>
          <input id="email" name="email" type="email" placeholder="Enter email" required />
          <button type="submit" className="cta">
            Request Invite
          </button>
        </form>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Aurora Collective</span>
          <nav>
            <a href="/">Privacy</a>
            <a href="/">Terms</a>
            <a href="/">Sustainability</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
