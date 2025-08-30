export function particles() {
  const canvas = document.getElementById("particles");
  if(!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dpr = Math.max(1, window.devicePixelRatio || 1);
  let w, h, particles;

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    init();
  }

  function init() {
    const count = prefersReduced ? 20 : Math.max(40, Math.floor((w * h) / 80000));
    particles = new Array(count).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.06,
      vy: (Math.random() - 0.2) * 0.06,
      c: Math.random() < 0.7 ? "rgba(0,255,255,0.35)" : "rgba(192,192,192,0.25)"
    }));
  }

  function step() {
    if (!document.body.contains(canvas)) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      if (!prefersReduced) { p.x += p.vx; p.y += p.vy; }
      if (p.x < -5) p.x = w + 5; if (p.x > w + 5) p.x = -5;
      if (p.y < -5) p.y = h + 5; if (p.y > h + 5) p.y = -5;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    }
    if (!prefersReduced) requestAnimationFrame(step); else stepOnce = true;
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();
  if (!prefersReduced) requestAnimationFrame(step); else step();
}

