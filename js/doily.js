/* אגם של טעמים – מפית התחרה. משותף לעמוד ולסט התלת-ממדי */
(function () {
  'use strict';
  var PI2 = Math.PI * 2, clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  /* ---------- גוזרים מפית: כל זרע נותן תחרה אחרת ---------- */
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function doily(cv, px, seed, cut) {
    var r = rng(seed), n = [20, 24, 28][r() * 3 | 0], x = cv.getContext('2d'), U = px / 2 * .985, i;
    cut = cut == null ? 1 : cut; cv.width = cv.height = px;
    var th = PI2 / n, k1 = r() * 4 | 0, k2 = r() * 4 | 0, k3 = r() * 3 | 0;
    x.translate(px / 2, px / 2); x.scale(U, U); x.fillStyle = '#fff';
    var dot = function (a, d, q) { x.moveTo(Math.sin(a) * d + q, -Math.cos(a) * d); x.arc(Math.sin(a) * d, -Math.cos(a) * d, q, 0, PI2); };
    var fr = function (a) { return clamp((cut - a) / .2, 0, 1); }, each = function (m, off, fn, f) { for (var j = 0, e = Math.ceil(m * (f == null ? 1 : f)); j < e; j++) { x.save(); x.rotate(PI2 / m * (j + off)); fn(); x.restore(); } };
    var tear = function (d1, d2, w) { x.beginPath(); x.moveTo(0, -d2); x.bezierCurveTo(w * 1.5, -d2 + (d2 - d1) * .5, w, -d1, 0, -d1); x.bezierCurveTo(-w, -d1, -w * 1.5, -d2 + (d2 - d1) * .5, 0, -d2); x.fill(); };
    var heart = function (d, s) { x.beginPath(); x.moveTo(0, -d + s); x.bezierCurveTo(-s * 1.7, -d - s * .2, -s * .8, -d - s * 1.4, 0, -d - s * .5); x.bezierCurveTo(s * .8, -d - s * 1.4, s * 1.7, -d - s * .2, 0, -d + s); x.fill(); };
    var dia = function (d1, d2, w) { x.beginPath(); x.moveTo(0, -d1); x.quadraticCurveTo(w * .25, -(d1 + d2) / 2 + (d2 - d1) * .12, w, -(d1 + d2) / 2); x.quadraticCurveTo(w * .25, -(d1 + d2) / 2 - (d2 - d1) * .12, 0, -d2); x.quadraticCurveTo(-w * .25, -(d1 + d2) / 2 - (d2 - d1) * .12, -w, -(d1 + d2) / 2); x.quadraticCurveTo(-w * .25, -(d1 + d2) / 2 + (d2 - d1) * .12, 0, -d1); x.fill(); };
    var sc = Math.sin(th / 2) * .925 * 1.04;
    x.beginPath(); x.arc(0, 0, .925, 0, PI2); if (cut > 0) for (i = 0; i < n; i++) dot(i * th, 1 - sc, sc); x.fill();
    x.globalCompositeOperation = 'destination-out';
    if (cut > .1) each(n, 0, function () {
      x.beginPath(); dot(0, 1 - sc, sc * .3); x.fill();
      x.beginPath(); for (var q = -3; q <= 3; q++) { var a = q * .47, cx = Math.sin(a) * sc * .72, cy = -(1 - sc) - Math.cos(a) * sc * .72; x.moveTo(cx + sc * .11, cy); x.arc(cx, cy, sc * .11, 0, PI2); } x.fill();
    }, fr(.1));
    if (cut > .3) {
      each(n, .5, function () { k1 === 0 ? heart(.835, .036) : k1 === 1 ? tear(.795, .885, .026) : k1 === 2 ? dia(.79, .885, .032) : (x.beginPath(), dot(0, .845, .03), dot(0, .795, .012), x.fill()); }, fr(.3));
      each(n * 3, .5, function () { x.beginPath(); dot(0, .765, .0085); x.fill(); }, fr(.3));
    }
    if (cut > .55) {
      var m = n / 2;
      each(m, 0, function () {
        if (k2 === 0) { tear(.585, .735, .05); }
        else if (k2 === 1) { dia(.575, .738, .075); }
        else if (k2 === 2) { [-1, 1].forEach(function (g) { x.save(); x.rotate(g * .068); tear(.6, .73, .026); x.restore(); }); heart(.585, .03); }
        else { x.beginPath(); x.arc(0, -.655, .066, 0, PI2); x.fill(); x.globalCompositeOperation = 'source-over'; for (var q = 0; q < 6; q++) { x.save(); x.translate(0, -.655); x.rotate(q * PI2 / 6); x.beginPath(); x.ellipse(0, -.034, .0125, .036, 0, 0, PI2); x.fill(); x.restore(); } x.globalCompositeOperation = 'destination-out'; }
      }, fr(.55));
      each(m, .5, function () { [.6, .648, .694, .73].forEach(function (d, q) { x.beginPath(); dot(0, d, .0105 + q * .003); x.fill(); }); if (k3) [-1, 1].forEach(function (g) { x.save(); x.rotate(g * .072); tear(.665, .735, .014); x.restore(); }); }, fr(.55));
    }
    if (cut > .8) { each(n * 2, 0, function () { x.beginPath(); dot(0, .545, .0095); x.fill(); }, fr(.8)); each(n, .5, function () { k3 === 2 ? heart(.505, .017) : tear(.488, .524, .011); }, fr(.8)); }
    /* הטבעה עדינה בנייר */
    x.globalCompositeOperation = 'source-atop'; x.lineWidth = .004;
    [[.752, .1], [.562, .1], [.466, .12], [.45, .06]].forEach(function (q) { x.strokeStyle = 'rgba(43,18,12,' + q[1] + ')'; x.beginPath(); x.arc(0, 0, q[0], 0, PI2); x.stroke(); });
    each(n * 2, 0, function () { x.strokeStyle = 'rgba(43,18,12,.07)'; x.beginPath(); x.moveTo(0, -.452); x.lineTo(0, -.464); x.stroke(); });
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
    return cv;
  }
  window.__doily = doily;
})();
