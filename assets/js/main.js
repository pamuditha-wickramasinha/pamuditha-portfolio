/* Portfolio interactions: theme toggle, cursor glow, count-up, reveal, nav highlight */
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle
document.getElementById('theme-toggle').addEventListener('click', function () {
  var root = document.documentElement;
  var cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  var next = cur === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cursor glow (desktop with a mouse only)
if (!reducedMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  var glowFrame;
  addEventListener('pointermove', function (e) {
    cancelAnimationFrame(glowFrame);
    glowFrame = requestAnimationFrame(function () {
      document.body.style.setProperty('--mx', e.clientX + 'px');
      document.body.style.setProperty('--my', e.clientY + 'px');
    });
  }, { passive: true });
}

// Count-up numbers ("~70%", "99.9%", "10K+" keep their prefix, suffix and decimals)
function countUp(el) {
  var m = el.textContent.match(/^(\D*)([\d.]+)(.*)$/);
  if (!m) return;
  var target = parseFloat(m[2]), decimals = (m[2].split('.')[1] || '').length, start = null;
  function step(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / 1200, 1), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = m[1] + (target * eased).toFixed(decimals) + m[3];
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if (!reducedMotion && 'IntersectionObserver' in window) {
  var counter = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); counter.unobserve(e.target); } });
  }, { threshold: 0.6 });
  document.querySelectorAll('.glance b, .hl b').forEach(function (el) { counter.observe(el); });
}

// Reveal on scroll + highlight current section in the left nav
var links = document.querySelectorAll('.toc a');
if ('IntersectionObserver' in window) {
  var reveal = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });

  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
} else {
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
}
