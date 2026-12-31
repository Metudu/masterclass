// Step-by-step pictures. On a wide screen every stage's text is visible beside the picture, and the picture
// follows the paragraph being read. On a narrow or very low screen one stage shows at a time.
// <figure class="player" data-player aria-label="What this shows">
//   <div class="stage"><svg ...> <g data-part="wal">...</g> <text data-value="rev">0</text> </svg></div>
//   <ol class="frames">
//     <li data-on="client wal" data-hot="wal" data-lost="mem" data-set="rev=7; state=saved">Text</li>
//   <div class="after">Paragraphs that follow the last stage while the picture is still in view</div>
// data-on    parts visible in this stage. Parts no stage lists in data-on are always visible.
// data-hot   parts this stage talks about.   data-lost  parts that are gone or failed.
// data-set   text of [data-value] elements. Without it, the text in the drawing is used.
// Without JavaScript and in print, every part and every text is shown.
(() => {
  const T = window.MASTERCLASS_STRINGS;
  const words = v => (v || '').split(/\s+/).filter(Boolean);
  const roomy = matchMedia('(min-width: 60rem) and (min-height: 32rem)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const line = () => innerHeight * .34; // the paragraph crossing this height is the one being read

  for (const root of document.querySelectorAll('[data-player]')) {
    const stage = root.querySelector('.stage'), list = root.querySelector('.frames');
    const frames = [...list.children];
    const parts = [...root.querySelectorAll('[data-part]')];
    const values = [...root.querySelectorAll('[data-value]')].map(el => ({ el, start: el.textContent }));
    frames.forEach(f => { const body = document.createElement('div'); body.append(...f.childNodes); f.append(body); });
    const known = new Set(parts.map(p => p.dataset.part));
    const staged = new Set(frames.flatMap(f => words(f.dataset.on)));
    for (const f of frames) for (const w of [...words(f.dataset.on), ...words(f.dataset.hot), ...words(f.dataset.lost)])
      if (!known.has(w)) console.error(`player: no part called "${w}"`, f);

    const back = Object.assign(document.createElement('button'), { type: 'button', className: 'quiet', textContent: T.previous });
    const next = Object.assign(document.createElement('button'), { type: 'button', textContent: T.next });
    const count = Object.assign(document.createElement('span'), { className: 'count' });
    const bar = Object.assign(document.createElement('div'), { className: 'controls' });
    const pane = Object.assign(document.createElement('div'), { className: 'pane' });
    bar.append(back, next, count);
    stage.before(pane);
    pane.append(stage, bar);
    list.before(Object.assign(document.createElement('p'), { className: 'hint', textContent: T.follows }));
    root.classList.add('ready');

    let at = 0, beside = false, jumping = 0;
    const draw = () => {
      const f = frames[at], on = words(f.dataset.on), hot = words(f.dataset.hot), lost = words(f.dataset.lost);
      parts.forEach(p => {
        const n = p.dataset.part;
        p.classList.toggle('off', staged.has(n) && !on.includes(n));
        p.classList.toggle('hot', hot.includes(n));
        p.classList.toggle('lost', lost.includes(n));
      });
      const set = new Map((f.dataset.set || '').split(';').map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf('='); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }));
      values.forEach(({ el, start }) => { el.textContent = set.has(el.dataset.value) ? set.get(el.dataset.value) : start; });
      frames.forEach((x, i) => {
        x.hidden = !beside && i !== at;
        if (beside && i === at) x.setAttribute('aria-current', 'step'); else x.removeAttribute('aria-current');
      });
      count.textContent = T.stage.replace('{n}', at + 1).replace('{total}', frames.length);
      back.disabled = at === 0; next.disabled = at === frames.length - 1;
    };
    const follow = () => {
      if (!beside || jumping) return;
      const y = line(), now = Math.max(0, frames.findLastIndex(f => f.getBoundingClientRect().top <= y));
      if (now !== at) { at = now; draw(); }
    };
    const go = d => {
      const to = Math.min(frames.length - 1, Math.max(0, at + d));
      if (to === at) return;
      const inBar = bar.contains(document.activeElement);
      at = to; draw();
      if (inBar) { if (next.disabled) back.focus({ preventScroll: true }); else if (back.disabled) next.focus({ preventScroll: true }); }
      if (!beside) return;
      clearTimeout(jumping);
      jumping = setTimeout(() => { jumping = 0; }, calm.matches ? 80 : 900);
      scrollBy({ top: frames[at].getBoundingClientRect().top - line() + 12, behavior: calm.matches ? 'instant' : 'smooth' });
    };
    const arrange = () => {
      beside = roomy.matches;
      root.classList.toggle('beside', beside);
      if (beside) list.removeAttribute('aria-live'); else list.setAttribute('aria-live', 'polite');
      draw(); follow();
    };
    back.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    bar.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } });
    let queued = false;
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; follow(); }); } }, { passive: true });
    roomy.addEventListener('change', arrange);
    addEventListener('beforeprint', () => { frames.forEach(x => { x.hidden = false; }); parts.forEach(p => p.classList.remove('off')); });
    addEventListener('afterprint', draw);
    arrange();
  }
})();
