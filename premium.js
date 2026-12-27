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
