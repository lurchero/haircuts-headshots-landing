/* ============================================================
   ERNIE'S IN THE CUT — motion.js (v2.1)
   The site's ONLY client JS. Implements Part 6 of the spec:
   reveals · menu · magnetic CTAs · hero light sweep + dust ·
   WRECKA STOW crate scroll-link · scroll bg lift · plus the
   Netlify contact form enhancement (Part 8 pattern).

   FM07 — every motion layer is gated: reduced-motion users get
   zero animation; all content is fully visible without JS.
   ============================================================ */

const docEl = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const motionOK = () => !reduceMotion.matches;

reduceMotion.addEventListener('change', () => {
  docEl.classList.toggle('reduce-motion', reduceMotion.matches);
});

/* ── 1 · Scroll reveals — IO → class toggle, 600ms, 60ms stagger ── */
function initReveals() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!motionOK() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  targets.forEach((el) => io.observe(el));
}

/* ── 2 · Mobile menu — full-screen overlay, staggered links ── */
function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const label = document.querySelector('[data-menu-label]');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Close' : 'Menu';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    } else {
      menu.classList.remove('is-open');
      menu.hidden = true;
      document.body.style.overflow = '';
    }
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });
}

/* ── 3 · Magnetic booking CTAs — 40px radius, desktop only,
        transform-only, will-change set on enter / cleared on
        leave (FM10) ── */
function initMagnetic() {
  if (!motionOK() || !finePointer.matches) return;

  const RADIUS = 40;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    let raf = 0;

    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const maxDist = Math.max(rect.width, rect.height) / 2 + RADIUS;
        if (dist < maxDist) {
          const pull = (1 - dist / maxDist) * 6;
          btn.style.transform = `translate(${(dx / dist) * pull || 0}px, ${(dy / dist) * pull || 0}px)`;
        }
      });
    };

    btn.addEventListener('pointerenter', () => {
      btn.style.willChange = 'transform';
      window.addEventListener('pointermove', onMove, { passive: true });
    });

    btn.addEventListener('pointerleave', () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
      btn.style.transform = '';
      btn.style.willChange = '';
    });
  });
}

/* ── 4 · Hero — light sweep pause on tab blur + dust layer
        (≤40 particles, transform-only draw loop, gated for
        reduced motion, save-data, and low-memory devices) ── */
function initHero() {
  const sweep = document.querySelector('[data-sweep]');
  if (sweep) {
    document.addEventListener('visibilitychange', () => {
      sweep.style.animationPlayState = document.hidden ? 'paused' : 'running';
    });
  }

  const canvas = document.querySelector('[data-dust]');
  if (!canvas) return;

  const lowPower =
    (navigator.connection && navigator.connection.saveData) ||
    (navigator.deviceMemory && navigator.deviceMemory < 2);

  if (!motionOK() || lowPower) {
    canvas.remove();
    return;
  }

  const ctx = canvas.getContext('2d');
  const COUNT = 40;
  let w = 0;
  let h = 0;
  let particles = [];
  let running = true;

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = Math.floor(rect.width);
    h = canvas.height = Math.floor(rect.height);
  };

  const seed = () => {
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.5 + Math.random() * 1.4,
      vx: -0.06 + Math.random() * 0.12,
      vy: -0.14 - Math.random() * 0.12,
      a: 0.08 + Math.random() * 0.22,
    }));
  };

  const tick = () => {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#C9A45C'; /* core gold — canvas API needs a literal */
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -4 || p.x < -4 || p.x > w + 4) {
        p.x = Math.random() * w;
        p.y = h + 4;
      }
      ctx.globalAlpha = p.a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  };

  resize();
  seed();
  tick();

  window.addEventListener('resize', () => {
    resize();
    seed();
  });

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) tick();
  });
}

/* ── 5 · WRECKA STOW crate — scroll-linked horizontal translate.
        Promoted ONLY on capable desktops: fine pointer + hover +
        wide viewport + motion allowed. Touch devices keep the
        authored vertical grid (FM06 avoided entirely).
        Focus keeps sleeves in view for keyboard users. ── */
function initCrate() {
  const section = document.querySelector('[data-crate]');
  if (!section) return;

  const track = section.querySelector('[data-crate-track]');
  const wide = window.matchMedia('(min-width: 1024px)');
  if (!track || !motionOK() || !finePointer.matches || !wide.matches) return;

  let range = 0;
  let sectionTop = 0;
  let travel = 0;
  let raf = 0;

  const measure = () => {
    section.classList.add('crate-on');
    range = track.scrollWidth - track.parentElement.clientWidth;
    travel = Math.max(range, window.innerHeight);
    section.style.setProperty('--crate-h', `${window.innerHeight + travel}px`);
    sectionTop = section.getBoundingClientRect().top + window.scrollY;
    update();
  };

  const progress = () => {
    const y = window.scrollY - sectionTop;
    return Math.min(1, Math.max(0, y / travel));
  };

  const update = () => {
    track.style.transform = `translateX(${-progress() * range}px)`;
  };

  const onScroll = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  };

  measure();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);

  /* Keyboard traversal: when a sleeve takes focus, scroll the
     page to the position that brings it into the viewport. */
  const sleeves = Array.from(track.children);
  sleeves.forEach((sleeve, i) => {
    sleeve.addEventListener('focusin', () => {
      const target = sectionTop + (i / Math.max(sleeves.length - 1, 1)) * travel;
      window.scrollTo({ top: target, behavior: 'auto' });
      update();
    });
  });
}

/* ── 6 · Scroll-linked bg lift — long pages ease bg → surface
        (Pillar 4, restrained; color only, no movement) ── */
function initLift() {
  if (docEl.dataset.lift !== 'true' || !motionOK()) return;

  let raf = 0;
  const update = () => {
    const max = document.body.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    docEl.style.setProperty('--bg-lift', p.toFixed(3));
  };

  window.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();
}

/* ── 7 · Contact form — Netlify Forms enhancement.
        MUST post application/x-www-form-urlencoded including
        form-name; a JSON fetch silently fails capture (known
        failure mode, pre-patched per spec Part 8). ── */
function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const success = document.querySelector('[data-form-success]');
  const failure = document.querySelector('[data-form-error]');
  const submitBtn = form.querySelector('[type="submit"]');

  /* Booking panels preselect the service field */
  const service = form.querySelector('#service');
  if (service) {
    document.querySelectorAll('[data-service]').forEach((link) => {
      link.addEventListener('click', () => {
        service.value = link.dataset.service;
      });
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    if (success) success.hidden = true;
    if (failure) failure.hidden = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.label = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
    }

    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(`POST failed: ${res.status}`);
      form.reset();
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    } catch (err) {
      if (failure) {
        failure.hidden = false;
        failure.focus();
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.label || 'Send it';
      }
    }
  });
}

/* ── boot ── */
initReveals();
initMenu();
initMagnetic();
initHero();
initCrate();
initLift();
initContactForm();
