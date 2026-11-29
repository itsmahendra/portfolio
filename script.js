/* Mahendra Prajapati — portfolio interactions (vanilla JS, no dependencies) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const EMAIL = 'mahendra964947@gmail.com';

  /* ---------- Data ---------- */
  const PROJECTS = [
    { n: 'Raising Warriors Bhopal', u: 'https://raising-warriors-bhopal.vercel.app', c: 'Business & Services',
      d: 'A dynamic, responsive web platform built for Raising Warriors Bhopal to showcase their programs, events, and community initiatives with seamless navigation.',
      t: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'] },
    { n: 'ERN Elevators', u: 'https://ern-elevators-site.vercel.app', c: 'Business & Services',
      d: 'A modern corporate business website for an elevator solutions company, featuring service showcases, safety standards, and direct client inquiry flows.',
      t: ['HTML5', 'CSS3', 'JavaScript', 'Business Web'] },
    { n: 'Sahil Tours & Travels', u: 'https://sahil-tours-travels.vercel.app', c: 'Business & Services',
      d: 'A travel and tour booking showcase website designed for easy package browsing, destination highlights, and quick customer inquiries.',
      t: ['HTML', 'CSS', 'JavaScript', 'UI/UX'] },
    { n: 'JWave 16 Pro Edge', u: 'https://jwave-16-pro-edge.vercel.app', c: 'Landing Pages',
      d: 'A sleek, high-converting product landing page inspired by modern flagship smartphone launches, featuring smooth visuals and spec highlights.',
      t: ['HTML', 'CSS', 'JavaScript', 'Product UI'] },
    { n: 'Aksha Guniting', u: 'https://aksha-guniting.vercel.app/', c: 'Business & Services',
      d: 'A professional industrial and construction services website highlighting guniting/shotcrete expertise, project portfolio, and client contact channels.',
      t: ['HTML', 'CSS', 'JavaScript', 'Web Design'] }
  ];
  const SKILLS = [
    ['Frontend', ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js']],
    ['Backend', ['Node.js', 'Express.js']],
    ['Databases', ['MySQL', 'SQL', 'MongoDB']],
    ['Programming & Core', ['Java', 'C++', 'Python', 'OOPs']],
    ['Tools, Design & Deployment', ['Git', 'GitHub', 'Vercel', 'Figma', 'Canva', 'Claude Code']]
  ];
  const ROLES = ['Full Stack Developer', 'Responsive Web Builder', 'UI & Performance Focused', 'Freelance Website Developer'];

  /* ---------- Icons (inline SVG, injected into [data-i]) ---------- */
  const I = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-2.93 1.41-1.41m11.32-11.32 1.41-1.41M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    down: '<path d="M12 5v14m7-7-7 7-7-7"/>',
    up: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    ne: '<path d="M7 7h10v10M7 17 17 7"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'
  };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const icons = root => $$('[data-i]', root).forEach(e => { if (!e.querySelector('svg')) e.insertAdjacentHTML('afterbegin', ic(e.dataset.i)); });

  /* ---------- Theme toggle (persisted) ---------- */
  const root = document.documentElement, thBtn = $('#th');
  const paintTheme = () => { thBtn.innerHTML = ic(root.dataset.theme === 'dark' ? 'sun' : 'moon'); };
  icons();
  paintTheme();
  thBtn.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    paintTheme();
  };

  /* ---------- Mobile menu ---------- */
  const nav = $('#nav'), mb = $('#mb');
  mb.onclick = () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); };
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });

  /* ---------- Toast ---------- */
  const toast = m => {
    const t = $('#toast'); t.textContent = m; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---------- Render projects ---------- */
  /* Screenshot providers, tried in order: if one fails or is slow, the next one loads */
  const srcs = u => [
    `https://api.microlink.io/?url=${encodeURIComponent(u)}&screenshot=true&meta=false&embed=screenshot.url`,
    `https://image.thum.io/get/width/1280/crop/800/noanimate/${u}`,
    `https://s0.wp.com/mshots/v1/${encodeURIComponent(u)}?w=1280&h=800`
  ];
  const thumb = p => `<div class="th sk"><img alt="${p.n} homepage preview"><span class="fb">${p.n}</span></div>`;
  $('#pg').innerHTML = PROJECTS.map((p, i) => `
    <article class="card pc tl rv" data-c="${p.c}" style="--d:${i * 0.08}s">
      ${thumb(p)}
      <div class="pb">
        <h3>${p.n}</h3><p>${p.d}</p>
        <ul class="tags">${p.t.map(t => `<li>${t}</li>`).join('')}</ul>
        <div class="act">
          <a class="btn pri mag" href="${p.u}" target="_blank" rel="noopener">Live Demo <span class="au" data-i="ne"></span></a>
          <button class="btn" data-m="${i}">Quick Preview</button>
        </div>
      </div>
    </article>`).join('');

  /* Shimmer while loading; only show the title fallback after every provider has failed */
  const track = (th, u) => {
    const img = $('img', th), S = srcs(u);
    let k = 0, timer;
    const arm = () => { clearTimeout(timer); timer = setTimeout(next, 15000); };
    const next = () => {
      clearTimeout(timer);
      if (++k < S.length) { img.src = S[k]; arm(); }
      else { th.classList.remove('sk'); th.classList.add('off'); }
    };
    img.addEventListener('load', () => { clearTimeout(timer); th.classList.remove('sk', 'off'); th.classList.add('ld'); });
    img.addEventListener('error', next);
    img.src = S[0]; arm();
  };
  $$('#pg .th').forEach((th, i) => track(th, PROJECTS[i].u));

  /* Filter tabs */
  $$('.fl button').forEach(b => b.onclick = () => {
    $$('.fl button').forEach(x => x.classList.toggle('on', x === b));
    $$('.pc').forEach(c => {
      const show = b.dataset.f === 'all' || c.dataset.c === b.dataset.f;
      c.classList.toggle('out', !show);
      if (show && !reduce) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
    });
  });

  /* Quick-preview modal */
  const md = $('#md');
  $('#pg').addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (!b) return;
    const p = PROJECTS[b.dataset.m];
    md.innerHTML = `<button class="ib x" aria-label="Close preview" data-i="x"></button>${thumb(p)}
      <div class="pb"><div class="meta">${p.c}</div><h3>${p.n}</h3><p>${p.d}</p>
      <ul class="tags">${p.t.map(t => `<li>${t}</li>`).join('')}</ul>
      <a class="btn pri" href="${p.u}" target="_blank" rel="noopener">Live Demo <span class="au" data-i="ne"></span></a></div>`;
    icons(md); track($('.th', md), p.u); md.showModal();
  });
  md.addEventListener('click', e => { if (e.target === md || e.target.closest('.x')) md.close(); });

  /* ---------- Render skills (click to focus a category) ---------- */
  const sg = $('#sg');
  sg.innerHTML = SKILLS.map(([h, list], i) => `
    <article class="card sc2 tl rv" tabindex="0" style="--d:${i * 0.07}s" aria-pressed="false">
      <h3>${h}</h3><div class="chips">${list.map(s => `<span>${s}</span>`).join('')}</div>
    </article>`).join('');
  const focusCard = c => {
    const on = !c.classList.contains('act');
    $$('.sc2').forEach(x => { x.classList.remove('act'); x.setAttribute('aria-pressed', false); });
    sg.classList.toggle('f', on);
    if (on) { c.classList.add('act'); c.setAttribute('aria-pressed', true); }
  };
  sg.addEventListener('click', e => { const c = e.target.closest('.sc2'); if (c) focusCard(c); });
  sg.addEventListener('keydown', e => { const c = e.target.closest('.sc2'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); focusCard(c); } });

  icons();

  /* ---------- Hero typewriter ---------- */
  const tw = $('#tw');
  if (reduce) tw.textContent = ROLES[0];
  else {
    let i = 0, j = 0, del = false;
    const tick = () => {
      const w = ROLES[i]; tw.textContent = w.slice(0, j);
      if (!del && j === w.length) { del = true; return setTimeout(tick, 1600); }
      if (del && j === 0) { del = false; i = (i + 1) % ROLES.length; }
      j += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    };
    tick();
  }

  /* ---------- Scroll progress, glass navbar, back-to-top ---------- */
  const bar = $('#bar'), hd = $('header'), top = $('#top');
  let tk = 0;
  const onScroll = () => {
    tk = 0;
    const y = scrollY, h = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    hd.classList.toggle('sc', y > 30);
    top.classList.toggle('show', y > 600);
  };
  addEventListener('scroll', () => tk || (tk = requestAnimationFrame(onScroll)), { passive: true });
  onScroll();
  top.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

  /* ---------- Active nav link ---------- */
  const links = $$('nav a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  /* ---------- Reveal on scroll (once) ---------- */
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.rv').forEach(el => rv.observe(el));

  /* ---------- Spotlight, 3D tilt, magnetic buttons, cursor (desktop only) ---------- */
  if (fine && !reduce) {
    $$('.tl').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
        if (c.classList.contains('pc')) {
          c.style.setProperty('--ry', ((x / r.width - 0.5) * 8) + 'deg');
          c.style.setProperty('--rx', ((0.5 - y / r.height) * 8) + 'deg');
        }
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
    $$('.mag').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`;
      });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
    const gl = $('#gl'), rg = $('#rg');
    let mx = 0, my = 0, gx = 0, gy = 0, on = false;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      if (!on) { on = true; document.body.classList.add('cu'); gx = mx; gy = my; loop(); }
      rg.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    const loop = () => {
      gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
      gl.style.transform = `translate3d(${gx}px,${gy}px,0)`;
      requestAnimationFrame(loop);
    };
    document.addEventListener('pointerover', e => rg.classList.toggle('h', !!e.target.closest('a,button,.sc2')));
  }

  /* ---------- Copy to clipboard ---------- */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch { const a = document.createElement('textarea'); a.value = v; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    const em = $('em', b); em.textContent = 'Copied'; b.classList.add('ok');
    toast(`Copied ${v}`);
    setTimeout(() => { em.textContent = 'Copy'; b.classList.remove('ok'); }, 1800);
  });

  /* ---------- Contact form: validation, spinner, confirmation ---------- */
  const form = $('#cf'), sb = $('#sb');
  const rules = {
    n: v => v.trim().length >= 2,
    e: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    m: v => v.trim().length >= 10
  };
  const check = el => { const ok = rules[el.id](el.value); const f = el.closest('.fd'); f.classList.toggle('err', !ok); f.classList.toggle('ok', ok); return ok; };
  $$('#cf input, #cf textarea').forEach(el => {
    el.addEventListener('blur', () => check(el));
    el.addEventListener('input', () => { if (el.closest('.fd').classList.contains('err')) check(el); });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = $$('#cf input, #cf textarea');
    const bad = fields.filter(el => !check(el));
    if (bad.length) return bad[0].focus();
    sb.classList.add('load'); sb.disabled = true;
    const name = $('#n').value.trim(), mail = $('#e').value.trim(), msg = $('#m').value.trim();
    setTimeout(() => {
      sb.classList.remove('load'); sb.disabled = false;
      form.classList.add('sent');
      $('#dm').textContent = `Thanks, ${name}. Your email app is opening with your message addressed to Mahendra. Press send there to deliver it.`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(msg + '\n\nReply to: ' + mail)}`;
    }, 1100);
  });
  $('#again').onclick = () => {
    form.reset(); form.classList.remove('sent');
    $$('.fd').forEach(f => f.classList.remove('err', 'ok'));
  };
})();
