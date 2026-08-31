/**
 * portfolio-animations.js
 * Vanilla JS behaviour for Harjinder Kumar's portfolio.
 * Loaded as an external script (see components/Portfolio.jsx via next/script).
 * No dependencies. Safe to re-run (guards against double-init on fast refresh).
 */
(function () {
  if (window.__hkPortfolioInit) return;
  window.__hkPortfolioInit = true;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- 1. Typing effect for the hero role line ---------- */
  function initTyping() {
    var el = document.getElementById('hk-typed');
    if (!el) return;
    var phrases = JSON.parse(el.getAttribute('data-phrases') || '[]');
    if (!phrases.length) return;

    var textSpan = document.createElement('span');
    var cursorSpan = document.createElement('span');
    cursorSpan.className = 'hk-typed-cursor';
    cursorSpan.textContent = '\u00A0';
    el.textContent = '';
    el.appendChild(textSpan);
    el.appendChild(cursorSpan);

    var phraseIndex = 0, charIndex = 0, deleting = false;

    function tick() {
      var current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        textSpan.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          return setTimeout(tick, 1400);
        }
      } else {
        charIndex--;
        textSpan.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
  }

  /* ---------- 2. Scroll reveal via IntersectionObserver ---------- */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 3. Animated skill bars ---------- */
  function initSkillBars() {
    var bars = document.querySelectorAll('.hk-skill-fill');
    if (!bars.length || !('IntersectionObserver' in window)) {
      bars.forEach(function (b) { b.style.width = b.getAttribute('data-value') + '%'; });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var bar = entry.target;
            bar.style.width = bar.getAttribute('data-value') + '%';
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach(function (b) { observer.observe(b); });
  }

  /* ---------- 4. Cursor glow that follows the pointer in the hero ---------- */
  function initCursorGlow() {
    var glow = document.querySelector('.hk-cursor-glow');
    var hero = document.querySelector('.hk-hero');
    if (!glow || !hero) return;

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      glow.style.opacity = '1';
      glow.style.left = e.clientX - rect.left + hero.offsetLeft + 'px';
      glow.style.top = e.clientY + window.scrollY + 'px';
    });
    hero.addEventListener('mouseleave', function () {
      glow.style.opacity = '0';
    });
  }

  /* ---------- 5. Active nav link on scroll + mobile toggle ---------- */
  function initNav() {
    var links = document.querySelectorAll('.hk-nav-links a');
    var sections = Array.prototype.map.call(links, function (a) {
      var id = a.getAttribute('href').replace('#', '');
      return document.getElementById(id);
    }).filter(Boolean);

    function onScroll() {
      var pos = window.scrollY + 120;
      sections.forEach(function (sec, i) {
        var inView = sec.offsetTop <= pos && sec.offsetTop + sec.offsetHeight > pos;
        links[i].classList.toggle('is-active', inView);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var toggle = document.querySelector('.hk-nav-toggle');
    var linkWrap = document.querySelector('.hk-nav-links');
    if (toggle && linkWrap) {
      toggle.addEventListener('click', function () {
        linkWrap.classList.toggle('is-open');
      });
      links.forEach(function (a) {
        a.addEventListener('click', function () { linkWrap.classList.remove('is-open'); });
      });
    }
  }

  ready(function () {
    initTyping();
    initScrollReveal();
    initSkillBars();
    initCursorGlow();
    initNav();
  });
})();