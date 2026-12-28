import { Link } from "react-router-dom";
import heroHookahVideo from "../../assets/herohookah2.mp4";
import "./HeroSmoke.css";

function Hero() {
  return (
    <section className="hero-section">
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

      {/* Ultra-Fast 60fps Volumetric Hookah Smoke (ZERO blur filter = ZERO lag!) */}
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
        <span className="vapor-mote vm-7" />
        <span className="vapor-mote vm-8" />
        <span className="vapor-mote vm-9" />
        <span className="vapor-mote vm-10" />
      </div>

      <div className="hero-content">
        <p className="hero-tagline">
          <span className="live-dot" aria-hidden="true" />
          Pakistan&apos;s Premier Hookah Destination &bull; Est. 2016
        </p>
        <h1 className="hero-title">
          Experience the Art of <span className="hero-title-glow">Hookah.</span>
        </h1>
        <p className="hero-description">
          Luxury hookahs, authentic flavours, and precision-crafted accessories delivered across Pakistan.
        </p>

        <div className="hero-actions">
          <Link to="/products" className="hero-cta-btn">
            SHOP NOW
          </Link>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
      </div>
    </section>
  );
}

export default Hero;
