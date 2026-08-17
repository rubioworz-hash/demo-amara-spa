(function () {
  'use strict';

  // [PENDIENTE: Confirmar número de WhatsApp real] — placeholder no funcional.
  var WHATSAPP_NUMBER = '50400000000';

  /* ============ Header: sombra al hacer scroll ============ */
  var navbar = document.getElementById('navbar');
  function onScroll() { navbar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ Menú hamburguesa (móvil) ============ */
  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');
  function closeMenu() { navMenu.classList.remove('is-open'); hamburger.setAttribute('aria-expanded', 'false'); }
  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }
  hamburger.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) closeMenu();
  });
  navMenu.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });

  /* ============ Scroll reveal ============ */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ============ Filtro combinado: categoría + duración ============ */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var serviceCards = document.querySelectorAll('.service-card');
  var durationFilter = document.getElementById('durationFilter');
  var emptyResults = document.getElementById('emptyResults');
  var activeCategory = 'all';

  function applyFilters() {
    var durationRange = durationFilter.value;
    var visibleCount = 0;
    serviceCards.forEach(function (card) {
      var duration = Number(card.dataset.duration);
      var matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      var matchesDuration = true;
      if (durationRange !== 'all') {
        var parts = durationRange.split('-');
        matchesDuration = duration >= Number(parts[0]) && duration <= Number(parts[1]);
      }
      var visible = matchesCategory && matchesDuration;
      card.classList.toggle('hide', !visible);
      if (visible) visibleCount++;
    });
    emptyResults.hidden = visibleCount > 0;
  }
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });
  durationFilter.addEventListener('change', applyFilters);

  /* ============ Cotizador de citas (modal) ============ */
  var bookingOverlay = document.getElementById('bookingOverlay');
  var bookingModal = document.getElementById('bookingModal');
  var bookingClose = document.getElementById('bookingClose');
  var bookingService = document.getElementById('bookingService');
  var bookingDate = document.getElementById('bookingDate');
  var bookingTime = document.getElementById('bookingTime');
  var bookingName = document.getElementById('bookingName');
  var bookingNotes = document.getElementById('bookingNotes');
  var bookingSummary = document.getElementById('bookingSummary');
  var bookingSubmit = document.getElementById('bookingSubmit');

  // Fecha mínima en hora LOCAL, no UTC (toISOString() convierte a UTC y en
  // Honduras, UTC-6, bloquearía el día actual entre medianoche y las 6 a.m.).
  var now = new Date();
  var localISO = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  bookingDate.min = localISO;

  // Poblar el select de servicios dinámicamente desde las tarjetas del catálogo
  // — una sola fuente de verdad, no una lista duplicada a mano en el HTML.
  document.querySelectorAll('[data-book-service]').forEach(function (btn) {
    var opt = document.createElement('option');
    opt.value = btn.dataset.name;
    opt.dataset.duration = btn.dataset.duration;
    opt.dataset.price = btn.dataset.price;
    opt.textContent = btn.dataset.name + ' — ' + btn.dataset.duration + ' — ' + btn.dataset.price;
    bookingService.appendChild(opt);
  });

  function updateSummary() {
    var selectedOption = bookingService.options[bookingService.selectedIndex];
    var hasService = bookingService.value !== '';
    var hasName = bookingName.value.trim() !== '';
    var hasDate = bookingDate.value !== '';

    bookingSubmit.disabled = !(hasService && hasName && hasDate);

    if (!hasService) {
      bookingSummary.textContent = 'Selecciona un servicio para ver el resumen.';
      return;
    }
    var lines = [
      'Servicio: ' + bookingService.value + ' (' + selectedOption.dataset.duration + ', ' + selectedOption.dataset.price + ')',
    ];
    if (bookingDate.value) lines.push('Fecha: ' + bookingDate.value);
    if (bookingTime.value) lines.push('Hora: ' + bookingTime.value);
    if (bookingName.value.trim()) lines.push('Nombre: ' + bookingName.value.trim());
    if (bookingNotes.value.trim()) lines.push('Notas: ' + bookingNotes.value.trim());
    bookingSummary.textContent = lines.join('\n');
  }
  [bookingService, bookingDate, bookingTime, bookingName, bookingNotes].forEach(function (el) {
    el.addEventListener('input', updateSummary);
    el.addEventListener('change', updateSummary);
  });

  function openBooking(prefill) {
    if (prefill) bookingService.value = prefill;
    updateSummary();
    bookingOverlay.classList.add('is-open');
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    bookingClose.focus();
  }
  function closeBooking() {
    bookingOverlay.classList.remove('is-open');
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
    btn.addEventListener('click', function () { openBooking(''); });
  });
  document.querySelectorAll('[data-book-service]').forEach(function (btn) {
    btn.addEventListener('click', function () { openBooking(btn.dataset.name); });
  });
  bookingClose.addEventListener('click', closeBooking);
  bookingOverlay.addEventListener('click', closeBooking);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bookingModal.classList.contains('is-open')) closeBooking();
  });

  bookingSubmit.addEventListener('click', function () {
    if (bookingSubmit.disabled) return;
    var selectedOption = bookingService.options[bookingService.selectedIndex];
    var lines = [
      'Hola AMARA, quisiera reservar la siguiente cita:',
      'Servicio: ' + bookingService.value + ' (' + selectedOption.dataset.duration + ', ' + selectedOption.dataset.price + ')',
      'Fecha: ' + bookingDate.value,
    ];
    if (bookingTime.value) lines.push('Hora: ' + bookingTime.value);
    lines.push('Nombre: ' + bookingName.value.trim());
    if (bookingNotes.value.trim()) lines.push('Notas: ' + bookingNotes.value.trim());
    var text = encodeURIComponent(lines.join('\n'));
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank', 'noopener');
  });
})();
