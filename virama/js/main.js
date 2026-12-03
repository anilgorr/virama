/* ============================================================
   VIRAMA FARM STAY — main.js
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. MOBILE NAV TOGGLE ─────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  function openNav() {
    hamburger && hamburger.classList.add('open');
    mobileNav && mobileNav.classList.add('open');
    navOverlay && navOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    hamburger && hamburger.classList.remove('open');
    mobileNav && mobileNav.classList.remove('open');
    navOverlay && navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger && hamburger.addEventListener('click', function () {
    this.classList.contains('open') ? closeNav() : openNav();
  });

  navOverlay && navOverlay.addEventListener('click', closeNav);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* ── 2. STICKY NAV (scrolled class) ──────────────────── */
  const navbar = document.querySelector('.navbar');

  function handleNavScroll() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── 3. FAQ ACCORDION ─────────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Allow multiple open — just toggle this one
      item.classList.toggle('open', !isOpen);

      if (!isOpen) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = '0';
      }
    });
  });

  /* ── 4. SCROLL ANIMATIONS (IntersectionObserver) ──────── */
  const fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.intersectionRatio >= 0.1) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── 5. GALLERY LIGHTBOX ──────────────────────────────── */
  const lightbox = document.querySelector('.lightbox');
  const lightboxLabel = document.querySelector('.lightbox__label');
  const lightboxClose = document.querySelector('.lightbox__close');
  const lightboxPrev = document.querySelector('.lightbox__prev');
  const lightboxNext = document.querySelector('.lightbox__next');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  let currentLightboxIndex = 0;

  function openLightbox(index) {
    if (!lightbox) return;
    currentLightboxIndex = index;
    const item = galleryItems[index];
    const label = item ? (item.dataset.label || 'Virama Farm Stay') : '';
    if (lightboxLabel) lightboxLabel.textContent = label;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function lightboxNavigate(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + galleryItems.length) % galleryItems.length;
    openLightbox(currentLightboxIndex);
  }

  galleryItems.forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
  });

  lightboxClose && lightboxClose.addEventListener('click', closeLightbox);
  lightbox && lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxPrev && lightboxPrev.addEventListener('click', function () { lightboxNavigate(-1); });
  lightboxNext && lightboxNext.addEventListener('click', function () { lightboxNavigate(1); });

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxNavigate(-1);
    if (e.key === 'ArrowRight') lightboxNavigate(1);
  });

  /* ── 6. WHATSAPP BOOKING FORM ─────────────────────────── */
  const bookForm = document.getElementById('bookForm');

  bookForm && bookForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = (document.getElementById('name') || {}).value || '';
    const phone = (document.getElementById('phone') || {}).value || '';
    const guests = (document.getElementById('guests') || {}).value || '';
    const checkin = (document.getElementById('checkin') || {}).value || '';
    const checkout = (document.getElementById('checkout') || {}).value || '';
    const dayType = (document.getElementById('dayType') || {}).value || '';
    const notes = (document.getElementById('notes') || {}).value || '';

    const msg = [
      'Hi Radha K, I would like to book Virama Farm Stay.',
      name ? 'Name: ' + name : '',
      phone ? 'Phone: ' + phone : '',
      guests ? 'Guests: ' + guests : '',
      checkin ? 'Check-in: ' + checkin : '',
      checkout ? 'Check-out: ' + checkout : '',
      dayType ? 'Day type: ' + dayType : '',
      notes ? 'Notes: ' + notes : ''
    ].filter(Boolean).join('\n');

    const url = 'https://wa.me/919886523779?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener,noreferrer');

    // Show thank-you
    const thankYou = document.getElementById('thankYou');
    if (thankYou) {
      thankYou.style.display = 'block';
      bookForm.style.display = 'none';
    }
  });

  /* ── 7. SMOOTH SCROLL for anchor links ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── 8. ACTIVE NAV LINK ───────────────────────────────── */
  (function setActiveNav() {
    const path = window.location.pathname.replace(/\/$/, '') || '/index';
    document.querySelectorAll('.navbar__links a, .mobile-nav__links a').forEach(function (link) {
      const href = (link.getAttribute('href') || '').replace(/\/$/, '') || '/index';
      if (path === href || (href !== '/' && path.startsWith(href))) {
        link.classList.add('active');
      }
    });
  })();

})();
