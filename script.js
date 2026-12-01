(() => {
  const lazyBackgrounds = document.querySelectorAll('[data-lazy-bg]');
  const loadBackground = (element) => {
    element.style.setProperty('--lazy-bg', `url("${element.dataset.lazyBg}")`);
  };

  if ('IntersectionObserver' in window) {
    const backgroundObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadBackground(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '200px 0px' });
    lazyBackgrounds.forEach((element) => backgroundObserver.observe(element));
  } else {
    lazyBackgrounds.forEach(loadBackground);
  }

  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-links');
  const year = document.querySelector('#year');
  const navItems = [...document.querySelectorAll('.nav-links a')];

  if (year) year.textContent = new Date().getFullYear();

  const inquiryForm = document.querySelector('#project-inquiry');
  const formNote = document.querySelector('#form-note');
  const phoneInput = document.querySelector('#phone');
  const phoneE164Input = document.querySelector('#phone-e164');
  phoneInput?.addEventListener('input', () => {
    phoneInput.setCustomValidity('');
    if (phoneE164Input) phoneE164Input.value = '';
  });

  inquiryForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;

    const fullPhoneNumber = phoneInput?.value.trim() || 'Not provided';
    if (phoneE164Input) phoneE164Input.value = fullPhoneNumber;

    const values = new FormData(inquiryForm);
    if (inquiryForm.action === 'https://hooks.zapier.com/hooks/catch/29262598/49uv26r/') {
      const payload = {
        fullName: values.get('fullName'),
        email: values.get('email'),
        phone: values.get('phone') || fullPhoneNumber,
        service: values.get('service'),
        message: values.get('message'),
        timestamp: new Date().toISOString()
      };
      const submitButton = inquiryForm.querySelector('button[type="submit"]');
      const originalButtonText = submitButton?.textContent;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'SENDING...';
      }
      if (formNote) formNote.textContent = 'Sending your inquiry...';

      try {
        await fetch(inquiryForm.action, {
          method: 'POST',
          mode: 'no-cors',
          body: JSON.stringify(payload)
        });

        inquiryForm.reset();
        if (formNote) formNote.textContent = 'Thank you! Your inquiry has been submitted successfully.';
      } catch (error) {
        console.error('Zapier contact form submission failed:', error);
        if (formNote) formNote.textContent = 'We could not send your inquiry. Check your connection and try again.';
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText || 'SEND MESSAGE';
        }
      }
      return;
    }

    const subject = `Project enquiry: ${values.get('service')}`;
    const body = [
      `Name: ${values.get('fullName')}`,
      `Email: ${values.get('email')}`,
      `Phone (E.164): ${values.get('phoneE164') || fullPhoneNumber}`,
      `Service required: ${values.get('service')}`,
      '',
      'Message:',
      values.get('message')
    ].join('\n');
    if (formNote) formNote.textContent = 'Your email app should open with the inquiry details ready to send.';
    window.location.href = `mailto:info@visioncoretechnologies.co.zw?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const updateHeader = () => {
    if (!header) return;
    const isAtTop = window.scrollY <= 50;
    header.classList.toggle('scrolled', !isAtTop);
    if (document.body.classList.contains('home-page') && isAtTop) {
      header.classList.add('navbar-dark');
      header.classList.remove('navbar-light');
    }
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Match the fixed navigation to the section currently passing beneath it.
  if (header) {
    const themeSections = [...document.querySelectorAll('main section, .site-footer')];
    const applyNavbarTheme = () => {
      if (document.body.classList.contains('home-page') && window.scrollY <= 50) {
        header.classList.add('navbar-dark');
        header.classList.remove('navbar-light');
        return;
      }

      const sampleY = Math.min(
        Math.max((header.getBoundingClientRect().height || 0) + 2, window.innerHeight * 0.125),
        window.innerHeight - 1
      );
      const sectionAtNavbar = themeSections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= sampleY && bounds.bottom > sampleY;
      });
      const section = sectionAtNavbar || themeSections.find((item) => item.getBoundingClientRect().bottom > sampleY);
      let node = section;
      let backgroundColor = '';

      while (node && node !== document.documentElement) {
        const color = window.getComputedStyle(node).backgroundColor;
        const channels = color.match(/[\d.]+/g);
        if (channels && (channels.length < 4 || Number(channels[3]) > 0)) {
          backgroundColor = color;
          break;
        }
        node = node.parentElement;
      }

      const channels = backgroundColor.match(/[\d.]+/g);
      const isDark = section?.classList.contains('bg-dark') || section?.dataset.navTheme === 'dark' || (channels && channels.length >= 3 &&
        (Number(channels[0]) * 0.299 + Number(channels[1]) * 0.587 + Number(channels[2]) * 0.114) < 128);
      header.classList.toggle('navbar-dark', Boolean(isDark));
      header.classList.toggle('navbar-light', !isDark);
    };

    if ('IntersectionObserver' in window && themeSections.length) {
      const navbarThemeObserver = new IntersectionObserver(applyNavbarTheme, {
        root: null,
        rootMargin: '-10% 0px -85% 0px',
        threshold: 0
      });
      themeSections.forEach((section) => navbarThemeObserver.observe(section));
      applyNavbarTheme();
      window.addEventListener('scroll', applyNavbarTheme, { passive: true });
      window.addEventListener('resize', applyNavbarTheme);
    } else {
      applyNavbarTheme();
      window.addEventListener('scroll', applyNavbarTheme, { passive: true });
      window.addEventListener('resize', applyNavbarTheme, { passive: true });
    }
  }

  const closeMenu = () => {
    menu?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    menu?.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  navItems.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => {
    if (menu?.classList.contains('open') && header && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const revealSelector = '.reveal, [data-aos], .package-heading, .package-card, .talent-portal, .contact-details, .contact-form';
  const revealItems = [...document.querySelectorAll(revealSelector)];
  revealItems.forEach((item) => {
    item.classList.add('reveal');
    const requestedDelay = item.getAttribute('data-aos-delay');
    const revealSiblings = [...(item.parentElement?.children || [])]
      .filter((sibling) => sibling.matches(revealSelector));
    const staggerDelay = revealSiblings.length > 1 ? revealSiblings.indexOf(item) * 80 : 0;
    const delay = Number.parseInt(requestedDelay ?? String(staggerDelay), 10);
    const duration = Number.parseInt(item.getAttribute('data-aos-duration') || '650', 10);
    item.style.setProperty('--reveal-delay', `${Math.min(Number.isFinite(delay) ? delay : staggerDelay, 320)}ms`);
    item.style.setProperty('--reveal-duration', `${Number.isFinite(duration) ? duration : 650}ms`);
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canObserveReveals = 'IntersectionObserver' in window && !prefersReducedMotion;
  const pendingReveals = [];
  revealItems.forEach((item) => {
    if (!canObserveReveals || item.getBoundingClientRect().top < window.innerHeight) {
      item.classList.add('visible');
    } else {
      item.style.transition = 'none';
      pendingReveals.push(item);
    }
  });
  document.documentElement.classList.add('js-ready');

  if (canObserveReveals) {
    requestAnimationFrame(() => pendingReveals.forEach((item) => item.style.removeProperty('transition')));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px' });
    revealItems.forEach((item) => {
      if (!item.classList.contains('visible')) revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

})();
