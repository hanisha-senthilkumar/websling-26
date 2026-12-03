import { Router } from 'express';
import crypto from 'node:crypto';
import db from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function serializeRegistration(row) {
  return {
    id: row.id,
    ticketCode: row.ticket_code,
    userId: row.user_id,
    eventSlug: row.event_slug,
    eventCode: row.event_code,
    eventTitle: row.event_title,
    eventTiming: row.event_timing,
    eventVenue: row.event_venue,
    teamName: row.team_name || '',
    teamMembers: JSON.parse(row.team_members_json || '[]'),
    phone: row.phone,
    college: row.college,
    department: row.department,
    yearOfStudy: row.year_of_study,
    experienceLevel: row.experience_level,
    projectIdea: row.project_idea || '',
    createdAt: row.created_at
  };
}

router.get('/mine', requireAuth, (req, res) => {
  const rows = db
    .prepare(
      `SELECT r.*, e.code AS event_code, e.title AS event_title, e.timing AS event_timing, e.venue AS event_venue
       FROM registrations r
       JOIN events e ON e.slug = r.event_slug
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC`
    )
    .all(req.user.id);

  return res.json({
    registrations: rows.map(serializeRegistration)
  });
});

router.post('/', requireAuth, (req, res) => {
  try {
    const {
      eventSlug = '',
      teamName = '',
      teamMembers = [],
      phone = '',
      college = '',
      department = '',
      yearOfStudy = '',
      experienceLevel = 'Intermediate',
      projectIdea = ''
    } = req.body || {};

    const eventRow = db.prepare('SELECT * FROM events WHERE slug = ?').get(String(eventSlug).trim());
    if (!eventRow) {
      return res.status(404).json({ error: 'Selected event was not found.' });
    }

    const existing = db
      .prepare('SELECT id FROM registrations WHERE user_id = ? AND event_slug = ?')
      .get(req.user.id, eventRow.slug);
    if (existing) {
      return res.status(409).json({ error: `You are already registered for ${eventRow.title}.` });
    }

    const cleanPhone = String(phone).trim();
    const cleanCollege = String(college).trim();
    const cleanDept = String(department).trim();
    const cleanYear = String(yearOfStudy).trim();
    const cleanTeamName = String(teamName).trim();

    if (!/^[0-9+\-\s]{7,18}$/.test(cleanPhone)) {
      return res.status(400).json({ error: 'Please enter a valid contact phone number.' });
    }
    if (cleanCollege.length < 2) {
      return res.status(400).json({ error: 'Please enter your college or institution name.' });
    }
    if (cleanDept.length < 2) {
      return res.status(400).json({ error: 'Please enter your department.' });
    }
    if (!cleanYear) {
      return res.status(400).json({ error: 'Please select your year of study.' });
    }

    const cleanedMembers = Array.isArray(teamMembers)
      ? teamMembers
          .map((m) => ({
            name: String(m?.name || '').trim(),
            email: String(m?.email || '').trim()
          }))
          .filter((m) => m.name.length > 0)
      : [];

    const totalSize = 1 + cleanedMembers.length;
    if (totalSize < eventRow.team_min || totalSize > eventRow.team_max) {
      return res.status(400).json({
        error: `${eventRow.title} requires ${eventRow.team_min} to ${eventRow.team_max} total participant(s) (you + teammates).`
      });
    }

    if (eventRow.team_min > 1 && cleanTeamName.length < 2) {
      return res.status(400).json({ error: `Please provide a team name for ${eventRow.title}.` });
    }

    const prefix = eventRow.slug.replace(/[^a-z]/gi, '').slice(0, 3).toUpperCase();
    const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
    const ticketCode = `WS26-${prefix}-${rand}`;

    const insert = db
      .prepare(
        `INSERT INTO registrations
         (ticket_code, user_id, event_slug, team_name, team_members_json, phone, college, department, year_of_study, experience_level, project_idea)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        ticketCode,
        req.user.id,
        eventRow.slug,
        cleanTeamName,
        JSON.stringify(cleanedMembers),
        cleanPhone,
        cleanCollege,
        cleanDept,
        cleanYear,
        String(experienceLevel || 'Intermediate').trim(),
        String(projectIdea || '').trim()
      );

    // Keep user's profile enriched with latest college/phone/department details
    db.prepare(
      `UPDATE users
       SET phone = COALESCE(NULLIF(?, ''), phone),
           college = COALESCE(NULLIF(?, ''), college),
           department = COALESCE(NULLIF(?, ''), department),
           year_of_study = COALESCE(NULLIF(?, ''), year_of_study)
       WHERE id = ?`
    ).run(cleanPhone, cleanCollege, cleanDept, cleanYear, req.user.id);

    const created = db
      .prepare(
        `SELECT r.*, e.code AS event_code, e.title AS event_title, e.timing AS event_timing, e.venue AS event_venue
         FROM registrations r
         JOIN events e ON e.slug = r.event_slug
         WHERE r.id = ?`
      )
      .get(insert.lastInsertRowid);

    return res.status(201).json({ registration: serializeRegistration(created) });
  } catch (err) {
    console.error('Create registration error:', err);
    return res.status(500).json({ error: 'Unable to complete registration.' });
  }
});

router.delete('/:id', requireAuth, (req, res) => {
  const regId = Number(req.params.id);
  const existing = db
    .prepare('SELECT id, user_id FROM registrations WHERE id = ?')
    .get(regId);

  if (!existing) {
    return res.status(404).json({ error: 'Registration not found.' });
  }
  if (existing.user_id !== req.user.id) {
    return res.status(403).json({ error: 'You cannot cancel another user’s registration.' });
  }

  db.prepare('DELETE FROM registrations WHERE id = ?').run(regId);
  return res.json({ success: true });
});

export default router;
