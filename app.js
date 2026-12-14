/* Gloss Theory
   opener: the wordmark picks up a gloss left to right, then the oxblood screen lifts.
   hero: sticky for 1.6 screens while the photo widens to full screen and the statement arrives.
   finishes: pinned horizontal run of five house finishes. work: three-column wall with drift.
*/
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = hasGsap && !reduce;

  /* ---------------- content ---------------- */
  const FINISHES = [
    { img: 'f-oxblood', name: 'Oxblood Gloss', text: 'The house signature. Deep, almost-black red under a glass-thick top coat that looks wet for weeks.', shape: 'Short square or almond', time: 'About 2 hours', from: '$75' },
    { img: 'f-chrome', name: 'Liquid Chrome', text: 'Mirror chrome buffed in by hand, sealed so it keeps its shine. Silver, champagne or pearl.', shape: 'Long almond or stiletto', time: 'About 2½ hours', from: '$85' },
    { img: 'f-pearl', name: 'Pearl Shell', text: 'Soft milky base, sculpted shell ridges and a pearl at the cuticle. Delicate, with texture you can feel.', shape: 'Medium almond', time: 'About 3 hours', from: '$100' },
    { img: 'f-milk', name: 'Milk French', text: 'A sheer milky nude with a fine, crisp tip. The everyday set that goes with every ring you own.', shape: 'Any length', time: 'About 2 hours', from: '$87' },
    { img: 'v-rose', name: 'Glazed Rose', text: 'A dusty pink base under a pearl chrome glaze. It reads soft in the shade and catches silver in the sun.', shape: 'Short to medium', time: 'About 2 hours', from: '$85' }
  ];
  const MENUS = [
    { h: 'Gel-X', sub: 'Soft gel extensions, full set', rows: [['Short', '$65'], ['Medium', '$75'], ['Long', '$85'], ['XL and up', '$95+']] },
    { h: 'Sculpted acrylic', sub: 'Hand-sculpted, full set', rows: [['Short', '$75'], ['Medium', '$85'], ['Long', '$95'], ['XL and up', '$110+']] },
    { h: 'Finishes and extras', sub: 'Added to any set', rows: [['Structured gel, natural nails', '$55'], ['Chrome or cat-eye', '$10'], ['French, full set', '$12'], ['Hand-painted art', 'from $15'], ['Charms and gems', '$3 each'], ['Soak-off removal', '$15']] }
  ];
  const WORK = [
    ['w01', 'Oxblood almond'], ['w02', 'Silver chrome stiletto'], ['v-sheer', 'Sheer pink almond'], ['v-black', 'Black square gloss'],
    ['v-powder', 'Powder blue'], ['w04', 'Chrome almond'], ['v-french', 'French with gold'], ['v-pastel', 'Pastel swirls'],
    ['w09', 'Poppy gloss'], ['v-lilac', 'Lilac almond'], ['v-leaf', 'Leaf line art'], ['w14', 'Liquid chrome'],
    ['v-nude', 'Bare nude'], ['v-milk', 'Milk white'], ['v-onyx', 'Onyx'], ['w07', 'Chrome with rings'],
    ['v-butter', 'Butter chrome'], ['v-pinkring', 'Pink chrome'], ['v-bow', 'Bow line art'], ['w05', 'Wine red, medium']
  ];
  const STEPS = [
    { img: 'p-prep', h: 'Send your inspo', p: 'Fill out the request below and tell Remi what you have in mind. Screenshots and inspo links are perfect.' },
    { img: 'p-file', h: 'Get your quote', p: 'Remi replies within a day with an exact price and two or three times. A $25 deposit holds your spot and comes off your total.' },
    { img: 'p-brush', h: 'Your set', p: 'Come with bare nails or book a removal. Prep, shaping, build and finish happen in one long, unhurried block in a private suite.' },
    { img: 'p-gloves', h: 'Aftercare', p: 'You leave with a cuticle oil and a care card. Anything lifts or chips in the first five days, it is fixed free.' }
  ];
  const FAQ = [
    ['How does the deposit work?', 'A $25 deposit holds your appointment and comes off your total. It is refundable if you cancel or reschedule at least 48 hours ahead.'],
    ['What if I am running late?', 'There is a 15-minute grace period. After that, the set may need to be simplified to fit your time, or moved to another day.'],
    ['Do you do fixes?', 'Yes. If a nail lifts, cracks or chips in the first five days, message Remi and it is fixed free. After that, repairs are $5 a nail.'],
    ['I have a set from somewhere else. Can you fill it?', 'Remi only fills her own work. If you are coming from another tech, book a new set and add a soak-off removal.'],
    ['How do I pay?', 'Card, Apple Pay or cash. Tips are welcome but never expected.'],
    ['Can I bring a friend?', 'The suite is one chair, so appointments are just you. Back-to-back bookings for friends are easy to arrange.']
  ];

  /* ---------------- render ---------------- */
  $('#finTrack').innerHTML = FINISHES.map((f, i) => `
    <article class="fin">
      <figure><img src="images/${f.img}.jpg" alt="${esc(f.name)} nails" loading="lazy"></figure>
      <div>
        <p class="fin-num">No. ${String(i + 1).padStart(2, '0')} of ${String(FINISHES.length).padStart(2, '0')}</p>
        <h3>${esc(f.name)}</h3>
        <p>${esc(f.text)}</p>
        <dl><div><dt>Best on</dt><dd>${esc(f.shape)}</dd></div><div><dt>Time</dt><dd>${esc(f.time)}</dd></div><div><dt>From</dt><dd>${esc(f.from)}</dd></div></dl>
      </div>
    </article>`).join('');

  $('#prGrid').innerHTML = MENUS.map(m => `
    <div class="menu"><h3>${esc(m.h)}</h3><p class="sub">${esc(m.sub)}</p>
      <ul>${m.rows.map(([a, b]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('')}</ul></div>`).join('');

  const cols = [[], [], []];
  WORK.forEach((w, i) => cols[i % 3].push(w));
  $('#wall').innerHTML = cols.map(c => `<div class="col">${c.map(([img, cap]) =>
    `<figure class="tile"><img src="images/${img}.jpg" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`).join('');

  $('#pcMedia').innerHTML = STEPS.map((s, i) => `<img src="images/${s.img}.jpg" alt="" class="${i ? '' : 'on'}" loading="lazy">`).join('');
  $('#pcSteps').insertAdjacentHTML('beforeend', STEPS.map((s, i) => `
    <div class="step" data-i="${i}"><p class="step-n">Step ${i + 1}</p><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>
      <img class="step-img" src="images/${s.img}.jpg" alt="" loading="lazy"></div>`).join(''));

  $('#qa').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  /* ---------------- request form ---------------- */
  $('#bkForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName'), contact = $('#fContact');
    let ok = true;
    [name, contact].forEach(f => { const bad = !f.value.trim(); f.classList.toggle('bad', bad); f.setAttribute('aria-invalid', bad); if (bad) ok = false; });
    if (!ok) { (name.value.trim() ? contact : name).focus(); return; }
    const done = $('#bkDone');
    done.hidden = false;
    done.textContent = `Thanks, ${name.value.trim().split(' ')[0]}. Remi will reach out at ${contact.value.trim()} within a day with your quote and a few times. (This is a concept site, so nothing was actually sent.)`;
    done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  });

  /* ---------------- nav ---------------- */
  const nav = $('#nav'), heroWrap = $('#heroWrap');
  function navState() {
    let solid, dark = false;
    if (motion) {
      const r = heroWrap.getBoundingClientRect();
      const past = r.bottom < 80;
      const p = -r.top / Math.max(1, r.height - innerHeight);
      dark = !past && p > .5;
      solid = past || (!dark && p > .01);
    } else {
      solid = scrollY > 30;
    }
    nav.classList.toggle('solid', solid);
    nav.classList.toggle('onDark', dark);
  }
  addEventListener('scroll', navState, { passive: true });
  addEventListener('resize', navState);
  navState();

  /* ---------------- phone menu ---------------- */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    menu.hidden = false;
    menu.classList.toggle('on', open);
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('on')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 700) setMenu(false); });

  /* ---------------- process media swap ---------------- */
  const imgs = $$('#pcMedia img');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { const i = +en.target.dataset.i; imgs.forEach((im, k) => im.classList.toggle('on', k === i)); }
  }), { rootMargin: '-50% 0px -45% 0px' });
  $$('.step').forEach(s => io.observe(s));

  if (!motion) {
    document.documentElement.classList.add('no-motion');
    $('#opener').remove();
    navState();
    return;
  }

  /* ================= motion ================= */
  gsap.registerPlugin(ScrollTrigger);
  const win = $('#win'), heroImg = $('#win img'), heroIn = $('.hero-in'), st = $('#statement');

  // section headings rise once
  $$('section h2').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }) });

  /* ---------- opener ---------- */
  document.body.classList.add('lock');
  const lines = $$('.big .line > span');
  const after = ['.nav', '.lede', '.cta'];
  gsap.set(lines, { yPercent: 118 });
  gsap.set(after, { opacity: 0, y: 14 });
  gsap.set('#win img', { scale: 1.22 });
  gsap.set('#opLogo', { opacity: 0, y: 14 });
  const fonts = document.fonts ? document.fonts.load('italic 400 100px "Bodoni Moda"').catch(() => {}) : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 1600))]).then(() => {
    gsap.timeline({ onComplete: done })
      .to('#opLogo', { opacity: 1, y: 0, duration: .5, ease: 'power2.out' })
      .to('#opLogo', { backgroundPosition: '0% 0%', duration: 1.15, ease: 'power2.inOut' }, .25)
      .add('lift', '+=.15')
      .to('#opener', { yPercent: -100, duration: 1.05, ease: 'expo.inOut' }, 'lift')
      .to('#opLogo', { y: 120, duration: 1.05, ease: 'expo.inOut' }, 'lift')
      .to('#win img', { scale: 1, duration: 1.7, ease: 'expo.out' }, 'lift+=.35')
      .to(lines, { yPercent: 0, duration: 1.15, stagger: .1, ease: 'expo.out' }, 'lift+=.5')
      .to(after, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out' }, 'lift+=.75');
  });
  function done() {
    $('#opener').remove();
    document.body.classList.remove('lock');
    gsap.set(after, { clearProps: 'transform,opacity' });
    ScrollTrigger.refresh();
  }

  /* ---------- hero: the photo widens to full screen ---------- */
  const mm = gsap.matchMedia();
  const clamp = t => Math.max(0, Math.min(1, t));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const out = t => 1 - Math.pow(1 - t, 3);
  const heroCommon = p => {
    win.style.setProperty('--dim', (clamp((p - .42) / .3) * .56).toFixed(3));
    // the title clears first: it lifts away and fades before the photo reaches it
    const x = clamp(p / .15);
    heroIn.style.opacity = 1 - out(x);
    heroIn.style.transform = `translateY(${-out(x) * 7}vh)`;
    heroIn.style.visibility = p > .17 ? 'hidden' : '';
    const s = clamp((p - .6) / .22);
    st.style.opacity = s;
    st.style.transform = `translateY(${(1 - out(s)) * 46}px)`;
  };
  const cur = { p: 0 };
  const heroTrigger = (paint, measure) => {
    const trig = ScrollTrigger.create({
      trigger: heroWrap, start: 'top top', end: 'bottom bottom',
      onRefresh: self => { if (measure) measure(); cur.p = self.progress; paint(cur.p); navState(); },
      // glide toward the scroll position so the move feels weighted, not twitchy
      onUpdate: self => gsap.to(cur, { p: self.progress, duration: .55, ease: 'power3.out', overwrite: true, onUpdate: () => paint(cur.p) })
    });
    if (measure) measure();
    cur.p = trig.progress; paint(cur.p);
    return () => { gsap.killTweensOf(cur); trig.kill(); win.style.cssText = ''; heroIn.style.cssText = ''; st.style.cssText = ''; };
  };
  // desktop: the photo on the right widens leftward
  mm.add('(min-width: 701px)', () => heroTrigger(p => {
    const g = ease(clamp((p - .1) / .52));
    win.style.left = (54 * (1 - g)) + '%';
    win.style.top = `calc(var(--navh) * ${1 - g})`;
    heroCommon(p);
  }));
  // phone: the photo under the title rises to fill the screen
  mm.add('(max-width: 700px)', () => {
    let top0 = 0;
    return heroTrigger(p => {
      const g = ease(clamp((p - .1) / .52));
      win.style.top = (top0 * (1 - g)) + 'px';
      heroCommon(p);
    }, () => {
      win.style.top = '';
      top0 = Math.min(heroIn.offsetHeight + 24, $('#hero').clientHeight - 190);
      win.style.setProperty('--wt', top0 + 'px');
    });
  });

  /* ---------- finishes: pinned horizontal run ---------- */
  mm.add('(min-width: 1px)', () => {
    const track = $('#finTrack');
    const dist = () => track.scrollWidth - innerWidth;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#finishes', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true }
    });
    const pars = $$('.fin figure img').map(img => gsap.fromTo(img, { xPercent: -4 }, {
      xPercent: 4, ease: 'none',
      scrollTrigger: { trigger: img.closest('.fin'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true }
    }));
    return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); pars.forEach(p => p.kill()); gsap.set(track, { clearProps: 'x' }); };
  });

  /* ---------- reveals: things arrive in order as they enter ---------- */
  const reveal = (sel, o = {}) => {
    const els = $$(sel); if (!els.length) return;
    gsap.set(els, { opacity: 0, y: o.y ?? 36 });
    ScrollTrigger.batch(els, { start: o.start || 'top 92%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.05, stagger: .09, ease: 'power3.out', overwrite: true }) });
  };
  reveal('.ab-text > *');
  reveal('.menu', { y: 50 });
  reveal('.menu li', { y: 18, start: 'top 94%' });
  reveal('.tile', { y: 60, start: 'top 96%' });
  reveal('.step', { y: 40, start: 'top 88%' });
  reveal('.bk-text > *', { y: 28 });
  reveal('.qa details', { y: 22, start: 'top 94%' });
  reveal('.foot-cols > *', { y: 24 });
  $$('.tile img').forEach(im => gsap.fromTo(im, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'center center', scrub: true } }));
  const aboutFig = $('.ab-img');
  gsap.fromTo(aboutFig, { clipPath: 'inset(14% 14% 14% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: aboutFig, start: 'top 95%', end: 'top 35%', scrub: true } });
  const bkImg = $('.bk-img');
  if (bkImg) gsap.fromTo(bkImg, { clipPath: 'inset(0% 0% 0% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: bkImg, start: 'top 95%', end: 'top 40%', scrub: true } });

  /* ---------- drift ---------- */
  const driftCols = drift => $$('.col').forEach((c, i) => {
    if (drift[i] !== undefined) gsap.fromTo(c, { y: drift[i] * -.5 }, { y: drift[i] * -1.6, ease: 'none', scrollTrigger: { trigger: '#wall', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  mm.add('(min-width: 701px)', () => { driftCols([-40, 90, -10]); });
  mm.add('(max-width: 700px)', () => { driftCols([-24, 44]); });
  gsap.fromTo('.ab-img img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.foot-word', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.foot', start: 'top 80%', once: true } });
})();
