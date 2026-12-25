/* אגם של טעמים – סצנות הגלילה: הסיסמה נרקמת, התחרה נפתחת והמפית נגזרת תוך כדי */
(function () {
  'use strict';
  var W = window, D = document, X = W.__table, sew = D.querySelector('.sewbox'), ST = W.__stitch && sew ? W.__stitch(sew) : null, sp = 1;
  if (ST) { var ft = D.fonts && D.fonts.load ? D.fonts.load('700 40px "Bona Nova"', 'הטעם') : Promise.resolve(); ft.then(function () { ST.redraw(sp); }, function () { ST.redraw(sp); }); var rz = 0; W.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (sew.clientWidth !== ST.w) { ST.w = sew.clientWidth; ST.redraw(sp); } }, 150); }); ST.w = sew.clientWidth; }
  if (!W.gsap || !W.ScrollTrigger || !X) return;
  var $ = function (s, c) { return (c || D).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || D).querySelectorAll(s)); };
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  var ctx = null, lenis = null, tickL = null, bitsOn = false;

  /* מילים לאותיות, בלי לפגוע בקוראי מסך */
  $$('.b h2').forEach(function (h) {
    var t = h.textContent; h.setAttribute('aria-label', t);
    h.innerHTML = t.split(' ').map(function (w) { return '<span class="wd" aria-hidden="true">' + w.split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</span>'; }).join(' ');
  });

  function start() {
    if (ctx || X.still()) return;
    var ph = innerWidth <= 860;
    D.documentElement.classList.add('mo');
    if (W.Lenis && matchMedia('(pointer:fine)').matches) {
      lenis = new Lenis({ lerp: .11, smoothWheel: true }); lenis.on('scroll', ScrollTrigger.update);
      tickL = function (t) { lenis.raf(t * 1000); }; gsap.ticker.add(tickL); gsap.ticker.lagSmoothing(0);
    }
    ctx = gsap.context(function () {
      /* הסיסמה נרקמת באיקסים, תפר אחר תפר */
      if (ST) { var g = { p: .02 }; sp = .02; ST.redraw(sp); gsap.to(g, { p: 1, ease: 'none', onUpdate: function () { sp = g.p; ST.draw(sp); }, scrollTrigger: { trigger: '.sew', start: 'top top', end: function () { return '+=' + Math.min(innerHeight, 1600) * 1.7; }, pin: true, scrub: .25 } }); }

      /* 3. התמונה של אולי נגלית דרך תחרה, ואז המצלמה נכנסת פנימה */
      var fig = $('.oli figure'), fi = $('img', fig), m = { k: 0 };
      if (X.maskUrl) {
        var setM = function () { var w = fig.offsetWidth, h = fig.offsetHeight, a = Math.min(w, h) * .82, b = Math.hypot(w, h) * 2.35, v = a * Math.pow(b / a, m.k), on = m.k < .995; fig.style.webkitMaskImage = fig.style.maskImage = on ? 'url(' + X.maskUrl + ')' : 'none'; fig.style.webkitMaskSize = fig.style.maskSize = v + 'px ' + v + 'px'; };
        gsap.to(m, { k: 1, ease: 'power2.in', onUpdate: setM, scrollTrigger: { trigger: fig, start: 'top 72%', end: ph ? 'top 12%' : 'top -4%', scrub: true, onRefresh: setM } }); setM();
      }
      gsap.fromTo(fi, { scale: 1.45, rotation: -5 }, { scale: 1.02, rotation: 0, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom bottom', scrub: true } });
      gsap.from('.oli .t p', { x: ph ? 30 : 90, opacity: .25, stagger: .25, ease: 'power2.out', scrollTrigger: { trigger: '.oli .t p', start: 'top 95%', end: 'top 55%', scrub: .4 } });

      /* 4. גוזרים את המפית: שלושה שלבים, ועוגה שנוחתת בסוף */
      var pin = $('.howpin'), cv = $('#cut'), cake = $('.howcake'), li = $$('.steps li'), c = { v: .02 }, drawn = -1, rot = 0, now = -1, px = ph ? 620 : 960;
      var bcv = $('#bits'), bx = bcv.getContext('2d'), bits = []; bcv.width = bcv.height = px;
      var paint = function () {
        if (W.__film && W.__film.on()) { var pp = c.v; W.__film.how(pp); var j3 = pp < .4 ? 0 : pp < .84 ? 1 : 2; if (j3 !== now) { now = j3; li.forEach(function (l, j) { l.classList.toggle('on', j === j3); }); } return; }
        var v = Math.round(c.v * 250) / 250; if (v === drawn) return;
        if (v > drawn && drawn > 0) { var th = [[.1, .94], [.3, .84], [.55, .66], [.8, .52]], q; for (q = 3; q >= 0 && v < th[q][0]; q--) ; if (q >= 0 && v < th[q][0] + .2) { var a = (v - th[q][0]) / .2 * Math.PI * 2, r = th[q][1] * px / 2 * .8; for (var n = 0; n < 4 && bits.length < 130; n++) bits.push({ x: px / 2 + Math.sin(a) * r, y: px / 2 - Math.cos(a) * r, u: (Math.random() - .5) * 9, w: -3 - Math.random() * 6, s: 3 + Math.random() * 7, a: Math.random() * 6, l: 1 }); } }
        drawn = v; X.doily(cv, px, 88, v);
        var i = v < .4 ? 0 : v < .86 ? 1 : 2; if (i !== now) { now = i; li.forEach(function (l, j) { l.classList.toggle('on', j === i); }); }
      };
      gsap.ticker.add(bitF); bitsOn = bitF;
      function bitF(t, dt) { if (!bits.length) return; var k = Math.min(dt, 40) / 16.7; bx.clearRect(0, 0, px, px); bx.fillStyle = '#fff'; bits = bits.filter(function (b) { b.w += .42 * k; b.x += b.u * k; b.y += b.w * k; b.a += .12 * k; b.l -= .012 * k; if (b.l <= 0 || b.y > px) return false; bx.globalAlpha = Math.min(1, b.l * 2); bx.beginPath(); bx.ellipse(b.x, b.y, b.s, b.s * Math.abs(Math.cos(b.a)) + .6, b.a, 0, 7); bx.fill(); return true; }); if (!bits.length) bx.clearRect(0, 0, px, px); }
      gsap.timeline({ scrollTrigger: { trigger: pin, start: 'top top', end: function () { return '+=' + Math.min(innerHeight, 1600) * 2.4; }, pin: true, scrub: .25 } })
        .to(c, { v: 1, duration: 1, ease: 'none', onUpdate: paint }, 0)
        .fromTo(cv, { rotation: -70 }, { rotation: 50, duration: 1.2, ease: 'none' }, 0)
        .fromTo(cake, { yPercent: -190, rotation: -26, scale: 1.5, autoAlpha: 0 }, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: .16, ease: 'power2.in' }, .95)
        .to(cv, { scale: 1.05, duration: .03, yoyo: true, repeat: 1 }, 1.1).to({}, { duration: .12 });
      paint();

      /* 5. גלריה: כל תמונה נפתחת מכיוון אחר וזזה בתוך המסגרת */
      $$('.wall button').forEach(function (b, i) {
        gsap.from(b, { clipPath: ['inset(0 0 100% 0)', 'inset(0 100% 0 0)', 'inset(100% 0 0 0)', 'inset(0 0 0 100%)'][i % 4], ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 98%', end: 'top 58%', scrub: .3 } });
        gsap.fromTo($('img', b), { yPercent: -9, scale: 1.2 }, { yPercent: 9, scale: 1.2, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      /* 6. שאלות: תצלום מהסט נוטה לצד השאלות, והשורות נמתחות */
gsap.fromTo('.print', { rotation: -7, y: 90 }, { rotation: 2.5, y: -30, ease: 'none', scrollTrigger: { trigger: '.faq', start: 'top 85%', end: 'bottom 30%', scrub: .4 } });
      $$('.faq details').forEach(function (d, i) { gsap.from(d, { x: ph ? -40 : -120 - i * 22, ease: 'power2.out', scrollTrigger: { trigger: d, start: 'top 100%', end: 'top 66%', scrub: .4 } }); });

      /* 7. המפית האישית מתגלגלת פנימה והטופס עולה לפגוש אותה */
      gsap.from('.mine .rl', { x: ph ? 300 : innerWidth * .5, rotation: 420, ease: 'power2.out', scrollTrigger: { trigger: '.mine', start: 'top 105%', end: 'top 35%', scrub: .4 } });
      if (!ph) gsap.from('.form', { y: 150, rotation: -2, ease: 'power2.out', scrollTrigger: { trigger: '.order', start: 'top 70%', end: 'top 5%', scrub: .4 } });

      /* סוף: כל המאפים מתייצבים בשורה */
      gsap.from('.shelf img', { y: 260, rotation: function (i) { return i % 2 ? 70 : -70; }, stagger: .09, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.shelf', start: 'top 100%', end: 'bottom 88%', scrub: .5 } });
      gsap.from('.big', { yPercent: 60, ease: 'none', scrollTrigger: { trigger: '.big', start: 'top bottom', end: 'bottom 60%', scrub: true } });

      /* כותרות נבנות אות אחרי אות, ושולי התחרה נעים עם הגלילה */
      $$('.b h2').forEach(function (h) { if (h.closest('.howpin')) return; gsap.from($$('i', h), { yPercent: 115, rotation: 14, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 97%', end: 'top 58%', scrub: .3 } }); });
      $$('.lace').forEach(function (l, i) { gsap.fromTo(l, { x: 0 }, { x: i % 2 ? 144 : -144, ease: 'none', scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    });
    ScrollTrigger.refresh();
  }
  function stop() {
    if (!ctx) return; ctx.revert(); ctx = null; if (bitsOn) gsap.ticker.remove(bitsOn); bitsOn = false; if (lenis) { gsap.ticker.remove(tickL); lenis.destroy(); lenis = null; }
    D.documentElement.classList.remove('mo'); if (ST) { sp = 1; ST.redraw(1); } var f = $('.oli figure'); f.style.maskImage = f.style.webkitMaskImage = 'none'; fixed();
  }
  function fixed() { X.doily($('#cut'), 700, 88, 1); }
  fixed(); start();
  D.addEventListener('a11y-change', function () { if (X.still()) stop(); else start(); });
  D.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'), t = a && $(a.getAttribute('href')); if (!t || !ctx) return; e.preventDefault();
    var y = t.id === 'top' ? 0 : t.getBoundingClientRect().top + scrollY - (t.id === 'how' ? 0 : t.id === 'products' ? 0 : 66);
    if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else W.scrollTo({ top: y, behavior: 'smooth' });
    t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  });
  if (D.fonts) D.fonts.ready.then(function () { ScrollTrigger.refresh(); }); W.addEventListener('load', function () { ScrollTrigger.refresh(); });
  D.addEventListener('toggle', function (e) { if (e.target.tagName === 'DETAILS') ScrollTrigger.refresh(); }, true);
  if (lenis) $('.lb').setAttribute('data-lenis-prevent', ''); 
})();
