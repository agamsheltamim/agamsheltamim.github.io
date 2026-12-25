/* אגם של טעמים – השולחן: מפית תחרה שמסתובבת, וכל מאפה מחליף את המפה */
(function () {
  'use strict';
  var D = document, R = D.documentElement, W = window, PI2 = Math.PI * 2;
  var $ = function (s, c) { return (c || D).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || D).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var still = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches || R.classList.contains('a11y-nomotion'); };
  var WA = 'https://wa.me/972502282850?text=';
  var P = [
    { n: 'עוגת גבינה', o: 'עוגת גבינה', t: 'עוגת גבינה פירורים עם שכבה נדיבה של תותים ופירות יער. קרירה ואוורירית.', i: 'cheese', w: 'a', a: 1100 / 742, c: '#2256C7', f: '#fff', s: 1.06 },
    { n: 'בבקה', o: 'עוגת שמרים / בבקה', t: 'בבקה שוקולד קלועה, עוגת פרג ועוד עוגות שמרים רכות, ישר מהתנור.', i: 'babka', w: 'b', a: 811 / 971, c: '#BFD97F', f: '#2B120C', s: 1.1 },
    { n: 'טירמיסו', o: 'טירמיסו', t: 'שכבות קרם וביסקוויטים עם הרבה קקאו מלמעלה. מגיע בקופסה, מוכן להגשה.', i: 'tira', w: 'c', a: 1100 / 769, c: '#A5133B', f: '#fff', s: 1.06 },
    { n: 'פריז־ברסט', o: 'פריז-ברסט / פחזניות', t: 'טבעת פחזנית במילוי קרם, בציפוי שוקולד מבריק או עם שקדים ואבקת סוכר.', i: 'paris', w: 'd', a: 1100 / 780, c: '#FACB3E', f: '#2B120C', s: 1 },
    { n: 'קרם ושוקולד', o: 'עוגת קרם ושוקולד', t: 'בסיס שוקולד עסיסי, שכבת קרם גבוהה ותלתלי שוקולד מלמעלה.', i: 'slice', w: 'e', a: 993 / 1100, c: '#F6AFC3', f: '#2B120C', s: .98 },
    { n: 'מגולגלות', o: 'מגולגלות / עוגיות', t: 'מגולגלות במילוי שוקולד-אגוזים, ליד הקפה או לאירוח.', i: 'rolled', w: 'f', a: 1100 / 817, c: '#0C685A', f: '#fff', s: 1 },
    { n: 'מארז מתנה', o: 'מארז או סלסלת מתנה', t: 'קופסאות עם סרט וסלסלות מלאות, לחג, ליולדת או סתם כדי לומר תודה.', i: 'gift', w: 'g', a: 1, c: '#F26B45', f: '#2B120C', s: 1 }
  ], N = P.length;
  var order = function (o) { return WA + encodeURIComponent('היי, אשמח להזמין מאגם של טעמים: ' + o); };

  var doily = W.__doily;
  var mk = function () { return D.createElement('canvas'); };

  /* שולי תחרה בין המפות */
  (function () {
    var c = mk(), w = 72, k = 2; c.width = w * k; c.height = 64 * k; var x = c.getContext('2d'); x.scale(k, k);
    x.fillRect(0, 0, w, 32); x.beginPath(); x.arc(w / 2, 28, 35, 0, Math.PI); x.fill(); x.globalCompositeOperation = 'destination-out'; x.beginPath();
    var d = function (a, b, r) { x.moveTo(a + r, b); x.arc(a, b, r, 0, PI2); };
    d(w / 2, 33, 7.5); for (var q = -3; q <= 3; q++) d(w / 2 + Math.sin(q * .5) * 26, 28 + Math.cos(q * .5) * 26, 3.2);
    d(0, 17, 6); d(w, 17, 6); for (q = 0; q < 6; q++) d(q * 12 + 6, 5, 1.8); d(w / 2, 17, 3.4); x.fill();
    R.style.setProperty('--edge', 'url(' + c.toDataURL() + ')');
  })();

  var API = W.__table = { doily: doily, still: still };
  try { var mc = doily(mk(), 760, 23); mc.toBlob(function (b) { API.maskUrl = URL.createObjectURL(b); }); API.maskUrl = mc.toDataURL(); } catch (e) {}

  /* ---------- ההזמנה: כל מאפה שמוסיפים נוחת על המפית האישית ---------- */
  var mine = $('#mine'), nm = $('#f-name'), cap = $('#mineN'), plate = $('#plate'), KEY = 'agam-order', mt = 0;
  var hash = function (s) { var h = 7; for (var i = 0; i < s.length; i++) h = Math.imul(h, 31) + s.charCodeAt(i) | 0; return h; };
  var Q = P.map(function () { return 0; }), hdN = $('#hdN'), oLive = $('#oLive'), pieces = [];
  try { var sv = JSON.parse(sessionStorage.getItem(KEY) || '[]'); Q = Q.map(function (_, i) { return clamp(+sv[i] || 0, 0, 20); }); } catch (e) {}
  doily(mine, 940, 5);
  var caption = function () { var v = nm.value.trim(), n = total(); cap.textContent = v ? 'בשביל ' + v.split(/\s+/)[0].slice(0, 12) : n ? 'על שם מי?' : 'כתבו שם וניגזר לכם מפית'; };
  var total = function () { return Q.reduce(function (a, b) { return a + b; }, 0); };
  nm.addEventListener('input', function () { clearTimeout(mt); mt = setTimeout(function () { var v = nm.value.trim(); caption(); tell(); doily(mine, 940, v ? hash(v) : 5); if (!still()) mine.animate([{ transform: 'rotate(-24deg) scale(.94)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }); }, 160); });
  /* מספרים גם לשולחן התלת-ממדי מה הוזמן ועל שם מי */
  function tell() { var v = nm.value.trim(); W.__order = { q: Q.slice(), name: v.split(/\s+/)[0] || '', seed: v ? Math.abs(hash(v)) % 9999 : 5 }; D.dispatchEvent(new CustomEvent('agam-order')); }
  function lay(drop) {
    var want = [], n = 0; Q.forEach(function (q, i) { for (var k = 0; k < q && n < 12; k++, n++) want.push(i + '#' + k); });
    pieces = pieces.filter(function (p) { if (want.indexOf(p.k) > -1) return true; var e = p.e; if (still()) e.remove(); else e.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.4)' }], { duration: 220 }).onfinish = function () { e.remove(); }; return false; });
    want.forEach(function (k) {
      if (pieces.some(function (p) { return p.k === k; })) return;
      var p = P[+k.split('#')[0]], e = new Image(); e.src = 'assets/cut/s/' + p.i + '.webp'; e.alt = ''; plate.appendChild(e); pieces.push({ k: k, e: e, a: p.a });
      if (drop && !still()) e.animate([{ opacity: 0, transform: 'translate(-50%,-170%) scale(1.5) rotate(-24deg)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .72 }, { transform: 'translate(-50%,-50%) scale(1.09,.92)', offset: .84 }, { transform: 'translate(-50%,-50%)' }], { duration: 560, easing: 'cubic-bezier(.4,0,.6,1)' });
    });
    pieces.sort(function (a, b) { return want.indexOf(a.k) - want.indexOf(b.k); });
    var c = pieces.length, w = c < 4 ? 35 : c < 6 ? 30 : c < 9 ? 25 : 20;
    pieces.forEach(function (p, i) { var a = PI2 / c * i - Math.PI / 2 + (c === 2 ? Math.PI / 2 : 0); p.e.style.left = 50 + Math.cos(a) * 33 + '%'; p.e.style.top = 50 + Math.sin(a) * 33 + '%'; p.e.style.width = w * Math.sqrt(p.a) * .92 + '%'; p.e.style.zIndex = Math.round(50 + Math.sin(a) * 33); });
    mine.parentNode.parentNode.classList.toggle('full', c > 0); tell();
  }
  function setQ(i, q, say_) {
    q = clamp(q, 0, 20); var up_ = q > Q[i]; if (q === Q[i]) return; Q[i] = q; lay(up_); counts(); caption();
    try { sessionStorage.setItem(KEY, JSON.stringify(Q)); } catch (e) {}
    if (say_ !== false) oLive.textContent = P[i].o + ': ' + (q ? q + ' בהזמנה' : 'הוסר מההזמנה');
    if (total()) { $('#e-items').textContent = ''; }
  }
  function counts() {
    var n = total(); hdN.textContent = n ? ' (' + n + ')' : '';
    $$('.pick li').forEach(function (l, i) { $('output', l).textContent = Q[i]; $('.mn', l).disabled = !Q[i]; l.classList.toggle('has', Q[i] > 0); });
    $$('[data-add]').forEach(function (b) { var q = Q[+b.dataset.add]; b.firstChild.textContent = q ? 'נוסף להזמנה (' + q + ')' : 'הוספה להזמנה'; });
  }
  $$('.pick li').forEach(function (l, i) { $('.pl', l).addEventListener('click', function () { setQ(i, Q[i] + 1); }); $('.mn', l).addEventListener('click', function () { setQ(i, Q[i] - 1); if (!Q[i]) $('.pl', l).focus(); }); });
  /* המאפה עף אל כפתור ההזמנה שבכותרת */
  function fly(i, from) {
    setQ(i, Q[i] + 1); if (still()) return;
    var a = from, tg = $('.hd .btn'), b = tg.getBoundingClientRect(), g = new Image(); g.src = 'assets/cut/s/' + P[i].i + '.webp'; g.alt = '';
    g.style.cssText = 'position:fixed;z-index:60;pointer-events:none;left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;object-fit:contain'; $('#page').appendChild(g);
    var dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2, s = Math.min(.5, 44 / a.width);
    g.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx * .45 + 'px,' + (dy * .75 - 60) + 'px) rotate(-60deg) scale(' + (s + 1) / 2 * .7 + ')', opacity: 1, offset: .5 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(-150deg) scale(' + s + ')', opacity: .5 }], { duration: 720, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = function () { g.remove(); tg.animate([{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.16,1,.3,1)' }); };
  }
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.add, r = W.__film && W.__film.rect(i + 1); if (W.__film) W.__film.hop(i + 1); fly(i, r || $('.flat', b.closest('li')).getBoundingClientRect()); }); });
  lay(); counts(); caption();

  /* ---------- שליחה ---------- */
  var send = $('#waSend'), stat = $('#formStatus'), dt = $('#f-date'), notes = $('#f-notes'), td = new Date(); dt.min = td.getFullYear() + '-' + ('0' + (td.getMonth() + 1)).slice(-2) + '-' + ('0' + td.getDate()).slice(-2);
  var badName = function () { var m = nm.value.trim().length < 2 ? 'כתבו שם מלא, לפחות שתי אותיות.' : ''; $('#e-name').textContent = m; if (m) nm.setAttribute('aria-invalid', 'true'); else nm.removeAttribute('aria-invalid'); return m; };
  var badItems = function () { var m = total() || notes.value.trim() ? '' : 'הוסיפו לפחות מאפה אחד, או כתבו בהערות מה תרצו.'; $('#e-items').textContent = m; return m; };
  nm.addEventListener('input', function () { if (nm.hasAttribute('aria-invalid')) badName(); }); notes.addEventListener('input', function () { if ($('#e-items').textContent) badItems(); });
  $('#orderForm').addEventListener('submit', function (e) { e.preventDefault(); send.click(); });
  send.addEventListener('click', function (e) {
    var a = badItems(), b = badName(); if (a || b) { e.preventDefault(); stat.textContent = ''; (a ? $('.pick .pl') : nm).focus(); return; }
    var l = ['היי, אשמח להזמין מאגם של טעמים', 'שם: ' + nm.value.trim()], oc = $('input[name=occ]:checked');
    P.forEach(function (p, i) { if (Q[i]) l.push('• ' + p.o + ' × ' + Q[i]); });
    if (oc && oc.value) l.push('לכבוד: ' + oc.value); if (dt.value) l.push('לתאריך: ' + dt.value.split('-').reverse().join('.')); if (notes.value.trim()) l.push('הערות: ' + notes.value.trim());
    send.href = WA + encodeURIComponent(l.join('\n')); stat.textContent = 'ההודעה מוכנה. אם וואטסאפ לא נפתח, כתבו לנו למספר 050\u20112282850.';
  });
  $('#copyPhone').addEventListener('click', function () { var b = this, ok = function () { b.textContent = 'המספר הועתק'; setTimeout(function () { b.textContent = 'העתקת המספר'; }, 2200); }, no = function () { var r = D.createRange(); r.selectNodeContents($('#phoneTxt')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'המספר מסומן, אפשר להעתיק'; }; try { navigator.clipboard.writeText('0502282850').then(ok, no); } catch (e) { no(); } });
  $$('[data-order]').forEach(function (a) { a.href = order(a.dataset.order); });

  /* ---------- כותרת, תפריט, גלריה ---------- */
  var film = $('.film'), hd = $('.hd'), nav = $('#nav'), mb = $('.mb'), menu = function (o) { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'סגירת התפריט' : 'פתיחת התפריט'); solid(); };
  var solid = function () { hd.classList.toggle('solid', W.scrollY > film.offsetHeight - 70 || R.classList.contains('a11y-contrast') || nav.classList.contains('open')); };
  W.addEventListener('scroll', solid, { passive: true }); solid();
  mb.addEventListener('click', function () { menu(!nav.classList.contains('open')); }); nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });
  var lb = $('.lb'), li = $('img', lb), W8 = $$('.wall button'), at = 0;
  var show = function (n, dir) { at = (n + W8.length) % W8.length; var b = W8[at], i = $('img', b); li.src = i.getAttribute('src').replace('-m.webp', '.webp'); li.alt = i.alt; $('p', lb).textContent = b.dataset.cap; $('.cnt', lb).textContent = at + 1 + ' מתוך ' + W8.length; if (dir && !still()) li.animate([{ transform: 'translateX(' + -dir * 70 + 'px) rotate(' + -dir * 2 + 'deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' }); };
  W8.forEach(function (b, n) { b.addEventListener('click', function () { if (!lb.showModal) return; show(n); lb.showModal(); if (!still()) { var r = $('img', b).getBoundingClientRect(), f = li.getBoundingClientRect(); if (f.width) li.animate([{ transform: 'translate(' + (r.left + r.width / 2 - f.left - f.width / 2) + 'px,' + (r.top + r.height / 2 - f.top - f.height / 2) + 'px) scale(' + r.width / f.width + ')' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' }); } }); });
  $('.lbx', lb).addEventListener('click', function () { lb.close(); }); $('.lbn', lb).addEventListener('click', function () { show(at + 1, 1); }); $('.lbp', lb).addEventListener('click', function () { show(at - 1, -1); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at + 1, 1); else if (e.key === 'ArrowRight') show(at - 1, -1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); }); lb.addEventListener('close', function () { W8[at].focus({ preventScroll: true }); W8[at].scrollIntoView({ block: 'nearest' }); });
  var sx = null; li.draggable = false; li.addEventListener('pointerdown', function (e) { sx = e.clientX; li.setPointerCapture(e.pointerId); }); li.addEventListener('pointermove', function (e) { if (sx !== null) li.style.transform = 'translateX(' + (e.clientX - sx) + 'px)'; });
  var sw = function (e) { if (sx === null) return; var d = e.clientX - sx; sx = null; li.style.transform = ''; if (Math.abs(d) > 45) show(at + (d > 0 ? 1 : -1), d > 0 ? 1 : -1); }; li.addEventListener('pointerup', sw); li.addEventListener('pointercancel', function () { sx = null; li.style.transform = ''; });
  if ('IntersectionObserver' in W) { var na = $$('#nav a'), ob = new IntersectionObserver(function (es) { es.forEach(function (e) { var a = na.filter(function (x) { return x.hash === '#' + e.target.id; })[0]; if (a) { if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } }); }, { rootMargin: '-45% 0px -54% 0px' }); na.forEach(function (a) { var s = $(a.hash); if (s) ob.observe(s); }); }
  D.addEventListener('a11y-change', function () { setTimeout(solid, 0); });
  $('#year').textContent = td.getFullYear();
})();
