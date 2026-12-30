/* ============================================================
   Smooth wheel scrolling: slow in, slow out
   ------------------------------------------------------------
   One listener for every scrolling pane on the site (project
   shelf, lists, panels, Workflow, mini windows). A mouse wheel
   notch moves a TARGET; the pane follows it like a critically
   damped spring, so it gathers speed, then settles, and extra
   notches bend the motion instead of restarting it.

   Left to the browser on purpose: trackpads and touch (they
   already glide), ctrl + wheel (zoom), shift + wheel (sideways),
   the keyboard, and anyone who asked for reduced motion.

   >>> EDIT ME: SPEED  higher = snappier, lower = floatier
               STEP   distance per wheel notch (1 = browser's own)
   ============================================================ */

(function () {
  const SPEED = 18;
  const STEP  = 1;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const moving  = new Map();          // pane -> { pos, vel, target, seen }
  let raf = 0, last = 0, lastGlide = -1e9;

  const limit = el => el.scrollHeight - el.clientHeight;
  const clamp = (v, max) => Math.max(0, Math.min(max, v));

  // A mouse wheel reports whole notches of 120; a trackpad streams odd,
  // small values. A stray 120 in the middle of a stream is still a trackpad.
  function isMouseWheel(e){
    const d = Math.abs(e.wheelDeltaY || 0);
    const notch = e.deltaMode !== 0 || (d >= 120 && d % 120 === 0);
    if (!notch) lastGlide = e.timeStamp;
    return notch && e.timeStamp - lastGlide > 200;
  }

  // Something else moved the pane (project switch, scrollbar drag, keys).
  const disturbed = (el, s) => Math.abs(el.scrollTop - s.seen) > 1;

  // Nearest pane under the pointer that still has room in this direction.
  function paneFor(node, dir){
    for (let el = node; el && el.nodeType === 1; el = el.parentElement){
      const max = limit(el);
      if (max < 1 || !/^(auto|scroll)$/.test(getComputedStyle(el).overflowY)) continue;
      const s  = moving.get(el);
      if (s && !disturbed(el, s)) return el;   // finish the glide before chaining outwards
      if (dir > 0 ? el.scrollTop < max - 1 : el.scrollTop > 0) return el;
    }
    return null;
  }

  function frame(now){
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    moving.forEach((s, el) => {
      if (!el.isConnected || disturbed(el, s)) { moving.delete(el); return; }
      s.target = clamp(s.target, limit(el));   // images may have changed the height
      // Exact critically damped step: stable at any frame rate.
      const off = s.pos - s.target;
      const k   = s.vel + SPEED * off;
      const fade = Math.exp(-SPEED * dt);
      s.pos = s.target + (off + k * dt) * fade;
      s.vel = (s.vel - SPEED * k * dt) * fade;
      const done = Math.abs(s.pos - s.target) < 0.4 && Math.abs(s.vel) < 8;
      el.scrollTop = done ? s.target : s.pos;
      s.seen = el.scrollTop;                   // browsers may round what was set
      if (done) moving.delete(el);
    });
    raf = moving.size ? requestAnimationFrame(frame) : 0;
  }

  window.addEventListener('wheel', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || !e.deltaY || reduced.matches) return;
    if (!isMouseWheel(e)) { moving.clear(); return; }

    const el = paneFor(e.target, e.deltaY);
    if (!el) return;
    e.preventDefault();

    const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? el.clientHeight * 0.9 : 1;
    let s = moving.get(el);
    if (!s || disturbed(el, s)){
      const at = el.scrollTop;
      s = { pos: at, vel: 0, target: at, seen: at };
      moving.set(el, s);
    }
    // Turning back answers at once instead of first using up the old distance.
    if ((s.target - s.pos) * e.deltaY < 0) s.target = s.pos;
    s.target = clamp(s.target + e.deltaY * unit * STEP, limit(el));

    if (!raf){ last = performance.now(); raf = requestAnimationFrame(frame); }
  }, { passive: false });

  // Grabbing the scrollbar or pressing anything stops the glide.
  window.addEventListener('pointerdown', () => moving.clear(), true);
})();
