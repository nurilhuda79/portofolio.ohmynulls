import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '..', 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'upload-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB limit
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|svg|gif|mp4|webm|pdf/;
    const extname = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype === 'application/pdf' || allowed.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image, video, and PDF files are permitted!'));
    }
  }
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

// In-memory brute-force protection
const loginAttempts = new Map();
function rateLimitLogin(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const attempts = loginAttempts.get(ip) || [];
  const recentAttempts = attempts.filter(time => now - time < 60000); // 1 min window
  if (recentAttempts.length >= 7) {
    return res.status(429).json({ error: 'Too many login attempts. Please wait 1 minute.' });
  }
  recentAttempts.push(now);
  loginAttempts.set(ip, recentAttempts);
  next();
}

// JWT Auth Middleware
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
}

// ================= PUBLIC ROUTES =================

// Get complete website data
app.get('/api/public/data', (req, res) => {
  try {
    // 1. Content
    const contentRows = db.prepare('SELECT key, value FROM site_content').all();
    const content = {};
    for (const row of contentRows) {
      content[row.key] = row.value;
    }

    // 2. Sections
    const sections = db.prepare('SELECT section_key, title, is_enabled, sort_order FROM sections ORDER BY sort_order ASC').all();

    // 3. Projects (published only)
    const projects = db.prepare(`
      SELECT id, slug, title, short_description, description, cover_image,
             technologies, category, year, role, live_url, repository_url,
             featured, sort_order
      FROM projects
      WHERE published = 1
      ORDER BY sort_order ASC
    `).all().map(p => ({
      ...p,
      technologies: p.technologies ? JSON.parse(p.technologies) : []
    }));

    // 4. Design gallery
    const designs = db.prepare(`
      SELECT id, title, subtitle, alt, src, sort_order
      FROM design_gallery
      WHERE published = 1
      ORDER BY sort_order ASC, created_at DESC
    `).all();

    // 5. Testimonials
    const testimonials = db.prepare('SELECT id, quote, author, role_company, sort_order FROM testimonials ORDER BY sort_order ASC, id DESC').all();

    // 6. FAQs
    const faqs = db.prepare('SELECT id, question, answer, sort_order FROM faqs ORDER BY sort_order ASC, id ASC').all();

    res.json({
      content,
      sections,
      projects,
      designs,
      testimonials,
      faqs
    });
  } catch (err) {
    console.error('Error fetching public data:', err);
    res.status(500).json({ error: 'Failed to fetch site data' });
  }
});

// Submit testimonial from website
app.post('/api/public/testimonials', (req, res) => {
  try {
    const { author, quote, role_company } = req.body;
    if (!author || !quote) {
      return res.status(400).json({ error: 'Nama dan isi review wajib diisi' });
    }
    const stmt = db.prepare('INSERT INTO testimonials (author, quote, role_company, sort_order) VALUES (?, ?, ?, ?)');
    const result = stmt.run(author.trim(), quote.trim(), (role_company || 'Friend & Colleague').trim(), 0);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error submitting testimonial:', err);
    res.status(500).json({ error: 'Gagal mengirim ulasan' });
  }
});

// Submit contact form
app.post('/api/public/contact', (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)');
    stmt.run(name.trim(), email.trim(), message.trim());
    res.status(201).json({ success: true, message: 'Message sent successfully' });
  } catch (err) {
    console.error('Contact submission error:', err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// Record view / analytics
app.post('/api/public/analytics', (req, res) => {
  try {
    const { path = '/', referrer = '' } = req.body;
    const userAgent = req.headers['user-agent'] || '';
    const stmt = db.prepare('INSERT INTO analytics_views (path, referrer, user_agent) VALUES (?, ?, ?)');
    stmt.run(path, referrer, userAgent);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Analytics error' });
  }
});

// ================= ADMIN AUTH =================

app.post('/api/admin/login', rateLimitLogin, (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, username: admin.username });
});

app.get('/api/admin/me', requireAuth, (req, res) => {
  res.json({ username: req.admin.username, authenticated: true });
});

// ================= ADMIN DASHBOARD & CMS =================

app.get('/api/admin/dashboard', requireAuth, (req, res) => {
  try {
    const totalProjects = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
    const publishedProjects = db.prepare('SELECT COUNT(*) as count FROM projects WHERE published = 1').get().count;
    const totalMessages = db.prepare('SELECT COUNT(*) as count FROM messages').get().count;
    const unreadMessages = db.prepare('SELECT COUNT(*) as count FROM messages WHERE is_read = 0').get().count;
    const totalViews = db.prepare('SELECT COUNT(*) as count FROM analytics_views').get().count;
    const recentMessages = db.prepare('SELECT * FROM messages ORDER BY created_at DESC LIMIT 5').all();

    res.json({
      totalProjects,
      publishedProjects,
      totalMessages,
      unreadMessages,
      totalViews,
      recentMessages
    });
  } catch (err) {
    console.error('Error fetching dashboard stats:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// Manage site content
app.get('/api/admin/content', requireAuth, (req, res) => {
  try {
    const rows = db.prepare('SELECT key, value FROM site_content').all();
    const content = {};
    for (const r of rows) content[r.key] = r.value;
    res.json(content);
  } catch (err) {
    console.error('Error fetching content:', err);
    res.status(500).json({ error: 'Failed to fetch content' });
  }
});

app.put('/api/admin/content', requireAuth, (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ error: 'Invalid content data payload' });
    }
    const entries = Object.entries(req.body);
    const stmt = db.prepare('INSERT OR REPLACE INTO site_content (key, value) VALUES (?, ?)');
    
    // Execute updates safely
    try {
      db.exec('BEGIN TRANSACTION');
      for (const [k, v] of entries) {
        if (!k) continue;
        const valStr = v === null || v === undefined
          ? ''
          : (typeof v === 'object' ? JSON.stringify(v) : String(v));
        stmt.run(String(k), valStr);
      }
      db.exec('COMMIT');
    } catch (dbErr) {
      try { db.exec('ROLLBACK'); } catch (_) {}
      throw dbErr;
    }
    
    console.log(`[CMS] Successfully saved ${entries.length} content keys for ${req.admin?.username || 'admin'}`);
    res.json({ success: true, message: 'Content updated successfully' });
  } catch (err) {
    console.error('[CMS Error] Failed to update content:', err);
    res.status(500).json({ error: err.message || 'Failed to update content' });
  }
});

// Manage sections
app.get('/api/admin/sections', requireAuth, (req, res) => {
  const sections = db.prepare('SELECT * FROM sections ORDER BY sort_order ASC').all();
  res.json(sections);
});

app.put('/api/admin/sections', requireAuth, (req, res) => {
  try {
    const { sections } = req.body;
    const stmt = db.prepare('UPDATE sections SET is_enabled = ?, sort_order = ? WHERE section_key = ?');
    db.exec('BEGIN');
    try {
      for (const item of sections) {
        stmt.run(item.is_enabled ? 1 : 0, item.sort_order, item.section_key);
      }
      db.exec('COMMIT');
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
    res.json({ success: true, message: 'Sections updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update sections' });
  }
});

// Manage projects
app.get('/api/admin/projects', requireAuth, (req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC').all().map(p => ({
    ...p,
    technologies: p.technologies ? JSON.parse(p.technologies) : []
  }));
  res.json(projects);
});

app.post('/api/admin/projects', requireAuth, (req, res) => {
  try {
    const {
      slug, title, short_description, description, cover_image,
      technologies, category, year, role, live_url, repository_url,
      featured = 1, published = 1, sort_order = 0
    } = req.body;

    const autoSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const techJson = Array.isArray(technologies) ? JSON.stringify(technologies) : technologies || '[]';

    const stmt = db.prepare(`
      INSERT INTO projects (
        slug, title, short_description, description, cover_image,
        technologies, category, year, role, live_url, repository_url,
        featured, published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      autoSlug, title, short_description, description, cover_image,
      techJson, category, year, role, live_url, repository_url,
      featured ? 1 : 0, published ? 1 : 0, sort_order
    );

    res.status(201).json({ success: true, id: Number(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create project' });
  }
});

app.put('/api/admin/projects/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const {
      slug, title, short_description, description, cover_image,
      technologies, category, year, role, live_url, repository_url,
      featured, published, sort_order
    } = req.body;

    const techJson = Array.isArray(technologies) ? JSON.stringify(technologies) : technologies;

    const stmt = db.prepare(`
      UPDATE projects SET
        slug = ?, title = ?, short_description = ?, description = ?,
        cover_image = ?, technologies = ?, category = ?, year = ?,
        role = ?, live_url = ?, repository_url = ?, featured = ?,
        published = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    stmt.run(
      slug, title, short_description, description,
      cover_image, techJson, category, year,
      role, live_url, repository_url, featured ? 1 : 0,
      published ? 1 : 0, sort_order, id
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update project' });
  }
});

app.delete('/api/admin/projects/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// Design gallery management
app.get('/api/admin/designs', requireAuth, (req, res) => {
  const designs = db.prepare('SELECT * FROM design_gallery ORDER BY sort_order ASC, created_at DESC').all();
  res.json(designs);
});

app.post('/api/admin/designs', requireAuth, (req, res) => {
  try {
    const { title, subtitle, alt, src, published = 1, sort_order = 0 } = req.body;
    if (!title || !src) {
      return res.status(400).json({ error: 'Title and image source are required' });
    }

    const result = db.prepare(`
      INSERT INTO design_gallery (title, subtitle, alt, src, published, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(title, subtitle || '', alt || title, src, published ? 1 : 0, sort_order);

    res.status(201).json({ success: true, id: Number(result.lastInsertRowid) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create design' });
  }
});

app.put('/api/admin/designs/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, alt, src, published, sort_order } = req.body;

    db.prepare(`
      UPDATE design_gallery SET
        title = ?, subtitle = ?, alt = ?, src = ?, published = ?, sort_order = ?
      WHERE id = ?
    `).run(title, subtitle || '', alt || title, src, published ? 1 : 0, sort_order, id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update design' });
  }
});

app.delete('/api/admin/designs/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM design_gallery WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete design' });
  }
});

// Messages management
app.get('/api/admin/messages', requireAuth, (req, res) => {
  const messages = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
  res.json(messages);
});

app.put('/api/admin/messages/:id/read', requireAuth, (req, res) => {
  const { id } = req.params;
  db.prepare('UPDATE messages SET is_read = 1 WHERE id = ?').run(id);
  res.json({ success: true });
});

app.delete('/api/admin/messages/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM messages WHERE id = ?').run(id);
  res.json({ success: true });
});

// File upload
app.post('/api/admin/upload', requireAuth, (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      console.error('Multer error:', err);
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    } else if (err) {
      console.error('Upload error:', err);
      return res.status(400).json({ error: err.message || 'File upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl, filename: req.file.filename });
  });
});

// Change admin password
app.put('/api/admin/change-password', requireAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(req.admin.id);
  if (!admin || !bcrypt.compareSync(currentPassword, admin.password_hash)) {
    return res.status(400).json({ error: 'Incorrect current password' });
  }
  const hash = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(hash, req.admin.id);
  res.json({ success: true, message: 'Password updated successfully' });
});

// FAQs management
app.get('/api/admin/faqs', requireAuth, (req, res) => {
  const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC').all();
  res.json(faqs);
});

app.post('/api/admin/faqs', requireAuth, (req, res) => {
  try {
    const { question, answer, sort_order } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: 'Pertanyaan dan jawaban wajib diisi' });
    }
    const stmt = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)');
    const result = stmt.run(question.trim(), answer.trim(), sort_order || 0);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add FAQ' });
  }
});

app.put('/api/admin/faqs/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, sort_order } = req.body;
    db.prepare('UPDATE faqs SET question = ?, answer = ?, sort_order = ? WHERE id = ?')
      .run(question.trim(), answer.trim(), sort_order || 0, id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update FAQ' });
  }
});

app.delete('/api/admin/faqs/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM faqs WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete FAQ' });
  }
});

// Testimonials admin management
app.get('/api/admin/testimonials', requireAuth, (req, res) => {
  const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY sort_order ASC, id DESC').all();
  res.json(testimonials);
});

app.post('/api/admin/testimonials', requireAuth, (req, res) => {
  try {
    const { quote, author, role_company, sort_order } = req.body;
    if (!quote || !author) {
      return res.status(400).json({ error: 'Nama dan ulasan wajib diisi' });
    }
    const stmt = db.prepare('INSERT INTO testimonials (quote, author, role_company, sort_order) VALUES (?, ?, ?, ?)');
    const result = stmt.run(quote.trim(), author.trim(), role_company || '', sort_order || 0);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add testimonial' });
  }
});

app.delete('/api/admin/testimonials/:id', requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM testimonials WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API server running on port ${PORT}`);
});
