(function (root) {
  'use strict';

  const PROFILE = {
    name: 'Sri Ayu Yunita',
    shortName: 'Ayu Yunita',
    campus: 'ULBI',
    email: 'sriayuyunita990@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sri-ayu-yunita/',
    instagram: 'https://www.instagram.com/s_ayyunittaa',
    instagramHandle: '@s_ayyunittaa',
    linkedinLabel: 'Sri Ayu Yunita',
    cvPath: 'assets/cv/CV_SriAyuYunita.pdf',
  };

  const HERO_PORTRAIT = {
    src: 'assets/ayu-hero-cutout.png',
    altKey: 'hero.portraitAlt',
  };

  const ABOUT_BG_PHOTO = {
    src: 'assets/WhatsApp Image 2026-12-09 at 09.59.09 (1).jpeg',
    altKey: 'about.portraitAlt',
  };

  const ABOUT_PORTRAIT = {
    src: 'assets/ayu-about-pointing-cutout.png',
    altKey: 'about.portraitAlt',
  };

  const FOCUS_PILLARS = [
    { id: 'sponsorship', titleKey: 'focus.items.sponsorship.title', descKey: 'focus.items.sponsorship.desc' },
    { id: 'branding', titleKey: 'focus.items.branding.title', descKey: 'focus.items.branding.desc' },
    { id: 'campaign', titleKey: 'focus.items.campaign.title', descKey: 'focus.items.campaign.desc' },
    { id: 'curriculum', titleKey: 'focus.items.curriculum.title', descKey: 'focus.items.curriculum.desc' },
  ];

  const PROJECTS = [
    {
      id: 'manifest',
      frameTheme: 'olive',
      cover: 'assets/WhatsApp Image 2026-12-09 at 09.59.07.jpeg',
      handle: '@manfest.official',
      gallery: [
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.07.jpeg',
          captionKey: 'projects.items.manifest.gallery.0',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (1).jpeg',
          captionKey: 'projects.items.manifest.gallery.1',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (2).jpeg',
          captionKey: 'projects.items.manifest.gallery.2',
        },
      ],
    },
    {
      id: 'asparking',
      frameTheme: 'coral',
      frameMode: 'contain',
      cover: 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (3).jpeg',
      handle: 'Business Plan',
      periodLabelKey: 'projects.items.asparking.periodLabel',
      deliverablesLabelKey: 'projects.items.asparking.deliverablesLabel',
      impactLabelKey: 'projects.items.asparking.impactLabel',
      gallery: [
        {
          src: 'assets/asparking-cards.jpg',
          captionKey: 'projects.items.asparking.gallery.0',
        },
        {
          src: 'assets/asparking-lot.jpg',
          captionKey: 'projects.items.asparking.gallery.1',
        },
        {
          src: 'assets/asparking-sidang.jpg',
          captionKey: 'projects.items.asparking.gallery.2',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (3).jpeg',
          captionKey: 'projects.items.asparking.gallery.3',
        },
      ],
    },
    {
      id: 'himajas',
      frameTheme: 'slate',
      frameMode: 'contain',
      liveUrl: 'https://himajas.netlify.app/',
      cover: 'assets/himajas/logo-card.jpg',
      handle: '@kantin_himajas08',
      periodLabelKey: 'projects.items.himajas.periodLabel',
      gallery: [
        {
          src: 'assets/himajas/menu-1.webp',
          captionKey: 'projects.items.himajas.gallery.0',
        },
        {
          src: 'assets/himajas/menu-2.webp',
          captionKey: 'projects.items.himajas.gallery.1',
        },
        {
          src: 'assets/himajas/sosmed.jpg',
          captionKey: 'projects.items.himajas.gallery.2',
        },
        {
          src: 'assets/himajas/storefront.jpg',
          captionKey: 'projects.items.himajas.gallery.3',
        },
        {
          src: 'assets/himajas/logo-card.jpg',
          captionKey: 'projects.items.himajas.gallery.4',
        },
      ],
    },
  ];

  const ORGANIZATION = {
    id: 'ilbbec',
    frameTheme: 'butter',
    cover: 'assets/certs/ilbbec-cert.jpg',
    handle: '@ilbbec_ulbi',
    gallery: [
      {
        src: 'assets/certs/ilbbec-cert.jpg',
        captionKey: 'projects.items.ilbbec.gallery.0',
      },
      {
        src: 'assets/WhatsApp Image 2026-12-09 at 11.57.06.jpeg',
        captionKey: 'projects.items.ilbbec.gallery.1',
      },
      {
        src: 'assets/ilbbec-staff.jpg',
        captionKey: 'projects.items.ilbbec.gallery.2',
      },
    ],
  };

  const CERTIFICATES = [
    {
      id: 'toefl',
      badgeTone: 'slate',
      src: 'assets/certs/toefl-cert.jpg',
      titleKey: 'skillsOrg.certs.toefl.title',
      issuerKey: 'skillsOrg.certs.toefl.issuer',
      badgeKey: 'skillsOrg.certs.toefl.badge',
      metaKey: 'skillsOrg.certs.toefl.meta',
      captionKey: 'skillsOrg.certs.toefl.caption',
    },
    {
      id: 'sap',
      badgeTone: 'lilac',
      src: 'assets/certs/sap-cert.jpg',
      titleKey: 'skillsOrg.certs.sap.title',
      issuerKey: 'skillsOrg.certs.sap.issuer',
      badgeKey: 'skillsOrg.certs.sap.badge',
      metaKey: 'skillsOrg.certs.sap.meta',
      captionKey: 'skillsOrg.certs.sap.caption',
    },
  ];

  const CORE_SKILLS = [
    'skillsOrg.core.items.0',
    'skillsOrg.core.items.1',
    'skillsOrg.core.items.2',
    'skillsOrg.core.items.3',
    'skillsOrg.core.items.4',
    'skillsOrg.core.items.5',
  ];

  const MOMENTS = [
    {
      id: 'courtyard-candid',
      bentoSlot: 'tall-1',
      src: 'assets/kampus-draft-marketing.jpg',
      captionKey: 'moments.items.courtyardCandid',
      tagKey: 'moments.tags.campus',
    },
    {
      id: 'ulbi-milestone',
      bentoSlot: 'tall-2',
      src: 'assets/WhatsApp Image 2026-12-09 at 11.59.35.jpeg',
      captionKey: 'moments.items.ulbiMilestone',
      tagKey: 'moments.tags.academic',
    },
    {
      id: 'lab-teamwork',
      bentoSlot: 'wide-1',
      src: 'assets/WhatsApp Image 2026-12-09 at 09.59.06 (2).jpeg',
      captionKey: 'moments.items.labTeamwork',
      tagKey: 'moments.tags.team',
    },
    {
      id: 'class-memories',
      bentoSlot: 'wide-2',
      src: 'assets/WhatsApp Image 2026-12-09 at 11.59.36 (1).jpeg',
      captionKey: 'moments.items.classMemories',
      tagKey: 'moments.tags.team',
    },
  ];

  const PORTFOLIO_DATA = {
    PROFILE,
    HERO_PORTRAIT,
    ABOUT_BG_PHOTO,
    ABOUT_PORTRAIT,
    FOCUS_PILLARS,
    PROJECTS,
    ORGANIZATION,
    CERTIFICATES,
    CORE_SKILLS,
    MOMENTS,
  };

  root.PORTFOLIO_DATA = PORTFOLIO_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
