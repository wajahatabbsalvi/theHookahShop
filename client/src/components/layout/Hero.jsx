import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaCheckCircle, FaTruck, FaFire } from "react-icons/fa";
import heroHookahVideo from "../../assets/herohookah2.mp4";
import { optimizeCloudinaryUrl, resolveImageUrl } from "../../services/api";
import "./HeroSmoke.css";
import RealSmokeOverlay from "../effects/RealSmokeOverlay";
import "./HeroShowcase.css";

function formatPrice(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return "";
  return `Rs. ${num.toLocaleString("en-PK")}`;
}

function Hero({ products = [], categories = [] }) {
  const showcaseItems = useMemo(() => {
    return products
      .filter((p) => p && p.id && p.imageUrl)
      .slice(0, 12);
  }, [products]);

  // Build real clickable category links from Railway backend
  const topCategories = useMemo(() => {
    const parents = categories.filter((c) => c && c.slug && c.parentCategoryId === null);
    if (parents.length) return parents.slice(0, 5);
    const anyCats = categories.filter((c) => c && c.slug);
    return anyCats.slice(0, 5);
  }, [categories]);

  // Match "Premium Hookahs" / "Hookahs" / "Sheesha" dynamically for primary CTA
  const primaryCategoryLink = useMemo(() => {
    const premiumMatch = categories.find(
      (c) => c?.slug && /premium.*hookah|hookah.*premium/i.test(`${c.name} ${c.slug}`)
    );
    if (premiumMatch) return `/category/${premiumMatch.slug}`;
    const hookahMatch = categories.find(
      (c) => c?.slug && /hookah|sheesha|shisha/i.test(`${c.name} ${c.slug}`)
    );
    if (hookahMatch) return `/category/${hookahMatch.slug}`;
    return "/products";
  }, [categories]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (showcaseItems.length <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [showcaseItems.length, paused]);

  const safeIndex = showcaseItems.length ? activeIndex % showcaseItems.length : 0;
  const activeProduct = showcaseItems.length ? showcaseItems[safeIndex] : null;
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

      {/* Real Multi-Layer Smoke Video Footage (plays automatically once smoke-real.webm/.mp4 is in client/public/) */}
      <RealSmokeOverlay />

      {/* Fast 60fps Volumetric Smoke fallback behind content */}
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
        {/* LEFT COLUMN */}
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

          <Link to={primaryCategoryLink} className="hero-primary-btn">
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
            {topCategories.length ? (
              topCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="hero-cat-pill"
                >
                  {String(cat.name || cat.slug).toUpperCase()}
                </Link>
              ))
            ) : (
              <Link to="/products" className="hero-cat-pill">
                BROWSE ALL PRODUCTS
              </Link>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Distinct Animated Showcase Card + Thumbnails */}
        {activeProduct ? (
          <div
            className="hero-right"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="showcase-card showcase-card-pro">
              {/* 3-second Gold Timer Bar */}
              <div className="showcase-timer-track" aria-hidden="true">
                <span
                  key={`timer-${activeProduct.id}-${paused ? "p" : "r"}`}
                  className={`showcase-timer-fill${paused ? " is-paused" : ""}`}
                />
              </div>

              {/* Floating Counter Badge */}
              <span className="showcase-counter-badge">
                {String(safeIndex + 1).padStart(2, "0")} / {String(showcaseItems.length).padStart(2, "0")}
              </span>

              <Link to={`/product/${activeProduct.id}`} className="showcase-media-link" aria-label={`View ${activeProduct.name}`}>
                <div className="showcase-media">
                  <img
                    key={`img-${activeProduct.id}`}
                    src={activeImg}
                    alt={activeProduct.name}
                    className="showcase-img showcase-img-anim"
                    decoding="async"
                  />
                  <span key={`glare-${activeProduct.id}`} className="showcase-glare-sweep" aria-hidden="true" />
                </div>
              </Link>

              <div key={`info-${activeProduct.id}`} className="showcase-info showcase-info-anim">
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
                  const isActive = idx === safeIndex;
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
