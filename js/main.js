(function () {
  'use strict';

  const DATA = globalThis.PORTFOLIO_DATA;
  const I18N = globalThis.I18N_TOOLS;
  if (!DATA || !I18N) return;

  const state = {
    lang: I18N.getSavedLang(),
    activeProjectId: null,
    activeGalleryIndex: 0,
    activeLightbox: null,
    lastFocusEl: null,
    scrollRafId: null,
  };

  function safeSrc(relPath) {
    return encodeURI(relPath);
  }

  function t(key) {
    return I18N.translate(key, state.lang);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function syncBodyModalLock() {
    const projectModal = document.getElementById('project-modal');
    const lightboxModal = document.getElementById('lightbox-modal');
    const drawer = document.getElementById('mobile-drawer');
    const isAnyOpen =
      (projectModal && !projectModal.hidden) ||
      (lightboxModal && !lightboxModal.hidden) ||
      (drawer && drawer.classList && drawer.classList.contains('is-open'));
    document.body.classList.toggle('modal-open', Boolean(isAnyOpen));
  }

  function smoothScrollToTarget(targetId) {
    const target = targetId === '#home' ? document.body : document.querySelector(targetId);
    if (!target) return;

    if (state.scrollRafId !== null) {
      window.cancelAnimationFrame(state.scrollRafId);
      state.scrollRafId = null;
    }

    const header = document.getElementById('site-header');
    const headerOffset = targetId === '#home' ? 0 : (header ? header.offsetHeight + 12 : 0);
    const startY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    const rawTargetY = targetId === '#home' ? 0 : target.getBoundingClientRect().top + startY - headerOffset;
    const endY = Math.max(0, rawTargetY);
    const distance = endY - startY;

    if (Math.abs(distance) < 2) {
      window.scrollTo(0, endY);
      return;
    }

    const duration = Math.min(1150, Math.max(700, Math.abs(distance) * 0.6));
    let startTime = null;

    function easeInOutCubic(progress) {
      return progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      const nextY = Math.round(startY + distance * easeInOutCubic(progress));
      window.scrollTo(0, nextY);
      if (progress < 1) {
        state.scrollRafId = window.requestAnimationFrame(step);
      } else {
        state.scrollRafId = null;
      }
    }

    state.scrollRafId = window.requestAnimationFrame(step);
  }

  function initHeroPhotoHover() {
    const stage = document.getElementById('hero-visual-stage');
    const img = document.getElementById('hero-portrait-img');
    if (!stage || !img) return;

    img.addEventListener('mouseenter', () => {
      stage.classList.add('is-hero-hovered');
    });
    img.addEventListener('mouseleave', () => {
      stage.classList.remove('is-hero-hovered');
    });
  }

  function initAboutPhotoHover() {
    const panel = document.getElementById('about-photo-panel');
    if (!panel) return;

    panel.addEventListener('mouseenter', () => {
      panel.classList.add('is-photo-hovered');
    });
    panel.addEventListener('mouseleave', () => {
      panel.classList.remove('is-photo-hovered');
    });
  }

  function initSmoothScroll() {
    document.addEventListener('click', (evt) => {
      const link = evt.target && typeof evt.target.closest === 'function'
        ? evt.target.closest('a[href^="#"]')
        : null;
      if (!link) return;
      if (typeof link.hasAttribute === 'function' && link.hasAttribute('data-mobile-link')) {
        return;
      }
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = href === '#home' ? document.body : document.querySelector(href);
      if (!targetEl) return;
      evt.preventDefault();
      smoothScrollToTarget(href);
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DATA.PROJECTS.forEach((project) => {
      const card = el('article', 'project-card');
      const modeClass = project.frameMode === 'contain' ? ' project-frame--contain' : '';
      const frame = el('div', `project-frame project-frame--${project.frameTheme}${modeClass}`);
      frame.setAttribute('tabindex', '0');
      frame.setAttribute('role', 'button');
      frame.setAttribute('aria-label', `${t(`projects.items.${project.id}.title`)} — ${t('projects.openDetail')}`);

      const ribbonWrap = el('div', 'project-ribbon-wrap');
      const ribbon = el('span', 'retro-ribbon', t(`projects.items.${project.id}.ribbon`));
      ribbonWrap.appendChild(ribbon);

      const img = el('img');
      img.src = safeSrc(project.cover);
      img.alt = t(`projects.items.${project.id}.title`);
      img.loading = 'lazy';

      frame.appendChild(ribbonWrap);
      frame.appendChild(img);

      const openHandler = (evt) => {
        state.lastFocusEl = evt.currentTarget;
        openProjectModal(project.id, 0);
      };

      frame.addEventListener('click', openHandler);
      frame.addEventListener('keydown', (evt) => {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          openHandler(evt);
        }
      });

      const meta = el('div', 'project-meta');
      const info = el('div', 'project-info');
      info.appendChild(el('h3', 'project-title', t(`projects.items.${project.id}.title`)));
      info.appendChild(el('p', 'project-role', t(`projects.items.${project.id}.role`)));
      info.appendChild(el('p', 'project-period', t(`projects.items.${project.id}.period`)));

      const plusBtn = el('button', 'project-plus-btn', '+');
      plusBtn.type = 'button';
      plusBtn.setAttribute('aria-label', `${t('projects.openDetail')}: ${t(`projects.items.${project.id}.title`)}`);
      plusBtn.addEventListener('click', openHandler);

      meta.appendChild(info);
      meta.appendChild(plusBtn);

      card.appendChild(frame);
      card.appendChild(meta);
      grid.appendChild(card);
    });
  }

  function initProjectCarouselControls() {
    const grid = document.getElementById('projects-grid');
    const prevBtn = document.getElementById('projects-prev');
    const nextBtn = document.getElementById('projects-next');
    if (!grid) return;

    function scrollByCard(direction) {
      const card = grid.querySelector('.project-card');
      const step = card ? card.getBoundingClientRect().width + 22 : 300;
      grid.scrollBy({ left: direction * step, behavior: 'smooth' });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));
  }

  function renderSkillsOrg() {
    const grid = document.getElementById('skills-org-grid');
    if (!grid || !DATA.ORGANIZATION) return;
    grid.innerHTML = '';

    const org = DATA.ORGANIZATION;
    const orgCard = el('article', 'org-card');
    const orgTop = el('div', 'org-card-top');

    const ribbon = el('span', 'retro-ribbon retro-ribbon--butter', t(`projects.items.${org.id}.ribbon`));
    ribbon.style.alignSelf = 'flex-start';

    const title = el('h3', 'org-card-title', t(`projects.items.${org.id}.title`));

    const metaRow = el('div', 'org-card-meta');
    metaRow.appendChild(el('span', 'modal-pill', t(`projects.items.${org.id}.role`)));
    metaRow.appendChild(el('span', 'modal-pill', t(`projects.items.${org.id}.period`)));

    const summary = el('p', 'org-card-summary', t(`projects.items.${org.id}.summary`));

    orgTop.appendChild(ribbon);
    orgTop.appendChild(title);
    orgTop.appendChild(metaRow);
    orgTop.appendChild(summary);

    const thumbs = el('div', 'org-thumbs-grid');
    (org.gallery || []).forEach((item) => {
      const btn = el('button', 'org-thumb-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', `${t('skillsOrg.viewCertBtn')}: ${t(item.captionKey)}`);
      const img = el('img');
      img.src = safeSrc(item.src);
      img.alt = t(item.captionKey);
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.addEventListener('click', (evt) => {
        state.lastFocusEl = evt.currentTarget;
        openLightbox(item.src, item.captionKey);
      });
      thumbs.appendChild(btn);
    });

    const orgBtn = el('button', 'btn-primary');
    orgBtn.type = 'button';
    orgBtn.style.alignSelf = 'flex-start';
    orgBtn.appendChild(el('span', '', t('skillsOrg.orgBtn')));
    orgBtn.appendChild(el('span', '', '+'));
    orgBtn.addEventListener('click', (evt) => {
      state.lastFocusEl = evt.currentTarget;
      openProjectModal(org.id, 0);
    });

    orgCard.appendChild(orgTop);
    orgCard.appendChild(thumbs);
    orgCard.appendChild(orgBtn);

    const skillsCol = el('div', 'skills-col');
    (DATA.CERTIFICATES || []).forEach((cert) => {
      const card = el('article', 'cert-card');
      const info = el('div', 'cert-info');
      info.appendChild(el('span', `cert-badge-pill cert-badge-pill--${cert.badgeTone}`, t(cert.badgeKey)));
      info.appendChild(el('h3', 'cert-title', t(cert.titleKey)));
      info.appendChild(el('p', 'cert-meta', t(cert.metaKey)));
      info.appendChild(el('p', 'cert-issuer', t(cert.issuerKey)));

      const thumbBtn = el('button', 'cert-thumb-btn');
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `${t('skillsOrg.viewCertBtn')}: ${t(cert.titleKey)}`);
      const img = el('img');
      img.src = safeSrc(cert.src);
      img.alt = t(cert.captionKey);
      img.loading = 'lazy';
      thumbBtn.appendChild(img);
      thumbBtn.addEventListener('click', (evt) => {
        state.lastFocusEl = evt.currentTarget;
        openLightbox(cert.src, cert.captionKey);
      });

      card.appendChild(info);
      card.appendChild(thumbBtn);
      skillsCol.appendChild(card);
    });

    if (Array.isArray(DATA.CORE_SKILLS) && DATA.CORE_SKILLS.length > 0) {
      const coreBox = el('div', 'core-skills-box');
      coreBox.appendChild(el('p', 'core-skills-heading', t('skillsOrg.core.heading')));
      const pillsWrap = el('div', 'core-skills-pills');
      DATA.CORE_SKILLS.forEach((key) => {
        pillsWrap.appendChild(el('span', 'hero-chip', t(key)));
      });
      coreBox.appendChild(pillsWrap);
      skillsCol.appendChild(coreBox);
    }

    grid.appendChild(orgCard);
    grid.appendChild(skillsCol);
  }

  function renderMoments() {
    const grid = document.getElementById('moments-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DATA.MOMENTS.forEach((moment) => {
      const slotClass = moment.bentoSlot ? ` moment-card--${moment.bentoSlot}` : '';
      const card = el('article', `moment-card${slotClass}`);
      const caption = t(moment.captionKey);

      const thumbBtn = el('button', 'moment-thumb-btn');
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `${t('moments.zoomAria')}: ${caption}`);

      const img = el('img');
      img.src = safeSrc(moment.src);
      img.alt = caption;
      img.loading = 'lazy';

      const overlay = el('div', 'moment-overlay');
      overlay.appendChild(el('span', 'moment-tag', t(moment.tagKey)));
      overlay.appendChild(el('p', 'moment-caption', caption));

      thumbBtn.appendChild(img);
      thumbBtn.appendChild(overlay);

      thumbBtn.addEventListener('click', (evt) => {
        state.lastFocusEl = evt.currentTarget;
        openLightbox(moment.src, moment.captionKey);
      });

      card.appendChild(thumbBtn);
      grid.appendChild(card);
    });
  }

  function renderProjectModalContent(project, activeIndex) {
    const container = document.getElementById('project-modal-content');
    if (!container) return;
    container.innerHTML = '';

    const gallery = project.gallery || [];
    const safeIdx = Math.max(0, Math.min(activeIndex, gallery.length - 1));
    const currentItem = gallery[safeIdx] || { src: project.cover, captionKey: '' };

    const mediaCol = el('div', 'modal-media-col');
    const mainBtn = el('button', 'modal-main-img-btn');
    mainBtn.type = 'button';
    mainBtn.setAttribute('aria-label', t('projects.modal.zoomHint'));

    const mainImg = el('img');
    mainImg.src = safeSrc(currentItem.src);
    mainImg.alt = currentItem.captionKey ? t(currentItem.captionKey) : t(`projects.items.${project.id}.title`);
    mainBtn.appendChild(mainImg);
    mainBtn.addEventListener('click', () => {
      openLightbox(currentItem.src, currentItem.captionKey);
    });

    const captionP = el(
      'p',
      'modal-img-caption',
      currentItem.captionKey ? t(currentItem.captionKey) : ''
    );

    const thumbsWrap = el('div', 'modal-thumbs');
    gallery.forEach((item, idx) => {
      const thumbBtn = el('button', 'modal-thumb-btn');
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-current', idx === safeIdx ? 'true' : 'false');
      thumbBtn.setAttribute('aria-label', t(item.captionKey));

      const tImg = el('img');
      tImg.src = safeSrc(item.src);
      tImg.alt = t(item.captionKey);
      thumbBtn.appendChild(tImg);

      thumbBtn.addEventListener('click', () => {
        state.activeGalleryIndex = idx;
        renderProjectModalContent(project, idx);
      });

      thumbsWrap.appendChild(thumbBtn);
    });

    mediaCol.appendChild(mainBtn);
    mediaCol.appendChild(captionP);
    mediaCol.appendChild(thumbsWrap);

    const infoCol = el('div', 'modal-info-col');
    const title = el('h2', 'modal-title', t(`projects.items.${project.id}.title`));
    title.id = 'modal-project-title';

    const roleLabel = t('projects.modal.roleLabel');
    const periodLabel = t(project.periodLabelKey || 'projects.modal.periodLabel');
    const delivHeading = t(project.deliverablesLabelKey || 'projects.modal.deliverablesLabel');
    const impactHeading = t(project.impactLabelKey || 'projects.modal.impactLabel');

    const pills = el('div', 'modal-meta-pills');
    pills.appendChild(el('span', 'modal-pill', `${roleLabel}: ${t(`projects.items.${project.id}.role`)}`));
    pills.appendChild(el('span', 'modal-pill', `${periodLabel}: ${t(`projects.items.${project.id}.period`)}`));

    const summary = el('p', '', t(`projects.items.${project.id}.summary`));
    summary.style.margin = '0';

    const delivLabel = el('p', 'modal-section-label', delivHeading);
    const delivList = el('ul', 'modal-list');
    const deliverables = t(`projects.items.${project.id}.deliverables`);
    if (Array.isArray(deliverables)) {
      deliverables.forEach((itemText) => {
        delivList.appendChild(el('li', '', itemText));
      });
    }

    const impactLabel = el('p', 'modal-section-label', impactHeading);
    const impactText = el('p', '', t(`projects.items.${project.id}.impact`));
    impactText.style.margin = '0';

    infoCol.appendChild(title);
    infoCol.appendChild(pills);
    infoCol.appendChild(summary);
    infoCol.appendChild(delivLabel);
    infoCol.appendChild(delivList);
    infoCol.appendChild(impactLabel);
    infoCol.appendChild(impactText);

    if (project.liveUrl) {
      const liveLink = el('a', 'btn-primary modal-live-link');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.appendChild(el('span', '', t('projects.modal.visitLive')));
      liveLink.appendChild(el('span', '', '↗'));
      infoCol.appendChild(liveLink);
    }

    container.appendChild(mediaCol);
    container.appendChild(infoCol);
  }

  function findCaseStudy(projectId) {
    const all = DATA.ORGANIZATION ? [...DATA.PROJECTS, DATA.ORGANIZATION] : DATA.PROJECTS;
    return all.find((p) => p.id === projectId);
  }

  function openProjectModal(projectId, activeIndex) {
    const project = findCaseStudy(projectId);
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('project-modal-close');
    if (!project || !modal) return;

    state.activeProjectId = projectId;
    state.activeGalleryIndex = activeIndex || 0;
    renderProjectModalContent(project, state.activeGalleryIndex);

    modal.hidden = false;
    syncBodyModalLock();
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activeProjectId = null;
    syncBodyModalLock();
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function openLightbox(src, captionKey) {
    const lightbox = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    if (!lightbox || !img || !captionEl) return;

    state.activeLightbox = { src, captionKey };
    const captionText = captionKey ? t(captionKey) : '';
    img.src = safeSrc(src);
    img.alt = captionText;
    captionEl.textContent = captionText;

    lightbox.hidden = false;
    syncBodyModalLock();
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById('lightbox-modal');
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    state.activeLightbox = null;
    syncBodyModalLock();
    const projectModal = document.getElementById('project-modal');
    if (projectModal && !projectModal.hidden) {
      const closeBtn = document.getElementById('project-modal-close');
      if (closeBtn) closeBtn.focus();
      return;
    }
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      state.lastFocusEl.focus();
    }
  }

  function applyLanguage(lang) {
    state.lang = I18N.saveLang(lang);
    document.documentElement.lang = state.lang;
    document.title = t('meta.title');

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t('meta.description'));

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((node) => {
      const key = node.getAttribute('data-i18n-alt');
      if (key) node.setAttribute('alt', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
      const key = node.getAttribute('data-i18n-aria');
      if (key) node.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang-btn');
      btn.setAttribute('aria-pressed', btnLang === state.lang ? 'true' : 'false');
    });

    renderProjects();
    renderSkillsOrg();
    renderMoments();

    if (state.activeProjectId) {
      const activeProject = findCaseStudy(state.activeProjectId);
      if (activeProject) renderProjectModalContent(activeProject, state.activeGalleryIndex);
    }

    if (state.activeLightbox) {
      const captionEl = document.getElementById('lightbox-caption');
      const img = document.getElementById('lightbox-img');
      const nextCaption = state.activeLightbox.captionKey ? t(state.activeLightbox.captionKey) : '';
      if (captionEl) captionEl.textContent = nextCaption;
      if (img) img.alt = nextCaption;
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang);
        }
      });
    });
  }

  function initModalsAndDrawer() {
    const projectModal = document.getElementById('project-modal');
    const projectClose = document.getElementById('project-modal-close');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    const drawer = document.getElementById('mobile-drawer');
    const menuOpenBtn = document.getElementById('mobile-menu-open');
    const menuCloseBtn = document.getElementById('mobile-menu-close');

    if (projectClose) projectClose.addEventListener('click', closeProjectModal);
    if (projectModal) {
      projectModal.addEventListener('click', (evt) => {
        if (evt.target === projectModal) closeProjectModal();
      });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (evt) => {
        if (evt.target === lightboxModal) closeLightbox();
      });
    }

    let drawerNavTimers = [];

    const clearDrawerTimers = () => {
      drawerNavTimers.forEach((id) => clearTimeout(id));
      drawerNavTimers = [];
    };

    const resetDrawerAnimClasses = () => {
      if (!drawer) return;
      drawer.classList.remove('is-leaving');
      document.querySelectorAll('[data-mobile-link]').forEach((item) => {
        item.classList.remove('is-navigating');
      });
    };

    const openDrawer = () => {
      if (!drawer || !menuOpenBtn) return;
      clearDrawerTimers();
      resetDrawerAnimClasses();
      drawer.setAttribute('aria-hidden', 'false');
      drawer.classList.add('is-open');
      menuOpenBtn.setAttribute('aria-expanded', 'true');
      syncBodyModalLock();
      if (menuCloseBtn) menuCloseBtn.focus();
    };

    const closeDrawer = (restoreFocus = true) => {
      if (!drawer || !menuOpenBtn || !drawer.classList.contains('is-open')) return;
      clearDrawerTimers();
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuOpenBtn.setAttribute('aria-expanded', 'false');
      syncBodyModalLock();
      const cleanId = setTimeout(resetDrawerAnimClasses, 430);
      drawerNavTimers.push(cleanId);
      if (restoreFocus && typeof menuOpenBtn.focus === 'function') {
        menuOpenBtn.focus({ preventScroll: true });
      }
    };

    if (menuOpenBtn) menuOpenBtn.addEventListener('click', openDrawer);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => closeDrawer(true));
    document.querySelectorAll('[data-mobile-link]').forEach((link) => {
      link.addEventListener('click', (evt) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) {
          closeDrawer(false);
          return;
        }
        evt.preventDefault();
        if (!drawer || drawer.classList.contains('is-leaving')) return;

        clearDrawerTimers();
        drawer.classList.add('is-leaving');
        link.classList.add('is-navigating');

        const slideOutTimer = setTimeout(() => {
          if (!drawer) return;
          drawer.classList.remove('is-open');
          drawer.setAttribute('aria-hidden', 'true');
          if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', 'false');
          syncBodyModalLock();
        }, 240);

        const scrollTimer = setTimeout(() => {
          resetDrawerAnimClasses();
          smoothScrollToTarget(href);
        }, 430);

        drawerNavTimers.push(slideOutTimer, scrollTimer);
      });
    });

    document.addEventListener('keydown', (evt) => {
      if (evt.key !== 'Escape') return;
      if (lightboxModal && !lightboxModal.hidden) {
        closeLightbox();
        return;
      }
      if (projectModal && !projectModal.hidden) {
        closeProjectModal();
        return;
      }
      if (drawer && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    });
  }

  function init() {
    const heroImg = document.getElementById('hero-portrait-img');
    const aboutBgImg = document.getElementById('about-bg-img');
    const aboutImg = document.getElementById('about-portrait-img');
    if (heroImg) heroImg.src = safeSrc(DATA.HERO_PORTRAIT.src);
    if (aboutBgImg && DATA.ABOUT_BG_PHOTO) aboutBgImg.src = safeSrc(DATA.ABOUT_BG_PHOTO.src);
    if (aboutImg) aboutImg.src = safeSrc(DATA.ABOUT_PORTRAIT.src);

    initSmoothScroll();
    initHeroPhotoHover();
    initAboutPhotoHover();
    initLanguageSwitcher();
    initProjectCarouselControls();
    initModalsAndDrawer();
    applyLanguage(state.lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
