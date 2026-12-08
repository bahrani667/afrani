/* ============================================
   Main Application — Editorial Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (hasGSAP && !prefersReducedMotion) {
    document.documentElement.classList.add('js-gsap-ready');
    gsap.registerPlugin(ScrollTrigger);
  }

  // --- Lazy Image Smooth Fade-In ---
  document.documentElement.classList.add('js-lazy-ready');
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('is-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('is-loaded'), { once: true });
    }
  });

  // --- IntersectionObserver Editorial Reveal ---
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-observer-ready');
    const revealTargets = document.querySelectorAll('.couple-card, .timeline-item, .gallery-item, .gift-card');
    revealTargets.forEach((el, idx) => {
      el.classList.add('editorial-reveal');
      el.style.transitionDelay = `${(idx % 2) * 90}ms`;
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => revealObserver.observe(el));
  }

  // --- Guest Name from URL (e.g. ?to=Nama+Tamu) ---
  const guestNameEl = document.getElementById('guest-name');
  const guestParams = new URLSearchParams(window.location.search);
  const rawGuestName = guestParams.get('to') || guestParams.get('guest') || guestParams.get('nama');
  if (guestNameEl && rawGuestName) {
    const cleanGuestName = rawGuestName.replace(/\+/g, ' ').trim().slice(0, 60);
    if (cleanGuestName) guestNameEl.textContent = cleanGuestName;
  }

  // --- Opening Invitation Cover ---
  const loadingScreen = document.getElementById('loading-screen');
  const openInvitationBtn = document.getElementById('open-invitation-btn');
  const heroBgVideo = document.querySelector('.hero-bg-video');

  const openInvitation = () => {
    if (!loadingScreen || loadingScreen.classList.contains('opening')) return;
    openInvitationBtn?.setAttribute('disabled', 'true');
    loadingScreen.classList.add('opening', 'hidden');
    heroBgVideo?.play?.().catch(() => {});
    document.body.style.overflow = '';

    setTimeout(() => {
      initAnimations();
    }, prefersReducedMotion ? 0 : 250);
  };

  if (loadingScreen) {
    document.body.style.overflow = 'hidden';
    openInvitationBtn?.addEventListener('click', openInvitation);
  }

  function initAnimations() {
    if (!hasGSAP || prefersReducedMotion) return;

    const heroTl = gsap.timeline();
    heroTl
      .from('.hero-invitation-label', { y: 18, autoAlpha: 0, duration: 0.65, ease: 'power2.out' })
      .from('.hero-names', { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, '-=0.35')
      .from('.hero-date', { y: 14, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');

    gsap.utils.toArray('.gsap-reveal-up').forEach(el => {
      gsap.to(el, {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.gsap-reveal-scale').forEach(el => {
      gsap.to(el, {
        scale: 1,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    ScrollTrigger.refresh();
  }

  // --- Navbar Scroll & Active Section ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar?.classList.toggle('scrolled', scrollY > 60);

    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        link?.classList.add('active');
      }
    });
  }, { passive: true });

  // --- Mobile Menu ---
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  const closeMobileMenu = () => {
    mobileMenu?.classList.remove('active');
    hamburger?.classList.remove('active');
    hamburger?.setAttribute('aria-expanded', 'false');
    if (!loadingScreen || loadingScreen.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    mobileMenu?.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      closeMobileMenu();
    });
  });

  // --- Subtle Hero Particles (disabled when reduced motion is active) ---
  if (!prefersReducedMotion && typeof ParticleSystem !== 'undefined') {
    const particles = new ParticleSystem('particles-canvas');
    particles.init(10, 8);
  }

  // --- Countdown (Explicit timezone: +08:00 WITA for Kalimantan Selatan) ---
  const countdown = new CountdownTimer('2026-12-20T09:00:00+08:00', 'countdown-frame', {
    statusId: 'countdown-status',
    timezoneLabel: 'WITA',
    eventDurationHours: 4
  });
  countdown.start();

  // --- Modules ---
  new Gallery();
  const musicPlayer = new MusicPlayer({ volume: 0.28 });
  new RSVPForm();
  new GuestBook();

  // Trigger gentle music fade-in when "Buka Undangan" is clicked
  openInvitationBtn?.addEventListener('click', () => {
    musicPlayer.play();
  });

  // --- Copy to Clipboard (Gift) ---
  document.querySelectorAll('.copy-btn').forEach(btn => {
    const defaultLabel = btn.textContent;
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Tersalin';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = defaultLabel;
          btn.classList.remove('copied');
        }, 2000);
      });
    });
  });

  // --- Share Buttons ---
  const shareUrl = window.location.href;
  const shareText = 'Assalamualaikum Wr. Wb. Kami mengundang Anda untuk menghadiri Akad Nikah Bahrani & Afrida pada Minggu, 20 Desember 2026.';

  document.getElementById('share-wa')?.addEventListener('click', () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText + '\n' + shareUrl)}`,
      '_blank',
      'noopener,noreferrer'
    );
  });

  const shareCopyBtn = document.getElementById('share-copy');
  if (shareCopyBtn) {
    const originalHtml = shareCopyBtn.innerHTML;
    shareCopyBtn.addEventListener('click', () => {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(shareUrl).then(() => {
        shareCopyBtn.textContent = 'Tautan Tersalin';
        setTimeout(() => {
          shareCopyBtn.innerHTML = originalHtml;
        }, 2000);
      });
    });
  }
});
