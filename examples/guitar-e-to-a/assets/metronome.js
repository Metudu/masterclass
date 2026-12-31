// Chord-change metronome. One bar of four beats per chord, about one minute per run.
// <div data-metronome data-chords="E A"> with radios name="round" value="strum,lift,slide,drop",
// radios name="bpm", <button data-go>, .beats, [data-now], [data-next], .status
(() => {
  for (const root of document.querySelectorAll('[data-metronome]')) {
    const chords = root.dataset.chords.split(' ');
    const $ = s => root.querySelector(s);
    const go = $('[data-go]'), status = $('.status'), cells = [...root.querySelectorAll('.beats li')];
    let ctx, timer, frame, queue = [], beat, at, step, total, words;
    const picked = n => $(`input[name="${n}"]:checked`).value;
    const label = () => { words = picked('round').split(','); cells.forEach((c, i) => { c.querySelector('b').textContent = words[i]; }); };
    const show = (now, next) => { $('[data-now]').textContent = now; $('[data-next]').textContent = next; };
    const stop = message => {
      clearInterval(timer); cancelAnimationFrame(frame); timer = null; queue = [];
      if (ctx) { ctx.close(); ctx = null; }
      cells.forEach(c => c.classList.remove('on'));
      go.textContent = 'Start one minute'; show(chords[0], chords[1]); status.textContent = message;
    };
    const click = (time, first) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = first ? 1320 : 880;
      g.gain.setValueAtTime(0.35, time); g.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
      o.connect(g).connect(ctx.destination); o.start(time); o.stop(time + 0.07);
    };
    const plan = () => {
      while (beat < total && at < ctx.currentTime + 0.15) { click(at, beat % 4 === 0); queue.push([at, beat]); at += step; beat++; }
    };
    const draw = () => {
      while (queue.length && queue[0][0] <= ctx.currentTime) {
        const b = queue.shift()[1], bar = Math.floor(b / 4) - 1;
        cells.forEach((c, i) => c.classList.toggle('on', i === b % 4));
        if (bar < 0) show(`Ready: ${4 - b % 4}`, chords[0]);
        else show(chords[bar % 2], bar * 4 + 8 >= total ? 'end' : chords[(bar + 1) % 2]);
      }
      if (beat >= total && ctx.currentTime >= at) return stop('Done. Was it clean and on time?');
      frame = requestAnimationFrame(draw);
    };
    go.addEventListener('click', () => {
      if (timer) return stop('Stopped.');
      const bpm = Number(picked('bpm'));
      label();
      ctx = new AudioContext(); ctx.resume();
      step = 60 / bpm; total = 4 + Math.ceil(bpm / 4) * 4; beat = 0; at = ctx.currentTime + 0.2;
      go.textContent = 'Stop'; status.textContent = 'Four clicks to get ready, then start on E.';
      timer = setInterval(plan, 25); draw();
    });
    root.addEventListener('change', () => { if (timer) stop('Stopped. Press start for the new setting.'); label(); });
    label(); show(chords[0], chords[1]);
  }
})();
