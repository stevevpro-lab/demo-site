(function () {
  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Points de la silhouette : affiche le texte du point choisi
  var spots = document.querySelectorAll('.hotspot');
  var title = document.querySelector('[data-focus-title]');
  var text = document.querySelector('[data-focus-text]');
  spots.forEach(function (spot) {
    spot.addEventListener('click', function () {
      spots.forEach(function (s) { s.classList.remove('is-active'); s.setAttribute('aria-pressed', 'false'); });
      spot.classList.add('is-active');
      spot.setAttribute('aria-pressed', 'true');
      if (title) title.textContent = spot.dataset.title;
      if (text) text.textContent = spot.dataset.text;
    });
  });

  // Apparition douce au défilement
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
