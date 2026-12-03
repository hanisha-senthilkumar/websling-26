import { Router } from 'express';
import db from '../db.js';

const router = Router();

function formatEvent(row, count = 0) {
  return {
    id: row.id,
    slug: row.slug,
    code: row.code,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    teamMin: row.team_min,
    teamMax: row.team_max,
    venue: row.venue,
    timing: row.timing,
    prizePool: row.prize_pool,
    rules: JSON.parse(row.rules_json || '[]'),
    registrationCount: count
  };
}

router.get('/', (_req, res) => {
  const rows = db.prepare('SELECT * FROM events ORDER BY id ASC').all();
  const counts = db
    .prepare('SELECT event_slug, COUNT(*) AS cnt FROM registrations GROUP BY event_slug')
    .all();
  const countMap = Object.fromEntries(counts.map((c) => [c.event_slug, c.cnt]));

  return res.json({
    events: rows.map((row) => formatEvent(row, countMap[row.slug] || 0))
  });
});

router.get('/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM events WHERE slug = ?').get(req.params.slug);
  if (!row) {
    return res.status(404).json({ error: 'Event not found.' });
  }
  const cntRow = db
    .prepare('SELECT COUNT(*) AS cnt FROM registrations WHERE event_slug = ?')
    .get(row.slug);
  return res.json({ event: formatEvent(row, cntRow?.cnt || 0) });
});

export default router;
