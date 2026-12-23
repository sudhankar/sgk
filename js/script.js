'use strict';

// Main WhatsApp contact — country code + number, digits only.
const WHATSAPP_NUMBER = '919336761769';

const documentRoot = document.documentElement;
documentRoot.classList.add('js-ready');

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const siteHeader = document.querySelector('.site-header');
const toast = document.querySelector('#site-toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 5200);
}

function isWhatsAppConfigured() {
  return /^\d{10,15}$/.test(WHATSAPP_NUMBER) && !WHATSAPP_NUMBER.includes('X');
}

function openWhatsApp(message) {
  if (!isWhatsAppConfigured()) {
    showToast('WhatsApp नंबर सेट नहीं है। js/script.js में WHATSAPP_NUMBER जाँचें।');
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  primaryNav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
    primaryNav.classList.toggle('is-open', willOpen);
    document.body.classList.toggle('menu-open', willOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

// All enquiry links share the same business number and use service-specific messages.
document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    closeMenu();
    openWhatsApp(link.dataset.whatsapp || 'Hello SAD GURU KRIPA COMPUTERS, I have an enquiry.');
  });
});

// Subtle sticky-header treatment.
function updateHeader() {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// Sequential word-by-word introduction. Later paragraphs stay hidden until their turn.
const typingLines = [...document.querySelectorAll('[data-typewriter]')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (typingLines.length) {
  const originalLines = typingLines.map((line) => line.textContent.trim());
  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

  if (reduceMotion) {
    typingLines.forEach((line) => line.classList.add('is-complete'));
  } else {
    // Clear both lines before first paint: no full paragraph flashes ahead of the typing effect.
    typingLines.forEach((line) => {
      line.textContent = '';
      line.classList.add('is-pending');
    });

    const runTyping = async () => {
      await wait(650);
      for (let lineIndex = 0; lineIndex < typingLines.length; lineIndex += 1) {
        const line = typingLines[lineIndex];
        const words = originalLines[lineIndex].split(/\s+/);
        line.classList.remove('is-pending');
        line.classList.add('is-typing');
        for (let wordIndex = 0; wordIndex < words.length; wordIndex += 1) {
          line.textContent += `${wordIndex ? ' ' : ''}${words[wordIndex]}`;
          await wait(/[.,]$/.test(words[wordIndex]) ? 170 : 105);
        }
        line.classList.remove('is-typing');
        line.classList.add('is-complete');
        if (lineIndex < typingLines.length - 1) await wait(350);
      }
    };
    runTyping();
  }
}

// Alternate service/approach cards from opposite directions for a calm staggered entrance.
[['.service-card', '.services-grid'], ['.why-item', '.why-grid']].forEach(([itemSelector, gridSelector]) => {
  document.querySelectorAll(gridSelector).forEach((grid) => {
    [...grid.querySelectorAll(itemSelector)].forEach((item, index) => {
      item.classList.add(index % 2 === 0 ? 'reveal-from-left' : 'reveal-from-right');
    });
  });
});

// Reveal content only as it enters the viewport. Fall back to visible content where unsupported.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Counts describe website service categories, not business performance claims.
const counters = document.querySelectorAll('[data-count]');
function animateCounters() {
  counters.forEach((counter) => {
    const target = Number.parseInt(counter.dataset.count, 10);
    if (!Number.isFinite(target)) return;
    if (reduceMotion || !('requestAnimationFrame' in window)) {
      counter.textContent = String(target);
      return;
    }
    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });
}
animateCounters();

// Highlight the current navigation item based on the visible section.
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window && sections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));
}

// The enquiry form builds a message containing every submitted field and opens WhatsApp.
const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const formData = new FormData(enquiryForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (phone.replace(/[\s()+.-]/g, '').length < 7) {
      showToast('कृपया सही संपर्क नंबर दर्ज करें।');
      document.querySelector('#customer-phone')?.focus();
      return;
    }

    const whatsappMessage = [
      'Hello SAD GURU KRIPA COMPUTERS,',
      '',
      'I would like to make an enquiry.',
      `Customer name: ${name}`,
      `Customer phone: ${phone}`,
      `Service required: ${service}`,
      message ? `Message: ${message}` : '',
      '',
      'Sent from the SAD GURU KRIPA COMPUTERS website.'
    ].filter(Boolean).join('\n');

    openWhatsApp(whatsappMessage);
  });
}

// Footer navigation: explicitly scroll to the document top, including on mobile browsers.
const backToTopLink = document.querySelector('[data-back-to-top]');
if (backToTopLink) {
  backToTopLink.addEventListener('click', (event) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (window.location.hash !== '#top') window.history.replaceState(null, '', '#top');
  });
}

// Keep the developer credit visually clickable but silent until its website URL is added.
// Replace href="#" on [data-developer-credit] with the real URL when it is available.
const developerCredit = document.querySelector('[data-developer-credit]');
if (developerCredit) {
  developerCredit.addEventListener('click', (event) => {
    if (!developerCredit.getAttribute('href') || developerCredit.getAttribute('href') === '#') {
      event.preventDefault();
    }
  });
}

// Keep the copyright year current.
const yearNode = document.querySelector('#current-year');
if (yearNode) yearNode.textContent = String(new Date().getFullYear());
