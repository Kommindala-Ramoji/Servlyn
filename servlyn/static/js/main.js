document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Sticky navbar elevation
  const navbar = document.getElementById('siteNavbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener('click', () => {
      const open = primaryNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => primaryNav.classList.remove('open'));
    });
  }

  // Profile dropdown toggle
  const profileBtn = document.getElementById('profileMenuBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = profileDropdown.classList.toggle('open');
      profileBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!profileDropdown.contains(e.target) && !profileBtn.contains(e.target)) {
        profileDropdown.classList.remove('open');
        profileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Toast close & auto fade
  document.querySelectorAll('.toast-close').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.toast')?.remove());
  });
  setTimeout(() => {
    document.querySelectorAll('.toast').forEach((t) => {
      t.style.transition = 'opacity 0.3s ease';
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 300);
    });
  }, 4500);

  // GSAP Hero & Scroll Animations
  if (typeof gsap !== 'undefined') {
    if (document.querySelector('.hero-section')) {
      gsap.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
        });
      });
    }
  }

  // Homepage Services Category Filter + Live Search
  const serviceCards = Array.from(document.querySelectorAll('.service-card[data-category]'));
  const catChips = Array.from(document.querySelectorAll('.cat-chip[data-filter]'));
  const searchInput = document.getElementById('serviceSearchInput');
  const countLabel = document.getElementById('servicesCountLabel');
  const emptyBox = document.getElementById('servicesEmptyState');

  if (serviceCards.length && catChips.length) {
    let activeCat = 'all';

    const applyFilters = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let visibleCount = 0;

      serviceCards.forEach((card) => {
        const cat = card.dataset.category || '';
        const name = (card.dataset.name || '').toLowerCase();
        const desc = (card.dataset.desc || '').toLowerCase();
        const catMatch = activeCat === 'all' || cat === activeCat;
        const textMatch = !q || name.includes(q) || desc.includes(q) || cat.includes(q);
        const show = catMatch && textMatch;
        card.style.display = show ? 'flex' : 'none';
        if (show) visibleCount += 1;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${visibleCount} service${visibleCount === 1 ? '' : 's'}`;
      }
      if (emptyBox) {
        emptyBox.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    };

    catChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCat = chip.dataset.filter || 'all';
        catChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    // Footer quick category jump
    document.querySelectorAll('[data-quick-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        const targetCat = link.dataset.quickCat;
        const targetChip = catChips.find((c) => c.dataset.filter === targetCat);
        if (targetChip) targetChip.click();
      });
    });

    const resetBtn = document.getElementById('resetServiceFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCat = 'all';
        if (searchInput) searchInput.value = '';
        catChips.forEach((c) => c.classList.toggle('active', c.dataset.filter === 'all'));
        applyFilters();
      });
    }

    applyFilters();
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const answer = item?.querySelector('.faq-answer');
      if (!item || !answer) return;

      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });

  // Password Visibility Toggles
  document.querySelectorAll('.pw-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      btn.innerHTML = isHidden
        ? '<i data-lucide="eye-off" class="icon-sm"></i>'
        : '<i data-lucide="eye" class="icon-sm"></i>';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  });

  // Live Password Strength Indicator (Registration Page)
  const regPassword = document.getElementById('regPassword');
  const strengthMeter = document.getElementById('passwordStrengthMeter');
  if (regPassword && strengthMeter) {
    const bars = strengthMeter.querySelectorAll('.strength-bars span');
    const textEl = strengthMeter.querySelector('.strength-text');

    regPassword.addEventListener('input', () => {
      const val = regPassword.value;
      let score = 0;
      if (val.length >= 8) score += 1;
      if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score += 1;
      if (/\d/.test(val)) score += 1;
      if (/[^A-Za-z0-9]/.test(val)) score += 1;

      const palette = ['#e2e8f0', '#ef4444', '#f59e0b', '#3b82f6', '#10b981'];
      const labels = ['Enter at least 8 characters', 'Weak password', 'Fair password', 'Good password', 'Strong password'];

      bars.forEach((bar, idx) => {
        bar.style.background = val.length && idx < score ? palette[score] : '#e2e8f0';
      });
      if (textEl) {
        textEl.textContent = val.length ? labels[score] : labels[0];
        textEl.style.color = val.length ? palette[score] : '#64748b';
      }
    });
  }

  // Service Detail & Booking Page Query Hydration (fallback when static/previewed without DB object)
  const params = new URLSearchParams(window.location.search);
  const serviceSlug = params.get('service');
  if (serviceSlug) {
    const readable = serviceSlug
      .split('-')
      .map((w) => (w.toLowerCase() === 'ac' ? 'AC' : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');

    const detailTitle = document.getElementById('detailServiceTitle');
    const detailCrumb = document.getElementById('detailBreadcrumbTitle');
    const detailBookBtn = document.getElementById('detailBookBtn');
    const bookingSelect = document.getElementById('bookingServiceSelect');

    if (detailTitle && !detailTitle.dataset.locked) detailTitle.textContent = readable;
    if (detailCrumb && !detailCrumb.dataset.locked) detailCrumb.textContent = readable;
    if (detailBookBtn) detailBookBtn.href = `/bookings/book/?service=${encodeURIComponent(serviceSlug)}`;
    if (bookingSelect) {
      const opt = Array.from(bookingSelect.options).find(
        (o) => o.value.toLowerCase() === serviceSlug.toLowerCase() || o.text.toLowerCase() === readable.toLowerCase()
      );
      if (opt) opt.selected = true;
    }
  }

  // Live Variant Selector on Service Detail & Book Service pages
  const variantInputs = document.querySelectorAll('input[name="variant"]');
  const variantPriceDisplay = document.getElementById('selectedVariantPrice');
  const variantDurationDisplay = document.getElementById('selectedVariantDuration');
  const variantNameDisplay = document.getElementById('selectedVariantName');
  const detailBookBtn = document.getElementById('detailBookBtn');

  if (variantInputs.length) {
    const syncSelectedVariant = (input) => {
      if (!input) return;
      const price = input.dataset.price;
      const duration = input.dataset.duration;
      const name = input.dataset.name;
      const slug = input.value;

      if (variantPriceDisplay && price) variantPriceDisplay.textContent = `₹${price}`;
      if (variantDurationDisplay && duration) variantDurationDisplay.textContent = duration;
      if (variantNameDisplay && name) variantNameDisplay.textContent = name;
      if (detailBookBtn && detailBookBtn.dataset.baseUrl) {
        detailBookBtn.href = `${detailBookBtn.dataset.baseUrl}?variant=${encodeURIComponent(slug)}`;
      }
    };

    const checked = document.querySelector('input[name="variant"]:checked') || variantInputs[0];
    syncSelectedVariant(checked);
    variantInputs.forEach((inp) => {
      inp.addEventListener('change', () => syncSelectedVariant(inp));
    });
  }

  // Minimum date today on booking date picker
  const bookingDate = document.getElementById('bookingDate');
  if (bookingDate && !bookingDate.min) {
    const today = new Date().toISOString().split('T')[0];
    bookingDate.min = today;
    if (!bookingDate.value) bookingDate.value = today;
  }

  // My Bookings status filter tabs
  const bookingFilterTabs = document.querySelectorAll('[data-booking-filter]');
  const bookingCards = document.querySelectorAll('[data-booking-status]');
  if (bookingFilterTabs.length && bookingCards.length) {
    bookingFilterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.bookingFilter;
        bookingFilterTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        bookingCards.forEach((card) => {
          card.style.display = target === 'all' || card.dataset.bookingStatus === target ? '' : 'none';
        });
      });
    });
  }
});
