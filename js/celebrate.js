// The reward for a personal best: a burst of confetti and a banner saying what
// was beaten. Purely visual - nothing here touches stored state.

const COLORS = ['#ff4d6d', '#ffb703', '#3ddc97', '#4cc9f0', '#7b6cff', '#ff7ae0', '#ffd60a'];

export function confetti({ count = 140, duration = 2600 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'confetti';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth, H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Two cannons from the bottom corners, aimed up and inward.
  const parts = [];
  for (let i = 0; i < count; i++) {
    const left = i % 2 === 0;
    const angle = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - 0.5) * 0.7;
    const speed = 11 + Math.random() * 9;
    parts.push({
      x: left ? 0 : W,
      y: H * 0.85,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: COLORS[i % COLORS.length],
      round: Math.random() < 0.25,
    });
  }

  const t0 = performance.now();
  function frame(now) {
    const t = now - t0;
    ctx.clearRect(0, 0, W, H);
    const fade = t > duration - 600 ? Math.max(0, (duration - t) / 600) : 1;
    ctx.globalAlpha = fade;
    for (const p of parts) {
      p.vy += 0.32;          // gravity
      p.vx *= 0.985;         // air
      p.vy *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Squash on one axis as it tumbles, which is what makes paper read as paper.
        ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.rot * 2)), p.w, p.h * Math.abs(Math.cos(p.rot * 2)));
      }
      ctx.restore();
    }
    if (t < duration) requestAnimationFrame(frame);
    else canvas.remove();
  }
  requestAnimationFrame(frame);
}

export function toast(title, detail) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  const t = document.createElement('div');
  t.className = 'toast-t';
  t.textContent = title;
  const d = document.createElement('div');
  d.className = 'toast-d';
  d.textContent = detail;
  el.append(t, d);
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 3200);
  setTimeout(() => el.remove(), 3700);
}

export function celebratePR(name, kg, prevKg) {
  confetti();
  if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
  const fmt = n => Math.round(n).toLocaleString();
  const up = prevKg ? Math.round(((kg - prevKg) / prevKg) * 100) : 0;
  toast(`🏆 New PR · ${name}`,
    `${fmt(kg)} kg total volume — up from ${fmt(prevKg)} kg${up >= 1 ? ` (+${up}%)` : ''}`);
}
