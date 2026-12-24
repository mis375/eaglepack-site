/* Christmas and New Year celebration, 24 Dec 2026 to 2 Jan 2027 (IST). Turns itself off after END.
   Preview any day: add ?festive=on&date=2026-12-31&time=23:59:30 to the address. */
(function () {
  var START = Date.parse('2026-12-24T00:00:00+05:30'), END = Date.parse('2027-01-03T00:00:00+05:30');
  var NY = Date.parse('2027-01-01T00:00:00+05:30');
  var q = location.search, force = /[?&]festive=on/.test(q);
  var dm = q.match(/[?&]date=(\d{4}-\d{2}-\d{2})/), tm = q.match(/[?&]time=(\d{2}:\d{2}(?::\d{2})?)/);
  var base = Date.now(), t0 = performance.now();
  if (force && dm) base = Date.parse(dm[1] + 'T' + (tm ? tm[1] + (tm[1].length === 5 ? ':00' : '') : '12:00:00') + '+05:30');
  function now() { return base + (performance.now() - t0); }
  if (!force && (now() < START || now() >= END)) return;
  try { if (!force && sessionStorage.getItem('festOff') === '1') return; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ist(ms) { return new Date(ms + 5.5 * 3600 * 1000).toISOString().slice(0, 10); }
  function phase() {
    var d = ist(now());
    if (d === '2026-12-24' || d === '2026-12-25') return 'xmas';
    if (d === '2026-12-31') return 'nye';
    if (d >= '2027-01-01') return 'ny';
    return 'season';
  }
  var TEXT = {
    xmas: ['Merry Christmas from Team Eagle Pack', 'Merry Christmas'],
    season: ['Wishing you a joyful festive season. Team Eagle Pack', 'Season’s Greetings'],
    nye: ['Counting down to 2027. Team Eagle Pack', 'Counting down to 2027'],
    ny: ['Happy New Year 2027 from Team Eagle Pack', 'Happy New Year 2027']
  };
  var P = phase(), SHOW_SNOW = P === 'xmas' || P === 'season', BOOST = P === 'nye' || P === 'ny';

  var flake = '<svg class="fest-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M2.5 10.5L5.7 9.6 4.9 6.4M21.5 13.5l-3.2.9.8 3.2M2.5 13.5l3.2-.9-.8-3.2M21.5 10.5l-3.2-.9.8-3.2"/></svg>';
  var star = '<svg class="fest-ic star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1c.8 6.2 3.3 9.2 11 11-7.7 1.8-10.2 4.8-11 11-.8-6.2-3.3-9.2-11-11C8.7 10.2 11.2 7.2 12 1z"/></svg>';
  function icon() { return (P === 'nye' || P === 'ny') ? star : flake; }

  function bar() {
    document.body.classList.add('fest');
    var b = document.createElement('div');
    b.className = 'fest-bar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Seasonal greeting');
    b.innerHTML = icon() + '<div class="msg"><span class="g-long"></span><span class="g-short"></span></div><span class="d2">' + icon() + '</span><button class="x" type="button" aria-label="Close greeting">&times;</button><div class="fest-lights"></div>';
    document.body.insertBefore(b, document.body.firstChild);
    var gl = b.querySelector('.g-long'), gs = b.querySelector('.g-short');
    function cdText() {
      var s = Math.max(0, Math.floor((NY - now()) / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
      function z(n) { return (n < 10 ? '0' : '') + n; }
      return '<span class="cd">' + z(h) + 'h ' + z(m) + 'm ' + z(x) + 's</span>';
    }
    function paint() {
      var cur = phase();
      if (cur !== P) { P = cur; BOOST = P === 'nye' || P === 'ny'; b.querySelectorAll('.fest-ic').forEach(function (n) { n.outerHTML = icon(); }); }
      var t = TEXT[P];
      if (P === 'nye') { gl.innerHTML = t[0] + '<span class="sep" style="display:inline-block;margin:0 10px"></span>' + cdText(); gs.innerHTML = t[1] + ' ' + cdText(); }
      else { gl.textContent = t[0]; gs.textContent = t[1]; }
    }
    paint(); setInterval(paint, 1000);
    b.querySelector('.x').addEventListener('click', function () {
      b.remove(); document.body.classList.remove('fest');
      document.querySelectorAll('.fest-cv,.fest-gift,.fest-baubles').forEach(function (n) { n.remove(); });
      try { sessionStorage.setItem('festOff', '1'); } catch (e) {}
    });
    var lights = b.querySelector('.fest-lights'), cols = ['#fff4d6', '#bcd9f2', '#f2d98a', '#e8f1fa'];
    function build() {
      lights.innerHTML = '';
      for (var i = 0, n = Math.ceil(innerWidth / 54); i < n; i++) {
        var l = document.createElement('i');
        l.style.left = (i * 54 + 20) + 'px'; l.style.setProperty('--c', cols[i % cols.length]);
        l.style.animationDelay = (-(i % 7) * 0.45) + 's'; lights.appendChild(l);
      }
    }
    build(); var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 200); });
  }

  function sprite() {
    var s = document.createElement('canvas'); s.width = s.height = 64;
    var c = s.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(235,245,255,.95)'); g.addColorStop(.35, 'rgba(190,220,245,.42)'); g.addColorStop(1, 'rgba(190,220,245,0)');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64); return s;
  }

  function scene(sec, home) {
    var cv = document.createElement('canvas'); cv.className = 'fest-cv'; cv.setAttribute('aria-hidden', 'true'); sec.appendChild(cv);
    var ctx = cv.getContext('2d'), spr = sprite(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, bokeh = [], stars = [], snow = [], parts = [], rockets = [], next = 1200, raf = 0, last = 0, on = false;
    var small = innerWidth < 760;
    var PAL = [['#e8f3ff', '#bcd9f2', '#ffffff'], ['#f2d98a', '#ffe9a8', '#ffffff'], ['#9fd0ff', '#e8f3ff', '#ffffff']];
    function topLimit() { return (small ? 76 : 96) + (small ? 90 : 150); }
    function size() {
      var r = sec.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!bokeh.length) {
        var i, n = small ? 8 : 14;
        for (i = 0; i < n; i++) bokeh.push({ x: Math.random() * W, y: Math.random() * H, r: 5 + Math.random() * 14, vy: -(4 + Math.random() * 8), ph: Math.random() * 6.28, sp: .5 + Math.random() * .8, a: .1 + Math.random() * .16 });
        if (home) for (i = 0; i < (small ? 6 : 12); i++) stars.push({ x: Math.random() * W, y: (small ? 100 : 130) + Math.random() * H * .6, r: 4 + Math.random() * 4, sp: .8 + Math.random() * 1.4, ph: Math.random() * 6.28 });
        for (i = 0; i < (small ? 28 : 64); i++) snow.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.2, vy: 16 + Math.random() * 34, ph: Math.random() * 6.28, sw: 8 + Math.random() * 18, a: .45 + Math.random() * .45 });
      }
    }
    function launch(x, delay) { rockets.push({ x: x, y: Math.max(H * .8, topLimit() + 220) + Math.random() * 30, tx: x + (Math.random() - .5) * 50, ty: topLimit() + Math.random() * Math.min(H * .3, 200), t: -(delay || 0), d: .8 + Math.random() * .35 }); }
    function volley() {
      var n = 1 + ((Math.random() * 4) | 0), lo = small ? .12 : .46, hi = small ? .88 : .94, seg = (hi - lo) / n, order = [], i;
      for (i = 0; i < n; i++) order.push(i);
      order.sort(function () { return Math.random() - .5; });
      for (i = 0; i < n; i++) launch(W * (lo + seg * (order[i] + .15 + Math.random() * .7)), i === 0 ? 0 : Math.random() * .9);
    }
    function burst(x, y) {
      var pal = PAL[(Math.random() * PAL.length) | 0], type = (Math.random() * 4) | 0, sz = (small ? .65 : 1) * (.8 + Math.random() * .5), n = small ? 24 : 40, i, a, v, life = 1.2 + Math.random() * .9, g = 55;
      if (type === 3) { life = 2.2 + Math.random() * .8; g = 95; pal = ['#f2d98a', '#ffe9a8']; }
      for (i = 0; i < n; i++) { a = i / n * 6.283 + Math.random() * .15; v = type === 1 ? 150 * sz : (type === 3 ? 90 : 120 + Math.random() * 130) * sz; parts.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: life, g: g, c: pal[(Math.random() * pal.length) | 0] }); }
      if (type === 2) for (i = 0; i < n / 2; i++) { a = i / (n / 2) * 6.283; v = 62 * sz; parts.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: life * .8, g: g, c: '#ffffff' }); }
    }
    function drawBokeh(t, dt) { for (var i = 0; i < bokeh.length; i++) { var b = bokeh[i]; b.y += b.vy * dt; if (b.y < -30) { b.y = H + 30; b.x = Math.random() * W; } ctx.globalAlpha = b.a * (.55 + .45 * Math.sin(t * b.sp + b.ph)); ctx.drawImage(spr, b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4); } ctx.globalAlpha = 1; }
    function drawStars(t) {
      for (var i = 0; i < stars.length; i++) {
        var q = stars[i], tw = Math.max(0, Math.sin(t * q.sp + q.ph)); if (tw < .12) continue;
        var L = q.r * (.55 + tw * .7); ctx.globalAlpha = .5 * tw; ctx.drawImage(spr, q.x - L * 1.8, q.y - L * 1.8, L * 3.6, L * 3.6);
        ctx.globalAlpha = .95 * tw; ctx.fillStyle = '#f4f9ff'; ctx.beginPath(); ctx.moveTo(q.x, q.y - L); ctx.quadraticCurveTo(q.x, q.y, q.x + L, q.y); ctx.quadraticCurveTo(q.x, q.y, q.x, q.y + L); ctx.quadraticCurveTo(q.x, q.y, q.x - L, q.y); ctx.quadraticCurveTo(q.x, q.y, q.x, q.y - L); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function drawSnow(t, dt) {
      ctx.fillStyle = '#ffffff';
      for (var i = 0; i < snow.length; i++) { var f = snow[i]; f.y += f.vy * dt; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; } ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x + Math.sin(t * .7 + f.ph) * f.sw, f.y, f.r, 0, 6.283); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    function frame(ts) {
      if (!on) return;
      var dt = Math.min((ts - last) / 1000 || .016, .05); last = ts;
      ctx.clearRect(0, 0, W, H);
      if (SHOW_SNOW) drawSnow(ts / 1000, dt);
      ctx.globalCompositeOperation = 'lighter';
      drawBokeh(ts / 1000, dt); if (home) drawStars(ts / 1000);
      if (home && BOOST) {
        next -= dt * 1000; if (next <= 0) { volley(); next = P === 'nye' ? 1800 + Math.random() * 1600 : 2600 + Math.random() * 2000; }
        for (var i = rockets.length - 1; i >= 0; i--) {
          var r = rockets[i]; r.t += r.t < 0 ? dt : dt / r.d; if (r.t < 0) continue; var e = 1 - Math.pow(1 - Math.min(r.t, 1), 2), x = r.x + (r.tx - r.x) * e, y = r.y + (r.ty - r.y) * e;
          ctx.strokeStyle = 'rgba(230,240,255,.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 14); ctx.stroke();
          if (r.t >= 1) { burst(x, y); rockets.splice(i, 1); }
        }
        for (var j = parts.length - 1; j >= 0; j--) {
          var p = parts[j]; p.life += dt; if (p.life > p.max) { parts.splice(j, 1); continue; }
          p.px = p.x; p.py = p.y; var drag = Math.pow(.18, dt); p.vx *= drag; p.vy = p.vy * drag + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.strokeStyle = p.c; ctx.globalAlpha = Math.max(1 - p.life / p.max, 0); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x - p.vx * .05, p.y - p.vy * .05); ctx.lineTo(p.x, p.y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = 'source-over'; raf = requestAnimationFrame(frame);
    }
    function go() { if (on || reduce) return; on = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    function stop() { on = false; cancelAnimationFrame(raf); }
    size();
    if (reduce) { ctx.globalCompositeOperation = 'lighter'; drawBokeh(0, 0); return; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { en[0].isIntersecting && !document.hidden ? go() : stop(); }, { threshold: 0 }).observe(sec); else go();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : go(); });
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
  }

  function decorate(home) {
    var bs = '<svg viewBox="0 0 60 130" class="fest-bauble"><defs><radialGradient id="fbg#" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfe3f5"/><stop offset="1" stop-color="#6f9bc4"/></radialGradient></defs><line x1="30" y1="0" x2="30" y2="30" stroke="#9fb6cc" stroke-width="1.2"/><rect x="22" y="28" width="16" height="9" rx="2.5" fill="#c9d6e2"/><rect x="27" y="24" width="6" height="5" rx="2" fill="#9fb6cc"/><circle cx="30" cy="70" r="33" fill="url(#fbg#)"/><path d="M8 62Q30 74 52 62" fill="none" stroke="#f2d98a" stroke-width="3" stroke-opacity=".85"/><path d="M9 78Q30 90 51 78" fill="none" stroke="#f2d98a" stroke-width="1.6" stroke-opacity=".6"/><path d="M16 52a22 22 0 0 1 14-14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/></svg>';
    var bw = document.createElement('div'); bw.className = 'fest-baubles'; bw.setAttribute('aria-hidden', 'true');
    bw.innerHTML = '<span class="b1">' + bs.replace(/#"/g, '1"').replace(/#\)/g, '1)') + '</span><span class="b2">' + bs.replace(/#"/g, '2"').replace(/#\)/g, '2)') + '</span>';
    home.appendChild(bw);
    var g = document.createElement('div'); g.className = 'fest-gift'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<svg viewBox="0 0 92 84" fill="none" stroke="#cfe3f5" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="12" y="38" width="68" height="40" rx="3" fill="rgba(188,217,242,.10)"/><rect x="7" y="27" width="78" height="14" rx="3" fill="rgba(188,217,242,.16)"/><path d="M46 27v51"/><path d="M46 27C38 14 22 14 24 22c2 7 16 6 22 5M46 27C54 14 70 14 68 22c-2 7-16 6-22 5"/><path class="tw" d="M82 6c.6 4.4 2.4 6.4 7 7.6-4.6 1.2-6.4 3.2-7 7.6-.6-4.4-2.4-6.4-7-7.6 4.6-1.2 6.4-3.2 7-7.6z" stroke="none"/><path class="tw tw2" d="M12 8c.4 3 1.6 4.4 4.8 5.2-3.2.8-4.4 2.2-4.8 5.2-.4-3-1.6-4.4-4.8-5.2 3.2-.8 4.4-2.2 4.8-5.2z" stroke="none"/></svg>';
    home.appendChild(g);
  }

  function init() {
    bar();
    var home = document.querySelector('.hero-video-sec');
    if (home) { scene(home, true); decorate(home); }
    else { var ph = document.querySelector('.page-hero'); if (ph) scene(ph, false); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
