// Navigasi mobile, tombol salin, dan penanda menu aktif.
(function () {
  var btn = document.querySelector('.nav-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Tutup' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) btn.click();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { btn.click(); btn.focus(); }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () { b.textContent = 'Tersalin'; setTimeout(function () { b.textContent = 'Salin'; }, 1600); };
      var fail = function () { b.textContent = 'Salin manual'; };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fail); else fail();
    });
  });

  // Tandai menu sesuai bagian yang sedang terlihat.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) map[s.id] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          map[en.target.id].setAttribute('aria-current', 'page');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  // Video TAYA: putar tanpa suara saat terlihat, jeda saat keluar layar.
  // Tidak berjalan otomatis bila pengunjung memilih "kurangi gerakan".
  var vids = document.querySelectorAll('.vids video');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && vids.length && !still) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p) p.catch(function () {}); }
        else if (!v.paused) { v.pause(); }
      });
    }, { threshold: 0.6 });
    vids.forEach(function (v) { vo.observe(v); });
  }
})();

// Penanda tombol "Pilih fokus" yang aktif
(function () {
  var f = document.documentElement.getAttribute('data-fokus') || '';
  document.querySelectorAll('.fokus-switch a').forEach(function (a) {
    if (a.getAttribute('data-f') === f) a.setAttribute('aria-current', 'true');
  });
})();

// Animasi: kemunculan saat digulir, bilah tumbuh, hitung angka, bilah kemajuan baca.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js')) return;

  var bar = document.createElement('div');
  bar.className = 'read-bar'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var head = document.querySelector('.site-head');
  var tick = false;
  function onScroll() {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      var h = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
      if (head) head.classList.toggle('scrolled', scrollY > 8);
      tick = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (!('IntersectionObserver' in window)) { root.classList.remove('js'); return; }

  var sel = '.sec-head, .lead, .roles > div, .skills > *, .certs > *, h3, .tbl-wrap, .sk-audit > div, .sk-two > div, .sk-road > div, .ig-plan > *, .ig-tpl figure, .ig-audit > *, .ig-ba > *, .vids > *, .doc-row figure, .doc-main, .feature .wrap > *, .contact .wrap > *, .sk-bars, .mm > *, .mm-grid > *, details, .band .wrap > p';
  var els = Array.prototype.slice.call(document.querySelectorAll('main ' + sel));
  els = els.filter(function (e) { return !e.closest('.hero') && !e.closest('.rv') || e.classList.contains('sk-bars'); });
  els.forEach(function (e) {
    e.classList.add('rv');
    if (e.matches('.ig-tpl figure, .doc-row figure, .doc-main, .vids > *')) e.classList.add('rv-img');
    var idx = Array.prototype.indexOf.call(e.parentNode.children, e);
    e.style.setProperty('--d', Math.min(idx, 5) * 0.09 + 's');
  });
  document.querySelectorAll('.sk-bars').forEach(function (b) {
    b.querySelectorAll('.sk-track').forEach(function (t, i) { t.firstElementChild && t.firstElementChild.style.setProperty('--i', i); });
  });

  function count(el) {
    var raw = el.textContent, m = raw.match(/[\d.,]+/);
    if (!m) return;
    var n = parseFloat(m[0].replace(/\./g, '').replace(',', '.'));
    if (isNaN(n)) return;
    var suffix = raw.slice(m.index + m[0].length), t0 = null, dur = 1400;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - k, 3)));
      el.textContent = v.toLocaleString('id-ID') + suffix;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    requestAnimationFrame(step);
  }

  var io2 = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var e = en.target; e.classList.add('in'); io2.unobserve(e);
      if (e.matches('.sk-bars')) e.querySelectorAll('b').forEach(count);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io2.observe(e); });
})();
