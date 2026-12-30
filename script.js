/* =========================================================
   PRITESH MAHAJAN — PORTFOLIO
   Vanilla JavaScript · no dependencies
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Config ---------- */
  const CONTACT_EMAIL = 'priteshmahajan85@gmail.com';
  const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact'];
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- Environment checks ---------- */
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const prefersReducedMotion = () => motionQuery.matches;
  const hasFinePointer = () => pointerQuery.matches;

  /* ---------- Helpers ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* =======================================================
     1. Dynamic copyright year
     ======================================================= */
  const initYear = () => {
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  /* =======================================================
     2. Page load reveal (hero entrance)
     ======================================================= */
  const initPageLoad = () => {
    const reveal = () => document.body.classList.add('is-loaded');
    // Double rAF lets the initial styles paint before transitions start.
    requestAnimationFrame(() => requestAnimationFrame(reveal));
    // Fallback: rAF can be paused in hidden tabs. Never leave the hero hidden.
    window.setTimeout(reveal, 400);
  };

  /* =======================================================
     3. Header state, scroll progress, active nav section
     ======================================================= */
  const initScrollUI = () => {
    const header = $('#siteHeader');
    const progressBar = $('#scrollProgress');
    const navLinks = $$('[data-nav]');
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (progressBar) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      }

      if (sections.length && navLinks.length) {
        // A section is active once its top edge passes just below the fixed navbar.
        const probe = (header ? header.offsetHeight : 80) + 24;
        let currentId = sections[0].id;

        for (const section of sections) {
          if (section.getBoundingClientRect().top <= probe) currentId = section.id;
        }

        // At the very bottom, keep the last section active.
        if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
          currentId = sections[sections.length - 1].id;
        }

        navLinks.forEach((link) => {
          const isActive = link.dataset.nav === currentId;
          link.classList.toggle('is-active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  };

  /* =======================================================
     4. Mobile menu
     ======================================================= */
  const initMobileMenu = () => {
    const toggle = $('#navToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;

    const links = $$('[data-menu-link]', menu);
    const focusableSelector = 'a[href], button:not([disabled])';
    const desktopQuery = window.matchMedia('(min-width: 901px)');

    const isOpen = () => menu.classList.contains('is-open');

    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);

      if (open) {
        window.setTimeout(() => {
          const first = $('a[href]', menu);
          if (first) first.focus({ preventScroll: true });
        }, 120);
      }
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    links.forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    // Close on Escape and keep focus inside the menu while it is open.
    document.addEventListener('keydown', (event) => {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        setOpen(false);
        toggle.focus({ preventScroll: true });
        return;
      }

      if (event.key === 'Tab') {
        const items = $$(focusableSelector, menu);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Close the menu if the viewport grows to desktop size.
    const onBreakpoint = (event) => {
      if (event.matches && isOpen()) setOpen(false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', onBreakpoint);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(onBreakpoint);
    }
  };

  /* =======================================================
     5. Scroll-triggered reveals
     ======================================================= */
  const initReveals = () => {
    const items = $$('[data-reveal]');
    if (!items.length) return;

    const showAll = () => items.forEach((el) => el.classList.add('is-visible'));

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -6% 0px' }
    );

    items.forEach((el) => observer.observe(el));

    // If the user turns on reduced motion later, show everything.
    const onMotionChange = (event) => {
      if (event.matches) {
        observer.disconnect();
        showAll();
      }
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', onMotionChange);
    }
  };

  /* =======================================================
     6. Card spotlight + project image parallax (desktop only)
     ======================================================= */
  const initSpotlight = () => {
    const cards = $$('[data-spotlight]');
    if (!cards.length || !hasFinePointer()) return;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    cards.forEach((card) => {
      const preview = $('.project-card__preview', card);
      const allowParallax = Boolean(preview) && !prefersReducedMotion();

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        // Very slight image shift toward the pointer (max 4px).
        if (allowParallax) {
          const px = clamp((x / rect.width - 0.5) * 8, -4, 4);
          const py = clamp((y / rect.height - 0.5) * 6, -3, 3);
          preview.style.setProperty('--px', `${px.toFixed(2)}px`);
          preview.style.setProperty('--py', `${py.toFixed(2)}px`);
        }
      });

      if (preview) {
        card.addEventListener('pointerleave', () => {
          preview.style.removeProperty('--px');
          preview.style.removeProperty('--py');
        });
      }
    });
  };

  /* =======================================================
     7. Magnetic buttons (pointer-fine devices only)
     ======================================================= */
  const initMagnetic = () => {
    if (!hasFinePointer() || prefersReducedMotion()) return;

    $$('[data-magnetic]').forEach((el) => {
      const strength = 7;

      el.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        const tx = (x / rect.width) * strength * 2;
        const ty = (y / rect.height) * strength * 2;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });

      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  };

  /* =======================================================
     8. Cursor glow (pointer-fine devices only)
     ======================================================= */
  const initCursor = () => {
    const glow = $('#cursorGlow');
    if (!glow || !hasFinePointer() || prefersReducedMotion()) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const glowPos = { ...target };
    let started = false;
    let rafId = 0;

    const render = () => {
      glowPos.x += (target.x - glowPos.x) * 0.1;
      glowPos.y += (target.y - glowPos.y) * 0.1;

      glow.style.transform = `translate3d(${glowPos.x.toFixed(1)}px, ${glowPos.y.toFixed(1)}px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    document.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;

      if (!started) {
        started = true;
        glowPos.x = target.x;
        glowPos.y = target.y;
        glow.classList.add('is-on');
        rafId = requestAnimationFrame(render);
      }
    }, { passive: true });

    document.documentElement.addEventListener('pointerleave', () => {
      glow.classList.remove('is-on');
    }, { passive: true });

    // Pause the loop when the tab is hidden.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (started) {
        rafId = requestAnimationFrame(render);
      }
    });
  };

  /* =======================================================
     8b. Hero cursor light (desktop pointer devices only)
     ======================================================= */
  const initHeroLight = () => {
    const light = $('#heroLight');
    const hero = $('#home');
    if (!light || !hero || !hasFinePointer() || prefersReducedMotion()) return;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let isActive = false;
    let rafId = 0;

    const render = () => {
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      light.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(render);
    };

    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;

      if (!isActive) {
        isActive = true;
        pos.x = target.x;
        pos.y = target.y;
        light.classList.add('is-on');
        rafId = requestAnimationFrame(render);
      }
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      isActive = false;
      light.classList.remove('is-on');
      cancelAnimationFrame(rafId);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (isActive) {
        rafId = requestAnimationFrame(render);
      }
    });
  };

  /* =======================================================
     9. Contact form (client validation + mailto fallback)
     ======================================================= */
  const initContactForm = () => {
    const form = $('#contactForm');
    if (!form) return;

    const submitBtn = $('#formSubmit', form);
    const statusEl = $('#formStatus', form);
    const submitLabel = submitBtn ? $('.btn__label', submitBtn) : null;
    const defaultLabel = submitLabel ? submitLabel.textContent : 'Send Message';

    const fields = {
      name: {
        el: $('#name', form),
        errorEl: $('#nameError', form),
        validate(value) {
          if (!value.trim()) return 'Please enter your name.';
          if (value.trim().length < 2) return 'Your name must be at least 2 characters.';
          return '';
        },
      },
      email: {
        el: $('#email', form),
        errorEl: $('#emailError', form),
        validate(value) {
          const v = value.trim();
          if (!v) return 'Please enter your email address.';
          if (!EMAIL_RE.test(v)) return 'Please enter a valid email address, like name@example.com.';
          return '';
        },
      },
      subject: {
        el: $('#subject', form),
        errorEl: $('#subjectError', form),
        validate(value) {
          if (!value.trim()) return 'Please add a subject.';
          if (value.trim().length < 3) return 'The subject must be at least 3 characters.';
          return '';
        },
      },
      message: {
        el: $('#message', form),
        errorEl: $('#messageError', form),
        validate(value) {
          if (!value.trim()) return 'Please write a message.';
          if (value.trim().length < 10) return 'Your message must be at least 10 characters.';
          return '';
        },
      },
    };

    const setFieldState = (field, message) => {
      if (!field.el || !field.errorEl) return;
      const wrapper = field.el.closest('.field');
      field.errorEl.textContent = message;
      if (wrapper) wrapper.classList.toggle('is-invalid', Boolean(message));
      field.el.setAttribute('aria-invalid', String(Boolean(message)));
    };

    const validateField = (field) => {
      if (!field.el) return '';
      const message = field.validate(field.el.value);
      setFieldState(field, message);
      return message;
    };

    const validateAll = () => {
      const invalid = [];
      Object.values(fields).forEach((field) => {
        if (validateField(field)) invalid.push(field);
      });
      return invalid;
    };

    const setStatus = (text, type) => {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.classList.remove('is-success', 'is-error');
      if (type) statusEl.classList.add(type);
    };

    // Live validation after the first change.
    Object.values(fields).forEach((field) => {
      if (!field.el) return;
      field.el.addEventListener('input', () => {
        const wrapper = field.el.closest('.field');
        // Only re-validate if the field already shows an error.
        if (wrapper && wrapper.classList.contains('is-invalid')) validateField(field);
      });
      field.el.addEventListener('blur', () => {
        if (field.el.value.trim()) validateField(field);
      });
    });

    const setLoading = (loading) => {
      if (!submitBtn) return;
      submitBtn.classList.toggle('is-loading', loading);
      submitBtn.disabled = loading;
      if (submitLabel) {
        submitLabel.textContent = loading ? 'Opening email app…' : defaultLabel;
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const invalid = validateAll();

      if (invalid.length) {
        setStatus('Please fix the highlighted fields and try again.', 'is-error');
        const first = invalid[0];
        if (first.el) first.el.focus();
        return;
      }

      const name = fields.name.el.value.trim();
      const email = fields.email.el.value.trim();
      const subject = fields.subject.el.value.trim();
      const message = fields.message.el.value.trim();

      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        message,
      ].join('\n');

      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setLoading(true);
      setStatus('Opening your email app with the message ready to send…', '');

      window.setTimeout(() => {
        window.location.href = mailtoUrl;

        window.setTimeout(() => {
          setLoading(false);
          setStatus(
            'Your email app should now be open. The message is not sent yet — press Send there to finish.',
            'is-success'
          );
        }, 900);
      }, 350);
    });
  };

  /* =======================================================
     10. Back to top
     ======================================================= */
  const initBackToTop = () => {
    const button = $('#toTop');
    if (!button) return;

    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      const homeLink = $('.brand');
      if (homeLink) homeLink.focus({ preventScroll: true });
    });
  };

  /* =======================================================
     11. Boot
     ======================================================= */
  const init = () => {
    initYear();
    initPageLoad();
    initScrollUI();
    initMobileMenu();
    initReveals();
    initSpotlight();
    initMagnetic();
    initCursor();
    initHeroLight();
    initContactForm();
    initBackToTop();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
