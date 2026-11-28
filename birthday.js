'use strict';
/* Birthday mode: one player is honorary #1 ("Main Character", above Ayanokoji) for one day.
 * Real ratings don't change. Everything here switches itself off at midnight Central time.
 * To reuse for another birthday: change BIRTHDAY below. */

const BIRTHDAY = {
  id: 'bladdeey#drain',
  name: 'Keyan',
  // Central time (CST = UTC−6 in November), the same moment for every viewer wherever they are.
  from: new Date('2026-11-28T00:00:00-06:00'),  // Nov 28, 00:00 CST
  until: new Date('2026-11-29T00:00:00-06:00'), // midnight CST
};
const BDAY_RANK = { name: 'Main Character', color: '#ff6fb5' };
const BDAY_POINTS = 10000; // shown on the honorary card only; the real rating keeps counting
const bdayOn = () => { const t = Date.now(); return t >= BIRTHDAY.from.getTime() && t < BIRTHDAY.until.getTime(); };
const isBday = p => bdayOn() && !!p && (keyOf(p.id) === keyOf(BIRTHDAY.id) || (p.alts || []).some(a => keyOf(a) === keyOf(BIRTHDAY.id)));
function bdayLeft() {
  const ms = Math.max(0, BIRTHDAY.until.getTime() - Date.now()), h = Math.floor(ms / 3600e3), m = Math.floor(ms / 60e3) % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

// ---------- emblem: a cake with flickering candles in a party frame ----------
function bdayEmblemSvg(cls = 'emb') {
  const hex = hexPts(28), inner = hexPts(23.5);
  const flame = (x, d) => `<g transform="translate(${x} 16.5)"><path d="M0-5c2 2.6 2.4 4 2.4 5.2A2.4 2.4 0 0 1-2.4.2C-2.4-1-1.8-2.6 0-5z" fill="#ffb23f">
      <animateTransform attributeName="transform" type="scale" values="1 1;.85 1.12;1.08 .92;1 1" dur="${0.9 + d}s" repeatCount="indefinite"/></path>
      <ellipse cx="0" cy="-.6" rx=".9" ry="1.4" fill="#fff3b0"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="-6 -9 76 79" role="img" aria-label="${BDAY_RANK.name}"><title>${BDAY_RANK.name} (birthday)</title>
    <defs>
      <linearGradient id="bdS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6fb5"/><stop offset=".5" stop-color="#ffd36b"/><stop offset="1" stop-color="#6fd8ff"/></linearGradient>
      <radialGradient id="bdB" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#ff6fb5" stop-opacity=".45"/><stop offset=".7" stop-color="#1b1430"/><stop offset="1" stop-color="#0b0816"/></radialGradient>
      <radialGradient id="bdG"><stop offset=".5" stop-color="#ff6fb5" stop-opacity=".5"/><stop offset="1" stop-color="#ff6fb5" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="32" cy="32" r="36" fill="url(#bdG)"/>
    <path d="M8 20C-2 22-4 34-3 44c3-5 6-7 11-7zM56 20c10 2 12 14 11 24-3-5-6-7-11-7z" fill="#ff6fb5" opacity=".9"/>
    <path d="M7.8 24L0 32l7.8 8zM56.2 24L64 32l-7.8 8z" fill="#ffd36b"/>
    <polygon points="${hex}" fill="url(#bdB)" stroke="url(#bdS)" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="${inner}" fill="none" stroke="#ffd36b" stroke-width="1" opacity=".45"/>
    <path d="M25 4.5L32-8l7 12.5z" fill="#6fd8ff"/><path d="M27.6 0h8.8M29.8-4h4.4" stroke="#ff6fb5" stroke-width="1.6"/>
    <circle cx="32" cy="-8.5" r="2.4" fill="#ffd36b"/>
    <ellipse cx="32" cy="47.5" rx="16" ry="2.6" fill="#f4efe4" opacity=".85"/>
    <rect x="17.5" y="34" width="29" height="13" rx="2.5" fill="#ff6fb5"/>
    <path d="M17.5 36.5c2 2.5 3.5 2.5 4.8 0s2.8-2.5 4.8 0 2.8 2.5 4.8 0 2.8-2.5 4.8 0 2.8 2.5 4.8 0 2.8-2.5 4.8 0V35a2 2 0 0 0-2-2h-25a2 2 0 0 0-2 2z" fill="#fff"/>
    <rect x="22" y="25.5" width="20" height="9" rx="2" fill="#ffd36b"/>
    <path d="M22 27.5c1.5 2 2.5 2 3.4 0s2-2 3.4 0 2 2 3.4 0 2-2 3.4 0 2 2 3.4 0 1.5-2 2 0V27a1.6 1.6 0 0 0-1.6-1.6H23.6A1.6 1.6 0 0 0 22 27z" fill="#fff"/>
    <g fill="#7b5cff"><rect x="21" y="41" width="2.4" height="1" rx=".5" transform="rotate(30 22 41)"/><rect x="30" y="43" width="2.4" height="1" rx=".5"/><rect x="38" y="40.5" width="2.4" height="1" rx=".5" transform="rotate(-30 39 41)"/></g>
    <g fill="#6fd8ff"><rect x="26" y="39.5" width="2.4" height="1" rx=".5" transform="rotate(-20 27 40)"/><rect x="42" y="43" width="2.4" height="1" rx=".5" transform="rotate(40 43 43)"/><rect x="34" y="30.5" width="2.2" height="1" rx=".5" transform="rotate(25 35 31)"/></g>
    <g><rect x="25.8" y="17.5" width="2.4" height="8.2" rx=".8" fill="#6fd8ff"/><rect x="30.8" y="16.5" width="2.4" height="9.2" rx=".8" fill="#fff"/><rect x="35.8" y="17.5" width="2.4" height="8.2" rx=".8" fill="#7b5cff"/></g>
    ${flame(27, 0)}${flame(32, 0.17)}${flame(37, 0.33)}
  </svg>`;
}

// ---------- the honorary #1 card above the podium ----------
function bdayHero(ladder) {
  const p = ladder.find(isBday);
  if (!p) return '';
  return `<div class="bday-hero">
    <div class="bday-emb">${bdayEmblemSvg()}</div>
    <div class="bday-text">
      <div class="bday-kicker">🎂 Honorary #1 of the Superserver</div>
      <a class="bday-name" href="${playerHref(p.id)}">${esc(BIRTHDAY.name)}</a>
      <div class="bday-id">${esc(p.id)} · <span class="rank" style="--c:${BDAY_RANK.color}">${BDAY_RANK.name}</span></div>
      <p class="bday-msg">Happy birthday, ${esc(BIRTHDAY.name)}! Outranks even Ayanokoji.</p>
      <div class="bday-foot"><span class="bday-pts num">👑 ${BDAY_POINTS}</span><button class="btn sm" data-act="bday-party">🎉 Celebrate again</button></div>
    </div>
  </div>`;
}
// Quietly take everything down at midnight (nothing on the page says when).
setInterval(() => {
  if (document.querySelector('.bday-hero') && !bdayOn() && typeof render === 'function') render();
}, 30000);

// ---------- the party: fireworks, confetti and balloons when the site opens ----------
function bdayParty() {
  if (document.querySelector('.bday-party')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = document.createElement('div');
  wrap.className = 'bday-party';
  wrap.setAttribute('role', 'presentation');
  wrap.innerHTML = `<canvas></canvas>
    <div class="bday-banner" aria-live="polite">
      <div class="bday-b1">Happy birthday</div>
      <div class="bday-b2">${esc(BIRTHDAY.name)}</div>
      <div class="bday-b3">🎂 Honorary #1 of the Superserver</div>
    </div>
    <div class="bday-skip">tap anywhere to skip</div>`;
  document.body.appendChild(wrap);
  const cv = wrap.querySelector('canvas'), ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);

  const COLORS = ['#ff6fb5', '#ffd36b', '#6fd8ff', '#7b5cff', '#3ccf91', '#ffffff', '#ff8a5c'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const R = (a, b) => a + Math.random() * (b - a);
  const LEN = reduce ? 3500 : 7500, t0 = performance.now();
  const rockets = [], sparks = [], confetti = [], balloons = [];

  // rockets: a few at once to open, then a steady barrage, then a big finale
  const launches = reduce ? [] : [0, 150, 300, ...Array.from({ length: 12 }, (_, i) => 700 + i * 300), 4700, 4760, 4820, 4880, 4940];
  const launched = new Set();
  const launch = () => rockets.push({ x: R(W * 0.12, W * 0.88), y: H + 10, vx: R(-0.6, 0.6), vy: -R(H / 75, H / 58), c: pick(COLORS), trail: [] });
  const burst = (x, y, c) => {
    const kind = pick(['sphere', 'sphere', 'ring', 'double', 'willow']), n = kind === 'ring' ? 48 : 80;
    const c2 = pick(COLORS);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + R(-0.05, 0.05);
      const sp = kind === 'ring' ? 4.2 : kind === 'willow' ? R(1, 3.2) : R(1.2, 5.4);
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: kind === 'double' && i % 2 ? c2 : c, life: kind === 'willow' ? R(90, 130) : R(55, 85), age: 0, drag: kind === 'willow' ? 0.985 : 0.965, g: kind === 'willow' ? 0.035 : 0.06, crackle: Math.random() < 0.25 });
    }
    flash = 0.18;
  };
  let flash = 0;
  // confetti rains from the top for the first few seconds
  const confettiTotal = reduce ? 60 : 220;
  for (let i = 0; i < confettiTotal; i++) {
    confetti.push({ x: R(0, W), y: R(-H * 1.1, -10), w: R(5, 10), h: R(8, 15), vy: R(1.6, 3.6), sway: R(0.6, 2), ph: R(0, 6.3), rot: R(0, 6.3), vr: R(-0.15, 0.15), c: pick(COLORS), shape: Math.random() < 0.25 ? 'circle' : 'rect' });
  }
  // balloons drift up behind everything
  if (!reduce) for (let i = 0; i < 9; i++) balloons.push({ x: R(W * 0.05, W * 0.95), y: H + R(40, 400), vy: R(1.1, 2.1), r: R(18, 30), c: pick(COLORS.filter(c => c !== '#ffffff')), ph: R(0, 6.3) });

  const done = () => { if (!wrap.isConnected) return; wrap.classList.add('out'); setTimeout(() => { wrap.remove(); removeEventListener('resize', size); }, 600); };
  wrap.addEventListener('click', done);
  setTimeout(() => wrap.classList.add('show'), 30);

  const frame = now => {
    if (!wrap.isConnected) return;
    const t = now - t0;
    ctx.clearRect(0, 0, W, H);
    if (flash > 0.01) { ctx.fillStyle = `rgba(255,220,240,${flash})`; ctx.fillRect(0, 0, W, H); flash *= 0.85; }

    for (const b of balloons) {
      b.y -= b.vy; const x = b.x + Math.sin(t / 700 + b.ph) * 12;
      ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, b.y + b.r * 1.15); ctx.quadraticCurveTo(x + 8, b.y + b.r * 1.9, x - 4, b.y + b.r * 2.8); ctx.stroke();
      ctx.fillStyle = b.c; ctx.beginPath(); ctx.ellipse(x, b.y, b.r * 0.85, b.r, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 4, b.y + b.r * 1.15); ctx.lineTo(x + 4, b.y + b.r * 1.15); ctx.lineTo(x, b.y + b.r * 0.95); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.18, b.r * 0.3, -0.5, 0, 7); ctx.fill();
    }

    launches.forEach((at, i) => { if (t >= at && !launched.has(i)) { launched.add(i); launch(); } });
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push([r.x, r.y]); if (r.trail.length > 10) r.trail.shift();
      r.x += r.vx; r.y += r.vy; r.vy += 0.12;
      ctx.strokeStyle = r.c; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
      ctx.beginPath(); r.trail.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.globalAlpha = 1;
      if (r.vy >= -1) { burst(r.x, r.y, r.c); rockets.splice(i, 1); }
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.vx *= s.drag; s.vy = s.vy * s.drag + s.g; s.x += s.vx; s.y += s.vy; s.age++;
      const a = 1 - s.age / s.life;
      if (a <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.crackle && s.age > s.life * 0.6 ? (Math.random() < 0.5 ? a : 0) : a;
      ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, 1.8, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

    for (const c of confetti) {
      c.y += c.vy; c.rot += c.vr; const x = c.x + Math.sin(t / 400 + c.ph) * c.sway * 8;
      if (c.y > H + 20 && t < LEN - 2500) { c.y = R(-60, -10); c.x = R(0, W); } // keep it raining until near the end
      ctx.save(); ctx.translate(x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.c;
      if (c.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, c.w / 2, 0, 7); ctx.fill(); }
      else { ctx.scale(1, Math.abs(Math.cos(t / 250 + c.ph))); ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); }
      ctx.restore();
    }
    if (t < LEN) requestAnimationFrame(frame); else done();
  };
  requestAnimationFrame(frame);
}

// Party on every visit while it's the birthday.
if (bdayOn()) {
  const go = () => setTimeout(bdayParty, 350);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
}
