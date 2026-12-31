// Shared lesson behaviour. Everything stays in this browser until the learner copies it.
// <body data-lesson="course-0001">
// <section class="step" id="..."> with an <h2>   listed in the contents, gets an "unclear" button (not with data-plain)
// <textarea data-answer="id"> inside .q         saved while typing. Nothing on the page waits for an answer.
// <button type="button" class="term" data-term="wal">WAL</button>   shows the meaning from terms.js
// <dl data-terms>                               filled with every term, for the glossary page
// <fieldset class="choice" data-choice="id" data-correct="a">  quiz, answers shuffled (data-ordered keeps the order)
// <button data-copy> and <button data-finish>   each followed by <span class="status" role="status">
(() => {
  const T = window.MASTERCLASS_STRINGS;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked: the page still works */ } },
  };
  const lesson = document.body.dataset.lesson;
  const key = id => `${lesson}:${id}`;
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const text = el => el.textContent.trim().replace(/\s+/g, ' ');

  // Home page: add what this browser knows about finished lessons.
  $$('[data-lesson-ref]').forEach(el => {
    if (store.get(`${el.dataset.lessonRef}:finished`) === 'yes' && !el.closest('[data-done]')) el.append(` (${T.finishedHere})`);
  });

  // Terms: assets/terms.js holds each meaning once for the whole course.
  const terms = window.MASTERCLASS_TERMS || {};
  $$('dl[data-terms]').forEach(dl => Object.values(terms).sort((a, b) => a.name.localeCompare(b.name)).forEach(t => dl.append(make('dt', { textContent: t.name }), make('dd', { textContent: t.text }))));
  $$('[data-term]').forEach(button => {
    const term = terms[button.dataset.term];
    if (!term) { console.error(`terms.js has no "${button.dataset.term}"`); return; }
    const pop = make('span', { className: 'meaning', popover: 'auto' });
    pop.setAttribute('role', 'note');
    button.after(pop);
    button.popoverTargetElement = pop;
    pop.addEventListener('beforetoggle', e => { pop.textContent = e.newState === 'open' ? term.text : ''; });
    pop.addEventListener('toggle', e => {
      if (e.newState !== 'open') return;
      const at = button.getBoundingClientRect(), box = pop.getBoundingClientRect();
      const below = at.bottom + 8 + box.height < innerHeight;
      pop.style.top = `${below ? at.bottom + 8 : Math.max(8, at.top - box.height - 8)}px`;
      pop.style.left = `${Math.max(12, Math.min(at.left, document.documentElement.clientWidth - box.width - 12))}px`;
      addEventListener('scroll', () => pop.hidePopover(), { once: true, passive: true });
    });
  });
  if (!lesson) return;
  if ($$('[data-term]').length) document.querySelector('.lead').after(make('p', { className: 'small hint', textContent: T.termHint }));
  // Short values such as payments-2 stay on one line.
  $$('code').forEach(c => { if (!c.closest('pre') && c.textContent.length <= 24) c.classList.add('short'); });

  const steps = $$('.step[id]').filter(s => s.querySelector('h2'));

  const answers = $$('[data-answer]');
  answers.forEach(box => {
    box.value = store.get(key(box.dataset.answer)) || '';
    box.addEventListener('input', () => store.set(key(box.dataset.answer), box.value));
  });

  const choices = $$('[data-choice]');
  choices.forEach(row => {
    const why = row.querySelector('.why'), opts = row.querySelector('.opts');
    let picks = $$('[data-pick]', row);
    if (!('ordered' in row.dataset)) {
      for (let i = picks.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [picks[i], picks[j]] = [picks[j], picks[i]]; }
      opts.append(...picks);
    }
    why.hidden = true;
    why.setAttribute('tabindex', '-1');
    const again = make('button', { type: 'button', className: 'quiet again', textContent: T.again });
    const labels = picks.map(p => [...p.childNodes].map(n => n.cloneNode(true)));
    const first = key(row.dataset.choice), now = `${first}:now`; // the first pick is what gets copied; "now" is what's shown
    const show = pick => {
      const right = pick === row.dataset.correct;
      why.querySelector('.verdict')?.remove();
      why.prepend(make('b', { className: `verdict ${right ? 'ok' : 'no'}`, textContent: `${right ? T.right : T.wrong} ` }));
      why.hidden = false; again.hidden = false;
      picks.forEach(p => {
        const isRight = p.dataset.pick === row.dataset.correct, mine = p.dataset.pick === pick;
        p.disabled = true;
        p.classList.toggle('right', isRight);
        const marks = [mine && T.yours, isRight && T.correct].filter(Boolean).join(', ');
        if (marks) p.append(make('span', { className: 'mark', textContent: ` (${marks})` }));
      });
    };
    again.addEventListener('click', () => {
      store.set(now, ''); why.hidden = true; again.hidden = true;
      picks.forEach((p, i) => { p.disabled = false; p.classList.remove('right'); p.replaceChildren(...labels[i].map(n => n.cloneNode(true))); });
      picks[0].focus();
    });
    again.hidden = true;
    why.after(again);
    const saved = store.get(now) ?? store.get(first);
    if (saved) show(saved);
    picks.forEach(p => p.addEventListener('click', () => {
      if (!store.get(first)) store.set(first, p.dataset.pick);
      store.set(now, p.dataset.pick); show(p.dataset.pick); why.focus({ preventScroll: true });
    }));
  });

  steps.filter(s => !('plain' in s.dataset)).forEach(step => {
    const flag = key(`unclear:${step.id}`), noteKey = key(`unclear-note:${step.id}`);
    const note = make('textarea', { id: `note-${step.id}`, value: store.get(noteKey) || '' });
    const label = make('label', { htmlFor: note.id, textContent: T.unclearAsk });
    const extra = make('div', {}, label, note);
    const button = make('button', { type: 'button', className: 'quiet' });
    const head = step.querySelector('h2');
    head.id ||= `${step.id}-title`;
    button.setAttribute('aria-describedby', head.id);
    const draw = () => { const on = store.get(flag) === 'yes'; button.classList.toggle('on', on); button.textContent = on ? T.unclearOn : T.unclear; extra.hidden = !on; };
    button.addEventListener('click', () => { store.set(flag, store.get(flag) === 'yes' ? 'no' : 'yes'); draw(); if (!extra.hidden) note.focus(); });
    note.addEventListener('input', () => store.set(noteKey, note.value));
    step.append(make('div', { className: 'unclear' }, button, extra));
    draw();
  });

  // Bar at the top: where you are, how far, and the full list. Then resume.
  const list = make('ol'), links = new Map();
  steps.forEach(s => { const a = make('a', { href: `#${s.id}`, textContent: text(s.querySelector('h2')) }); links.set(s, a); list.append(make('li', {}, a)); });
  const main = document.querySelector('main');
  const here = make('span', { className: 'here', textContent: T.contents }), far = make('span', { className: 'far' });
  const box = make('details', {}, make('summary', {}, here, far), list);
  const track = make('div', { className: 'track' }, make('i'));
  const nav = make('nav', { className: 'contents' }, box, track);
  nav.setAttribute('aria-label', T.contents);
  document.querySelector('.page').before(nav);
  list.addEventListener('click', e => { if (e.target.closest('a')) box.open = false; });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) box.open = false; });
  nav.addEventListener('keydown', e => { if (e.key === 'Escape' && box.open) { box.open = false; box.firstChild.focus(); } });

  const last = steps.find(s => s.id === store.get(key('position')));
  if (last && last !== steps[0] && !location.hash) {
    main.querySelector('h1').after(make('p', { className: 'resume' }, `${T.resume} `, make('a', { href: `#${last.id}`, textContent: text(last.querySelector('h2')) })));
  }
  let queued = false;
  const locate = () => {
    queued = false;
    const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const now = bottom && scrollY > 0 ? steps.at(-1) : steps.findLast(s => s.getBoundingClientRect().top < innerHeight * .22);
    const n = now ? steps.indexOf(now) + 1 : 0;
    links.forEach((a, s) => { if (s === now) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    here.textContent = now ? text(now.querySelector('h2')) : T.contents;
    far.textContent = (n ? T.progress : T.steps).replace('{n}', n).replace('{total}', steps.length);
    track.firstChild.style.transform = `scaleX(${n / steps.length})`;
    if (now && scrollY > 200) store.set(key('position'), now.id);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(locate); } }, { passive: true });

  locate();

  const report = () => {
    const out = [document.title, `${T.finishedHead}: ${store.get(key('finished')) === 'yes' ? T.yes : T.no}`, '', `${T.answersHead}:`];
    answers.forEach(b => out.push('', `Q: ${text(b.closest('.q').querySelector('label'))}`, `A: ${b.value.trim() || T.blank}`));
    if (choices.length) out.push('', `${T.choicesHead}:`, ...choices.map(c => `- ${text(c.querySelector('.item'))} ${store.get(key(c.dataset.choice)) || T.blank} (${T.expected}: ${c.dataset.correct})`));
    const flagged = steps.filter(s => store.get(key(`unclear:${s.id}`)) === 'yes');
    out.push('', `${T.unclearHead}: ${flagged.length ? '' : T.none}`, ...flagged.map(s => `- ${text(s.querySelector('h2'))}${store.get(key(`unclear-note:${s.id}`)) ? `: ${store.get(key(`unclear-note:${s.id}`))}` : ''}`));
    return out.join('\n');
  };
  $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const status = button.nextElementSibling, value = report();
    try { await navigator.clipboard.writeText(value); status.textContent = T.copied; }
    catch {
      status.textContent = T.copyFailed;
      let out = document.getElementById('copy-out');
      if (!out) { out = make('textarea', { id: 'copy-out', readOnly: true }); out.setAttribute('aria-label', T.answersHead); status.after(out); }
      out.value = value; out.focus(); out.select();
    }
  }));
  $$('[data-finish]').forEach(button => {
    const done = () => { button.disabled = true; button.nextElementSibling.textContent = T.finished; };
    if (store.get(key('finished')) === 'yes') done();
    button.addEventListener('click', () => { store.set(key('finished'), 'yes'); done(); });
  });
})();

// Wide code and tables scroll sideways: let the keyboard reach them, but only while they need it.
(() => {
  const mark = () => document.querySelectorAll('pre, .scroll').forEach(el => {
    if (el.scrollWidth > el.clientWidth + 1) el.tabIndex = 0; else el.removeAttribute('tabindex');
  });
  mark(); addEventListener('resize', mark); document.addEventListener('click', () => setTimeout(mark));
})();

// Printing opens everything that's folded away, and closes it again afterwards.
(() => {
  let opened = [];
  addEventListener('beforeprint', () => { opened = [...document.querySelectorAll('main details:not([open])')]; opened.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { opened.forEach(d => { d.open = false; }); });
})();
