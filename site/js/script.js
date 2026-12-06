(function () {
  var html = document.documentElement;
  var buttons = document.querySelectorAll('.lang button');

  function apply(lang) {
    html.setAttribute('lang', lang);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang));
    });
    document.title = lang === 'es'
      ? 'Edwar Morales — Senior Software Engineer (C#/.NET · Node.js/TypeScript · React)'
      : 'Edwar Morales — Senior Software Engineer (C#/.NET · Node.js/TypeScript · React)';
  }

  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try {
      var saved = localStorage.getItem('portfolio-lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.language || 'es').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'es';
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-set');
      apply(lang);
      try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
    });
  });

  apply(initial());
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
