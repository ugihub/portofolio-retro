(function (root) {
  'use strict';

  const STORAGE_KEY = 'ayuyunita_lang';
  const DEFAULT_LANG = 'id';
  const SUPPORTED_LANGS = ['id', 'en'];

  const I18N_DICT = {
    id: {
      meta: {
        title: 'Sri Ayu Yunita — Portofolio Manajemen Pemasaran (ULBI)',
        description:
          'Portofolio Sri Ayu Yunita, mahasiswa Manajemen Pemasaran di ULBI dengan fokus pada strategi sponsorship, identitas merek, dan kampanye kreatif.',
      },
      nav: {
        skip: 'Lewati ke konten utama',
        about: 'Tentang',
        focus: 'Keahlian',
        projects: 'Portofolio',
        skillsOrg: 'Skills & Org',
        moments: 'Momen',
        contact: 'Kontak',
        brandSub: 'MANAJEMEN PEMASARAN',
        menuOpen: 'Buka menu navigasi',
        menuClose: 'Tutup menu navigasi',
      },
      hero: {
        ribbon: 'PORTFOLIO • BANDUNG',
        eyebrow: 'MANAJEMEN PEMASARAN • ULBI',
        titlePrefix: 'Strategi tepat,',
        titleAccent: 'rasa hangat.',
        subtitle:
          'Saya Sri Ayu Yunita — mahasiswa Manajemen Pemasaran ULBI yang interested in sales, persuasive communication, dan consumer behavior.',
        chips: {
          c1: 'Sales',
          c2: 'Persuasive Communication',
          c3: 'Consumer Behavior',
        },
        ctaPrimary: 'Lihat Portofolio',
        ctaCv: 'Unduh CV',
        ctaSecondary: 'Hubungi Saya',
        stats: {
          s1Num: '4+',
          s1Label: 'Proyek & Organisasi',
          s2Num: 'ULBI',
          s2Label: 'Manajemen Pemasaran',
          s3Num: '2026',
          s3Label: 'Siap Berkolaborasi',
        },
        floatTopTag: '★ ULBI MARKETING',
        floatCardName: 'Sri Ayu Yunita',
        floatCardRole: 'Marketing & Branding',
        badgeTop: 'TERBUKA',
        badgeBottom: 'KOLABORASI',
        portraitAlt: 'Potret Sri Ayu Yunita di halaman kampus ULBI',
      },
      focus: {
        items: {
          sponsorship: {
            title: 'Sponsorship & Kemitraan',
            desc: 'Menyusun paket kolaborasi dan menjaga hubungan mitra acara.',
          },
          branding: {
            title: 'Identitas Merek & Visual',
            desc: 'Merancang materi brand yang konsisten dan mudah dikenali.',
          },
          campaign: {
            title: 'Kampanye & Konten',
            desc: 'Mengubah cerita organisasi menjadi konten sosial yang relevan.',
          },
          curriculum: {
            title: 'Kurikulum & Program',
            desc: 'Merencanakan alur belajar terstruktur bagi komunitas mahasiswa.',
          },
        },
      },
      projects: {
        eyebrow: 'KARYA PILIHAN',
        title: 'Portofolio pemasaran.',
        subtitle:
          'Setiap proyek menggabungkan pemahaman audiens, eksekusi visual yang rapi, serta kolaborasi lintas tim di kampus maupun mitra eksternal.',
        scrollHint: 'Geser untuk melihat semua proyek',
        prevBtn: 'Geser ke kiri',
        nextBtn: 'Geser ke kanan',
        openDetail: 'Lihat detail proyek',
        modal: {
          roleLabel: 'Peran',
          periodLabel: 'Periode / Lingkup',
          deliverablesLabel: 'Hasil Utama',
          impactLabel: 'Nilai Pemasaran',
          galleryLabel: 'Galeri Dokumentasi',
          closeLabel: 'Tutup detail proyek',
          zoomHint: 'Klik gambar utama untuk memperbesar',
          visitLive: 'Kunjungi Website',
        },
        items: {
          manifest: {
            title: 'MANFEST & Ankoku Fest',
            role: 'Koordinator Sponsorship',
            period: 'ULBI • 2026',
            ribbon: 'SPONSORSHIP',
            summary:
              'Memimpin tim sponsorship pada perhelatan festival kampus MANFEST New Era & Ankoku Fest di ULBI — mulai dari pemetaan prospek mitra, penawaran paket benefit, hingga pemenuhan eksposur brand di panggung acara.',
            impact:
              'Membangun kepercayaan sponsor melalui laporan benefit yang rapi dan aktivasi panggung yang terkoordinasi bersama seluruh panitia.',
            deliverables: [
              'Koordinasi 5 anggota divisi sponsorship & pembagian prospek mitra',
              'Penyusunan proposal kemitraan dan paket eksposur acara',
              'Eksekusi penempatan logo & aktivasi mitra di area panggung ULBI',
            ],
            gallery: [
              'Poster resmi Tim Sponsorship MANFEST & Ankoku Fest (@manfest.official)',
              'Foto bersama seluruh panitia di panggung utama MANFEST ULBI 2026',
              'Momen perayaan tim setelah rangkaian panggung MANFEST New Era selesai',
            ],
          },
          ilbbec: {
            title: 'ILBBEC ULBI — Staff of Curriculum',
            role: 'Staff of Curriculum',
            period: '2025 – 2026',
            ribbon: 'ORGANISASI • ULBI',
            summary:
              'Berkontribusi sebagai Staff of Curriculum di International Logistics Business Baccalaureate English Centre (ILBBEC) ULBI periode 2025/2026 — merancang program pembelajaran sekaligus mengomunikasikan identitas divisi secara menarik.',
            impact:
              'Memperkuat citra divisi yang ramah, terstruktur, dan inspiratif agar anggota dan calon anggota terlibat aktif dalam program pembelajaran bahasa Inggris.',
            deliverables: [
              'Perancangan materi & alur kurikulum pembelajaran organisasi 2025–2026',
              'Pengarahan konsep visual pengenalan divisi bersama tim kreatif',
              'Diapresiasi secara resmi lewat Certificate of Appreciation ILBBEC ULBI',
            ],
            gallery: [
              'Sertifikat Penghargaan Staff of Curriculum ILBBEC ULBI periode 2025/2026',
              'Poster pengenalan Divisi Curriculum 2025–2026 ILBBEC ULBI',
              'Desain spotlight profil Staff Curriculum 2025–2026 (Sri Ayu Yunita)',
            ],
          },
          asparking: {
            title: 'ASPARKING – Smart Parking Business Plan',
            role: 'Business Plan Developer',
            period: 'Business Development • 2025',
            periodLabel: 'Kategori',
            deliverablesLabel: 'Pengembangan Utama',
            impactLabel: 'Nilai Bisnis',
            ribbon: 'BUSINESS PLAN',
            summary:
              'Mengembangkan konsep bisnis ASPARKING dengan mengoptimalkan lahan parkir konvensional menjadi layanan parkir modern yang terstruktur, aman, dan nyaman. Mengintegrasikan sistem kartu akses anggota (Parking Access Card) dan gerbang otomatis untuk meningkatkan efisiensi pengelolaan serta pengalaman pengguna.',
            impact:
              'Menciptakan layanan parkir yang lebih praktis dan terorganisasi sekaligus meningkatkan nilai ekonomi lahan melalui pengelolaan yang optimal.',
            deliverables: [
              'Optimalisasi pemanfaatan lahan parkir.',
              'Sistem akses menggunakan kartu anggota dan gerbang otomatis.',
              'Paket layanan harian hingga tahunan.',
              'Perencanaan model bisnis dan potensi pendapatan.',
            ],
            gallery: [
              'Desain kartu akses anggota ASPARKING (Parking Access Card reguler & VIP A-1)',
              'Konsep tata letak lahan parkir modern ASPARKING Smart Parking Solution',
              'Bukti dokumentasi sidang proposal bisnis ASPARKING di ULBI',
              'Identitas logo utama ASPARKING',
            ],
          },
          himajas: {
            title: 'Kantin Himajas – Marketing Plan Project',
            role: 'Marketing Plan Developer',
            period: 'Marketing Strategy • UMKM Development • 2026',
            periodLabel: 'Kategori',
            ribbon: 'MARKETING PLAN',
            summary:
              'Mengembangkan strategi pemasaran untuk Kantin Himajas (Pasar Kontemporer Sarijadi) guna memperluas jangkauan pasar dan meningkatkan kemudahan akses pelanggan melalui optimalisasi media sosial, pengembangan website, serta penyediaan informasi produk dan layanan.',
            impact:
              'Meningkatkan visibilitas bisnis, memperluas jangkauan konsumen khususnya mahasiswa, serta menciptakan pengalaman pelanggan yang lebih praktis dalam mengakses informasi dan melakukan pemesanan.',
            deliverables: [
              'Pengembangan website sebagai katalog menu, harga, dan layanan katering.',
              'Optimalisasi media sosial untuk promosi dan komunikasi pelanggan.',
              'Penyusunan media informasi pemesanan katering acara.',
              'Integrasi informasi lokasi dan identitas bisnis secara digital.',
            ],
            gallery: [
              'Poster promosi utama Kantin Himajas untuk pesanan acara kampus',
              'Katalog daftar menu nasi ayam Kantin Himajas beserta harga',
              'Optimalisasi profil & konten TikTok @himajas_pujas dan Instagram @kantin_himajas08',
              'Dokumentasi langsung di gerai Kantin Himajas bersama pemilik & pemasangan banner',
              'Logo resmi Kantin Himajas',
            ],
          },
        },
      },
      skillsOrg: {
        eyebrow: 'KREDENSIAL & KEPEMIMPINAN',
        title: 'Skills & Organization.',
        subtitle:
          'Rekam jejak organisasi kampus di ILBBEC ULBI bersama sertifikasi kompetensi Bahasa Inggris (TOEFL) dan sistem enterprise (SAP).',
        orgBtn: 'Detail & Sertifikat',
        viewCertBtn: 'Lihat Sertifikat',
        certs: {
          toefl: {
            title: 'TOEFL Prediction Test (English Proficiency)',
            issuer: 'Central Course • Reg. 2608295950 • Berlaku 22 Agu 2026 – 22 Agu 2028',
            badge: 'SKOR 560',
            meta: 'Listening 66 • Structure & Written Expression 65 • Reading 37',
            caption: 'Sertifikat TOEFL Prediction Test Central Course — Total Skor 560',
          },
          sap: {
            title: 'SAP01 – SAP Overview',
            issuer: 'SAP University Partnership Program • PT. Harfan Tri Megah (EDUGATE) • 13 Juli 2026',
            badge: 'SAP CERTIFIED',
            meta: 'ID Peserta: 643240006 • Universitas Logistik dan Bisnis Internasional',
            caption: 'Sertifikat Penyelesaian SAP01 - SAP Overview (ULBI)',
          },
        },
        core: {
          heading: 'Kompetensi Utama',
          items: [
            'Sales & Persuasion',
            'Persuasive Communication',
            'Consumer Behavior',
            'English (TOEFL 560)',
            'SAP01 Overview',
            'Sponsorship & UMKM Marketing',
          ],
        },
      },
      about: {
        ribbon: 'TENTANG AYU',
        eyebrow: 'ULBI • MANAJEMEN PEMASARAN',
        title: 'Pemasaran yang dekat dengan audiens.',
        body:
          'Sebagai mahasiswa Manajemen Pemasaran di ULBI, saya menikmati proses menjembatani data audiens, komunikasi kemitraan, dan visual yang memikat agar setiap program terasa hidup dan bermakna.',
        cta: 'Kirim Email',
        ctaCv: 'Unduh CV',
        portraitAlt: 'Sri Ayu Yunita memegang map hijau ULBI',
        stampTop: 'PEMASARAN • ULBI • BANDUNG • KREATIF •',
        socialHeading: 'Terhubung Langsung',
        instagramLabel: 'Instagram · @s_ayyunittaa',
        linkedinLabel: 'LinkedIn · Sri Ayu Yunita',
        emailLinkLabel: 'Gmail · sriayuyunita990@gmail.com',
        cvLinkLabel: 'Curriculum Vitae · Unduh PDF',
      },
      moments: {
        eyebrow: 'CERITA KAMPUS',
        title: 'Di balik layar & kebersamaan.',
        subtitle:
          'Dokumentasi aktivitas kampus, pencapaian akademik, dan momen kompak bersama rekan-rekan di ULBI.',
        zoomAria: 'Perbesar foto momen',
        lightboxClose: 'Tutup pratinjau foto',
        tags: {
          campus: 'Kampus',
          academic: 'Akademik',
          team: 'Kebersamaan',
        },
        items: {
          courtyardCandid: 'Dokumentasi setelah pengumpulan draft marketing plan.',
          ulbiMilestone: 'Dokumentasi setelah sidang bisnis plan.',
          labTeamwork: 'Kebersamaan mahasiswa di laboratorium komputer ULBI.',
          classMemories: 'Sosialisasi dan mempromosikan event MANFEST 2026.',
        },
      },
      footer: {
        title: 'SIAP BERKOLABORASI',
        desc: 'Terbuka untuk magang marketing, proyek branding, dan kemitraan acara.',
        gmailAria: 'Kirim email ke sriayuyunita990@gmail.com via Gmail',
        igAria: 'Buka Instagram Sri Ayu Yunita',
        linkedinAria: 'Buka LinkedIn Sri Ayu Yunita',
        backToTop: 'Kembali ke Atas',
        copyright: '© 2026 Sri Ayu Yunita • Manajemen Pemasaran ULBI',
      },
    },
    en: {
      meta: {
        title: 'Sri Ayu Yunita — Marketing Management Portfolio (ULBI)',
        description:
          'Portfolio of Sri Ayu Yunita, a Marketing Management student at ULBI focused on sponsorship strategy, brand identity, and creative campaigns.',
      },
      nav: {
        skip: 'Skip to main content',
        about: 'About',
        focus: 'Focus',
        projects: 'Projects',
        skillsOrg: 'Skills & Org',
        moments: 'Moments',
        contact: 'Contact',
        brandSub: 'MARKETING PORTFOLIO',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu',
      },
      hero: {
        ribbon: 'PORTFOLIO • BANDUNG',
        eyebrow: 'MARKETING MANAGEMENT • ULBI',
        titlePrefix: 'Thoughtful strategy,',
        titleAccent: 'warm craft.',
        subtitle:
          'I am Sri Ayu Yunita — a Marketing Management student at ULBI interested in sales, persuasive communication, and consumer behavior.',
        chips: {
          c1: 'Sales',
          c2: 'Persuasive Communication',
          c3: 'Consumer Behavior',
        },
        ctaPrimary: 'Explore Portfolio',
        ctaCv: 'Download CV',
        ctaSecondary: 'Get in Touch',
        stats: {
          s1Num: '4+',
          s1Label: 'Projects & Org',
          s2Num: 'ULBI',
          s2Label: 'Marketing Major',
          s3Num: '2026',
          s3Label: 'Open for Collab',
        },
        floatTopTag: '★ ULBI MARKETING',
        floatCardName: 'Sri Ayu Yunita',
        floatCardRole: 'Marketing & Branding',
        badgeTop: 'OPEN FOR',
        badgeBottom: 'COLLAB',
        portraitAlt: 'Portrait of Sri Ayu Yunita in the ULBI campus courtyard',
      },
      focus: {
        items: {
          sponsorship: {
            title: 'Sponsorship & Partnership',
            desc: 'Building tiered partner packages and lasting event collaborations.',
          },
          branding: {
            title: 'Brand & Visual Identity',
            desc: 'Designing recognizable brand systems and physical touchpoints.',
          },
          campaign: {
            title: 'Campaign & Content',
            desc: 'Turning organizational stories into engaging social narratives.',
          },
          curriculum: {
            title: 'Curriculum & Programs',
            desc: 'Structuring meaningful learning journeys for student communities.',
          },
        },
      },
      projects: {
        eyebrow: 'SELECTED WORK',
        title: 'Marketing portfolio.',
        subtitle:
          'Each project blends audience insight, crisp visual execution, and cross-team coordination across campus events and partner brands.',
        scrollHint: 'Scroll horizontally to view all projects',
        prevBtn: 'Scroll left',
        nextBtn: 'Scroll right',
        openDetail: 'Open project details',
        modal: {
          roleLabel: 'Role',
          periodLabel: 'Period / Scope',
          deliverablesLabel: 'Key Deliverables',
          impactLabel: 'Marketing Value',
          galleryLabel: 'Project Gallery',
          closeLabel: 'Close project details',
          zoomHint: 'Click main preview to zoom',
          visitLive: 'Visit Website',
        },
        items: {
          manifest: {
            title: 'MANFEST & Ankoku Fest',
            role: 'Sponsorship Coordinator',
            period: 'ULBI • 2026',
            ribbon: 'SPONSORSHIP',
            summary:
              'Led the sponsorship division for MANFEST New Era & Ankoku Fest at ULBI — managing partner outreach, benefit tier proposals, and on-stage brand visibility.',
            impact:
              'Earned sponsor trust through structured partner deliverables and coordinated stage activations with the full organizing committee.',
            deliverables: [
              'Coordinated a 5-member sponsorship team and partner pipeline',
              'Structured partnership decks and tiered sponsor benefit packages',
              'Delivered on-stage brand placement and event partner recognition',
            ],
            gallery: [
              'Official MANFEST & Ankoku Fest Sponsorship Team poster (@manfest.official)',
              'Full organizing committee gathered on the MANFEST ULBI 2026 main stage',
              'Post-event stage celebration with the MANFEST New Era team',
            ],
          },
          ilbbec: {
            title: 'ILBBEC ULBI — Staff of Curriculum',
            role: 'Staff of Curriculum',
            period: '2025 – 2026',
            ribbon: 'ORGANIZATION • ULBI',
            summary:
              'Served as Staff of Curriculum at International Logistics Business Baccalaureate English Centre (ILBBEC) ULBI for 2025/2026 — shaping structured learning experiences and crafting welcoming division communication.',
            impact:
              'Strengthened an approachable, organized division identity that encouraged active student participation across English learning programs.',
            deliverables: [
              'Planned 2025–2026 organizational learning modules and program flow',
              'Co-created division introduction visuals and staff spotlight materials',
              'Officially recognized with the ILBBEC ULBI Certificate of Appreciation',
            ],
            gallery: [
              'ILBBEC ULBI Certificate of Appreciation as Staff of Curriculum (2025/2026)',
              'ILBBEC ULBI Curriculum Division 2025–2026 official recruitment poster',
              'Staff Curriculum 2025–2026 individual spotlight design (Sri Ayu Yunita)',
            ],
          },
          asparking: {
            title: 'ASPARKING – Smart Parking Business Plan',
            role: 'Business Plan Developer',
            period: 'Business Development • 2025',
            periodLabel: 'Category',
            deliverablesLabel: 'Key Developments',
            impactLabel: 'Business Value',
            ribbon: 'BUSINESS PLAN',
            summary:
              'Developed the ASPARKING business concept transforming conventional parking lots into a structured, safe, and comfortable modern parking service. Integrated member Parking Access Cards and automated gates to improve operational efficiency and user experience.',
            impact:
              'Created a more practical and organized parking service while increasing the economic value of the property through optimal management.',
            deliverables: [
              'Optimization of parking lot space utilization.',
              'Member access card system with automated gate control.',
              'Flexible service tiers from daily passes to annual memberships.',
              'Business model planning and revenue potential projection.',
            ],
            gallery: [
              'Combined ASPARKING member access card designs (standard & VIP A-1)',
              'ASPARKING Smart Parking Solution isometric parking lot layout',
              'ASPARKING business plan defense documentation at ULBI',
              'Primary ASPARKING brand logo',
            ],
          },
          himajas: {
            title: 'Kantin Himajas – Marketing Plan Project',
            role: 'Marketing Plan Developer',
            period: 'Marketing Strategy • UMKM Development • 2026',
            periodLabel: 'Category',
            ribbon: 'MARKETING PLAN',
            summary:
              'Developed a marketing strategy for Kantin Himajas (Pasar Kontemporer Sarijadi) to expand market reach and improve customer accessibility through social media optimization, website development, and structured product and service information.',
            impact:
              'Increased business visibility, expanded reach among university students, and created a more practical customer experience for browsing information and placing orders.',
            deliverables: [
              'Website development serving as a menu, pricing, and catering catalog.',
              'Social media optimization for promotions and customer communication.',
              'Structured event catering order information media.',
              'Digital integration of business location and brand identity.',
            ],
            gallery: [
              'Kantin Himajas promotional poster for campus event catering',
              'Full chicken rice menu board with transparent pricing',
              'Social media optimization across TikTok @himajas_pujas and Instagram @kantin_himajas08',
              'On-site documentation at Kantin Himajas storefront with the owner and banner',
              'Official Kantin Himajas brand mark',
            ],
          },
        },
      },
      skillsOrg: {
        eyebrow: 'CREDENTIALS & LEADERSHIP',
        title: 'Skills & Organization.',
        subtitle:
          'Campus organizational leadership at ILBBEC ULBI alongside verified English proficiency (TOEFL) and enterprise system (SAP) certifications.',
        orgBtn: 'Details & Certificate',
        viewCertBtn: 'View Certificate',
        certs: {
          toefl: {
            title: 'TOEFL Prediction Test (English Proficiency)',
            issuer: 'Central Course • Reg. 2608295950 • Valid Aug 22, 2026 – Aug 22, 2028',
            badge: 'SCORE 560',
            meta: 'Listening 66 • Structure & Written Expression 65 • Reading 37',
            caption: 'Central Course TOEFL Prediction Test Certificate — Total Score 560',
          },
          sap: {
            title: 'SAP01 – SAP Overview',
            issuer: 'SAP University Partnership Program • PT. Harfan Tri Megah (EDUGATE) • July 13, 2026',
            badge: 'SAP CERTIFIED',
            meta: 'Student ID: 643240006 • Universitas Logistik dan Bisnis Internasional',
            caption: 'Certificate of Accomplishment: SAP01 - SAP Overview (ULBI)',
          },
        },
        core: {
          heading: 'Core Competencies',
          items: [
            'Sales & Persuasion',
            'Persuasive Communication',
            'Consumer Behavior',
            'English (TOEFL 560)',
            'SAP01 Overview',
            'Sponsorship & SME Marketing',
          ],
        },
      },
      about: {
        ribbon: 'ABOUT AYU',
        eyebrow: 'ULBI • MARKETING MANAGEMENT',
        title: 'Marketing built on empathy.',
        body:
          'As a Marketing Management student at ULBI, I love connecting audience insight, partnership strategy, and warm visual storytelling so every campaign feels human and memorable.',
        cta: 'Email Me',
        ctaCv: 'Download CV',
        portraitAlt: 'Sri Ayu Yunita holding a green ULBI folder',
        stampTop: 'MARKETING • ULBI • BANDUNG • CREATIVE •',
        socialHeading: 'Connect Directly',
        instagramLabel: 'Instagram · @s_ayyunittaa',
        linkedinLabel: 'LinkedIn · Sri Ayu Yunita',
        emailLinkLabel: 'Gmail · sriayuyunita990@gmail.com',
        cvLinkLabel: 'Curriculum Vitae · Download PDF',
      },
      moments: {
        eyebrow: 'CAMPUS JOURNAL',
        title: 'Behind the scenes & teamwork.',
        subtitle:
          'Snapshots of campus life, academic milestones, and collaborative moments alongside peers at ULBI.',
        zoomAria: 'Enlarge moment photo',
        lightboxClose: 'Close photo preview',
        tags: {
          campus: 'Campus',
          academic: 'Academic',
          team: 'Teamwork',
        },
        items: {
          courtyardCandid: 'Documentation after submitting the marketing plan draft.',
          ulbiMilestone: 'Documentation after the business plan defense.',
          labTeamwork: 'Group moment with classmates in the ULBI computer lab.',
          classMemories: 'Socializing and promoting the MANFEST 2026 event.',
        },
      },
      footer: {
        title: 'READY TO COLLABORATE',
        desc: 'Open for marketing internships, branding work, and event partnerships.',
        gmailAria: 'Send email to sriayuyunita990@gmail.com via Gmail',
        igAria: 'Visit Sri Ayu Yunita Instagram',
        linkedinAria: 'Visit Sri Ayu Yunita LinkedIn',
        backToTop: 'Back to Top',
        copyright: '© 2026 Sri Ayu Yunita • Marketing Management ULBI',
      },
    },
  };

  function resolvePath(obj, path) {
    if (!obj || !path) return undefined;
    const parts = path.split('.');
    let current = obj;
    for (let i = 0; i < parts.length; i += 1) {
      if (current == null || typeof current !== 'object') return undefined;
      current = current[parts[i]];
    }
    return current;
  }

  function translate(key, lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const value = resolvePath(I18N_DICT[activeLang], key);
    if (value !== undefined) return value;
    const fallback = resolvePath(I18N_DICT[DEFAULT_LANG], key);
    return fallback !== undefined ? fallback : key;
  }

  function getSavedLang() {
    try {
      if (typeof root.localStorage !== 'undefined') {
        const stored = root.localStorage.getItem(STORAGE_KEY);
        if (SUPPORTED_LANGS.includes(stored)) return stored;
      }
    } catch (_) {
      // Ignore restricted storage environments
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    const next = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    try {
      if (typeof root.localStorage !== 'undefined') {
        root.localStorage.setItem(STORAGE_KEY, next);
      }
    } catch (_) {
      // Ignore restricted storage environments
    }
    return next;
  }

  const I18N_TOOLS = {
    I18N_DICT,
    DEFAULT_LANG,
    SUPPORTED_LANGS,
    translate,
    getSavedLang,
    saveLang,
  };

  root.I18N_TOOLS = I18N_TOOLS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18N_TOOLS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
