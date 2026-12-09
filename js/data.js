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
  };

  const HERO_PORTRAIT = {
    src: 'assets/WhatsApp Image 2026-12-09 at 09.59.09.jpeg',
    altKey: 'hero.portraitAlt',
  };

  const ABOUT_PORTRAIT = {
    src: 'assets/ayu-about-cutout.png',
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
      id: 'ilbbec',
      frameTheme: 'butter',
      cover: 'assets/WhatsApp Image 2026-12-09 at 11.57.06.jpeg',
      handle: '@ilbbec_ulbi',
      gallery: [
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 11.57.06.jpeg',
          captionKey: 'projects.items.ilbbec.gallery.0',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.08.jpeg',
          captionKey: 'projects.items.ilbbec.gallery.1',
        },
      ],
    },
    {
      id: 'asparking',
      frameTheme: 'coral',
      frameMode: 'contain',
      cover: 'assets/WhatsApp Image 2026-12-09 at 09.59.08 (2).jpeg',
      handle: 'Brand Identity',
      gallery: [
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.08 (2).jpeg',
          captionKey: 'projects.items.asparking.gallery.0',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.08 (1).jpeg',
          captionKey: 'projects.items.asparking.gallery.1',
        },
        {
          src: 'assets/WhatsApp Image 2026-12-09 at 09.59.07 (3).jpeg',
          captionKey: 'projects.items.asparking.gallery.2',
        },
      ],
    },
    {
      id: 'himajas',
      frameTheme: 'slate',
      liveUrl: 'https://himajas.netlify.app/',
      cover: 'assets/himajas/menu-1.webp',
      handle: '@kantin_himajas08',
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
          src: 'assets/himajas/logo.png',
          captionKey: 'projects.items.himajas.gallery.2',
        },
      ],
    },
  ];

  const MOMENTS = [
    {
      id: 'courtyard-candid',
      bentoSlot: 'tall-1',
      src: 'assets/WhatsApp Image 2026-12-09 at 09.59.09 (1).jpeg',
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
    ABOUT_PORTRAIT,
    FOCUS_PILLARS,
    PROJECTS,
    MOMENTS,
  };

  root.PORTFOLIO_DATA = PORTFOLIO_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
