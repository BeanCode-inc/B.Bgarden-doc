(() => {
  // キャンペーン欄
  const c = CAMPAIGN, box = document.getElementById('camp');
  const live = c.show && (!c.until || new Date() <= new Date(c.until + 'T23:59:59+09:00'));
  if (live) {
    [['p', c.label], ['p', c.title, 'm'], ['p', c.detail], ['p', c.note]].forEach(([t, v, k]) => {
      if (!v) return;
      const e = document.createElement(t); e.textContent = v; if (k) e.className = k;
      e.style.fontWeight = 700; if (!k) e.style.fontSize = 'inherit'; box.append(e);
    });
    box.hidden = false;
  } else box.remove();

  const S = [...document.querySelectorAll('.s')], bar = document.getElementById('bar'), no = document.getElementById('no');
  S.forEach((s, i) => { const p = document.createElement('span'); p.className = 'pg'; p.textContent = i + 1; s.append(p); });
  const scroll = matchMedia('(max-width:900px) and (orientation:portrait)');
  let n = 0;
  const show = () => { no.textContent = `${n + 1} / ${S.length}`; bar.style.width = (n + 1) / S.length * 100 + '%'; };
  const go = (i, push = true) => {
    n = Math.max(0, Math.min(S.length - 1, i));
    if (scroll.matches) S[n].scrollIntoView({ behavior: 'smooth' });
    else S.forEach((s, k) => s.classList.toggle('on', k === n));
    if (push) history.replaceState(null, '', '#p' + (n + 1));
    show();
  };
  const fit = () => document.documentElement.style.setProperty('--sc', Math.min(innerWidth / 1920, innerHeight / 1080));
  const fromHash = () => { const m = location.hash.match(/^#p(\d+)$/); return m ? m[1] - 1 : 0; };
  // 縦に読む画面では、見えたページから動かす
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!scroll.matches || !e.isIntersecting) return;
    e.target.classList.add('on'); n = S.indexOf(e.target); show();
  }), { rootMargin: '-25% 0px -35% 0px' });
  S.forEach(s => io.observe(s));
  addEventListener('resize', fit);
  scroll.addEventListener('change', () => go(n));
  addEventListener('hashchange', () => go(fromHash(), false));
  document.getElementById('pv').onclick = () => go(n - 1);
  document.getElementById('nx').onclick = () => go(n + 1);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || scroll.matches) return;
    if (e.key === ' ' && e.target.closest('a,button')) return;
    const d = { ArrowRight: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); go(n + d); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(S.length - 1);
  });
  let x = null, y = null;
  addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    if (scroll.matches || x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(n + (dx < 0 ? 1 : -1));
    x = null;
  });
  fit();
  if (scroll.matches) { show(); if (location.hash) go(fromHash()); } else go(fromHash(), !!location.hash);
})();
