document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }
  // seamless marquee: duplicate the track content so the loop never jumps
  document.querySelectorAll('.marquee-track').forEach(function (t) {
    t.innerHTML += t.innerHTML;
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal, .reveal-group').forEach(function (el) { io.observe(el); });
  document.querySelector('.hero').classList.add('visible');
  // one video at a time: starting one pauses all the others
  var videos = [].slice.call(document.querySelectorAll('video'));
  document.addEventListener('play', function (e) {
    videos.forEach(function (v) { if (v !== e.target && !v.paused) v.pause(); });
  }, true);
  // pause a video that is scrolled off screen, or when the tab is hidden
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        var v = e.target;
        if (!e.isIntersecting && !v.paused && document.fullscreenElement !== v && !v.webkitDisplayingFullscreen) v.pause();
      });
    });
    videos.forEach(function (v) { vio.observe(v); });
    var mio = new IntersectionObserver(function (list) {
      list.forEach(function (e) { e.target.classList.toggle('paused', !e.isIntersecting); });
    });
    document.querySelectorAll('.marquee').forEach(function (m) { mio.observe(m); });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) videos.forEach(function (v) { v.pause(); });
  });
});

// Scroll choreography: items arrive one by one, from the side or from below.
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el); el.classList.add('in');
      setTimeout(function () { el.classList.remove('pop', 'from-l', 'from-r', 'in'); el.style.transitionDelay = ''; }, 1800);
    });
  }, { threshold: 0.12 });
  function add(sel, dir) {
    document.querySelectorAll(sel).forEach(function (el) {
      var i = [].indexOf.call(el.parentNode.children, el);
      el.classList.add('pop'); if (dir) el.classList.add(dir);
      el.style.transitionDelay = (i % 4) * 0.13 + 's'; io.observe(el);
    });
  }
  add('.about-photo', 'from-l'); add('.about-grid > div:not(.about-photo) > *', 'from-r');
  add('.resume-photo', 'from-r'); add('.resume-lines > *', 'from-l');
  add('.card,.skill-group,.vrow figure,.xp-card,.contact-card,.cert-list li,.edu');
  var foot = document.querySelector('footer'); if (foot) io.observe(foot);
  var img = document.querySelector('.hero-photo img'), name = document.querySelector('.hero h1'), tick = false;
  if (img && name && matchMedia('(min-width: 761px)').matches) {
    addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false; var y = Math.min(scrollY, 900);
        img.style.translate = '0 ' + y * 0.14 + 'px'; name.style.translate = '0 ' + y * -0.12 + 'px';
      });
    }, { passive: true });
  }
})();
