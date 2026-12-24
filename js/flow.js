/* ============================================================
   Workflow — what the PC case on the desk opens
   ------------------------------------------------------------
   The case opens and you look inside it: one machine, six parts,
   each doing the same JOB in the computer that its step does in
   the work. RAM is research because RAM holds a great deal at
   once and then clears; fans are feedback because a system under
   load needs somewhere to put the heat. If a step ever stops
   matching its part, swap the part rather than stretching the
   metaphor.

   Two halves, one state:
     left   the steps as a list, the live one opened up
     right  the machine (SCENE), the live part powered on and the
            current running to it along the traces
   Point at a part or pick a step, both sides follow. Left alone,
   it walks itself through the six steps like a machine booting;
   the first touch stops that for good, so it never moves under
   someone who is reading.

   >>> EDIT ME: STEPS below is the whole content model.
   `part`  the component's name, shown small beside the step
   `step`  the stage of work
   `desc`  the paragraph shown while the step is open
   Order matters: it is the order of the parts (data-part) and of
   the traces (data-trace, the hop INTO that part) in SCENE.

   >>> The `desc` texts are DRAFTS, a plausible design process and
   not a verified account of Linh's — reread before going public.
   ============================================================ */

const STEPS = [
  { part: 'Bộ nguồn', step: 'Nhận brief',
    desc: 'Mọi bước sau đều lấy năng lượng từ đây. Mình hỏi cho đến khi đề bài thật rõ: làm cho ai, để làm gì, khi nào cần xong.' },
  { part: 'RAM', step: 'Nghiên cứu',
    desc: 'Nạp cùng lúc thương hiệu, đối thủ và tư liệu tham khảo để đặt cạnh nhau mà so. Phần lớn sẽ được xóa đi, chỉ giữ thứ dùng được.' },
  { part: 'CPU', step: 'Lên ý tưởng',
    desc: 'Phần khó nhất và không thể làm tắt. Chọn một hướng, bỏ các hướng còn lại. Chọn sai ở đây thì làm đẹp đến mấy cũng khó cứu.' },
  { part: 'Card đồ họa', step: 'Thiết kế',
    desc: 'Ý tưởng bắt đầu hiện thành hình: bố cục, chữ, màu, chuyển động. Thử nhanh, sửa nhanh, vì hướng đi đã chốt từ trước.' },
  { part: 'Quạt tản nhiệt', step: 'Nhận góp ý',
    desc: 'Máy chạy nặng thì cần chỗ thoát nhiệt. Góp ý cũng vậy: mỗi vòng sửa giúp bài mát hơn, gọn hơn và đúng hơn.' },
  { part: 'Ổ cứng', step: 'Bàn giao',
    desc: 'File đặt tên rõ ràng, có hướng dẫn đi kèm, để người khác mở ra là dùng tiếp được mà không cần gọi mình.' }
];

/* The machine, 800x590. Built once from this constant only — nothing here
   ever comes from anything a visitor typed. Each part is a <g data-part="n">
   in STEPS order; everything that moves is animated from css/flow.css. */
const SCENE = (function () {
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // A fan at 0,0. Seven swept blades in their own group, which is what spins.
  const fan = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 50})">
      <circle r="50" class="m-well"/>
      <g class="m-spin">${rep(7, i => `<path class="m-blade" transform="rotate(${i * 360 / 7})"
        d="M5-9C10-26 6-38-6-45C10-47 26-38 27-22C27-12 17-6 7-4Z"/>`)}</g>
      <circle r="11" class="m-hub"/><circle r="4" class="m-hubDot"/>
    </g>`;

  const trace = (i, d) => `<g class="m-trace" data-trace="${i}">
      <path class="m-wire" d="${d}"/><path class="m-live" d="${d}" pathLength="100"/>
      <path class="m-pulse" d="${d}" pathLength="100"/></g>`;

  return `<svg class="flow__scene" viewBox="0 0 800 590" aria-hidden="true">
    <defs>
      <linearGradient id="mCase" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#23261f"/><stop offset="1" stop-color="#12140f"/></linearGradient>
      <linearGradient id="mBoard" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1d4a3c"/><stop offset="1" stop-color="#12302a"/></linearGradient>
      <linearGradient id="mCard" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3a3d63"/><stop offset="1" stop-color="#262846"/></linearGradient>
      <linearGradient id="mGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe2a0"/><stop offset="1" stop-color="#e79f2e"/></linearGradient>
      <clipPath id="mView"><rect x="566" y="302" width="142" height="78" rx="8"/></clipPath>
    </defs>

    <rect x="6" y="6" width="788" height="578" rx="30" fill="url(#mCase)" class="m-case"/>
    <rect x="190" y="36" width="574" height="384" rx="18" fill="url(#mBoard)"/>
    <g class="m-print">
      <path d="M210 70h26l14 14M210 92h18l22 22M210 114h12l28 28M440 60v-8h52M440 270h44l12-12M736 60v56M724 60v40M712 60v24M212 262h40M212 250h20"/>
      <circle cx="210" cy="56" r="6"/><circle cx="744" cy="56" r="6"/><circle cx="210" cy="402" r="6"/><circle cx="744" cy="402" r="6"/>
    </g>

    ${trace(1, 'M230 456V430H742V160H684')}
    ${trace(2, 'M514 160H440')}
    ${trace(3, 'M345 250V288')}
    ${trace(4, 'M224 340H172')}
    ${trace(5, 'M101 424V441H547V462')}

    <g class="m-part" data-part="0">
      <rect class="m-hit" x="30" y="450" width="276" height="116" rx="18"/>
      <rect class="m-body" x="36" y="456" width="264" height="104" rx="14" fill="#33362d"/>
      ${fan(96, 508, 40)}
      <rect x="156" y="476" width="124" height="34" rx="8" fill="#1b1d17"/>
      <path class="m-volt" d="M164 493h22l7-11 11 22 10-17 6 6h52"/>
      <g fill="#1b1d17">${rep(6, i => `<rect x="${156 + i * 15}" y="524" width="7" height="20" rx="3.5"/>`)}</g>
      <circle class="m-led" cx="270" cy="534" r="7"/>
    </g>

    <g class="m-part" data-part="1">
      <rect class="m-hit" x="508" y="58" width="180" height="206" rx="16"/>
      ${rep(4, i => `<g class="m-stick" style="--i:${i}">
        <rect class="m-body" x="${518 + i * 42}" y="66" width="30" height="190" rx="7" fill="#efe5cf"/>
        <rect class="m-glow" x="${518 + i * 42}" y="66" width="30" height="16" rx="7"/>
        ${rep(5, k => `<rect class="m-chip" style="--k:${k}" x="${524 + i * 42}" y="${92 + k * 31}" width="18" height="22" rx="4"/>`)}
      </g>`)}
    </g>

    <g class="m-part" data-part="2">
      <rect class="m-hit" x="250" y="66" width="190" height="190" rx="22"/>
      <g class="m-pins">${rep(8, i => `<path d="M${282 + i * 18} 76v-10M${282 + i * 18} 244v10M261 ${97 + i * 18}h-10M429 ${97 + i * 18}h10"/>`)}</g>
      <rect class="m-body" x="261" y="76" width="168" height="168" rx="16" fill="#2a2c25"/>
      <rect x="279" y="94" width="132" height="132" rx="14" fill="url(#mGold)"/>
      <circle class="m-ring" cx="345" cy="160" r="34"/><circle class="m-ring m-ring--b" cx="345" cy="160" r="34"/>
      <g class="m-idea">
        <path d="M345 128c-17 0-29 12-29 28 0 11 6 17 11 23 3 4 4 6 4 10h28c0-4 1-6 4-10 5-6 11-12 11-23 0-16-12-28-29-28z" fill="#2a2208"/>
        <path d="M333 196h24M337 203h16" stroke="#2a2208" stroke-width="5" stroke-linecap="round"/>
        <path class="m-filament" d="M336 160l6 8 6-10 6 8" />
      </g>
    </g>

    <g class="m-part" data-part="3">
      <rect class="m-hit" x="222" y="282" width="506" height="118" rx="20"/>
      <rect class="m-body" x="230" y="288" width="490" height="106" rx="16" fill="url(#mCard)"/>
      <rect class="m-strip" x="250" y="384" width="300" height="4" rx="2"/>
      ${fan(288, 338, 38)}${fan(376, 338, 38)}
      <g fill="#1c1e36">${rep(5, i => `<rect x="${430 + i * 21}" y="312" width="9" height="54" rx="4.5"/>`)}</g>
      <g clip-path="url(#mView)">
        <rect x="566" y="302" width="142" height="78" fill="#0e1024"/>
        <circle class="m-shape m-shape--a" cx="668" cy="330" r="17"/>
        <path class="m-shape m-shape--b" d="M566 380l38-44 26 28 18-18 34 34z"/>
        <rect class="m-shape m-shape--c" x="578" y="314" width="48" height="8" rx="4"/>
        <path class="m-cursor" d="M0 0l0 19 5-5 4 8 4-2-4-8h7z"/>
      </g>
    </g>

    <g class="m-part" data-part="4">
      <rect class="m-hit" x="30" y="36" width="142" height="388" rx="24"/>
      <rect class="m-body" x="36" y="42" width="130" height="376" rx="20" fill="#2b2e26"/>
      ${fan(101, 118, 52)}${fan(101, 230, 52)}${fan(101, 342, 52)}
      <g class="m-air">${rep(3, i => `<path style="--i:${i}" d="M150 ${92 + i * 112}c14-8 22 8 36 0M150 ${112 + i * 112}c14-8 22 8 36 0M150 ${132 + i * 112}c14-8 22 8 36 0"/>`)}</g>
    </g>

    <g class="m-part" data-part="5">
      <rect class="m-hit" x="326" y="456" width="444" height="110" rx="18"/>
      <rect class="m-body" x="332" y="462" width="432" height="98" rx="14" fill="#ff7a3d"/>
      <path d="M352 478h52l10 11h46a8 8 0 0 1 8 8v38a8 8 0 0 1-8 8H360a8 8 0 0 1-8-8z" fill="#7d2c07"/>
      <path class="m-file" d="M352 504h116v31a8 8 0 0 1-8 8H360a8 8 0 0 1-8-8z" fill="#fff3d6"/>
      ${rep(10, i => `<rect class="m-cell" style="--i:${i}" x="${492 + i * 18.4}" y="488" width="13" height="46" rx="4"/>`)}
      <circle class="m-done" cx="718" cy="511" r="24"/><path class="m-tick" d="M707 512l8 8 15-17" pathLength="100"/>
    </g>
  </svg>`;
})();

(function () {
  'use strict';

  const BEAT = 5200;       // ms each step holds while the machine walks itself
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (s) => document.querySelector(s);

  let root, sceneEl, listEl;
  let rows = [], parts = [], traces = [];
  let at = 0;
  let timer = 0;

  function boot(){
    root    = el('#flow');
    sceneEl = el('#flowScene');
    listEl  = el('#flowSteps');
    root.querySelectorAll('[data-flow-close]').forEach(b => b.addEventListener('click', closeFlow));

    sceneEl.innerHTML = SCENE;
    parts  = [...sceneEl.querySelectorAll('[data-part]')];
    traces = [...sceneEl.querySelectorAll('[data-trace]')];
    // The parts are a pointer shortcut only; the list is the accessible way in.
    parts.forEach((p, i) => {
      p.addEventListener('pointerenter', () => { stop(); light(i); });
      p.addEventListener('click',        () => { stop(); light(i); });
    });

    listEl.textContent = '';
    rows = STEPS.map((s, i) => {
      const li = document.createElement('li');
      li.className = 'flow__row';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'flow__pick';
      b.setAttribute('aria-controls', 'flowDesc' + i);
      const n = document.createElement('span');  n.className = 'flow__num';  n.textContent = i + 1;
      const t = document.createElement('span');  t.className = 'flow__name'; t.textContent = s.step;
      const p = document.createElement('span');  p.className = 'flow__part'; p.textContent = s.part;
      b.append(n, t, p);
      const w = document.createElement('div');   w.className = 'flow__fold'; w.id = 'flowDesc' + i;
      const d = document.createElement('p');     d.className = 'flow__desc'; d.textContent = s.desc;
      w.appendChild(d);
      li.append(b, w);
      b.addEventListener('click', () => { stop(); light(i); });
      b.addEventListener('focus', () => { if (b.matches(':focus-visible')){ stop(); light(i); } });
      listEl.appendChild(li);
      return li;
    });
  }

  // `is-done` is every part the current has already been through; the trace
  // INTO the live part carries the moving pulse.
  function light(i){
    at = i;
    const mark = (n, node) => {
      node.classList.toggle('is-on', n === i);
      node.classList.toggle('is-done', n < i);
    };
    rows.forEach((r, n) => { mark(n, r); r.firstChild.setAttribute('aria-expanded', String(n === i)); });
    parts.forEach((p, n) => mark(n, p));
    traces.forEach(t => mark(+t.dataset.trace, t));
  }

  function stop(){ clearInterval(timer); timer = 0; if (root) root.classList.remove('is-auto'); }
  function play(){
    stop();
    if (calm) return;
    root.classList.add('is-auto');
    timer = setInterval(() => light((at + 1) % STEPS.length), BEAT);
  }

  // Lights the step itself rather than leaving it to the focus handler:
  // focus() on the element that already has it fires no event at all.
  function walk(dir){
    stop();
    light((at + dir + STEPS.length) % STEPS.length);
    rows[at].firstChild.focus();
  }

  /* ---- open / close ------------------------------------------- */

  // onFlowClose calls back into deselect(), which calls closeFlow() again, so
  // a flag breaks the loop.
  let closing = false;
  let closeTimer = 0;

  window.openFlow = function (){
    if (!root) boot();
    // Cancel a fade-out still in progress, or reopening inside it leaves
    // `closing` true and app.js hands the arrow keys back to the desk.
    clearTimeout(closeTimer);
    closing = false;
    if (root.contains(document.activeElement)) document.activeElement.blur();
    light(0);
    root.hidden = false;
    requestAnimationFrame(() => root.classList.add('is-open'));
    play();
  };

  window.closeFlow = function (){
    if (!root || root.hidden || closing) return;
    closing = true;
    stop();
    root.classList.remove('is-open');
    closeTimer = setTimeout(() => {
      if (!root.classList.contains('is-open')) root.hidden = true;
      closing = false;
    }, 320);
    if (typeof window.onFlowClose === 'function') window.onFlowClose();
  };

  window.isFlowOpen = () => !!root && !root.hidden && !closing;

  window.flowKey = function (e){
    if (!window.isFlowOpen()) return false;
    if (e.key === 'Escape')                              { closeFlow(); return true; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { walk(1);     return true; }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { walk(-1);    return true; }
    return true;                                   // swallow the rest while open
  };
})();
