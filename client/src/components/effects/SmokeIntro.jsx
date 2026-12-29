import { useEffect, useState } from "react";
import "./SmokeIntro.css";

function SmokeIntro() {
  const [done, setDone] = useState(() => {
    try {
      return sessionStorage.getItem("ths_intro_seen") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (done) return undefined;
    try {
      sessionStorage.setItem("ths_intro_seen", "1");
    } catch {
      // ignore storage errors
    }
    const timer = setTimeout(() => setDone(true), 1200);
    return () => clearTimeout(timer);
  }, [done]);

  if (done) return null;

  return (
    <div className="smoke-intro" aria-hidden="true">
      <span className="si-puff si-1" />
      <span className="si-puff si-2" />
      <span className="si-puff si-3" />
      <span className="si-puff si-4" />
      <span className="si-center-glow" />
    </div>
  );
}

export default SmokeIntro;
