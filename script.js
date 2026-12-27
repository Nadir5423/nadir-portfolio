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
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal, .reveal-group').forEach(function (el) { io.observe(el); });
  document.querySelector('.hero').classList.add('visible');
  document.querySelectorAll('video').forEach(function (video) {
    video.addEventListener('play', function () {
      document.querySelectorAll('video').forEach(function (otherVideo) {
        if (otherVideo !== video) otherVideo.pause();
      });
    });
  });
});
