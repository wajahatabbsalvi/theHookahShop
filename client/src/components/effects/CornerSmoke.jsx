import { useEffect, useRef } from "react";
import "./CornerSmoke.css";

/**
 * Generates an organic multi-octave wispy smoke sprite (offscreen canvas)
 * once at startup so runtime stays ultra-lightweight at 60fps.
 */
function createSmokeSprite(size, seed) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size / 2;

  // Simple deterministic pseudo-noise hash
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  const smoothNoise = (x, y) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy);
    const b = hash(ix + 1, iy);
    const d = hash(ix, iy + 1);
    const e = hash(ix + 1, iy + 1);
    return a + (b - a) * ux + (d - a) * uy + (a - b - d + e) * ux * uy;
  };

  const fbm = (x, y) => {
    let v = 0;
    let amp = 0.52;
    let freq = 1;
    for (let i = 0; i < 4; i++) {
      v += amp * smoothNoise(x * freq, y * freq);
      freq *= 2.08;
      amp *= 0.5;
    }
    return v;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dy = (y - half) / half;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= 1) continue;

      // Domain warp for organic curling hookah tendrils
      const warpX = fbm(dx * 2.2 + 1.7, dy * 2.2 + 9.2);
      const warpY = fbm(dx * 2.2 + 8.3, dy * 2.2 + 2.8);
      const n = fbm(dx * 2.3 + warpX * 1.15, dy * 2.3 + warpY * 1.15);

      // Soft natural radial falloff with irregular edges
      const falloff = Math.pow(1 - dist, 1.85);
      const alpha = Math.max(0, Math.min(1, (n - 0.18) * 1.45 * falloff));

      const idx = (y * size + x) * 4;
      // Subtle cool-white realistic hookah smoke tone
      const lum = Math.round(238 + n * 17);
      data[idx] = lum;
      data[idx + 1] = lum;
      data[idx + 2] = Math.min(255, lum + 5);
      data[idx + 3] = Math.round(alpha * 220);
    }
  }

  ctx.putImageData(img, 0, 0);
  return c;
}

function CornerSmoke() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = width < 680;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Pre-bake 3 organic smoke cloud textures ONCE (fast startup, silky 60fps runtime)
    const spriteSize = isMobile ? 128 : 168;
    const sprites = [
      createSmokeSprite(spriteSize, 1.3),
      createSmokeSprite(spriteSize, 5.7),
      createSmokeSprite(spriteSize, 11.2),
    ];

    const particles = [];
    const maxParticles = isMobile ? 28 : 48;

    const spawnBurst = (side, count) => {
      const originX = side === "left" ? -18 : width + 18;
      const originY = height + 24;
      const dir = side === "left" ? 1 : -1;

      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) particles.shift();
        const layer = Math.random(); // 0 = haze bg, 1 = crisp fg wisp
        particles.push({
          x: originX + (Math.random() - 0.5) * 44,
          y: originY + Math.random() * 28,
          vx: dir * (0.28 + Math.random() * 0.55) * (0.7 + layer * 0.5),
          vy: -(0.55 + Math.random() * 0.9) * (0.75 + layer * 0.45),
          size: (isMobile ? 140 : 210) + Math.random() * (isMobile ? 120 : 190),
          grow: (isMobile ? 0.8 : 1.25) + Math.random() * 1.15,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.0085,
          alpha: 0,
          maxAlpha: 0.28 + layer * 0.3;
          life: 0,
          maxLife: 300 + Math.random() * 180, // ~5-8s graceful rise & disperse
          swirlPhase: Math.random() * Math.PI * 2,
          swirlSpeed: 0.012 + Math.random() * 0.014,
          swirlAmp: 0.22 + Math.random() * 0.36,
          sprite: sprites[i % sprites.length],
        });
      }
    };

    // Initial gentle wisp so user sees realistic curling smoke right away
    spawnBurst("left", isMobile ? 4 : 6);
    setTimeout(() => spawnBurst("right", isMobile ? 4 : 6), 2400);

    // Every 5.5 seconds, emit a natural curling plume from left / right corners
    let burstToggle = 0;
    const burstInterval = setInterval(() => {
      const side = burstToggle % 2 === 0 ? "left" : "right";
      burstToggle += 1;
      spawnBurst(side, isMobile ? 6 : 10);
    }, 4800);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const t = p.life / p.maxLife;

        // Smooth organic curling drift
        const curl = Math.sin(p.life * p.swirlSpeed + p.swirlPhase) * p.swirlAmp;
        p.x += (p.vx + curl) * dt;
        p.y += p.vy * dt * (1 - t * 0.25); // slows naturally as smoke disperses
        p.vx *= 0.996;
        p.size += p.grow * dt;
        p.angle += p.spin * dt;

        // Natural fade in -> body -> soft dispersion fade out
        if (t < 0.16) {
          p.alpha = p.maxAlpha * (t / 0.16);
        } else {
          p.alpha = p.maxAlpha * Math.pow(1 - (t - 0.16) / 0.84, 1.55);
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(burstInterval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="realistic-corner-smoke"
      aria-hidden="true"
    />
  );
}

export default CornerSmoke;
