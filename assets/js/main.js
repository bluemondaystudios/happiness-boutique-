(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var WHATSAPP = '27769775069';

  // Year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Sticky header shadow
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var setNav = function (open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', function () { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Gallery filters
  var items = Array.prototype.slice.call(document.querySelectorAll('#gallery li'));
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      items.forEach(function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-cat') === f); });
    });
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var current = 0;
  var visible = function () { return items.filter(function (li) { return !li.hidden; }); };
  var show = function (li) {
    var a = li.querySelector('a');
    var img = li.querySelector('img');
    lbImg.src = a.getAttribute('href');
    lbImg.alt = img.alt;
    lbCap.textContent = a.getAttribute('data-caption') || '';
  };
  var step = function (dir) {
    var list = visible();
    current = (current + dir + list.length) % list.length;
    show(list[current]);
  };

  document.getElementById('gallery').addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || typeof lb.showModal !== 'function') return;
    e.preventDefault();
    var li = a.closest('li');
    current = visible().indexOf(li);
    show(li);
    lb.showModal();
  });
  lb.addEventListener('click', function (e) {
    var action = e.target.getAttribute('data-lb');
    if (action === 'close' || e.target === lb) lb.close();
    else if (action === 'prev') step(-1);
    else if (action === 'next') step(1);
  });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  // Swipe on touch screens
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  // Enquiry form -> WhatsApp
  var form = document.getElementById('enquiry-form');
  var err = document.getElementById('form-error');
  var fields = form.elements;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = fields.name.value.trim();
    if (!name) {
      err.hidden = false;
      fields.name.setAttribute('aria-invalid', 'true');
      fields.name.focus();
      return;
    }
    err.hidden = true;
    fields.name.removeAttribute('aria-invalid');

    var party = Array.prototype.slice.call(form.querySelectorAll('input[name="party"]:checked')).map(function (c) { return c.value; });
    var date = fields.date.value;
    if (date) {
      var d = new Date(date + 'T00:00:00');
      if (!isNaN(d)) date = d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    var lines = [
      'Hello Happiness Boutique,',
      '',
      'My name is ' + name + ' and I would like to enquire about dress hire.',
      'Occasion: ' + fields.event.value
    ];
    if (date) lines.push('Date: ' + date);
    if (party.length) lines.push('Dressing: ' + party.join(', '));
    if (fields.message.value.trim()) lines.push('', fields.message.value.trim());

    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
