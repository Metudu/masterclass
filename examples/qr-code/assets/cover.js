// Put stickers on a real QR code and see how many groups of eight squares are read wrongly.
// <div data-cover> with an empty <svg>, radios named "size", [data-count], [data-verdict], [data-undo], [data-clear].
// QR_CODE.rows: 1 = dark. QR_CODE.groups: number of the group, or -1. QR_CODE.keep: x = squares that must stay free.
(() => {
  const NS = 'http://www.w3.org/2000/svg', { rows, groups, keep, limit, total } = window.QR_CODE;
  const n = rows.length, unit = 10, quiet = 40;
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const path = cells => cells.map(([y, x]) => `M${quiet + x * unit} ${quiet + y * unit}h${unit}v${unit}h-${unit}z`).join('');
  const all = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) all.push([y, x]);

  for (const root of document.querySelectorAll('[data-cover]')) {
    const svg = root.querySelector('svg'), count = root.querySelector('[data-count]'), verdict = root.querySelector('[data-verdict]');
    const side = n * unit + 2 * quiet;
    svg.setAttribute('viewBox', `0 0 ${side} ${side}`);
    const spoiled = el('path', { class: 'spoiled' }), stuck = el('g', {}), aim = el('rect', { class: 'aim', visibility: 'hidden' });
    svg.append(el('rect', { class: 'qr-paper', width: side, height: side }), el('path', { class: 'qr-ink', d: path(all.filter(([y, x]) => rows[y][x] === '1')) }), stuck, spoiled, aim);
    let stickers = [], at = [12, 12];
    const size = () => +root.querySelector('input[name=size]:checked').value;
    const place = ([y, x]) => { const s = size(), fit = v => Math.max(0, Math.min(n - s, v - (s >> 1))); return { y: fit(y), x: fit(x), s }; };
    const inside = (s, y, x) => y >= s.y && y < s.y + s.s && x >= s.x && x < s.x + s.s;
    const box = s => ({ x: quiet + s.x * unit, y: quiet + s.y * unit, width: s.s * unit, height: s.s * unit });

    const draw = message => {
      stuck.replaceChildren(...stickers.map(s => el('rect', { class: 'sticker', ...box(s) })));
      // A white sticker only changes the squares that were dark.
      const wrong = new Set(all.filter(([y, x]) => rows[y][x] === '1' && groups[y][x] >= 0 && stickers.some(s => inside(s, y, x))).map(([y, x]) => groups[y][x]));
      spoiled.setAttribute('d', path(all.filter(([y, x]) => wrong.has(groups[y][x]))));
      count.textContent = `Wrong groups: ${wrong.size} of ${total}. Limit: ${limit}.`;
      verdict.textContent = message || (!stickers.length ? 'Nothing is covered. The code scans.'
        : wrong.size <= limit ? 'Within the limit. The phone works out the wrong groups and gets the whole link.'
          : 'Over the limit. Don\'t count on this code: the phone will almost always give up.');
    };
    const aimAt = () => { for (const [k, v] of Object.entries(box(place(at)))) aim.setAttribute(k, v); };
    const stick = () => {
      const s = place(at);
      if (all.some(([y, x]) => keep[y][x] === 'x' && inside(s, y, x))) { draw('Here you can only cover the part between the three big corner squares.'); return; }
      stickers.push(s); draw();
    };
    svg.addEventListener('click', e => {
      const r = svg.getBoundingClientRect(), to = (v, start, length) => Math.max(0, Math.min(n - 1, Math.floor(((v - start) / length * side - quiet) / unit)));
      at = [to(e.clientY, r.top, r.height), to(e.clientX, r.left, r.width)]; aimAt(); stick();
    });
    svg.addEventListener('keydown', e => {
      const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (move) { at = at.map((v, i) => Math.max(0, Math.min(n - 1, v + move[i]))); aimAt(); }
      else if (e.key === 'Enter' || e.key === ' ') stick(); else return;
      e.preventDefault();
    });
    svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) { aimAt(); aim.setAttribute('visibility', 'visible'); } });
    svg.addEventListener('blur', () => aim.setAttribute('visibility', 'hidden'));
    root.addEventListener('change', aimAt);
    root.querySelector('[data-undo]').addEventListener('click', () => { stickers.pop(); draw(); });
    root.querySelector('[data-clear]').addEventListener('click', () => { stickers = []; draw(); });
    draw();
  }
})();
