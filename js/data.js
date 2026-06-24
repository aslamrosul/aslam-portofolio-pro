window.PORTFOLIO_DATA = {
  profile: {
    name: 'Aslam Rosul Ahmad',
    headline: 'Full-Stack Developer | Cybersecurity Enthusiast | Undergraduate Computer Science at State Polytechnic of Malang',
    headlineEn: 'Full-Stack Developer | Cybersecurity Enthusiast | Undergraduate Computer Science at State Polytechnic of Malang',
    email: 'nvrsrndrmrx@gmail.com',
    github: 'https://github.com/aslamrosul',
    linkedin: 'https://www.linkedin.com/in/aslamrosul/',
    website: 'https://aslamra.vercel.app/',
    cv: 'https://aslamra.vercel.app/cv.pdf',
    location: 'Malang, Indonesia',
    photo: 'assets/profile-aslam.jpg'
  },
  focus: [
    { icon: '▣', title: 'Web Development', desc: 'Frontend modern, dashboard, landing page, admin panel, dan sistem yang cepat serta responsif.', descEn: 'Modern frontend, dashboards, landing pages, admin panels, and fast responsive systems.' },
    { icon: '◈', title: 'Mobile Development', desc: 'Aplikasi mobile interaktif dengan integrasi API, kamera, autentikasi, dan pengalaman pengguna yang halus.', descEn: 'Interactive mobile apps with API, camera, authentication, and smooth user experience.' },
    { icon: '✦', title: 'Data & Machine Learning', desc: 'Klasifikasi gambar, analisis data, dan integrasi model ML ke aplikasi nyata.', descEn: 'Image classification, data analysis, and ML model integration into real applications.' },
    { icon: '⌁', title: 'IoT & Cloud', desc: 'Sensor real-time, MQTT, cloud storage, notifikasi, dan monitoring dashboard.', descEn: 'Real-time sensors, MQTT, cloud storage, notifications, and monitoring dashboards.' },
    { icon: '◆', title: 'Cybersecurity', desc: 'Secure coding, pentesting dasar, web security, dan hardening alur autentikasi.', descEn: 'Secure coding, basic pentesting, web security, and authentication hardening.' },
    { icon: '⬡', title: 'System Design', desc: 'Merancang struktur fitur, role, data flow, dan arsitektur aplikasi agar maintainable.', descEn: 'Designing features, roles, data flow, and maintainable application architecture.' }
  ],
  education: [
    {
      period: '2023 - Sekarang', periodEn: '2023 - Present',
      title: 'Politeknik Negeri Malang',
      subtitle: 'D4 - Teknik Informatika', subtitleEn: 'Bachelor of Applied Science - Informatics Engineering',
      desc: 'Fokus pada Rekayasa Perangkat Lunak, Jaringan Komputer, dan Keamanan Sistem. Saat ini sedang menempuh semester 6.',
      descEn: 'Focused on Software Engineering, Computer Networking, and System Security. Currently in semester 6.',
      tags: ['Software Engineering', 'Networking', 'System Security']
    },
    {
      period: 'Foundation', periodEn: 'Foundation',
      title: 'Programming & Problem Solving',
      subtitle: 'Self-learning and project practice', subtitleEn: 'Self-learning and project practice',
      desc: 'Membangun dasar pemrograman, logika sistem, UI, database, dan eksplorasi aplikasi web/mobile.',
      descEn: 'Built foundations in programming, system logic, UI, databases, and web/mobile app exploration.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Logic']
    }
  ],
  projects: [
    {
      id: 'astraea', featured: true,
      title: 'ASTRAEA — Adaptive Smart Traffic Regulation & Cloud Analytics',
      category: 'IoT & Smart City',
      image: 'assets/project-astraea.png',
      short: 'Sistem monitoring dan manajemen lalu lintas cerdas berbasis IoT dengan ESP32, MQTT, AWS, dan dashboard real-time.',
      shortEn: 'An IoT-based smart traffic monitoring and management system with ESP32, MQTT, AWS, and a real-time dashboard.',
      long: 'ASTRAEA adalah sistem monitoring dan manajemen lalu lintas cerdas berbasis IoT. Sistem ini menggunakan ESP32 dengan sensor infrared dan HC-SR04 untuk mendeteksi kendaraan, menghitung kepadatan, serta mengatur durasi lampu lalu lintas secara adaptif secara real-time. Data dikirim melalui MQTT ke AWS EC2 menggunakan Mosquitto Broker, diproses oleh Python subscriber, lalu disimpan ke AWS DynamoDB dan AWS S3 sebagai data lake. Dashboard dikembangkan menggunakan Next.js 16, TypeScript, Tailwind CSS, dan Recharts/Chart.js.',
      longEn: 'ASTRAEA is an IoT-based smart traffic monitoring and management system. It uses ESP32 with infrared and HC-SR04 sensors to detect vehicles, calculate density, and adapt traffic light duration in real time. Device data is sent through MQTT to AWS EC2 with Mosquitto Broker, processed by a Python subscriber, and stored in AWS DynamoDB and AWS S3 as a data lake. The dashboard is built with Next.js 16, TypeScript, Tailwind CSS, and Recharts/Chart.js.',
      tech: ['ESP32', 'MQTT', 'AWS EC2', 'Mosquitto', 'Python', 'DynamoDB', 'S3', 'Next.js 16', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Telegram Bot', 'Email'],
      problem: 'Durasi lampu lalu lintas yang statis tidak menyesuaikan kondisi antrean kendaraan secara real-time.',
      problemEn: 'Static traffic light duration does not adapt to real-time vehicle queues.',
      solution: 'Menggabungkan sensor kendaraan, MQTT, cloud database, dashboard analytics, dan remote configuration untuk mengatur durasi lampu secara adaptif.',
      solutionEn: 'Combined vehicle sensors, MQTT, cloud database, analytics dashboard, and remote configuration to adapt signal duration.',
      role: 'Full-stack developer dan IoT/cloud integrator bersama tim PBL semester 6.',
      roleEn: 'Full-stack developer and IoT/cloud integrator with a semester 6 PBL team.',
      architecture: 'ESP32 sensor nodes → MQTT Mosquitto on AWS EC2 → Python subscriber → DynamoDB/S3 → Next.js real-time dashboard.',
      challenges: 'Sinkronisasi data sensor real-time, simulasi traffic junction, desain dashboard analitik, dan integrasi notifikasi multi-channel.',
      result: 'Prototype dashboard real-time multi-role dengan kontrol lampu, monitoring perangkat, analitik antrean, laporan, dan notifikasi.',
      live: 'https://aslamra.vercel.app/', github: 'https://github.com/aslamrosul'
    },
    {
      id: 'photolabku', featured: false,
      title: 'PhotoLabKu — Photo Kiosk & Dashboard Management System',
      category: 'Fullstack Web / Dashboard', image: 'assets/project-photolabku.webp',
      short: 'Sistem photo kiosk berbasis Electron dan dashboard management dengan Next.js, Supabase, Midtrans, dan QR digital download.',
      shortEn: 'A photo kiosk system with Electron and a Next.js management dashboard using Supabase, Midtrans, and QR digital download.',
      long: 'Membangun sistem photo kiosk lengkap dengan aplikasi desktop berbasis Electron untuk kiosk dan dashboard web management menggunakan Next.js. Aplikasi kiosk memiliki fitur pengambilan foto, filter dan frame termasuk GIF, paket cetak, pembayaran Midtrans, serta QR code untuk download digital. Dashboard admin mencakup manajemen kiosk, cabang, frame, kategori, voucher, galeri, transaksi, statistik penjualan, dan konfigurasi sistem.',
      longEn: 'A complete photo kiosk system with an Electron desktop kiosk app and a Next.js management dashboard. It includes camera capture, filters and frames including GIF, print packages, Midtrans payment, QR digital download, kiosk management, branches, frames, categories, vouchers, gallery, transactions, sales statistics, and system configuration.',
      tech: ['Electron', 'Next.js', 'React', 'TypeScript', 'Supabase', 'Midtrans', 'QR Code'],
      problem: 'Photo booth membutuhkan alur foto, pembayaran, cetak, dan manajemen aset yang terintegrasi.',
      problemEn: 'Photo booths need integrated capture, payment, printing, and asset management flows.',
      solution: 'Membangun aplikasi kiosk desktop dan dashboard SaaS untuk mengelola transaksi, frame, cabang, voucher, dan statistik.',
      solutionEn: 'Built a desktop kiosk app and SaaS dashboard to manage transactions, frames, branches, vouchers, and statistics.',
      role: 'Fullstack developer untuk kiosk flow, dashboard admin, data model, dan integrasi pembayaran.',
      roleEn: 'Fullstack developer for kiosk flow, admin dashboard, data model, and payment integration.',
      architecture: 'Electron kiosk → Supabase backend/database/storage → Next.js admin dashboard → Midtrans payment → QR digital delivery.',
      challenges: 'Sinkronisasi kiosk-dashboard, manajemen frame/GIF, QR download, dan payment gateway.',
      result: 'Sistem kiosk dan admin panel dengan monitoring revenue, transaksi, galeri, dan konfigurasi sistem.',
      live: '#', github: 'https://github.com/aslamrosul'
    },
    {
      id: 'leafy', featured: false,
      title: 'Leafy — Educational Mobile App for Leaf Venation Classification',
      category: 'Mobile & Machine Learning', image: 'assets/project-leafy.webp',
      short: 'Aplikasi mobile edukasi venasi daun dengan scan/upload gambar, klasifikasi ML, poin, dan prestasi.',
      shortEn: 'An educational mobile app for leaf venation with scan/upload, ML classification, points, and achievements.',
      long: 'Leafy adalah aplikasi mobile Project-Based Learning semester 5 untuk mengenalkan dan mengklasifikasikan jenis venasi daun secara interaktif. Pengguna dapat scan atau upload gambar daun, mengetahui jenis venasinya, mempelajari ciri-cirinya, serta mengumpulkan poin dan prestasi.',
      longEn: 'Leafy is a semester 5 Project-Based Learning mobile application for introducing and classifying leaf venation interactively. Users can scan or upload leaf images, identify the venation type, learn characteristics, and collect points and achievements.',
      tech: ['Flutter', 'FastAPI', 'TensorFlow', 'Firebase', 'Python', 'NumPy'],
      problem: 'Pembelajaran venasi daun cenderung pasif dan kurang interaktif.',
      problemEn: 'Learning leaf venation is often passive and less interactive.',
      solution: 'Membuat aplikasi edukasi mobile dengan scan daun dan klasifikasi machine learning.',
      solutionEn: 'Created a mobile learning app with leaf scanning and machine learning classification.',
      role: 'Mobile developer dan integrator API/ML bersama tim PBL semester 5.',
      roleEn: 'Mobile developer and API/ML integrator with a semester 5 PBL team.',
      architecture: 'Flutter app → image scan/upload → FastAPI ML service → TensorFlow model → Firebase data & achievement.',
      challenges: 'Membuat alur scan yang mudah, UI ramah pengguna, dan integrasi model klasifikasi.',
      result: 'Aplikasi edukasi dengan gamifikasi, leaderboard, dan pengalaman belajar visual.',
      live: '#', github: 'https://github.com/aslamrosul'
    },
    {
      id: 'fixit', featured: false,
      title: 'FixIT — Campus Facility Damage Reporting System',
      category: 'Laravel', image: 'assets/project-fixit.webp',
      short: 'Sistem pelaporan fasilitas kampus berbasis Laravel 10, MySQL, multi-role login, foto, DSS, dan statistik.',
      shortEn: 'A campus facility reporting system with Laravel 10, MySQL, multi-role login, photo evidence, DSS, and statistics.',
      long: 'Sistem pelaporan dan perbaikan fasilitas kampus berbasis web untuk Jurusan Teknologi Informasi Polinema. Dibangun menggunakan Laravel 10 dan MySQL. Fitur utama meliputi multi-role login untuk teknisi, sarana prasarana, dosen, admin, mahasiswa, dan tenaga pendidik, pelaporan kerusakan dengan foto, prioritas perbaikan berbasis DSS, serta laporan dan statistik fasilitas.',
      longEn: 'A web-based campus facility damage reporting and maintenance system for the Information Technology Department of Polinema. Built with Laravel 10 and MySQL. Key features include multi-role login, damage reports with photo evidence, DSS-based repair priority, reports, and facility statistics.',
      tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
      problem: 'Pelaporan kerusakan fasilitas membutuhkan alur multi-role dan prioritas yang rapi.',
      problemEn: 'Facility damage reporting needs a clean multi-role workflow and prioritization.',
      solution: 'Sistem pelaporan dengan foto, status perbaikan, role pengguna, DSS prioritas, dan statistik.',
      solutionEn: 'Reporting system with photo evidence, repair status, user roles, priority DSS, and statistics.',
      role: 'Backend/frontend developer bersama tim semester 5.', roleEn: 'Backend/frontend developer with a semester 5 team.',
      architecture: 'Laravel 10 MVC → MySQL database → role-based dashboards → reporting and statistics module.',
      challenges: 'Mengelola multi-role access, status perbaikan, bukti foto, dan prioritas DSS.',
      result: 'Dashboard pelapor dan admin dengan laporan fasilitas, status proses, dan statistik.', live: '#', github: 'https://github.com/aslamrosul'
    },
    {
      id: 'katadata', featured: false,
      title: 'KataData — News Portal Information System',
      category: 'MongoDB & News Portal', image: 'assets/project-katadata.webp',
      short: 'Portal berita berbasis MongoDB dengan CRUD berita, kategori, pencarian, trending, dan dashboard admin.',
      shortEn: 'A MongoDB-based news portal with news CRUD, categories, search, trending content, and an admin dashboard.',
      long: 'Web portal berita berbasis MongoDB yang dibangun bersama tim mahasiswa saat semester 3. Fitur utama meliputi CRUD berita, kategori, pencarian, notifikasi, berita trending, dashboard admin, dan halaman utama pengguna.',
      longEn: 'A MongoDB-based news portal built with a student team in semester 3. Key features include news CRUD, categories, search, notifications, trending news, admin dashboard, and user-facing homepage.',
      tech: ['PHP', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
      problem: 'Dibutuhkan portal berita sederhana dengan pengelolaan konten dan kategori.',
      problemEn: 'A simple news portal was needed with content and category management.',
      solution: 'Membuat portal berita dengan admin CRUD, pencarian, kategori, dan trending.',
      solutionEn: 'Built a news portal with admin CRUD, search, categories, and trending components.',
      role: 'Web developer dalam tim semester 3.', roleEn: 'Web developer in a semester 3 team.',
      architecture: 'PHP application → MongoDB document storage → user-facing pages and admin dashboard.',
      challenges: 'Struktur kategori, pencarian berita, dan tampilan dashboard admin.',
      result: 'Portal berita yang mendukung pengelolaan konten dan navigasi berita per kategori.', live: '#', github: 'https://github.com/aslamrosul'
    }
  ],
  skills: {
    Frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    Backend: ['Node.js', 'PHP', 'Laravel', 'FastAPI', 'REST API'],
    Database: ['MySQL', 'MongoDB', 'Firebase', 'Supabase', 'DynamoDB'],
    'Cloud & DevOps': ['AWS EC2', 'AWS S3', 'MQTT', 'Mosquitto', 'GitHub', 'Vercel'],
    'Mobile & AI': ['Flutter', 'TensorFlow', 'Python', 'NumPy'],
    Cybersecurity: ['Pentesting', 'Web Security', 'Secure Coding', 'Vulnerability Testing']
  },
  experiences: [
    { period: 'Semester 3', title: 'KataData News Portal', desc: 'Portal berita berbasis PHP dan MongoDB bersama tim mahasiswa.', descEn: 'A PHP and MongoDB-based news portal built with a student team.', tags: ['PHP', 'MongoDB', 'Admin CRUD'] },
    { period: 'Semester 5', title: 'Leafy Mobile ML App', desc: 'Aplikasi edukasi mobile untuk klasifikasi venasi daun.', descEn: 'An educational mobile app for leaf venation classification.', tags: ['Flutter', 'TensorFlow', 'FastAPI'] },
    { period: 'Semester 5', title: 'FixIT Laravel Campus Reporting', desc: 'Sistem pelaporan fasilitas kampus dengan multi-role dan DSS.', descEn: 'Campus facility reporting system with multi-role and DSS.', tags: ['Laravel', 'MySQL', 'DSS'] },
    { period: 'Semester 6', title: 'ASTRAEA IoT Smart Traffic', desc: 'Sistem IoT dan cloud analytics untuk lampu lalu lintas adaptif.', descEn: 'IoT and cloud analytics system for adaptive traffic lights.', tags: ['ESP32', 'AWS', 'Next.js'] },
    { period: 'Fullstack Project', title: 'PhotoLabKu Kiosk Management', desc: 'Kiosk desktop dan dashboard admin untuk photo booth.', descEn: 'Desktop kiosk and admin dashboard for a photo booth system.', tags: ['Electron', 'Next.js', 'Supabase'] }
  ],
  blog: [
    { title: 'Membangun Dashboard IoT Real-Time dengan MQTT', titleEn: 'Building a Real-Time IoT Dashboard with MQTT', category: 'IoT', date: '2026-06-24', excerpt: 'Catatan arsitektur MQTT, subscriber, database, dan dashboard analitik untuk sistem IoT.', excerptEn: 'Architecture notes for MQTT, subscribers, databases, and analytics dashboards for IoT systems.' },
    { title: 'Secure Coding Dasar untuk Aplikasi Web', titleEn: 'Basic Secure Coding for Web Applications', category: 'Cybersecurity', date: '2026-06-18', excerpt: 'Checklist keamanan dasar: validasi input, auth, session, error handling, dan least privilege.', excerptEn: 'Basic security checklist: input validation, auth, sessions, error handling, and least privilege.' },
    { title: 'Dari Project Kampus ke Portfolio Profesional', titleEn: 'From Campus Project to Professional Portfolio', category: 'College Project', date: '2026-06-12', excerpt: 'Cara mengemas project akademik agar terlihat kuat sebagai case study portfolio.', excerptEn: 'How to present academic projects as strong portfolio case studies.' }
  ],
  messages: [],
  settings: {
    siteTitle: 'Aslam Rosul Ahmad Portfolio',
    seoTitle: 'Aslam Rosul Ahmad — Full-Stack Developer Portfolio',
    seoDescription: 'Portfolio project web, mobile, IoT, cloud, machine learning, dashboard, dan cybersecurity.',
    defaultLanguage: 'id', maintenance: false, themeColor: 'cyan-violet'
  }
};

window.I18N = {
  id: {
    'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.journey': 'Journey', 'nav.blog': 'Blog', 'nav.contact': 'Contact', 'nav.cv': 'Download CV',
    'hero.kicker': 'Polinema Informatics • Since 2023', 'hero.line1': 'Build', 'hero.line2': 'Secure', 'hero.line3': 'Ship', 'hero.role': 'Full-Stack Developer | Cybersecurity Enthusiast | Undergraduate Computer Science at State Polytechnic of Malang', 'hero.desc': 'Saya membangun web, mobile, dashboard, IoT, cloud analytics, dan sistem yang aman dengan pengalaman visual yang rapi.', 'hero.projects': 'Explore Projects', 'hero.contact': 'Contact Me',
    'stats.projects': 'Major Projects', 'about.title': 'Message from Aslam', 'about.body': 'Saya Aslam Rosul Ahmad, mahasiswa Politeknik Negeri Malang jurusan Teknik Informatika. Saya tertarik pada pengembangan web dan mobile, analisis data, IoT, cloud, serta keamanan siber. Bagi saya, teknologi bukan hanya membuat sesuatu berfungsi, tetapi memastikan sistem efisien, aman, scalable, dan bermanfaat.', 'about.quote': '“Build systems that work, feel sharp, and can be trusted.”',
    'focus.desc': 'Bidang yang saya gunakan untuk mengubah project kampus dan eksperimen pribadi menjadi sistem yang terlihat siap produksi.', 'projects.title': 'Featured Systems', 'projects.desc': 'Project terbaik disusun seperti gallery system: tampil visual, jelas problem-solution, dan bisa dibuka sebagai case study.', 'hall.title': 'Screenshots that tell the story.', 'hall.desc': 'Setiap gambar dipakai sebagai bukti visual: dashboard real-time, mobile ML, kiosk SaaS, portal berita, dan pelaporan Laravel.', 'stack.title': 'Technology Stack', 'stack.desc': 'Dikelompokkan agar recruiter/client langsung paham kekuatan teknis dan area yang sedang dikembangkan.', 'journey.desc': 'Perjalanan dari project akademik sampai sistem dashboard, IoT, dan fullstack yang lebih kompleks.', 'blog.title': 'Blog & Learning Notes', 'blog.desc': 'Area untuk menulis catatan belajar, case study, dan dokumentasi problem solving.', 'contact.title': 'Let’s build something meaningful.', 'contact.desc': 'Hubungi saya untuk kolaborasi project, magang, diskusi teknologi, atau pengembangan aplikasi.',
    'form.name': 'Nama', 'form.subject': 'Subjek', 'form.message': 'Pesan', 'form.send': 'Kirim Pesan'
  },
  en: {
    'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.journey': 'Journey', 'nav.blog': 'Blog', 'nav.contact': 'Contact', 'nav.cv': 'Download CV',
    'hero.kicker': 'Polinema Informatics • Since 2023', 'hero.line1': 'Build', 'hero.line2': 'Secure', 'hero.line3': 'Ship', 'hero.role': 'Full-Stack Developer | Cybersecurity Enthusiast | Undergraduate Computer Science at State Polytechnic of Malang', 'hero.desc': 'I build web apps, mobile apps, dashboards, IoT, cloud analytics, and secure systems with polished visual experiences.', 'hero.projects': 'Explore Projects', 'hero.contact': 'Contact Me',
    'stats.projects': 'Major Projects', 'about.title': 'Message from Aslam', 'about.body': 'I am Aslam Rosul Ahmad, an Informatics Engineering student at State Polytechnic of Malang. I am interested in web and mobile development, data analysis, IoT, cloud, and cybersecurity. For me, technology is not only about making things work, but also about making systems efficient, secure, scalable, and useful.', 'about.quote': '“Build systems that work, feel sharp, and can be trusted.”',
    'focus.desc': 'Fields I use to turn campus projects and personal experiments into systems that feel production-ready.', 'projects.title': 'Featured Systems', 'projects.desc': 'The strongest projects are presented like a system gallery: visual, clear problem-solution, and case-study ready.', 'hall.title': 'Screenshots that tell the story.', 'hall.desc': 'Each image acts as visual proof: real-time dashboard, mobile ML, SaaS kiosk, news portal, and Laravel reporting.', 'stack.title': 'Technology Stack', 'stack.desc': 'Grouped so recruiters/clients can quickly understand my technical strengths and growth areas.', 'journey.desc': 'A path from academic projects to more complex dashboard, IoT, and fullstack systems.', 'blog.title': 'Blog & Learning Notes', 'blog.desc': 'A place for learning notes, case studies, and problem-solving documentation.', 'contact.title': 'Let’s build something meaningful.', 'contact.desc': 'Contact me for project collaboration, internship, tech discussion, or application development.',
    'form.name': 'Name', 'form.subject': 'Subject', 'form.message': 'Message', 'form.send': 'Send Message'
  }
};
