(() => {
  const i18n = {
    id: {
      'nav.projects': 'Proyek',
      'nav.experience': 'Pengalaman',
      'nav.certificates': 'Sertifikat',
      'nav.skills': 'Keahlian',
      'nav.contact': 'Kontak',
      'nav.cv': 'Unduh CV',
      'hero.badge': 'Software Engineer | Mahasiswa S1 Ilmu Komputer',
      'hero.greeting': 'Halo, saya',
      'hero.role': 'Software Engineer | Mahasiswa S1 Ilmu Komputer Universitas Lampung',
      'hero.desc': 'Mahasiswa semester 5 dengan IPK <strong>3.88 / 4.00</strong> yang berfokus di bidang <strong>Software Engineering</strong>, merancang dan membangun aplikasi web, mobile, sistem WebGIS, serta pengelolaan basis data relasional dan cloud. Aktif sebagai Asisten Dosen dan kolaborator proyek tim di GitHub.',
      'hero.ctaProjects': 'Jelajahi Proyek',
      'hero.ctaCvPdf': 'CV ATS (PDF)',
      'hero.ctaCvWeb': 'Pratinjau CV Web',
      'hero.location': 'Ilmu Komputer · Universitas Lampung',
      'metrics.gpa': 'IPK Kumulatif (Semester 5)',
      'metrics.repos': 'Repositori & Kontribusi GitHub',
      'metrics.ta': 'Asisten Dosen Lab Komputasi Dasar',
      'metrics.prs': 'Pull Requests Kolaborasi Tim',
      'projects.eyebrow': '// KARYA & KONTRIBUSI GITHUB',
      'projects.title': 'Proyek Pilihan',
      'projects.subtitle': 'Kumpulan proyek berskala besar dari repositori pribadi maupun kontribusi kolaboratif pada tim pengembangan web, mobile, dan WebGIS.',
      'exp.eyebrow': '// REKAM JEJAK',
      'exp.title': 'Pengalaman Akademik, Organisasi & Pendidikan',
      'exp.subtitle': 'Kontribusi aktif dalam pengajaran laboratorium, kepemimpinan acara kampus, serta fondasi akademik Ilmu Komputer.',
      'exp.expCol': 'Pengalaman & Kepemimpinan',
      'exp.eduCol': 'Pendidikan',
      'certs.eyebrow': '// BUKTI TERVERIFIKASI',
      'certs.title': 'Sertifikat Resmi',
      'certs.subtitle': '6 sertifikat resmi dari FMIPA & FEB Universitas Lampung, HIMAKOM, dan UXID Lampung. Klik kartu untuk melihat ukuran penuh.',
      'skills.eyebrow': '// HARD SKILLS & SOFT SKILLS',
      'skills.title': 'Keahlian & Kompetensi',
      'skills.subtitle': 'Hard skills teknis dan soft skills yang saya terapkan dalam pengembangan perangkat lunak, praktikum laboratorium, serta kolaborasi tim.',
      'contact.eyebrow': '// HUBUNGI SAYA',
      'contact.title': 'Mari Berkolaborasi dalam Proyek Perangkat Lunak',
      'contact.desc': 'Tertarik berdiskusi atau berkolaborasi di bidang Software Engineering, pengembangan web, mobile, atau WebGIS? Hubungi saya melalui email, WhatsApp, atau LinkedIn.',
      'contact.sendEmail': 'Kirim Email',
      'contact.copy': 'Salin',
      'contact.phone': 'Telepon / WhatsApp',
      'contact.locationLabel': 'Domisili',
      'toast.copied': 'Email disalin ke clipboard!',
      'btn.detail': 'Detail Kontribusi',
      'btn.live': 'Live Demo',
      'btn.github': 'GitHub'
    },
    en: {
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.certificates': 'Certificates',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'nav.cv': 'Download CV',
      'hero.badge': 'Software Engineer | Computer Science Undergraduate',
      'hero.greeting': "Hi, I'm",
      'hero.role': 'Software Engineer | Computer Science Undergraduate at Universitas Lampung',
      'hero.desc': 'Fifth-semester undergraduate with a <strong>3.88 / 4.00 GPA</strong> focused on <strong>Software Engineering</strong>, building reliable web, mobile, and WebGIS applications backed by modern relational and cloud databases. Experienced Teaching Assistant and collaborative GitHub contributor.',
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaCvPdf': 'ATS Resume (PDF)',
      'hero.ctaCvWeb': 'Preview Web CV',
      'hero.location': 'Computer Science · Universitas Lampung',
      'metrics.gpa': 'Cumulative GPA (Semester 5)',
      'metrics.repos': 'GitHub Repos & Contributions',
      'metrics.ta': 'Teaching Assistant (Computing Lab)',
      'metrics.prs': 'Collaborative Pull Requests',
      'projects.eyebrow': '// GITHUB WORK & CONTRIBUTIONS',
      'projects.title': 'Featured Projects',
      'projects.subtitle': 'Selected major projects spanning personal repositories and collaborative team contributions across web, mobile, and WebGIS.',
      'exp.eyebrow': '// TRACK RECORD',
      'exp.title': 'Academic, Leadership & Education',
      'exp.subtitle': 'Active contribution in lab teaching, student event leadership, and Computer Science academic foundation.',
      'exp.expCol': 'Experience & Leadership',
      'exp.eduCol': 'Education',
      'certs.eyebrow': '// VERIFIED CREDENTIALS',
      'certs.title': 'Official Certificates',
      'certs.subtitle': '6 official certificates from FMIPA & FEB Universitas Lampung, HIMAKOM, and UXID Lampung. Click any card to view full size.',
      'skills.eyebrow': '// HARD SKILLS & SOFT SKILLS',
      'skills.title': 'Skills & Competencies',
      'skills.subtitle': 'Technical hard skills and collaborative soft skills applied across software engineering projects, lab teaching, and student leadership.',
      'contact.eyebrow': '// GET IN TOUCH',
      'contact.title': "Let's Build Reliable Software Together",
      'contact.desc': 'Interested in discussing Software Engineering, web, mobile, or WebGIS projects? Feel free to reach out via email, WhatsApp, or LinkedIn.',
      'contact.sendEmail': 'Send Email',
      'contact.copy': 'Copy',
      'contact.phone': 'Phone / WhatsApp',
      'contact.locationLabel': 'Location',
      'toast.copied': 'Email copied to clipboard!',
      'btn.detail': 'View Details',
      'btn.live': 'Live Demo',
      'btn.github': 'GitHub'
    }
  };

  const categories = [
    { id: 'all', idLabel: 'Semua', enLabel: 'All' },
    { id: 'web', idLabel: 'Full-Stack Web', enLabel: 'Full-Stack Web' },
    { id: 'mobile', idLabel: 'Mobile', enLabel: 'Mobile' },
    { id: 'gis', idLabel: 'AI, WebGIS & Desktop', enLabel: 'AI, WebGIS & Desktop' }
  ];

  const projects = [
    {
      id: 'roadresq-web',
      category: 'web',
      year: 'Des 2026',
      roleType: 'contributor',
      role: { id: 'Kontributor · Docker & Web', en: 'Contributor · Docker & Web' },
      title: 'RoadResQ Web (Provinsi Lampung)',
      summary: {
        id: 'Sistem informasi pelaporan & monitoring kerusakan infrastruktur publik se-Provinsi Lampung (15 Kab/Kota & 229 Kecamatan) dengan arsitektur 5-container Docker.',
        en: 'Public infrastructure reporting & monitoring platform covering 15 regencies and 229 sub-districts across Lampung Province, packaged with a 5-container Docker architecture.'
      },
      highlights: {
        id: [
          'Menyiapkan kontainerisasi multi-stage Docker (Nginx, PHP 8.3-FPM, Queue Worker, PostgreSQL, Mailpit)',
          'Mendukung 4 peran pengguna dengan peta Leaflet/OSM, reverse geocoding Nominatim, dan ekspor PDF/XLSX'
        ],
        en: [
          'Configured multi-stage Docker stack (Nginx, PHP 8.3-FPM, Queue Worker, PostgreSQL, Mailpit)',
          'Multi-role workflow with Leaflet/OSM geolocation, Nominatim geocoding, and PDF/XLSX export'
        ]
      },
      details: {
        id: [
          'Menyiapkan setup Docker & compose.yaml (Nginx reverse proxy, Laravel PHP-FPM, Laravel Queue Worker, PostgreSQL 16 dengan healthcheck & persistent volume, serta Mailpit SMTP).',
          'Berkontribusi melalui alur kerja Git branching dan Pull Request pada sistem pelaporan multi-peran (Akses Publik, Masyarakat, Pegawai Dinas, Pengawas Lapangan per kecamatan, dan Super Admin).',
          'Terintegrasi dengan Leaflet + OpenStreetMap untuk pemetaan titik kerusakan serta DomPDF & PhpSpreadsheet untuk ekspor laporan.'
        ],
        en: [
          'Engineered the 5-service Docker Compose setup (Nginx reverse proxy, Laravel PHP-FPM, Queue Worker, PostgreSQL 16 with healthchecks & persistent volumes, and Mailpit).',
          'Collaborated via Git Pull Requests on a multi-role civic platform (Public, Citizens, Government Officers, 229 Sub-District Supervisors, Super Admin).',
          'Integrated interactive Leaflet/OpenStreetMap mapping and automated PDF/XLSX reporting.'
        ]
      },
      tags: ['Laravel 13', 'PHP 8.3', 'PostgreSQL', 'Docker', 'Nginx', 'Tailwind CSS', 'Leaflet.js'],
      github: 'https://github.com/BachtiarNugrahaAjalah/RoadResQ-Web',
      live: null
    },
    {
      id: 'marketplace-jasa',
      category: 'web',
      year: 'Nov – Des 2026',
      roleType: 'contributor',
      role: { id: 'Kontributor Utama · 25+ Commits', en: 'Core Contributor · 25+ Commits' },
      title: 'Marketplace Penyedia Jasa (Escrow)',
      summary: {
        id: 'Aplikasi marketplace penjualan jasa berbasis Laravel 13 & PostgreSQL dengan pembayaran Escrow (Midtrans) dan Workspace Kolaborasi Pesanan.',
        en: 'Service marketplace web app built with Laravel 13 & PostgreSQL featuring Midtrans Escrow payments and a collaborative Order Workspace.'
      },
      highlights: {
        id: [
          'Membangun Layout Master & 7 komponen Blade reusable standar tim (card, button, alert, badge, modal, star-rating, empty-state)',
          'Mengembangkan penuh Area Pembeli (checkout, kode promo, struk, ulasan) & Workspace Pesanan'
        ],
        en: [
          'Owned the master layout & 7 team-wide reusable Blade components (card, button, alert, badge, modal, star-rating, empty-state)',
          'Built the complete Buyer Portal (checkout, promo codes, receipts, reviews) & Order Workspace'
        ]
      },
      details: {
        id: [
          'Menjadi penanggung jawab tunggal untuk Master Layout (layouts/app.blade.php) dan perpustakaan 7 komponen Blade reusable agar seluruh halaman tim konsisten.',
          'Mengimplementasikan halaman Dashboard Pembeli, Pesanan Saya, Checkout & validasi Kode Promo, Struk Pembayaran, Form Ulasan interaktif, dan halaman Error kustom (403, 404, 500).',
          'Membangun Workspace Kolaborasi Pesanan (/workspace/{order}) untuk interaksi antara pembeli dan penyedia jasa dengan 25+ commit dan 10 Pull Request terverifikasi.'
        ],
        en: [
          'Sole owner of the Master Layout (layouts/app.blade.php) and 7 reusable Blade UI components enforcing design consistency across all team modules.',
          'Delivered Buyer Dashboard, Order History, Checkout with Promo Codes, Payment Receipts, interactive Star Rating Reviews, and custom HTTP error views (403/404/500).',
          'Implemented the collaborative Order Workspace (/workspace/{order}) across 25+ commits and 10 merged Pull Requests.'
        ]
      },
      tags: ['Laravel 13', 'PHP 8.3', 'PostgreSQL', 'Bootstrap 5', 'Blade Components', 'Midtrans'],
      github: 'https://github.com/Nicholasdeva/SistemPenjualanJasa',
      live: 'https://sistempenjualanjasa.wasmer.app'
    },
    {
      id: 'atlas-vektor',
      category: 'gis',
      year: 'Des 2026',
      roleType: 'creator',
      role: { id: 'Pembuat · Live di Vercel', en: 'Creator · Live on Vercel' },
      title: 'Atlas Vektor Pesawaran (WebGIS)',
      summary: {
        id: 'WebGIS interaktif pemetaan risiko penyakit vektor Malaria & DBD untuk 11 kecamatan Kabupaten Pesawaran berbasis QGIS GeoPackage, Node.js, dan Turso/SQLite.',
        en: 'Interactive WebGIS mapping Malaria & Dengue vector risk across 11 sub-districts in Pesawaran Regency using QGIS GeoPackage data, Node.js, and Turso/SQLite.'
      },
      highlights: {
        id: [
          'Pemodelan skor risiko berbobot (Min-Max), komparasi lintas periode, & simulasi parameter hujan',
          'REST API CRUD dengan kontrol revisi If-Match + ekspor peta vektor PNG/PDF beserta legenda'
        ],
        en: [
          'Weighted Min-Max risk scoring model, multi-year comparisons, and rainfall parameter simulation',
          'CRUD REST API with If-Match concurrency control + vector PNG/PDF map export with legend'
        ]
      },
      details: {
        id: [
          'Mengonversi data spasial QGIS GeoPackage (EPSG:32748 ke EPSG:4326) menjadi visualisasi peta tematik interaktif untuk 11 kecamatan di Kabupaten Pesawaran.',
          'Mengimplementasikan model perhitungan skor prioritas berbobot (luas paparan 30%, IR gabungan 25%, curah hujan 20%, kepadatan 15%, CTPS 10%) serta uji sensitivitas.',
          'Membangun API /api/periods (GET, POST, PUT, DELETE) dengan header If-Match untuk mencegah konflik revisi, penyimpanan Turso/SQLite, ekspor vektor PNG/PDF, dan deployment publik di Vercel.'
        ],
        en: [
          'Transformed QGIS GeoPackage spatial data (EPSG:32748 to EPSG:4326) into an interactive thematic web map covering 11 Pesawaran sub-districts.',
          'Implemented weighted risk scoring (30% exposure, 25% incidence rate, 20% rainfall, 15% density, 10% sanitation) and sensitivity analysis.',
          'Built /api/periods REST endpoints with If-Match optimistic locking, Turso/SQLite persistence, vector PNG/PDF map export, and live Vercel deployment.'
        ]
      },
      tags: ['JavaScript', 'Node.js', 'Turso / LibSQL', 'SQLite', 'QGIS', 'REST API', 'Vercel'],
      github: 'https://github.com/kiisann/WebGIS_VektorMalariaDBD_PSW',
      live: 'https://vektormalariadbd.vercel.app'
    },
    {
      id: 'hemofuzzy',
      category: 'gis',
      year: 'Des 2026',
      roleType: 'contributor',
      role: { id: 'Perancang & Penguji · Live di Vercel', en: 'Designer & Tester · Live on Vercel' },
      title: 'HemoFuzzy (Sistem Pakar Skrining Anemia)',
      summary: {
        id: 'Sistem pakar web berbasis Fuzzy Logic Mamdani dan ambang batas WHO 2024 untuk skrining keparahan serta morfologi anemia dari hasil laboratorium darah lengkap (CBC).',
        en: 'Web-based expert system applying Fuzzy Logic Mamdani and WHO 2024 hemoglobin cutoffs for early screening of anemia severity and red blood cell morphology from CBC lab results.'
      },
      highlights: {
        id: [
          'Merancang variabel fuzzy CBC (Hb, MCV, MCH, MCHC), fungsi keanggotaan, 12 aturan IF-THEN, & defuzzifikasi Centroid',
          'Validasi manual vs program galat < 0,001%, uji fungsional 10/10, & evaluasi 1.421 data Anemia Dataset Kaggle'
        ],
        en: [
          'Designed CBC fuzzy variables (Hb, MCV, MCH, MCHC), membership functions, 12 IF-THEN rules, & Centroid defuzzification',
          'Validated against manual math (< 0.001% error), 10/10 functional tests, & evaluated on 1,421 Kaggle dataset records'
        ]
      },
      details: {
        id: [
          'Merancang basis pengetahuan sistem pakar skrining anemia mengacu standar WHO 2024 dengan 4 parameter CBC (Hb pria/wanita, MCV, MCH, MCHC), 9 aturan utama, dan 3 aturan fallback berbobot.',
          'Menyusun validasi analitik manual terhadap mesin inferensi Python (NumPy + FastAPI) dengan galat relatif 0,0000% hingga 0,0005% serta pemetaan morfologi sel darah merah (Mikrositik Hipokromik, Normositik Normokromik, Makrositik).',
          'Melakukan pengujian fungsional 10 skenario ekstrem/transisi (100% sesuai) dan evaluasi batch pada 1.421 data pasien Anemia Dataset Kaggle di aplikasi web HemoFuzzy (uasispak.vercel.app).'
        ],
        en: [
          'Designed the WHO 2024 anemia screening knowledge base covering 4 CBC inputs (gender-specific Hb, MCV, MCH, MCHC), 9 core rules, and 3 weighted fallback rules.',
          'Verified the Python (NumPy + FastAPI) inference engine against manual analytical calculations (< 0.001% relative error) and red blood cell morphology classification.',
          'Executed 10 edge/transition functional test cases (100% accuracy) and batch evaluation across 1,421 Kaggle Anemia Dataset records on HemoFuzzy (uasispak.vercel.app).'
        ]
      },
      tags: ['Python', 'NumPy', 'FastAPI', 'Fuzzy Mamdani', 'WHO 2024', 'Vercel'],
      github: null,
      live: 'https://uasispak.vercel.app'
    },
    {
      id: 'roadresq-mobile',
      category: 'mobile',
      year: '2026',
      roleType: 'contributor',
      role: { id: 'Kontributor · 10+ PRs', en: 'Contributor · 10+ PRs' },
      title: 'RoadResQ Mobile (Android App)',
      summary: {
        id: 'Aplikasi mobile Android pelaporan kerusakan jalan menggunakan Kotlin, Jetpack Compose Material 3, dan integrasi Firebase.',
        en: 'Native Android road-damage reporting application built with Kotlin, Jetpack Compose Material 3, and Firebase integration.'
      },
      highlights: {
        id: [
          'Menghubungkan integrasi backend Firebase & validasi data pada fitur kelola pengguna',
          'Mengoptimalkan dashboard pengguna (3 laporan terbaru), validasi request, dan search bar admin'
        ],
        en: [
          'Connected Firebase backend integration & user management validation',
          'Optimized user dashboard (3 latest reports), report submission validation, and admin search'
        ]
      },
      details: {
        id: [
          'Menghubungkan aplikasi Android Jetpack Compose ke Firebase serta memastikan konsistensi verifikasi dan validasi request pembuatan laporan.',
          'Mengoptimalkan pengambilan data dashboard pengguna agar hanya memuat 3 laporan terbaru secara efisien.',
          'Memperbaiki validasi Firebase pada modul kelola pengguna serta menyempurnakan fitur pencarian (search bar) daftar laporan admin.'
        ],
        en: [
          'Integrated Firebase backend services and standardized report verification & submission validation across user flows.',
          'Optimized user dashboard queries to efficiently fetch only the 3 most recent reports.',
          'Resolved Firebase validation issues in user management and enhanced admin report search functionality.'
        ]
      },
      tags: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase', 'Android'],
      github: 'https://github.com/BachtiarNugrahaAjalah/RoadResQ',
      live: null
    },
    {
      id: 'shinesync',
      category: 'web',
      year: 'Jun 2026',
      roleType: 'creator',
      role: { id: 'Pembuat · PHP MVC & DB', en: 'Creator · PHP MVC & DB' },
      title: 'ShineSync (Jewelry E-Commerce)',
      summary: {
        id: 'Platform e-commerce perhiasan berbasis PHP Custom MVC dan MySQL dengan Procedure-Driven Design (Stored Procedure, Trigger, View) & auto-backup.',
        en: 'Jewelry e-commerce platform built with custom PHP MVC and MySQL utilizing Procedure-Driven Design (Stored Procedures, Triggers, Views) & automated backups.'
      },
      highlights: {
        id: [
          'Lapisan CRUD berbasis MySQL Stored Procedure, Function, Trigger, View, & sistem poin loyalitas',
          'Dilengkapi panel admin dan fitur backup database otomatis menggunakan mysqldump'
        ],
        en: [
          'CRUD layer powered by MySQL Stored Procedures, Functions, Triggers, Views, & loyalty points',
          'Includes admin dashboard and automated SQL backup utility via mysqldump'
        ]
      },
      details: {
        id: [
          'Menerapkan pola arsitektur MVC murni di PHP tanpa framework untuk manajemen produk, pemesanan, pembayaran, ulasan, dan laporan penjualan.',
          'Menggunakan MySQL Stored Procedure (seperti sp_select_produk dan sp_insert_produk), Function, Trigger, dan View guna menjaga integritas data dan performa.',
          'Menyediakan modul backup database terproteksi sesi admin dengan penyimpanan otomatis ke direktori storage.'
        ],
        en: [
          'Implemented a clean custom PHP MVC architecture covering catalog management, orders, payments, reviews, and sales reports.',
          'Leveraged MySQL Stored Procedures, Functions, Triggers, and Views for database-level integrity and consistency.',
          'Built an admin-authenticated automated database backup module powered by mysqldump.'
        ]
      },
      tags: ['PHP', 'Custom MVC', 'MySQL', 'Stored Procedures', 'Triggers'],
      github: 'https://github.com/kiisann/ShineSync',
      live: null
    },
    {
      id: 'servora',
      category: 'web',
      year: 'Apr – Jun 2026',
      roleType: 'creator',
      role: { id: 'Pembuat · Tim Web', en: 'Creator · Web Team' },
      title: 'Servora (Platform Layanan Jasa)',
      summary: {
        id: 'Aplikasi web pemesanan layanan jasa pekerja berbasis PHP & MySQL lengkap dengan halaman worker, detail jasa, dan pengelolaan pesanan.',
        en: 'Web-based on-demand worker service booking platform built with PHP & MySQL featuring worker profiles, service details, and order tracking.'
      },
      highlights: {
        id: [
          'Mengelola struktur folder proyek, modul worker, detail jasa pekerja, dan alur detail pesanan',
          'Refaktorisasi kode dan kolaborasi pengembangan melalui Pull Request GitHub'
        ],
        en: [
          'Structured project architecture, worker module, service detail pages, and order detail flow',
          'Code refactoring and collaborative bug fixes via GitHub Pull Requests'
        ]
      },
      details: {
        id: [
          'Merancang struktur direktori aplikasi web PHP serta membangun modul penyedia jasa (worker), detail layanan, dan manajemen detail pesanan.',
          'Melakukan refaktorisasi dan perbaikan bug secara kolaboratif melalui beberapa iterasi Pull Request.'
        ],
        en: [
          'Designed the modular PHP project layout and built the worker portal, service detail views, and order detail workflows.',
          'Performed iterative code refactoring and bug fixes through structured Pull Requests.'
        ]
      },
      tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/kiisann/Servora',
      live: null
    },
    {
      id: 'rentalps',
      category: 'gis',
      year: '2025 – 2026',
      roleType: 'creator',
      role: { id: 'Pembuat · Desktop OOP', en: 'Creator · Desktop OOP' },
      title: 'RentalPS (Manajemen Rental Desktop)',
      summary: {
        id: 'Aplikasi desktop Java GUI berbasis Object-Oriented Programming (MVC) dan MySQL/JDBC untuk mengelola unit PlayStation, pelanggan, dan transaksi otomatis.',
        en: 'Java GUI desktop application built with OOP MVC architecture and MySQL/JDBC to manage PlayStation units, customers, and automated rental billing.'
      },
      highlights: {
        id: [
          'Arsitektur OOP modular (Encapsulation, Inheritance, Polymorphism, Abstraction) dengan pola MVC',
          'Perhitungan biaya sewa dinamis, status unit real-time, dan persistensi database MySQL (JDBC)'
        ],
        en: [
          'Modular OOP MVC architecture implementing Encapsulation, Inheritance, Polymorphism, & Abstraction',
          'Automated rental fee calculation, unit availability tracking, and MySQL/JDBC persistence'
        ]
      },
      details: {
        id: [
          'Membangun aplikasi desktop manajemen penyewaan PlayStation dengan pemisahan layer Model, View, Controller, dan Database.',
          'Mendukung CRUD unit PS, manajemen pelanggan, pencatatan transaksi durasi sewa, serta kalkulasi tarif otomatis tersimpan di MySQL.'
        ],
        en: [
          'Developed a desktop PlayStation rental management system cleanly separated into Model, View, Controller, and Database packages.',
          'Supports unit CRUD, customer records, rental duration logging, and automatic billing backed by MySQL via JDBC.'
        ]
      },
      tags: ['Java', 'Java GUI', 'OOP MVC', 'MySQL', 'JDBC'],
      github: 'https://github.com/kiisann/RentalPS',
      live: null
    }
  ];

  const experiences = [
    {
      title: { id: 'Asisten Dosen S1 Struktur Data', en: 'Teaching Assistant, Data Structures' },
      period: { id: 'Semester Genap 2025/2026', en: 'Even Semester 2025/2026' },
      org: { id: 'Lab. Komputasi Dasar · Jurusan Ilmu Komputer FMIPA Universitas Lampung', en: 'Basic Computing Lab · Dept. of Computer Science, Universitas Lampung' },
      bullets: {
        id: [
          'Membimbing sesi praktikum mahasiswa S1 dalam implementasi struktur data dan algoritma.',
          'Membantu mahasiswa melakukan debugging kode serta mendukung evaluasi tugas praktikum laboratorium.'
        ],
        en: [
          'Guided undergraduate students through hands-on lab sessions on data structures and algorithms.',
          'Assisted students with code debugging and supported lab assignment evaluations.'
        ]
      },
      badge: 'No. 3551/UN26.17/KM/2026'
    },
    {
      title: { id: 'Asisten Dosen S1 Statistika', en: 'Teaching Assistant, Statistics' },
      period: { id: 'Semester Ganjil 2025/2026', en: 'Odd Semester 2025/2026' },
      org: { id: 'Lab. Komputasi Dasar · Jurusan Ilmu Komputer FMIPA Universitas Lampung', en: 'Basic Computing Lab · Dept. of Computer Science, Universitas Lampung' },
      bullets: {
        id: [
          'Mendampingi praktikum komputasi statistika dan pengolahan data mahasiswa S1 Ilmu Komputer.',
          'Memfasilitasi pemahaman materi praktikum dan membantu penilaian modul mingguan.'
        ],
        en: [
          'Facilitated undergraduate statistics computing and data processing laboratory sessions.',
          'Helped students grasp analytical concepts and assisted with weekly lab grading.'
        ]
      },
      badge: 'No. 8961/UN26.17/DT/2025'
    },
    {
      title: { id: 'Anggota Bidang Keilmuan & Sekretaris Pelaksana Project Showcase', en: 'Academic Division Member & Executive Secretary of Project Showcase' },
      period: { id: 'Periode 2025', en: '2025 Term' },
      org: { id: 'Himpunan Mahasiswa Jurusan Ilmu Komputer (HIMAKOM) FMIPA Unila', en: 'Computer Science Student Association (HIMAKOM), Universitas Lampung' },
      bullets: {
        id: [
          'Menjabat sebagai Sekretaris Pelaksana pada kegiatan Project Showcase: mengelola administrasi kepanitiaan, surat-menyurat, dokumentasi notulensi rapat, dan koordinasi operasional lintas divisi.',
          'Aktif merancang dan mendukung program kerja Bidang Keilmuan untuk pengembangan akademik dan teknis mahasiswa.'
        ],
        en: [
          'Served as Executive Secretary for the Project Showcase event, handling committee administration, official correspondence, meeting minutes, and cross-division coordination.',
          'Actively contributed to Academic Division (Bidang Keilmuan) initiatives supporting students’ technical growth.'
        ]
      },
      badge: 'No. 85/UN26.17/KM/2026'
    }
  ];

  const educations = [
    {
      title: { id: 'S1 Ilmu Komputer', en: 'B.Sc. in Computer Science' },
      period: { id: '2024 - Sekarang', en: '2024 - Present' },
      org: { id: 'Universitas Lampung · Fakultas MIPA', en: 'Universitas Lampung · Faculty of MIPA' },
      bullets: {
        id: [
          'Mahasiswa aktif Semester 5 dengan IPK Kumulatif 3.88 / 4.00.',
          'Fokus studi pada Software Engineering, pengembangan web, aplikasi mobile, basis data, dan WebGIS.'
        ],
        en: [
          'Active 5th-semester undergraduate maintaining a 3.88 / 4.00 cumulative GPA.',
          'Focused on Software Engineering, web & mobile development, databases, and WebGIS.'
        ]
      },
      badge: 'IPK 3.88 / 4.00'
    },
    {
      title: { id: 'SMA (Jurusan IPA)', en: 'High School (Natural Sciences / IPA)' },
      period: { id: '2021 - 2024', en: '2021 - 2024' },
      org: { id: 'SMA Negeri 2 Kotabumi, Lampung Utara', en: 'SMA Negeri 2 Kotabumi, North Lampung' },
      bullets: {
        id: [
          'Lulus dari jurusan Ilmu Pengetahuan Alam (IPA) dengan ketertarikan kuat pada logika matematika dan teknologi informasi.'
        ],
        en: [
          'Graduated in Natural Sciences (IPA) with a strong focus on analytical logic and information technology.'
        ]
      },
      badge: null
    }
  ];

  const certificates = [
    {
      img: 'assets/certs/asdos-struktur-data.png',
      title: { id: 'Asisten Dosen S1 Struktur Data', en: 'Teaching Assistant, Data Structures' },
      issuer: { id: 'FMIPA Universitas Lampung · Semester Genap 2025/2026', en: 'FMIPA Universitas Lampung · Even Sem. 2025/2026' },
      no: 'No. 3551/UN26.17/KM/2026 · 11 Juni 2026'
    },
    {
      img: 'assets/certs/himakom-keilmuan.png',
      title: { id: 'Anggota Bidang Keilmuan HIMAKOM 2025', en: 'HIMAKOM Academic Division Member 2025' },
      issuer: { id: 'HIMAKOM FMIPA Universitas Lampung', en: 'HIMAKOM FMIPA Universitas Lampung' },
      no: 'No. 85/UN26.17/KM/2026 · 07 Jan 2026'
    },
    {
      img: 'assets/certs/asdos-statistika.png',
      title: { id: 'Asisten Dosen S1 Statistika', en: 'Teaching Assistant, Statistics' },
      issuer: { id: 'FMIPA Universitas Lampung · Semester Ganjil 2025/2026', en: 'FMIPA Universitas Lampung · Odd Sem. 2025/2026' },
      no: 'No. 8961/UN26.17/DT/2025 · 19 Des 2025'
    },
    {
      img: 'assets/certs/workshop-uiux.png',
      title: { id: 'Workshop UI/UX Tingkat Provinsi', en: 'Provincial UI/UX Workshop' },
      issuer: { id: 'Prodi Bisnis Digital FEB Unila & UXID Lampung', en: 'Digital Business FEB Unila & UXID Lampung' },
      no: 'No. 10392/UN26.11/TU.00.00/2024 · 2024'
    },
    {
      img: 'assets/certs/webinar-digital-marketing.png',
      title: { id: 'Webinar Digital Marketing 2024', en: 'Digital Marketing Webinar 2024' },
      issuer: { id: 'HIMAKOM FMIPA Universitas Lampung', en: 'HIMAKOM FMIPA Universitas Lampung' },
      no: 'No. 020/A/SERTIFIKAT/HIMAKOM/FMIPA/UL/X/2024 · Okt 2024'
    },
    {
      img: 'assets/certs/pelatihan-desain-grafis.png',
      title: { id: 'Pelatihan Desain Grafis 2024', en: 'Graphic Design Training 2024' },
      issuer: { id: 'HIMAKOM FMIPA Universitas Lampung', en: 'HIMAKOM FMIPA Universitas Lampung' },
      no: 'No. 020/A/SERTIFIKAT/HIMAKOM/FMIPA/UL/IX/2024 · Sep 2024'
    }
  ];

  const skillGroups = [
    {
      title: { id: 'Hard Skills: Bahasa Pemrograman', en: 'Hard Skills: Programming Languages' },
      items: ['PHP', 'JavaScript (ES6+)', 'Dart', 'Kotlin', 'Python', 'Java', 'C++', 'SQL', 'HTML5', 'CSS3']
    },
    {
      title: { id: 'Hard Skills: Framework & Teknologi', en: 'Hard Skills: Frameworks & Technologies' },
      items: ['Laravel', 'FastAPI', 'Flutter', 'Jetpack Compose', 'Node.js', 'NumPy', 'Bootstrap 5', 'Tailwind CSS', 'Leaflet.js', 'REST API']
    },
    {
      title: { id: 'Hard Skills: Database, Cloud & Tools', en: 'Hard Skills: Databases, Cloud & Tools' },
      items: ['PostgreSQL', 'MySQL', 'SQLite', 'Turso (LibSQL)', 'Firebase', 'Docker & Compose', 'Nginx', 'Vercel', 'Git & GitHub', 'QGIS', 'Figma']
    },
    {
      title: { id: 'Soft Skills & Kolaborasi', en: 'Soft Skills & Collaboration' },
      items: ['Problem Solving', 'Critical Thinking', 'Kerja Tim (Teamwork)', 'Komunikasi Teknis', 'Manajemen Waktu', 'Adaptasi Cepat', 'Kepemimpinan Organisasi', 'Tanggung Jawab']
    }
  ];

  let currentLang = localStorage.getItem('portfolio_lang') || 'id';
  let activeFilter = 'all';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }

  function updateCvLinks() {
    const isEn = currentLang === 'en';
    const pdfHref = isEn ? 'assets/cv/CV_Fiki_Sulistiawan_EN.pdf' : 'assets/cv/CV_Fiki_Sulistiawan_ID.pdf';
    const htmlHref = isEn ? 'assets/cv/CV_Fiki_Sulistiawan_EN.html' : 'assets/cv/CV_Fiki_Sulistiawan_ID.html';
    ['nav-cv-link', 'drawer-cv-link', 'hero-cv-pdf'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('href', pdfHref);
    });
    const htmlEl = document.getElementById('hero-cv-html');
    if (htmlEl) htmlEl.setAttribute('href', htmlHref);
  }

  function applyTranslations() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = currentLang === 'id' ? 'EN' : 'ID';
    updateCvLinks();
    renderFilters();
    renderProjects();
    renderTimeline('experience-list', experiences);
    renderTimeline('education-list', educations);
    renderCertificates();
    renderSkills();
  }

  function renderFilters() {
    const container = document.getElementById('project-filters');
    container.innerHTML = categories.map(cat => `
      <button type="button" class="filter-btn ${cat.id === activeFilter ? 'active' : ''}" data-filter="${cat.id}">
        ${currentLang === 'id' ? cat.idLabel : cat.enLabel}
      </button>
    `).join('');

    container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const dict = i18n[currentLang];
    const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

    grid.innerHTML = filtered.map(p => `
      <article class="project-card">
        <div class="project-top">
          <span class="role-badge ${p.roleType === 'contributor' ? 'role-contributor' : 'role-creator'}">${p.role[currentLang]}</span>
          <span class="project-year">${p.year}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-summary">${p.summary[currentLang]}</p>
        <ul class="project-highlights">
          ${p.highlights[currentLang].map(h => `<li>${h}</li>`).join('')}
        </ul>
        <div class="tag-row">
          ${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-secondary" data-open-project="${p.id}">${dict['btn.detail']}</button>
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost">${dict['btn.github']}</a>` : ''}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary">${dict['btn.live']} ↗</a>` : ''}
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-open-project]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
  }

  function openProjectModal(projectId) {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;
    const dict = i18n[currentLang];
    const body = document.getElementById('project-modal-body');
    body.innerHTML = `
      <div class="project-top" style="margin-bottom: 10px; padding-right: 36px;">
        <span class="role-badge ${p.roleType === 'contributor' ? 'role-contributor' : 'role-creator'}">${p.role[currentLang]}</span>
        <span class="project-year">${p.year}</span>
      </div>
      <h3 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 10px;">${p.title}</h3>
      <p style="color: var(--ink-muted); margin-bottom: 16px;">${p.summary[currentLang]}</p>
      <h4 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent); margin-bottom: 10px;">
        ${currentLang === 'id' ? 'Peran & Kontribusi Utama' : 'Key Role & Contributions'}
      </h4>
      <ul class="timeline-bullets" style="margin-bottom: 18px;">
        ${p.details[currentLang].map(d => `<li>${d}</li>`).join('')}
      </ul>
      <div class="tag-row" style="margin-bottom: 20px;">
        ${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
      <div class="project-actions">
        ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-secondary">${dict['btn.github']} ↗</a>` : ''}
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary">${dict['btn.live']} ↗</a>` : ''}
      </div>
    `;
    openModal('project-modal');
  }

  function renderTimeline(targetId, items) {
    const el = document.getElementById(targetId);
    el.innerHTML = items.map(item => `
      <article class="timeline-card">
        <div class="timeline-top">
          <h4 class="timeline-title">${item.title[currentLang]}</h4>
          <span class="timeline-period">${item.period[currentLang]}</span>
        </div>
        <div class="timeline-org">${item.org[currentLang]}</div>
        <ul class="timeline-bullets">
          ${item.bullets[currentLang].map(b => `<li>${b}</li>`).join('')}
        </ul>
        ${item.badge ? `<span class="timeline-badge">${item.badge}</span>` : ''}
      </article>
    `).join('');
  }

  function renderCertificates() {
    const grid = document.getElementById('certificates-grid');
    grid.innerHTML = certificates.map((c, idx) => `
      <button type="button" class="cert-card" data-cert-idx="${idx}">
        <div class="cert-thumb">
          <img src="${c.img}" alt="${c.title[currentLang]}" loading="lazy" />
        </div>
        <div class="cert-body">
          <h3 class="cert-title">${c.title[currentLang]}</h3>
          <p class="cert-issuer">${c.issuer[currentLang]}</p>
          <span class="cert-no">${c.no}</span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.cert-card').forEach(card => {
      card.addEventListener('click', () => {
        const c = certificates[Number(card.dataset.certIdx)];
        document.getElementById('cert-modal-img').src = c.img;
        document.getElementById('cert-modal-img').alt = c.title[currentLang];
        document.getElementById('cert-modal-title').textContent = c.title[currentLang];
        document.getElementById('cert-modal-meta').textContent = `${c.issuer[currentLang]} · ${c.no}`;
        openModal('cert-modal');
      });
    });
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skillGroups.map(g => `
      <div class="skill-group">
        <h3 class="skill-group-title"><span class="skill-group-dot"></span>${g.title[currentLang]}</h3>
        <div class="skill-pills">
          ${g.items.map(s => `<span class="skill-pill">${s}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast(i18n[currentLang]['toast.copied']));
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(i18n[currentLang]['toast.copied']);
    }
  }

  // Event bindings
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    localStorage.setItem('portfolio_lang', currentLang);
    applyTranslations();
  });

  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileToggle.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
  mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));

  ['copy-email-hero', 'copy-email-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => copyEmail(el.dataset.email));
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.modal-backdrop').forEach(bg => {
    bg.addEventListener('click', e => { if (e.target === bg) closeAllModals(); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllModals(); });

  // Scroll reveal
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Scrollspy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => spyObserver.observe(s));

  // Init
  const savedTheme = localStorage.getItem('portfolio_theme') || 'light';
  applyTheme(savedTheme);
  applyTranslations();
})();
