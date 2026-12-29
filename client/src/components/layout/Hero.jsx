import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaCheckCircle, FaTruck, FaFire } from "react-icons/fa";
import heroHookahVideo from "../../assets/herohookah2.mp4";
import { optimizeCloudinaryUrl, resolveImageUrl } from "../../services/api";
import "./HeroSmoke.css";
import "./HeroShowcase.css";

function formatPrice(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return "";
  return `Rs. ${num.toLocaleString("en-PK")}`;
}

function Hero({ products = [] }) {
  const showcaseItems = useMemo(() => {
    return products
      .filter((p) => p && p.id && p.imageUrl)
      .slice(0, 12);
  }, [products]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (showcaseItems.length <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [showcaseItems.length, paused]);

  const activeProduct = showcaseItems.length
    ? showcaseItems[activeIndex % showcaseItems.length]
    : null;

  const activeImg = activeProduct
    ? optimizeCloudinaryUrl(resolveImageUrl(activeProduct.imageUrl), 700)
    : "";

  return (
    <section className="hero-split-section">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="hero-video"
      >
        <source src={heroHookahVideo} type="video/mp4" />
      </video>

      <div className="hero-overlay" />
      <div className="hero-vignette" aria-hidden="true" />

      {/* Fast 60fps Volumetric Smoke behind content */}
      <div className="smoke-stage" aria-hidden="true">
        <span className="smoke-wave smoke-w1" />
        <span className="smoke-wave smoke-w2" />
        <span className="smoke-plume smoke-p1" />
        <span className="smoke-plume smoke-p2" />
        <span className="smoke-plume smoke-p3" />
        <span className="smoke-plume smoke-p4" />
        <span className="smoke-plume smoke-p5" />
        <span className="smoke-plume smoke-p6" />
        <span className="vapor-mote vm-1" />
        <span className="vapor-mote vm-2" />
        <span className="vapor-mote vm-3" />
        <span className="vapor-mote vm-4" />
        <span className="vapor-mote vm-5" />
        <span className="vapor-mote vm-6" />
      </div>

      <div className="hero-split-grid">
        {/* LEFT COLUMN (②) */}
        <div className="hero-left">
          <p className="hero-eyebrow">
            Pakistan&apos;s Premier Hookah Store
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </p>

          <h1 className="hero-split-title">
            <span className="hero-line-white">PERFECT YOUR</span>
            <span className="hero-line-gold">SESSION.</span>
          </h1>

          <p className="hero-split-desc">
            The finest hookahs, shisha flavours &amp; accessories in Pakistan — sourced direct, delivered fast, and trusted since 2016.
          </p>

          <div className="hero-trust-row">
            <span className="hero-trust-item">
              <span className="hero-stars-green" aria-hidden="true">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </span>
              4.9
            </span>
            <span className="hero-trust-item">
              <FaCheckCircle style={{ color: "#22c55e" }} />
              100% Authentic
            </span>
            <span className="hero-trust-item">
              <FaTruck style={{ color: "#f5d77a" }} />
              Nationwide Delivery
            </span>
          </div>

          <Link to="/category/hookahs" className="hero-primary-btn">
            SHOP PREMIUM HOOKAHS <span aria-hidden="true">&rarr;</span>
          </Link>

          {activeProduct ? (
            <div className="hero-featuring-bar">
              <FaFire style={{ color: "#f97316" }} />
              <span>
                Now featuring <strong>{activeProduct.name}</strong> &middot; {formatPrice(activeProduct.price)}
              </span>
              <Link to={`/product/${activeProduct.id}`} className="hero-mini-view">
                VIEW &rarr;
              </Link>
            </div>
          ) : null}

          <div className="hero-quick-cats">
            <Link to="/category/hookahs" className="hero-cat-pill">HOOKAHS</Link>
            <Link to="/category/flavours" className="hero-cat-pill">FLAVOURS</Link>
            <Link to="/category/bowls" className="hero-cat-pill">BOWLS</Link>
            <Link to="/category/accessories" className="hero-cat-pill">ACCESSORIES</Link>
          </div>
        </div>

        {/* RIGHT COLUMN (③): Interactive Featured Product Showcase */}
        {activeProduct ? (
          <div
            className="hero-right"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="showcase-card">
              <div className="showcase-media">
                <img
                  key={activeProduct.id}
                  src={activeImg}
                  alt={activeProduct.name}
                  className="showcase-img"
                  decoding="async"
                />
              </div>
              <div className="showcase-info">
                <div className="showcase-meta">
                  <span className="showcase-cat">
                    {activeProduct.categoryName || activeProduct.category || "FEATURED"}
                  </span>
                  <h2 className="showcase-name">{activeProduct.name}</h2>
                  <span className="showcase-price">{formatPrice(activeProduct.price)}</span>
                </div>
                <Link to={`/product/${activeProduct.id}`} className="showcase-view-btn">
                  VIEW &rarr;
                </Link>
              </div>
            </div>

            {showcaseItems.length > 1 ? (
              <div className="showcase-thumbs" role="tablist" aria-label="Featured products">
                {showcaseItems.map((item, idx) => {
                  const thumbUrl = optimizeCloudinaryUrl(resolveImageUrl(item.imageUrl), 160);
                  const isActive = idx === activeIndex % showcaseItems.length;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${item.name}`}
                      className={`showcase-thumb-btn${isActive ? " active" : ""}`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <img src={thumbUrl} alt={item.name} loading="lazy" decoding="async" />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Hero;
