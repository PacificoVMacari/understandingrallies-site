document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

var header = document.getElementById('site-header');
if (header) {
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

// Mark the current page in the main navigation
var here = location.pathname.replace(/index\.html$/, '');
document.querySelectorAll('.nav-links a').forEach(function (a) {
  var path = a.getAttribute('href');
  if (path !== '/' && path.indexOf('#') === -1 && here.indexOf(path) === 0) a.setAttribute('aria-current', 'page');
});
