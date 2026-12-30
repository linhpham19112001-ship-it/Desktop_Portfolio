/* ============================================================
   CRT glitch: now and then the old monitor loses its hold
   ------------------------------------------------------------
   Every few seconds the picture inside the CRT tears sideways,
   its colours slip apart and a bright bar rolls down the tube,
   all within about a third of a second. Decoration only: it
   never touches the real desktop, so nothing you have open or
   are clicking is disturbed.

   It keeps quiet while a shelf or the Workflow page covers the
   desk, while the pointer is held down (dragging a window), in a
   hidden tab, and for anyone who asked for reduced motion. Zoomed
   into the monitor it still happens, at a gentler size.

   >>> EDIT ME: EVERY    seconds between glitches, [min, max]
               STRENGTH how far the picture tears (1 = violent, 0.45 = a nudge)
   Try one by hand from the console: crtGlitch()
   Styles: "CRT glitch" at the end of css/mini.css. The quiet life
   between glitches is pure CSS, "CRT idle" in the same file.
   ============================================================ */

(function () {
  const EVERY    = [6, 14];
  const STRENGTH = 0.45;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  let held = false, busy = false;

  function glitch(){
    const mini = document.querySelector('.screen .mini');
    const desk = mini && mini.querySelector('.mini__desk');
    if (!desk || busy || !desk.animate) return;
    busy = true;

    // Units of the 906 x 702 mini desktop. From across the desk the screen is
    // small, so the tear has to be big; up close the same size would shout.
    const size = STRENGTH * (document.body.classList.contains('is-zoomed') ? 0.5 : 1);
    const ms   = rand(220, 340);

    const layer = document.createElement('div');
    layer.className = 'mini__tears';
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    mini.insertBefore(layer, mini.querySelector('.mini__crt'));

    const copy = () => {
      const c = desk.cloneNode(true);
      c.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      layer.appendChild(c);
      return c;
    };
    // Jumps, not glides: every pose is held until the next one.
    const jump = (el, poses) => el.animate(
      poses.map(transform => ({ transform, easing: 'step-end' })), { duration: ms, fill: 'both' });
    const x = px => `translateX(${(px * size).toFixed(1)}px)`;

    const ghost = copy();
    ghost.classList.add('is-ghost');
    jump(ghost, [x(16), x(-12), x(20), x(-7), x(5), x(0)]);

    const bands = 2;
    for (let i = 0; i < bands; i++){
      const band = copy();
      const top  = (i + rand(0.05, 0.6)) * 100 / bands;
      const tall = rand(5, 15);
      band.style.clipPath = `inset(${top}% 0 ${Math.max(0, 100 - top - tall)}% 0)`;
      const way = Math.random() < 0.5 ? -1 : 1;
      jump(band, [x(way * rand(30, 80)), x(-way * rand(12, 45)), x(way * rand(20, 60)), x(way * rand(4, 16)), x(0), x(0)]);
    }

    const roll = document.createElement('div');
    roll.className = 'mini__roll';
    layer.appendChild(roll);
    roll.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(390%)' }],
                 { duration: ms, easing: 'linear', fill: 'both' });

    // One small dip in brightness, never a strobe.
    const dip = layer.animate([{ filter: 'brightness(1.05)' }, { filter: 'brightness(.94)', offset: 0.45 }, { filter: 'brightness(1)' }],
                              { duration: ms });
    const end = () => { layer.remove(); busy = false; };
    dip.finished.then(end, end);
  }

  const covered = () => (window.isWorkOpen && isWorkOpen()) || (window.isFlowOpen && isFlowOpen());

  function next(){
    setTimeout(() => {
      if (!document.hidden && !reduced.matches && !held && !covered()){
        glitch();
        // Sometimes it catches, then slips once more.
        if (Math.random() < 0.3) setTimeout(() => { if (!held && !covered()) glitch(); }, 620);
      }
      next();
    }, rand(EVERY[0], EVERY[1]) * 1000);
  }

  window.addEventListener('pointerdown', () => { held = true; }, true);
  ['pointerup', 'pointercancel', 'blur'].forEach(t => window.addEventListener(t, () => { held = false; }, true));

  window.crtGlitch = glitch;
  next();
})();
