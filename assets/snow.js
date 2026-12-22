/* Seasonal snowfall, 22 Dec 2026 to 2 Jan 2027 (IST). Ends by itself on 3 Jan.
   Preview any time: add ?snow=on to the address. */
(function () {
  var START = Date.parse('2026-12-22T00:00:00+05:30'), END = Date.parse('2027-01-03T00:00:00+05:30'), t = Date.now();
  if (!/[?&]snow=on/.test(location.search) && (t < START || t >= END)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection && (navigator.connection.saveData || /(^|-)2g$/.test(navigator.connection.effectiveType || ''))) return;
  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40';
  var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [], raf = 0, last = 0, on = false;
  function size() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, Math.max(28, W / 18)));
    while (flakes.length < n) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: .9 + Math.random() * 2.3, vy: 22 + Math.random() * 38, ph: Math.random() * 6.28, sw: 8 + Math.random() * 20, a: .55 + Math.random() * .4 });
    flakes.length = n;
  }
  function frame(ts) {
    if (!on) return;
    var dt = Math.min((ts - last) / 1000 || .016, .05); last = ts;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(110,150,190,.35)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]; f.y += f.vy * dt;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      var x = f.x + Math.sin(ts / 1400 + f.ph) * f.sw;
      ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 1; raf = requestAnimationFrame(frame);
  }
  function go() { if (on) return; on = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { on = false; cancelAnimationFrame(raf); }
  function init() {
    document.body.appendChild(cv); size(); go();
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : go(); });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
