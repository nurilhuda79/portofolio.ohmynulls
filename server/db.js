import 'dotenv/config';
import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new DatabaseSync(path.join(dbDir, 'portfolio.db'));

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS site_content (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT,
    cover_image TEXT,
    technologies TEXT, -- JSON array of strings
    category TEXT,
    year TEXT,
    role TEXT,
    live_url TEXT,
    repository_url TEXT,
    featured INTEGER DEFAULT 1,
    published INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS design_gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subtitle TEXT,
    alt TEXT,
    src TEXT NOT NULL,
    published INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    is_enabled INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quote TEXT NOT NULL,
    author TEXT NOT NULL,
    role_company TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS analytics_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT DEFAULT '/',
    referrer TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed the first admin from .env if none exists
const adminCount = db.prepare('SELECT COUNT(*) as count FROM admins').get().count;
if (adminCount === 0) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (username && password) {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run(username, hash);
    console.log(`Seeded admin "${username}" from .env`);
  } else {
    console.warn('No admin exists. Set ADMIN_USERNAME and ADMIN_PASSWORD in .env to create one.');
  }
}

// Seed default site content with Nuril branding
const defaultContent = {
  name: 'Nuril',
  role: 'Web & Mobile Developer',
  coords: "N 06°53' · E 109°40'",
  frames_count: '240',
  preloader_final_word: 'Nuril.',
  footer_brand_name: 'NURIL',
  hero_greeting_tag: '// hi, world',
  hero_headline_prefix: 'My name is ',
  hero_headline_name: 'Nuril',
  hero_tagline: 'Web & Mobile Developer',
  hero_about_tag: '// 002 — about',
  hero_about_text: 'Ngoding <span class="text-neon">web</span> yang cepat, aplikasi <span class="text-neon">mobile</span> yang smooth, plus keamanan yang <em>gak boong</em>.',
  hero_motto_tag: '// motto',
  hero_motto_text: '"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."',
  hero_cta_text: 'Punya ide gila? Ayo kita bikin.',
  hero_cta_btn: 'Start a project',
  about_manifesto: 'Di dunia web, gue padu-padanin struktur yang presisi sama logika biar performanya on point. Di luar itu, gue suka ngulik analisis keamanan sistem dan teknologi desentralisasi — biar tiap project bukan cuma estetik di depan, tapi juga tangguh di belakang layar.',
  services_ribbon: 'NODE.JS ✦ REACT ✦ TYPESCRIPT ✦ KOTLIN ✦ COMPOSE ✦ NODE.JS ✦ TAILWIND ✦ NEXT.JS ✦ SOLIDITY',
  services_title: 'What I Do',
  services_list: JSON.stringify([
    { num: '01', title: 'Graphic Design', tags: ['Canva', 'Photoshop'], description: 'Branding, poster, social media visual, dan material promosi yang tampil eye-catching.' },
    { num: '02', title: 'UI / UX Design', tags: ['Figma', 'Wireframe'], description: 'Flow, prototype, dan design system yang membuat produk lebih jelas dan nyaman dipakai user.' },
    { num: '03', title: 'Frontend Developer', tags: ['HTML', 'CSS', 'JavaScript'], description: 'Landing page, dashboard, dan interface yang cepat, rapi, dan terasa modern.' },
    { num: '04', title: 'Video Editing', tags: ['CapCut', 'Premiere'], description: 'Konten video pendek, promo, dan storytelling digital yang lebih kuat dan lebih engaging.' }
  ]),
  skills_title: 'Skills',
  tag_skills: '// 003 — digital stack & tools',
  skills_dock_title: 'Software & Everyday Toolkit',
  skills_dock_subtitle: 'Aplikasi dan ekosistem kreatif yang biasa saya gunakan untuk merancang visual, mengedit video, hingga deployment sistem.',
  skills_dock_json: JSON.stringify([
    { id: '1', label: 'Canva', preset: 'canva', enabled: true, href: 'https://canva.com' },
    { id: '2', label: 'Figma', preset: 'figma', enabled: true, href: 'https://figma.com' },
    { id: '3', label: 'Photoshop', preset: 'photoshop', enabled: true, href: 'https://adobe.com/photoshop' },
    { id: '4', label: 'Premiere Pro', preset: 'premiere', enabled: true, href: 'https://adobe.com/premiere' },
    { id: '5', label: 'VS Code', preset: 'vscode', enabled: true, href: 'https://code.visualstudio.com' },
    { id: '6', label: 'Notion', preset: 'notion', enabled: true, href: 'https://notion.so' },
    { id: '7', label: 'CapCut', preset: 'capcut', enabled: true, href: 'https://capcut.com' },
    { id: '8', label: 'GitHub', preset: 'github', enabled: true, href: 'https://github.com' },
    { id: '9', label: 'React', preset: 'react', enabled: true, href: 'https://react.dev' },
    { id: '10', label: 'Tailwind CSS', preset: 'tailwind', enabled: true, href: 'https://tailwindcss.com' }
  ]),
  tag_experience: '// 004 — journey & campus involvement',
  experience_title: 'Experience & Organizations.',
  experience_subtitle: 'Jejak langkah di dunia kampus, organisasi mahasiswa, kepanitiaan, hingga program akselerasi teknologi.',
  experiences_json: JSON.stringify([
    {
      id: 'exp-1',
      role: 'Kepala Divisi Media & Publikasi',
      organization: 'Himpunan Mahasiswa Informatika (HIMA)',
      period: '2023 — 2024',
      type: 'Organisasi Kampus',
      description: 'Memimpin tim kreatif dalam merancang visual identity, feed Instagram, video reels promosi, serta mengelola publikasi media resmi kampus dengan total jangkauan 10k+ audiens.',
      skills: ['Canva', 'Figma', 'Team Leadership', 'Content Strategy'],
      highlight: '12+ Program Kerja Sukses'
    },
    {
      id: 'exp-2',
      role: 'Mobile Development Cohort',
      organization: 'Bangkit Academy led by Google, Tokopedia, GoTo',
      period: 'Feb 2024 — Jul 2024',
      type: 'Studi Independen & Bootcamp',
      description: 'Menyelesaikan kurikulum intensif Android Native development dengan Kotlin & Jetpack Compose, integrasi TensorFlow Lite model, serta memimpin tim Capstone lintas disiplin.',
      skills: ['Android Studio', 'Kotlin', 'Jetpack Compose', 'Git / GitHub'],
      highlight: 'Top Capstone Team Project'
    },
    {
      id: 'exp-3',
      role: 'Ketua Pelaksana Workshop & Seminar Nasional',
      organization: 'Tech Expo & Talkshow Kampus',
      period: 'Okt 2023',
      type: 'Kepanitiaan Event',
      description: 'Mengorkestrasi gelaran seminar teknologi bertaraf nasional yang dihadiri 300+ peserta. Bertanggung jawab atas koordinasi sponsor, pembicara industri, dan rundown operasional.',
      skills: ['Event Organizing', 'Budgeting', 'Public Speaking', 'Problem Solving'],
      highlight: '300+ Peserta Aktif'
    },
    {
      id: 'exp-4',
      role: 'Staf Departemen Minat & Bakat',
      organization: 'Badan Eksekutif Mahasiswa (BEM)',
      period: '2022 — 2023',
      type: 'Organisasi Kampus',
      description: 'Menginisiasi kompetisi internal e-sports dan desain kreatif antar-angkatan, serta menyusun materi sosialisasi minat bakat mahasiswa.',
      skills: ['Canva', 'Event Coordination', 'Teamwork'],
      highlight: 'Koordinator Lomba Kreatif'
    }
  ]),
  skills_list: JSON.stringify([
    { title: 'Graphic Design', items: ['Canva', 'Photoshop', 'Illustrator'] },
    { title: 'UI / UX', items: ['Figma', 'UX Research', 'Design System'] },
    { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { title: 'Video', items: ['CapCut', 'Premiere Pro', 'Storytelling'] }
  ]),
  contact_tag: '// available for freelance & full-time',
  contact_headline_1: "Let's make",
  contact_headline_2: 'something loud.',
  contact_subtext: 'Bawa idemu, kita filter, kita bangun. Reply-nya cepet — apalagi kalau kamu suka ngobrol soal desain, security, atau kopi.',
  motto: '"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."',
  footer_location: 'Made with caffeine · Pekalongan, ID',
  email: 'hi@nuril.dev',
  whatsapp: 'https://wa.me/6282330454816',
  whatsapp_display: 'wa.me/6282330454816',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  dribbble: 'https://dribbble.com',
  currently_building: 'Building secure & playful digital things from Indonesia.'
};

const insertContentStmt = db.prepare('INSERT OR IGNORE INTO site_content (key, value) VALUES (?, ?)');
for (const [key, val] of Object.entries(defaultContent)) {
  insertContentStmt.run(key, typeof val === 'object' ? JSON.stringify(val) : String(val));
}

// Seed default sections
const defaultSections = [
  { section_key: 'hero', title: 'Hero & Multilingual Intro', is_enabled: 1, sort_order: 1 },
  { section_key: 'about', title: 'About Manifesto & 3D Card', is_enabled: 1, sort_order: 2 },
  { section_key: 'services', title: 'Services & S-Curved Ribbon', is_enabled: 1, sort_order: 3 },
  { section_key: 'skills', title: 'My Skills (App Dock)', is_enabled: 1, sort_order: 4 },
  { section_key: 'experience', title: 'Experience (Spotlight Cards)', is_enabled: 1, sort_order: 5 },
  { section_key: 'designs', title: 'Design Gallery (Flex Carousel)', is_enabled: 1, sort_order: 6 },
  { section_key: 'works', title: 'Selected Works (Case Studies)', is_enabled: 1, sort_order: 7 },
  { section_key: 'testimonials', title: 'Testimonials (Kata Mereka)', is_enabled: 1, sort_order: 8 },
  { section_key: 'faq', title: 'FAQ (Pertanyaan Umum)', is_enabled: 1, sort_order: 9 },
  { section_key: 'contact', title: 'Contact & Floating Dock', is_enabled: 1, sort_order: 10 },
  { section_key: 'footer', title: 'Typographic Footer', is_enabled: 1, sort_order: 11 },
];

const insertSectionStmt = db.prepare('INSERT OR IGNORE INTO sections (section_key, title, is_enabled, sort_order) VALUES (?, ?, ?, ?)');
for (const s of defaultSections) {
  insertSectionStmt.run(s.section_key, s.title, s.is_enabled, s.sort_order);
}

// Seed default projects matching reference video
const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
if (projectCount === 0) {
  const insertProjectStmt = db.prepare(`
    INSERT INTO projects (
      slug, title, short_description, description, cover_image,
      technologies, category, year, role, live_url, repository_url,
      featured, published, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialProjects = [
    {
      slug: 'capstone-mobile-app',
      title: 'Capstone Mobile App',
      short_description: 'Capstone Bangkit Academy bareng tim lintas-disiplin. Android berbasis ML...',
      description: 'Capstone Bangkit Academy bareng tim lintas-disiplin. Android berbasis ML fokus UX yang ramah bagi user dan model on-device biar tetap ngebut offline.',
      cover_image: '/project-bangkit.png',
      technologies: JSON.stringify(['KOTLIN', 'COMPOSE', 'TF-LITE', 'FIREBASE']),
      category: 'MOBILE • BANGKIT CAPSTONE',
      year: '2024',
      role: 'Mobile Lead',
      live_url: 'https://github.com',
      repository_url: 'https://github.com',
      featured: 1,
      published: 1,
      sort_order: 1
    },
    {
      slug: 'kajen-satu-data',
      title: 'Kajen Satu Data',
      short_description: 'Desain portal Satu Data Pemkab Pekalongan. Ringan, aksesibel, dan vibes-nya birokrasi yang gak bikin pusing.',
      description: 'Desain portal Satu Data Pemkab Pekalongan. Ringan, aksesibel, dan vibes-nya birokrasi yang gak bikin pusing — siap jadi rujukan publik.',
      cover_image: '/project-kajen.jpg',
      technologies: JSON.stringify(['FIGMA', 'BOOTSTRAP', 'PHP', 'MYSQL']),
      category: 'E-GOV • DISKOMINFO',
      year: '2023',
      role: 'UI/UX & Frontend',
      live_url: 'https://github.com',
      repository_url: 'https://github.com',
      featured: 1,
      published: 1,
      sort_order: 2
    },
    {
      slug: 'idcamp-mobile-project',
      title: 'IDCamp Mobile Project',
      short_description: 'Bootcamp IDCamp Indosat sebagai Mobile Dev. End-to-end dari ide, arsitektur MVVM, sampai siap rilis.',
      description: 'Bootcamp IDCamp Indosat sebagai Mobile Dev. End-to-end dari ide, arsitektur MVVM, sampai siap rilis. Pure Kotlin energy.',
      cover_image: '/project-idcamp.png',
      technologies: JSON.stringify(['KOTLIN', 'RETROFIT', 'ROOM']),
      category: 'MOBILE • IDCAMP INDOSAT',
      year: '2023',
      role: 'Android Developer',
      live_url: 'https://github.com',
      repository_url: 'https://github.com',
      featured: 1,
      published: 1,
      sort_order: 3
    },
    {
      slug: 'secure-web-sandbox',
      title: 'Secure Web Sandbox',
      short_description: 'Project random tapi serius: threat modeling, hardening header, audit dependency, plus nyobain smart contract.',
      description: 'Project random tapi serius: threat modeling, hardening header, audit dependency, plus nyobain smart contract. Web3 + sec stuff buat masa depan.',
      cover_image: '/project-security.jpg',
      technologies: JSON.stringify(['REACT', 'NODE.JS', 'SOLIDITY', 'OWASP']),
      category: 'WEB • SECURITY EXP',
      year: '2024',
      role: 'Security & Fullstack',
      live_url: 'https://github.com',
      repository_url: 'https://github.com',
      featured: 1,
      published: 1,
      sort_order: 4
    }
  ];

  for (const p of initialProjects) {
    insertProjectStmt.run(
      p.slug, p.title, p.short_description, p.description, p.cover_image,
      p.technologies, p.category, p.year, p.role, p.live_url, p.repository_url,
      p.featured, p.published, p.sort_order
    );
  }
}

const designCount = db.prepare('SELECT COUNT(*) as count FROM design_gallery').get().count;
if (designCount === 0) {
  const insertDesignStmt = db.prepare(`
    INSERT INTO design_gallery (title, subtitle, alt, src, published, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const initialDesigns = [
    {
      title: 'Brand Identity',
      subtitle: 'Mobile app system',
      alt: 'Brand identity mockup',
      src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      published: 1,
      sort_order: 1
    },
    {
      title: 'Dashboard UI',
      subtitle: 'Analytics interface',
      alt: 'Dashboard UI design',
      src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      published: 1,
      sort_order: 2
    },
    {
      title: 'Campaign Art',
      subtitle: 'Creative campaign',
      alt: 'Campaign art board',
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
      published: 1,
      sort_order: 3
    },
    {
      title: 'Product Mockup',
      subtitle: 'Landing page concept',
      alt: 'Product mockup interface',
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      published: 1,
      sort_order: 4
    }
  ];

  for (const item of initialDesigns) {
    insertDesignStmt.run(item.title, item.subtitle, item.alt, item.src, item.published, item.sort_order);
  }
}

// Seed default testimonials
const testimonialCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get().count;
if (testimonialCount === 0) {
  const insertTestimonialStmt = db.prepare(`
    INSERT INTO testimonials (quote, author, role_company, sort_order)
    VALUES (?, ?, ?, ?)
  `);

  const initialTestimonials = [
    {
      quote: 'Kerjaannya rapi, komunikasi enak, delivery on time. Recommended banget.',
      author: 'Rara S.',
      role_company: 'PRODUCT MANAGER • STARTUP JAKARTA',
      sort_order: 1
    },
    {
      quote: 'Detail-oriented, security-aware. Jarang nemu dev yang mikirin edge case sedalam ini.',
      author: 'Bagas W.',
      role_company: 'TECH LEAD • WEB3 STUDIO',
      sort_order: 2
    },
    {
      quote: 'Bisa handle mobile & web sekaligus, dan hasilnya konsisten. Bakal repeat order.',
      author: 'Nadia P.',
      role_company: 'FOUNDER • DOC BRAND',
      sort_order: 3
    }
  ];

  for (const t of initialTestimonials) {
    insertTestimonialStmt.run(t.quote, t.author, t.role_company, t.sort_order);
  }
}

// Seed default FAQs
const faqCount = db.prepare('SELECT COUNT(*) as count FROM faqs').get().count;
if (faqCount === 0) {
  const insertFaqStmt = db.prepare(`
    INSERT INTO faqs (question, answer, sort_order)
    VALUES (?, ?, ?)
  `);

  const initialFaqs = [
    {
      question: 'Berapa lama estimasi pengerjaan suatu project?',
      answer: 'Tergantung kompleksitas dan skala project. Untuk landing page atau UI/UX design biasanya memakan waktu 3-7 hari kerja, sedangkan fullstack web application atau mobile app membutuhkan 2-4 minggu.',
      sort_order: 1
    },
    {
      question: 'Bagaimana alur kerja sama dan komunikasinya?',
      answer: 'Alurnya diawali dengan discovery session (briefing kebutuhan & target), pembuatan wireframe/konsep visual, tahap development/koding, review berkala, dan final handover. Komunikasi fleksibel via WhatsApp, Google Meet, atau Discord.',
      sort_order: 2
    },
    {
      question: 'Apakah ada batasan revisi desain / development?',
      answer: 'Setiap project mendapatkan jatah 2-3 kali revisi mayor dan unlimited revisi minor/finishing touches untuk memastikan hasil akhirnya sesuai ekspektasi.',
      sort_order: 3
    },
    {
      question: 'Apakah bisa hire untuk freelance project, retainer, atau kontrak?',
      answer: 'Sangat bisa! Terbuka untuk pengerjaan freelance per-project, retainer bulanan untuk maintenance & development rutin, maupun kontrak tim jarak jauh (remote).',
      sort_order: 4
    }
  ];

  for (const f of initialFaqs) {
    insertFaqStmt.run(f.question, f.answer, f.sort_order);
  }
}

export default db;
