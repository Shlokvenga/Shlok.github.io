// Project pages: reading-progress bar, the animated how-it-works flow, and scroll-in motion.
// Everything is visible without this script; motion is skipped for people who ask for reduced motion.
(() => {
  const d = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reading progress, in the project's colour
  const bar = d.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  d.body.appendChild(bar);
  const progress = () => {
    const h = d.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
  };
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();

  // How it works: a packet travels the rail from step to step, lighting each one
  d.querySelectorAll('.flow').forEach(flow => {
    const ol = flow.querySelector('.flow-steps');
    const nodes = [...ol.querySelectorAll('.flow-node')];
    if (nodes.length < 2) return;
    const rail = d.createElement('span');
    rail.className = 'flow-rail';
    rail.setAttribute('aria-hidden', 'true');
    rail.innerHTML = '<i></i>';
    const packet = d.createElement('span');
    packet.className = 'flow-packet';
    packet.setAttribute('aria-hidden', 'true');
    ol.append(rail, packet);
    const fill = rail.firstChild;

    let pts = [], vertical = false, i = 0, timer = 0, running = false;
    const layout = () => {
      const o = ol.getBoundingClientRect();
      pts = nodes.map(n => {
        const r = n.querySelector('.flow-dot').getBoundingClientRect();
        return { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 };
      });
      const a = pts[0], b = pts[pts.length - 1];
      vertical = b.y - a.y > 4;
      flow.classList.toggle('is-vertical', vertical);
      Object.assign(rail.style, vertical
        ? { left: `${a.x - 1}px`, top: `${a.y}px`, width: '2px', height: `${b.y - a.y}px` }
        : { left: `${a.x}px`, top: `${a.y - 1}px`, width: `${b.x - a.x}px`, height: '2px' });
      show(i, false);
    };
    const show = (k, animate = true) => {
      i = k;
      packet.style.transition = animate ? '' : 'none';
      fill.style.transition = animate ? '' : 'none';
      nodes.forEach((n, j) => { n.classList.toggle('on', j <= k); n.classList.toggle('cur', j === k); });
      const p = pts[k];
      if (p) packet.style.transform = `translate(${p.x}px, ${p.y}px)`;
      const t = k / (nodes.length - 1);
      fill.style.transform = vertical ? `scaleY(${t})` : `scaleX(${t})`;
    };
    const tick = () => {
      if (i < nodes.length - 1) { show(i + 1); timer = setTimeout(tick, 1300); }
      else {
        timer = setTimeout(() => {
          flow.classList.add('resetting');
          setTimeout(() => { show(0, false); flow.classList.remove('resetting'); timer = setTimeout(tick, 900); }, 450);
        }, 2200);
      }
    };
    layout();
    addEventListener('resize', layout);
    if (reduce) { flow.classList.add('static'); show(nodes.length - 1, false); return; }
    show(0, false);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; timer = setTimeout(tick, 700); }
      else if (!e.isIntersecting && running) { running = false; clearTimeout(timer); }
    }, { threshold: 0.35 }).observe(flow);
  });

  if (reduce) return;
  d.documentElement.classList.add('anim');

  // Banner: the image settles in and the title rises word by word
  const art = d.querySelector('.art');
  const h1 = art && art.querySelector('h1');
  if (h1) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute('aria-label', h1.textContent.trim());
    h1.innerHTML = words.map((w, k) => `<span class="w" aria-hidden="true"><span style="--d:${0.15 + k * 0.08}s">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join(' ');
  }
  if (art) requestAnimationFrame(() => requestAnimationFrame(() => art.classList.add('in')));

  // Count the facts up from zero when they come into view (single numbers only)
  const countUp = b => {
    const m = b.textContent.match(/^([^\d]*?)(\d+(?:\.\d+)?)([^\d]*)$/);
    if (!m || +m[2] === 0) return;
    const [, pre, num, post] = m, end = +num, dec = (num.split('.')[1] || '').length;
    const t0 = performance.now(), dur = 1100;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
      b.textContent = pre + (end * e).toFixed(dec) + post;
      if (t < 1) requestAnimationFrame(step);
    };
    b.textContent = pre + (0).toFixed(dec) + post;
    requestAnimationFrame(step);
  };

  // Scroll-in reveals, staggered among siblings
  const groups = [
    ['.meta dl > div', 0.06], ['.lead', 0], ['.facts li', 0.08], ['.section', 0], ['.section ol li', 0.07],
    ['.gallery figure', 0], ['.flow', 0], ['.more > a', 0.1],
  ];
  // Anything that has reached the lower part of the screen, or been scrolled past, is revealed,
  // so jumping straight to the bottom never leaves hidden content behind.
  let pending = [];
  const reveal = () => {
    const line = innerHeight * 0.92;
    pending = pending.filter(el => {
      if (el.getBoundingClientRect().top > line) return true;
      el.classList.add('in');
      if (el.matches('.facts li')) countUp(el.querySelector('b'));
      return false;
    });
    if (!pending.length) { removeEventListener('scroll', reveal); removeEventListener('resize', reveal); }
  };
  for (const [sel, gap] of groups) {
    d.querySelectorAll(sel).forEach(el => {
      const k = [...el.parentElement.children].filter(c => c.matches(sel)).indexOf(el);
      el.classList.add('rv');
      el.style.setProperty('--d', `${Math.min(k, 8) * gap}s`);
      pending.push(el);
    });
  }
  addEventListener('scroll', reveal, { passive: true });
  addEventListener('resize', reveal);
  requestAnimationFrame(reveal);
  setTimeout(reveal, 300);
})();
