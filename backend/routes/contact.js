import { Router } from 'express';
import db from '../db.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', (req, res) => {
  const { name = '', email = '', subject = '', message = '' } = req.body || {};
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim().toLowerCase();
  const cleanSubject = String(subject).trim() || 'WebSling 2026 Inquiry';
  const cleanMessage = String(message).trim();

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters long.' });
  }

  const result = db
    .prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)')
    .run(cleanName, cleanEmail, cleanSubject, cleanMessage);

  return res.status(201).json({
    success: true,
    id: result.lastInsertRowid,
    message: 'Your inquiry has been transmitted to the CSE-B WebSling 2026 team.'
  });
});

export default router;
