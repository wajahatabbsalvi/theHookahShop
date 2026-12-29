import { useEffect, useRef, useState } from "react";
import "./RealSmokeOverlay.css";

/**
 * Multi-layer REAL smoke video overlay.
 * Drop any real smoke footage into client/public/ named:
 *   - smoke-real.webm (transparent alpha WebM, preferred)
 *   - OR smoke-real.mp4 (white smoke on pure black background)
 *
 * mix-blend-mode: screen automatically makes black #000000 100% transparent!
 * If neither file is present yet, it stays hidden with zero build errors.
 */
function RealSmokeOverlay() {
  const [hasFootage, setHasFootage] = useState(true);
  const v1Ref = useRef(null);
  const v2Ref = useRef(null);

  useEffect(() => {
    const v1 = v1Ref.current;
    const v2 = v2Ref.current;
    if (v1) {
      v1.playbackRate = 0.85;
      v1.play().catch(() => {});
    }
    if (v2) {
      v2.playbackRate = 0.62;
      v2.currentTime = 2.5;
      v2.play().catch(() => {});
    }
  }, [hasFootage]);

  if (!hasFootage) return null;

  return (
    <div className="real-smoke-overlay" aria-hidden="true">
      {/* Layer 1: Wide foreground dense rising smoke */}
      <video
        ref={v1Ref}
        className="real-smoke-video real-smoke-layer-a"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setHasFootage(false)}
      >
        <source src="/smoke-real.webm" type="video/webm" />
        <source src="/smoke-real.mp4" type="video/mp4" />
      </video>

      {/* Layer 2: Mirrored slower depth layer for seamless overlapping turbulence */}
      <video
        ref={v2Ref}
        className="real-smoke-video real-smoke-layer-b"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onError={() => setHasFootage(false)}
      >
        <source src="/smoke-real.webm" type="video/webm" />
        <source src="/smoke-real.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

export default RealSmokeOverlay;
