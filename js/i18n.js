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
          'Saya Sri Ayu Yunita — mahasiswa Manajemen Pemasaran yang merancang kemitraan sponsorship, identitas merek, dan kampanye digital yang dekat dengan audiens.',
        chips: {
          c1: 'Koordinator Sponsorship',
          c2: 'Identitas Merek',
          c3: 'Pemasaran Digital UMKM',
        },
        ctaPrimary: 'Lihat Portofolio',
        ctaSecondary: 'Hubungi Saya',
        stats: {
          s1Num: '4+',
          s1Label: 'Proyek Nyata',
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
            title: 'MANIFEST & Ankoku Fest',
            role: 'Koordinator Sponsorship',
            period: 'ULBI • 2026',
            ribbon: 'SPONSORSHIP',
            summary:
              'Memimpin tim sponsorship pada perhelatan festival kampus MANIFEST New Era & Ankoku Fest di ULBI — mulai dari pemetaan prospek mitra, penawaran paket benefit, hingga pemenuhan eksposur brand di panggung acara.',
            impact:
              'Membangun kepercayaan sponsor melalui laporan benefit yang rapi dan aktivasi panggung yang terkoordinasi bersama seluruh panitia.',
            deliverables: [
              'Koordinasi 5 anggota divisi sponsorship & pembagian prospek mitra',
              'Penyusunan proposal kemitraan dan paket eksposur acara',
              'Eksekusi penempatan logo & aktivasi mitra di area panggung ULBI',
            ],
            gallery: [
              'Poster resmi Tim Sponsorship MANIFEST & Ankoku Fest (@manfest.official)',
              'Foto bersama seluruh panitia di panggung utama MANIFEST ULBI 2026',
              'Momen perayaan tim setelah rangkaian panggung MANIFEST New Era selesai',
            ],
          },
          ilbbec: {
            title: 'ILBBEC Curriculum',
            role: 'Staff Divisi Curriculum',
            period: '2025 – 2026',
            ribbon: 'PROGRAM & KONTEN',
            summary:
              'Berperan dalam Divisi Curriculum ILBBEC ULBI untuk merancang pengalaman belajar yang bermakna sekaligus mengomunikasikan identitas divisi lewat konten pengenalan staf dan publikasi Instagram.',
            impact:
              'Memperkuat citra divisi yang ramah, terstruktur, dan inspiratif agar calon anggota merasa dekat dengan visi pembelajaran ILBBEC.',
            deliverables: [
              'Perancangan materi & alur kurikulum pembelajaran organisasi 2025–2026',
              'Pengarahan konsep visual pengenalan divisi bersama tim kreatif',
              'Publikasi kampanye perkenalan staf di Instagram @ilbbec_ulbi',
            ],
            gallery: [
              'Poster pengenalan Divisi Curriculum 2025–2026 ILBBEC ULBI',
              'Unggahan resmi seri perkenalan Curriculum di akun @ilbbec_ulbi',
            ],
          },
          asparking: {
            title: 'AS Parking Identity',
            role: 'Desainer Brand & Kartu',
            period: 'Branding • 2026',
            ribbon: 'BRANDING',
            summary:
              'Merancang sistem identitas visual untuk layanan AS Parking, meliputi logotype berkarakter tegas serta pembedaan desain kartu akses fisik untuk kategori reguler dan segmen VIP A-1.',
            impact:
              'Memudahkan identifikasi visual pengguna di lapangan sekaligus memberi kesan premium yang jelas pada tier kartu VIP.',
            deliverables: [
              'Logotype ASPARKING dengan aksen garis oranye dan ikon S biru',
              'Desain Parking Access Card edisi gelap yang modern dan kontras',
              'Desain kartu VIP A-1 berwarna putih bersih untuk pembeda segmen',
            ],
            gallery: [
              'Desain kartu akses parkir segmen VIP A-1 dengan identitas ASPARKING',
              'Desain Parking Access Card tema gelap untuk penggunaan reguler',
              'Logo utama ASPARKING dengan garis pembingkai oranye yang tegas',
            ],
          },
          himajas: {
            title: 'Kantin Himajas Web',
            role: 'Pemasaran Digital UMKM',
            period: 'Web & Brand • 2026',
            ribbon: 'DIGITAL UMKM',
            summary:
              'Membangun kehadiran digital untuk Kantin Himajas (Pasar Kontemporer Sarijadi) lewat website katalog menu rumahan, informasi layanan katering acara kampus, serta navigasi lokasi yang mudah dijangkau mahasiswa.',
            impact:
              'Memperluas jangkauan promosi ke segmen mahasiswa area Polban–Sarijadi dan memudahkan pemesanan paket seminar, makrab, hingga gathering.',
            deliverables: [
              'Landing page informasi menu ayam & katalog harga transparan',
              'Materi promosi digital pesanan acara (seminar, makrab, gathering)',
              'Integrasi profil brand @kantin_himajas08 dan akses lokasi peta',
            ],
            gallery: [
              'Poster promosi utama Kantin Himajas untuk pesanan acara kampus',
              'Katalog daftar menu nasi ayam Kantin Himajas beserta harga',
              'Logo resmi Kantin Himajas',
            ],
          },
        },
      },
      about: {
        ribbon: 'TENTANG AYU',
        eyebrow: 'ULBI • MANAJEMEN PEMASARAN',
        title: 'Pemasaran yang dekat dengan audiens.',
        body:
          'Sebagai mahasiswa Manajemen Pemasaran di ULBI, saya menikmati proses menjembatani data audiens, komunikasi kemitraan, dan visual yang memikat agar setiap program terasa hidup dan bermakna.',
        cta: 'Kirim Email',
        portraitAlt: 'Sri Ayu Yunita memegang map hijau ULBI',
        stampTop: 'PEMASARAN • ULBI • BANDUNG • KREATIF •',
        socialHeading: 'Terhubung Langsung',
        instagramLabel: 'Instagram · @s_ayyunittaa',
        linkedinLabel: 'LinkedIn · Sri Ayu Yunita',
        emailLinkLabel: 'Gmail · sriayuyunita990@gmail.com',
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
          courtyardCandid: 'Momen santai di taman kampus ULBI di sela persiapan acara.',
          ulbiMilestone: 'Dokumentasi akademik memegang map resmi hijau ULBI.',
          labTeamwork: 'Kebersamaan mahasiswa di laboratorium komputer ULBI.',
          classMemories: 'Momen kompak satu kelas di ruang perkuliahan.',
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
          'I am Sri Ayu Yunita — a Marketing Management student crafting sponsorship partnerships, brand identities, and digital campaigns that connect people and purpose.',
        chips: {
          c1: 'Sponsorship Lead',
          c2: 'Brand Identity',
          c3: 'SME Digital Marketing',
        },
        ctaPrimary: 'Explore Portfolio',
        ctaSecondary: 'Get in Touch',
        stats: {
          s1Num: '4+',
          s1Label: 'Real Projects',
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
            title: 'MANIFEST & Ankoku Fest',
            role: 'Sponsorship Coordinator',
            period: 'ULBI • 2026',
            ribbon: 'SPONSORSHIP',
            summary:
              'Led the sponsorship division for MANIFEST New Era & Ankoku Fest at ULBI — managing partner outreach, benefit tier proposals, and on-stage brand visibility.',
            impact:
              'Earned sponsor trust through structured partner deliverables and coordinated stage activations with the full organizing committee.',
            deliverables: [
              'Coordinated a 5-member sponsorship team and partner pipeline',
              'Structured partnership decks and tiered sponsor benefit packages',
              'Delivered on-stage brand placement and event partner recognition',
            ],
            gallery: [
              'Official MANIFEST & Ankoku Fest Sponsorship Team poster (@manfest.official)',
              'Full organizing committee gathered on the MANIFEST ULBI 2026 main stage',
              'Post-event stage celebration with the MANIFEST New Era team',
            ],
          },
          ilbbec: {
            title: 'ILBBEC Curriculum',
            role: 'Curriculum Division Staff',
            period: '2025 – 2026',
            ribbon: 'PROGRAM & CONTENT',
            summary:
              'Contributed to ILBBEC ULBI Curriculum Division by shaping structured learning experiences and crafting welcoming visual campaigns for Instagram staff introductions.',
            impact:
              'Strengthened an approachable, organized division identity that resonated with prospective student members.',
            deliverables: [
              'Planned 2025–2026 organizational learning modules and program flow',
              'Co-created division introduction visuals and leadership storytelling',
              'Published staff onboarding campaign on @ilbbec_ulbi Instagram',
            ],
            gallery: [
              'ILBBEC ULBI Curriculum Division 2025–2026 official recruitment poster',
              'Published Curriculum introduction post on @ilbbec_ulbi Instagram',
            ],
          },
          asparking: {
            title: 'AS Parking Identity',
            role: 'Brand & Card Designer',
            period: 'Branding • 2026',
            ribbon: 'BRANDING',
            summary:
              'Designed a cohesive visual identity for AS Parking, combining a high-contrast wordmark with distinct physical access cards for standard and VIP A-1 tiers.',
            impact:
              'Created instant visual recognition for parking operators while differentiating VIP pass holders through clean tier styling.',
            deliverables: [
              'ASPARKING wordmark featuring bold orange stripes and blue S badge',
              'Dark-themed standard Parking Access Card with architectural line art',
              'Clean white VIP A-1 Parking Access Card for priority tier distinction',
            ],
            gallery: [
              'VIP A-1 Parking Access Card showcasing the ASPARKING brand mark',
              'Dark-mode standard Parking Access Card with subtle vehicle linework',
              'Primary ASPARKING logo lockup with signature orange frame bars',
            ],
          },
          himajas: {
            title: 'Kantin Himajas Web',
            role: 'SME Digital Marketing',
            period: 'Web & Brand • 2026',
            ribbon: 'SME DIGITAL',
            summary:
              'Built a digital storefront and promotional showcase for Kantin Himajas (Pasar Kontemporer Sarijadi), featuring transparent menu pricing, campus event catering offers, and accessible student ordering.',
            impact:
              'Expanded brand visibility across the Polban–Sarijadi student community for seminar, makrab, and gathering meal packages.',
            deliverables: [
              'Menu showcase landing page with clear pricing and dish highlights',
              'Event catering promotional assets for campus seminars and gatherings',
              'Brand presence linking @kantin_himajas08 and store location',
            ],
            gallery: [
              'Kantin Himajas promotional poster for campus event catering',
              'Full chicken rice menu board with transparent pricing',
              'Official Kantin Himajas brand mark',
            ],
          },
        },
      },
      about: {
        ribbon: 'ABOUT AYU',
        eyebrow: 'ULBI • MARKETING MANAGEMENT',
        title: 'Marketing built on empathy.',
        body:
          'As a Marketing Management student at ULBI, I love connecting audience insight, partnership strategy, and warm visual storytelling so every campaign feels human and memorable.',
        cta: 'Email Me',
        portraitAlt: 'Sri Ayu Yunita holding a green ULBI folder',
        stampTop: 'MARKETING • ULBI • BANDUNG • CREATIVE •',
        socialHeading: 'Connect Directly',
        instagramLabel: 'Instagram · @s_ayyunittaa',
        linkedinLabel: 'LinkedIn · Sri Ayu Yunita',
        emailLinkLabel: 'Gmail · sriayuyunita990@gmail.com',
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
          courtyardCandid: 'Lighthearted moment in the ULBI courtyard between event prep.',
          ulbiMilestone: 'Academic milestone holding the official green ULBI folder.',
          labTeamwork: 'Group moment with classmates in the ULBI computer lab.',
          classMemories: 'Full-class memory captured together in the lecture hall.',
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
