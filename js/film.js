/* אגם של טעמים – המצלמה: הגלילה מסיעה אותה לאורך השולחן, תחנה אחרי תחנה */
(function () {
  'use strict';
  var D = document, W = window, R = D.documentElement, film = D.querySelector('.film'), stage = D.querySelector('.stage'), cv = D.getElementById('cam'), X = null, still = W.__table.still, host = stage, HO = D.getElementById('stHow'), OR = D.getElementById('stOrder'), EN = D.getElementById('stEnd'), ENDP = [{ x: .15, y: 1.5, d: 13.4, p: 11.5, w: 14, f: 24 }, { x: 0, y: 1.15, d: 13.4, p: 17, w: 8, f: 30 }], shotEnd = false, howP = 0;
  var shots = [].slice.call(film.querySelectorAll('.shot')), says = shots.map(function (s) { return s.firstElementChild; }), M = [], vh = 0, w = 0, h = 0, cur = -1, raf = 0, last = 0, q = 1, slow = 0, fast = 0, seen = false, t0 = 0, playing = false;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; }, off = function () { return R.classList.contains('a11y-contrast') || !R.classList.contains('cine'); };
  function measure() { var y = film.getBoundingClientRect().top + W.scrollY; vh = W.innerHeight; M = shots.map(function (s) { return [y + s.offsetTop, s.offsetHeight]; }); }
  /* בכל תחנה המצלמה כמעט עומדת, ובין תחנה לתחנה היא נוסעת */
  function at(y) { for (var i = M.length - 1; i > 0; i--) if (y >= M[i][0]) break; i = Math.max(0, i); var hold = Math.max(1, M[i][1] - vh), a = (y - M[i][0]) / hold; if (a <= 1 || i === M.length - 1) return i ? i + (clamp(a, 0, 1) - .5) * .1 * (i === M.length - 1 ? 0 : 1) : clamp(a, 0, 1) * .05; return i + .05 + clamp((y - M[i][0] - hold) / vh, 0, 1) * (i + 1 === M.length - 1 ? .95 : .9); }
  function sync() {
    if (!M.length) return; var s = at(W.scrollY); pick(); if (X) X.setTarget(host === EN ? 0 : s);
    says.forEach(function (e, i) { var d = Math.abs(s - i), o = off() ? 1 : clamp(1 - (d - .24) / .16, 0, 1); if (e._o !== o) { e._o = o; e.style.opacity = o === 1 ? '' : o; e.style.visibility = o ? '' : 'hidden'; } });
    var n = clamp(Math.round(s), 0, 8); if (n !== cur) { cur = n; tone(); } kick();
  }
  function tone() { var l = off() || cur === 8 || [1, 2, 7].indexOf(cur) > -1; R.style.setProperty('--hd', l ? '#fff' : '#2B120C'); R.style.setProperty('--hdbtn', l ? '#2B120C' : '#fff'); }
  function size() {
    measure(); if (!X || off()) return; var a = host.clientWidth, b = host.clientHeight; if (!a || !b) return; w = a; h = b;
    X.size(a, b, Math.min(W.devicePixelRatio || 1, a <= 860 ? 2 : 1.5) * q); X.wake(); sync();
  }
  /* קנבס אחד לכל הסט: הוא עובר לבמה שקרובה למסך */
  function near(e, m) { var r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > -m && r.top < vh + m; }
  function part(e) { var r = e.getBoundingClientRect(); return r.height ? Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) : 0; }
  /* לפני שהקנבס עובר, נשארת במקומו תמונה קפואה */
  function freeze(el) { var c = el.querySelector('.snap') || D.createElement('canvas'), a = Math.min(cv.width, 1600), b = Math.round(a * cv.height / cv.width); c.className = 'snap'; c.width = a; c.height = b; X.draw(); c.getContext('2d').drawImage(cv, 0, 0, a, b); el.appendChild(c); }
  function pick() {
    if (!X || off()) return; var n = host; if (W.scrollY < film.offsetHeight) n = stage; else if (near(HO, 260)) n = HO; else { var o = part(OR), e = part(EN); if (e > o + 40) n = EN; else if (near(OR, 260)) n = OR; else if (e) n = EN; }
    if (n === host) return; if (host !== stage) freeze(host); host = n; n.appendChild(cv); var sn = n.querySelector('.snap'); if (sn) sn.remove();
    X.S.pose = n === EN ? ENDP : null; X.setMode(n === HO ? 'how' : n === OR ? 'order' : 'film'); if (n === HO) X.howGo(howP); if (n === OR) give(true); if (n === EN) { X.S.s = X.S.tgt = 0; X.S.v = 0; X.sway(); }
    size(); if (n === OR && !shotEnd) endShot();
  }
  /* תמונת הסיום מצולמת מראש, כדי שלא יהיה רגע ריק בגלילה אליה */
  function endShot() { shotEnd = true; var a = EN.clientWidth, b = EN.clientHeight; if (!a) return; X.setMode('film'); X.S.pose = ENDP; X.S.s = X.S.tgt = 0; X.settle(); X.size(a, b, 1); X.step(.001, false); freeze(EN); X.S.pose = null; X.setMode('order'); X.size(w, h, Math.min(W.devicePixelRatio || 1, w <= 860 ? 2 : 1.5) * q); X.wake(); }
  function give(now) { var o = W.__order; if (X && o && host === OR) { X.setOrder(o.q, o.name, o.seed, now || still()); X.wake(); kick(); } }
  D.addEventListener('agam-order', function () { give(false); });
  function visible() { return !D.hidden && !off() && (host === stage ? W.scrollY < film.offsetHeight : near(host, 0)); }
  function loop(t) {
    raf = 0; if (!X || !visible()) return; var dt = (t - last) / 1000; last = t;
    if (playing) { t0 = t0 || t; var p = (t - t0) / 1000, k = clamp((p - .5) / 3.1, 0, 1); X.S.intro = k; X.S.light = p < .22 ? .02 : p < .3 ? .7 : p < .46 ? .06 : Math.min(1, .55 + (p - .46) * 1.6); if (k >= 1) end(); }
    var more = X.frame(clamp(dt, .001, .05), still());
    /* מכשיר חלש: מורידים רזולוציה במקום לגמגם */
    if (more && !playing && dt > 0 && dt < .2) { if (dt > .027) slow++; else fast++; if (slow + fast > 50) { if (slow > 26 && q > .55) { q *= .8; size(); } slow = fast = 0; } }
    if (more || playing) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && X && visible()) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  function end() { if (!playing) return; playing = false; X.S.intro = 1; X.S.light = 1; X.wake(); kick(); }

  /* ---------- מגע: מזיזים את הראש, מנדנדים אותיות, מסובבים עוגה ---------- */
  var drag = null, nx = function (e) { return e.clientX / w * 2 - 1; }, ny = function (e) { return 1 - (e.clientY - stage.getBoundingClientRect().top) / h * 2; }, lp = 0;
  film.addEventListener('pointermove', function (e) {
    if (!X || still() || host !== stage) return; if (drag) { var c = X.st[drag.i]; c.turn = clamp((e.clientX - drag.x) * .006, -.62, .62); c.tv = .001; X.wake(); kick(); return; }
    if (e.pointerType !== 'mouse') return; X.S.tx = nx(e); X.S.ty = -ny(e); if (e.timeStamp - lp > 90 && Math.hypot(e.movementX, e.movementY) > 5) { lp = e.timeStamp; X.poke(nx(e), ny(e)); } film.style.cursor = e.target.closest('.card,.say') ? '' : X.hitCake(nx(e), ny(e)) > -1 ? 'grab' : ''; kick();
  });
  film.addEventListener('pointerdown', function (e) { if (playing) return end(); if (host !== stage || !X || still() || e.button || e.target.closest('a,button')) return; var j = X.hitCake(nx(e), ny(e)), i = clamp(Math.round(X.S.s), 0, 7); X.poke(nx(e), ny(e)); if (j > -1) drag = { x: e.clientX, y: e.clientY, i: i, j: j }; kick(); });
  var up = function (e) { if (!drag) return; var d = drag; drag = null; if (e.type === 'pointerup' && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) { if (d.i) X.st[d.i].hop = 1; else { var id = ['paris', 'tira', 'gift', 'cheese', 'slice', 'babka', 'rolled'][d.j], el = D.getElementById('p-' + id); W.scrollTo({ top: el.getBoundingClientRect().top + W.scrollY + 40, behavior: 'smooth' }); } } if (X.st[d.i].turn) X.st[d.i].tv = X.st[d.i].tv || .001; X.wake(); kick(); };
  W.addEventListener('pointerup', up); W.addEventListener('pointercancel', up); film.addEventListener('pointerleave', function () { if (X) { X.S.tx = X.S.ty = 0; kick(); } });
  OR.addEventListener('pointermove', function (e) { if (!X || still() || host !== OR || e.pointerType !== 'mouse') return; var r = OR.getBoundingClientRect(); X.S.tx = (e.clientX - r.left) / r.width * 2 - 1; X.S.ty = (e.clientY - r.top) / r.height * 2 - 1; kick(); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') end(); });

  W.__film = { hop: function (i) { if (X && !still() && !off() && host === stage) { X.st[i].hop = 1; X.wake(); kick(); } }, on: function () { return !!X && !off(); }, how: function (p) { howP = p; if (X && host === HO) { X.howGo(p); kick(); } }, rect: function (i) { if (!X || off() || host !== stage) return null; var r = X.rect(i, w, h), b = stage.getBoundingClientRect(); return { left: b.left + r.x, top: b.top + r.y, width: r.w, height: r.h }; }, at: at, get X() { return X; } };
  var flat = function () { R.classList.remove('cine'); X = null; sync(); tone(); if (W.ScrollTrigger) ScrollTrigger.refresh(); };
  W.addEventListener('scroll', function () { if (playing && W.scrollY > 40) end(); sync(); }, { passive: true });
  var rt = 0; W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (host.clientWidth !== w || Math.abs(host.clientHeight - h) > 2) size(); else { measure(); sync(); } }, 120); });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) { if (X) X.wake(); kick(); } });
  D.addEventListener('a11y-change', function () { setTimeout(function () { if (still()) end(); tone(); size(); sync(); if (W.ScrollTrigger) ScrollTrigger.refresh(); }, 0); });
  measure(); sync(); tone();
  if (!R.classList.contains('cine')) return;
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); flat(); });
  var s = D.createElement('script'); s.src = 'js/studio.js?v=40'; s.onerror = flat; s.onload = function () {
    W.__studio({ canvas: cv, D: innerWidth < innerHeight * .8 ? 7.4 : 11, hi: innerWidth > 860 && (navigator.deviceMemory || 8) >= 4 }).then(function (x) { X = x; W.__studioReady = true; playing = !still() && W.scrollY < 40 && !D.hidden; X.S.intro = playing ? 0 : 1; X.S.light = playing ? .02 : 1; if (still()) X.S.s = at(W.scrollY); size(); X.S.s = X.S.tgt; cv.style.opacity = 1; pick(); kick(); if (W.ScrollTrigger) ScrollTrigger.update(); }).catch(function (e) { if (W.console) console.error(e); flat(); });
  }; D.body.appendChild(s);
})();
