import { Router } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function serializeUser(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone || '',
    college: row.college || '',
    department: row.department || '',
    yearOfStudy: row.year_of_study || '',
    createdAt: row.created_at
  };
}

router.post('/signup', async (req, res) => {
  try {
    const {
      fullName = '',
      email = '',
      password = '',
      phone = '',
      college = '',
      department = '',
      yearOfStudy = ''
    } = req.body || {};

    const cleanName = String(fullName).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password);

    if (cleanName.length < 2) {
      return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (cleanPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
    }

    const passwordHash = await bcrypt.hash(cleanPassword, 10);
    const result = db
      .prepare(
        `INSERT INTO users (full_name, email, phone, college, department, year_of_study, password_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        cleanName,
        cleanEmail,
        String(phone).trim(),
        String(college).trim(),
        String(department).trim(),
        String(yearOfStudy).trim(),
        passwordHash
      );

    const created = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    const token = signToken(created);

    return res.status(201).json({
      token,
      user: serializeUser(created)
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ error: 'Unable to create account right now.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email = '', password = '' } = req.body || {};
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password);

    if (!EMAIL_RE.test(cleanEmail) || !cleanPassword) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const userRow = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (!userRow) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(cleanPassword, userRow.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken(userRow);
    return res.json({
      token,
      user: serializeUser(userRow)
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Unable to log in right now.' });
  }
});

router.post('/portal', async (req, res) => {
  try {
    const {
      fullName = '',
      email = '',
      department = '',
      yearOfStudy = '',
      college = ''
    } = req.body || {};

    const cleanEmail = String(email).trim().toLowerCase();
    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const cleanName = String(fullName).trim() || cleanEmail.split('@')[0];
    let userRow = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);

    if (!userRow) {
      const placeholderHash = await bcrypt.hash(`portal:${cleanEmail}:${Date.now()}`, 8);
      const result = db
        .prepare(
          `INSERT INTO users (full_name, email, phone, college, department, year_of_study, password_hash)
           VALUES (?, ?, '', ?, ?, ?, ?)`
        )
        .run(
          cleanName,
          cleanEmail,
          String(college).trim(),
          String(department).trim(),
          String(yearOfStudy).trim(),
          placeholderHash
        );
      userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    } else if (fullName.trim() && userRow.full_name !== cleanName) {
      db.prepare('UPDATE users SET full_name = ? WHERE id = ?').run(cleanName, userRow.id);
      userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(userRow.id);
    }

    const token = signToken(userRow);
    return res.json({
      token,
      user: serializeUser(userRow)
    });
  } catch (err) {
    console.error('Portal auth sync error:', err);
    return res.status(500).json({ error: 'Unable to sync portal session.' });
  }
});

router.get('/me', requireAuth, (req, res) => {
  const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!userRow) {
    return res.status(404).json({ error: 'User account not found.' });
  }
  return res.json({ user: serializeUser(userRow) });
});

export default router;
