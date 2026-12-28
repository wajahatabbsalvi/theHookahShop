import { useEffect, useState } from "react";
import "./SmokeIntro.css";

function SmokeIntro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="smoke-intro" aria-hidden="true">
      <span className="si-puff si-1" />
      <span className="si-puff si-2" />
      <span className="si-puff si-3" />
      <span className="si-puff si-4" />
      <span className="si-puff si-5" />
      <span className="si-puff si-6" />
      <span className="si-puff si-7" />
      <span className="si-center-glow" />
    </div>
  );
}

export default SmokeIntro;
