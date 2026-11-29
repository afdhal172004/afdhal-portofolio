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
