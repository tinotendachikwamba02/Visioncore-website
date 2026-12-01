(() => {
  const serviceMenus = [...document.querySelectorAll('.nav-service-menu')];
  const mobileLabels = {
    'brand-identity.html': 'Brand Identity',
    'web-development.html': 'Web Development',
    'custom-software.html': 'Custom Software',
    'cloud-infrastructure.html': 'Cloud Infrastructure',
    'seo-digital-marketing.html': 'SEO and Marketing',
    'it-consulting.html': 'IT Consulting'
  };

  serviceMenus.forEach((serviceMenu) => {
    const toggle = serviceMenu.querySelector('.nav-service-toggle');
    const submenu = serviceMenu.querySelector('.nav-service-submenu');
    const submenuLinks = [...(submenu?.querySelectorAll('a') || [])];
    if (!toggle || !submenu) return;

    submenuLinks.forEach((link) => {
      const fileName = new URL(link.href).pathname.split('/').pop();
      const mobileLabel = mobileLabels[fileName];
      if (!mobileLabel) return;
      link.dataset.mobileLabel = mobileLabel;
      link.dataset.desktopLabel = link.textContent.trim();
      link.setAttribute('aria-label', link.dataset.desktopLabel);
    });

    const updateServiceLabels = () => {
      const useMobileLabels = window.matchMedia('(max-width: 991px)').matches;
      submenuLinks.forEach((link) => {
        const label = useMobileLabels ? link.dataset.mobileLabel : link.dataset.desktopLabel;
        if (label) link.textContent = label;
      });
    };

    updateServiceLabels();
    window.addEventListener('resize', updateServiceLabels, { passive: true });

    const setOpen = (isOpen, returnFocus = false) => {
      serviceMenu.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      submenu.setAttribute('aria-hidden', String(!isOpen));
      submenuLinks.forEach((link) => {
        link.tabIndex = isOpen ? 0 : -1;
      });
      if (returnFocus) toggle.focus();
    };

    setOpen(false);

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    submenuLinks.forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!serviceMenu.contains(event.target)) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });

    const menuButton = document.querySelector('.menu-toggle');
    menuButton?.addEventListener('click', () => {
      if (!document.querySelector('.nav-links')?.classList.contains('open')) {
        setOpen(false);
      }
    });
  });
})();
