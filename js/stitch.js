/* אגם של טעמים – הבדים: דוגמאות המפות, ורקמת האיקסים של הסיסמה */
(function () {
  'use strict';
  var D = document, W = window, R = D.documentElement, PI2 = Math.PI * 2;
  var mk = function (w, h) { var c = D.createElement('canvas'); c.width = w; c.height = h || w; return c; };

  /* ---------- דוגמאות אריגה: על בד כהה הדוגמה כהה, על בד בהיר היא בהירה, כדי שהטקסט תמיד יישאר קריא ---------- */
  function cloth(name, dark) {
    var S = { gingham: 64, stripe: 56, dots: 52, pane: 84, flower: 96, diamond: 72, scale: 60 }[name], k = 2, c = mk(S * k), x = c.getContext('2d'), a = dark ? 'rgba(6,4,40,' : 'rgba(255,255,255,', i, j; x.scale(k, k);
    var f = function (v) { x.fillStyle = a + v + ')'; }, d = function (X, Y, r) { x.beginPath(); x.arc(X, Y, r, 0, PI2); x.fill(); };
    if (name === 'gingham') { f(dark ? .17 : .3); x.fillRect(0, 0, S / 2, S); x.fillRect(0, 0, S, S / 2); }
    if (name === 'stripe') { f(dark ? .17 : .36); x.fillRect(0, 0, 26, S); x.fillRect(36, 0, 3, S); x.fillRect(43, 0, 3, S); }
    if (name === 'dots') { f(dark ? .24 : .46); d(13, 13, 6.5); d(39, 39, 6.5); }
    if (name === 'pane') { f(dark ? .2 : .46); [0, 7].forEach(function (o) { x.fillRect(38 + o, 0, 3, S); x.fillRect(0, 38 + o, S, 3); }); }
    if (name === 'flower') {
      x.strokeStyle = a + (dark ? .34 : .62) + ')'; x.lineWidth = 1.7; x.lineCap = 'round';
      var F = ['..x.x..', '.xxxxx.', 'xxx.xxx', '.x...x.', 'xxx.xxx', '.xxxxx.', '..x.x..'];
      [[10, 10], [58, 58]].forEach(function (o) { F.forEach(function (r, y) { r.split('').forEach(function (q, z) { if (q === 'x') { var X = o[0] + z * 4.6, Y = o[1] + y * 4.6; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 3.4, Y + 3.4); x.moveTo(X + 3.4, Y); x.lineTo(X, Y + 3.4); x.stroke(); } }); }); });
    }
    if (name === 'diamond') { f(dark ? .17 : .32); x.beginPath(); x.moveTo(S / 2, 0); x.lineTo(S, S / 2); x.lineTo(S / 2, S); x.lineTo(0, S / 2); x.fill(); x.fillStyle = a + (dark ? .3 : .5) + ')'; d(0, 0, 4); d(S, 0, 4); d(0, S, 4); d(S, S, 4); }
    if (name === 'scale') { x.strokeStyle = a + (dark ? .28 : .56) + ')'; x.lineWidth = 2.4; [[0, 0], [S, 0], [S / 2, S / 2], [-S / 2, S / 2], [S * 1.5, S / 2], [0, S], [S, S], [S / 2, -S / 2]].forEach(function (o) { [S / 2, S / 2 - 8].forEach(function (r) { x.beginPath(); x.arc(o[0], o[1], r - 1.2, 0, Math.PI); x.stroke(); }); }); }
    /* חוטי האריג */
    x.fillStyle = 'rgba(0,0,0,.035)'; for (i = 0; i < S; i += 4) x.fillRect(i, 0, 1, S); x.fillStyle = 'rgba(255,255,255,.06)'; for (j = 0; j < S; j += 4) x.fillRect(0, j, S, 1);
    return [c.toDataURL(), S, c];
  }
  W.__weave = function (n, d) { return cloth(n, d)[2]; };
  var V = { a: ['gingham', 1], b: ['pane', 0], c: ['dots', 1], d: ['stripe', 0], e: ['gingham', 0], f: ['diamond', 1], g: ['scale', 0], h: ['flower', 1] };
  Object.keys(V).forEach(function (k) { var r = cloth(V[k][0], V[k][1]); R.style.setProperty('--w' + k, 'url(' + r[0] + ')'); R.style.setProperty('--s' + k, r[1] + 'px'); });

  /* ---------- רקמה ---------- */
  var COL = { r: '#B3143F', k: '#2B120C', l: '#2256C7', g: '#0C685A', p: '#EF7F9F', y: '#F0B41E', c: '#F26B45' };
  var BERRY = ['...g.g.g...', '..ggggggg..', '...ggggg...', '.rrrgggrrr.', 'rrrrrgrrrrr', 'rryrrrrryrr', 'rrrrryrrrrr', '.rryrrryrr.', '..rrrrrrr..', '...rryrr...', '....rrr....', '.....r.....'];
  var CAKE = ['........r........', '.......rrr.......', '...pppprrrpppp...', '..ppppppppppppp..', '..pkpppkpppkppp..', '..kkkkkkkkkkkkk..', '..yyyyyyyyyyyyy..', '..kkkkkkkkkkkkk..', '..yyyyyyyyyyyyy..', '..kkkkkkkkkkkkk..', 'lllllllllllllllll', '......lllll......', '....lllllllll....'];
  var FLOW = ['..c.c..', '.ccccc.', 'ccyyycc', '.cyyyc.', 'ccyyycc', '.ccccc.', '..c.c..'];
  var EDGE = ['l......l......', '.l....l.l....l', '..l..l...l..l.', '...ll..r..ll..', '......rrr.....', '.......r......'];
  function Stitch(box) {
    var cv = box.querySelector('canvas'), x = cv.getContext('2d'), nd = box.querySelector('.needle'), th = box.querySelector('.thread'), list = [], cell = 8, dpr = 1, done = 0, spr = {}, cols, rows, ow = 0;
    function put(m, X, Y, g, d) { m.forEach(function (r, y) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') add(X + i, Y + y, r[i], g, d); }); }
    function add(X, Y, c, g, d) { if (X < 0 || X >= cols) return; list.push([X, Y, c, g + (1 - X / cols) * d + ((X * 7 + Y * 13) % 11) / 11 * .012]); }
    function build() {
      var w = box.clientWidth, h = Math.max(420, Math.min(W.innerHeight || 800, 1600) - (w < 700 ? 130 : 120)); if (!w || w === ow) return; ow = w; list = [];
      var ph = w < 700, L = ph ? ['הטעם', 'שלא', 'תשכחו'] : ['הטעם שלא', 'תשכחו'], tall = ph ? 112 : 88; cols = ph ? 80 : 164; cell = Math.min(w / cols, h / tall); if (!ph && w / cell > cols) cols = Math.floor(w / cell); if (cols % 2) cols--;
      var t = mk(cols, 60), q = t.getContext('2d', { willReadFrequently: true }), F = '"Bona Nova",David,serif', fs = 40; q.font = '700 40px ' + F;
      var mw = Math.max.apply(null, L.map(function (s) { return q.measureText(s).width; })); fs = Math.min(40 * (Math.min(cols, ph ? 80 : 164) * (ph ? .84 : .74)) / mw, ph ? 32 : 40);
      var lh = Math.round(fs * (ph ? .8 : .82)), y0 = EDGE.length + (ph ? 4 : 5);
      for (var e = 0; e * 14 < cols; e++) put(EDGE, cols - 14 - e * 14, 0, 0, .3);
      L.forEach(function (s, i) {
        q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, cols, 60); q.font = '700 ' + fs + 'px ' + F; q.textAlign = 'center'; q.textBaseline = 'alphabetic'; try { q.direction = 'rtl'; } catch (z) {} q.fillText(s, cols / 2, Math.round(fs * .82));
        var d = q.getImageData(0, 0, cols, 60).data; for (var b = 0; b < 60; b++) for (var a = 0; a < cols; a++) if (d[(b * cols + a) * 4 + 3] > 120) add(a, y0 + i * lh + b, 'r', .1 + i * (ph ? .23 : .33), ph ? .3 : .42);
      });
      var yb = y0 + L.length * lh;
      if (ph) { yb += 5; put(BERRY, cols / 2 + 18, yb + 1, .72, .16); put(CAKE, cols / 2 - 9, yb, .76, .16); put(BERRY, cols / 2 - 30, yb + 1, .8, .16); yb += 18; }
      else { var ym = y0 + lh + 7, o = Math.round(cols / 2 + 47); put(CAKE, o, ym, .5, .3); put(BERRY, o + 22, ym + 1, .5, .3); put(BERRY, Math.round(cols / 2 - 60), ym + 1, .62, .3); put(FLOW, Math.round(cols / 2 - 72), ym + 3, .66, .3); yb += 6; }
      for (e = 0; e * 14 < cols; e++) put(EDGE.slice().reverse(), cols - 14 - e * 14, yb, .72, .27);
      rows = yb + EDGE.length; list.sort(function (a, b) { return a[3] - b[3]; });
      dpr = Math.min(W.devicePixelRatio || 1, 2); cv.width = Math.round(cols * cell * dpr); cv.height = Math.round(rows * cell * dpr); cv.style.width = cols * cell + 'px'; cv.style.height = rows * cell + 'px';
      Object.keys(COL).forEach(function (k) { var s = Math.ceil(cell * dpr * 1.3), c = mk(s), g = c.getContext('2d'), m = s * .17, z = s - m; g.lineCap = 'round'; g.lineWidth = s * .25; g.strokeStyle = COL[k]; g.beginPath(); g.moveTo(m, z); g.lineTo(z, m); g.stroke(); g.globalAlpha = .28; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(m, m); g.lineTo(z, z); g.lineWidth = s * .33; g.stroke(); g.globalAlpha = 1; g.strokeStyle = COL[k]; g.lineWidth = s * .25; g.beginPath(); g.moveTo(m, m); g.lineTo(z, z); g.stroke(); g.globalAlpha = .32; g.strokeStyle = '#fff'; g.lineWidth = s * .06; g.beginPath(); g.moveTo(m * 1.3, m * .9); g.lineTo(z, z * .94); g.stroke(); spr[k] = c; });
      box.style.setProperty('--cell', cell + 'px'); done = 0;
    }
    function draw(p) {
      if (!list.length) return; var n = Math.round(p * list.length), u = cell * dpr; if (n < done) { x.clearRect(0, 0, cv.width, cv.height); done = 0; }
      for (var i = done; i < n; i++) { var s = list[i], c = spr[s[2]]; x.drawImage(c, s[0] * u - (c.width - u) / 2, s[1] * u - (c.width - u) / 2); } done = n;
      var on = p > .003 && p < .997; nd.style.opacity = th.style.opacity = on ? 1 : 0;
      if (on) { var l = list[Math.min(n, list.length - 1)], X = cv.offsetLeft + l[0] * cell, Y = cv.offsetTop + l[1] * cell, b = Math.abs(Math.sin(p * 90)), nx = X - 30 - b * 26, ny = Y - 46 - b * 40; nd.style.transform = 'translate(' + nx + 'px,' + ny + 'px) rotate(' + (38 - b * 16) + 'deg)'; th.firstElementChild.setAttribute('d', 'M' + X + ' ' + Y + 'C' + (X + 40) + ' ' + (Y - 50) + ' ' + (nx + 90) + ' ' + (ny - 40) + ' ' + (nx + 6) + ' ' + ny); }
    }
    return { build: build, draw: draw, redraw: function (p) { ow = 0; build(); done = 0; draw(p); } };
  }
  W.__stitch = Stitch;
})();
