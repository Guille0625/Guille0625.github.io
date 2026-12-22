// Idioma y tema, recordados en el navegador si se puede
(function () {
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lang = get('lang') || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  var theme = get('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('lang', lang);
  root.setAttribute('data-theme', theme);

  document.addEventListener('DOMContentLoaded', function () {
    var langBtn = document.getElementById('lang-btn');
    var themeBtn = document.getElementById('theme-btn');
    var menuBtn = document.getElementById('menu-btn');
    var nav = document.querySelector('.nav');

    function paint() {
      if (langBtn) langBtn.textContent = root.getAttribute('lang') === 'es' ? 'EN' : 'ES';
      if (themeBtn) themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
      if (themeBtn) themeBtn.setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Modo claro / Light mode' : 'Modo oscuro / Dark mode');
    }
    paint();

    if (langBtn) langBtn.addEventListener('click', function () {
      var l = root.getAttribute('lang') === 'es' ? 'en' : 'es';
      root.setAttribute('lang', l); set('lang', l); paint();
    });
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', t); set('theme', t); paint();
    });
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () { nav.classList.toggle('open'); });
      nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') nav.classList.remove('open'); });
    }

    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
