import { useState } from "react";
import "./RealSmokeOverlay.css";

function RealSmokeOverlay() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="real-smoke-overlay" aria-hidden="true">
      <video
        className="real-smoke-video"
        src="/smoke-real.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => setVisible(false)}
      />
    </div>
  );
}

export default RealSmokeOverlay;
