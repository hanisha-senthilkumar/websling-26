import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'websling2026.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT DEFAULT '',
    college TEXT DEFAULT '',
    department TEXT DEFAULT '',
    year_of_study TEXT DEFAULT '',
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    team_min INTEGER NOT NULL,
    team_max INTEGER NOT NULL,
    venue TEXT NOT NULL,
    timing TEXT NOT NULL,
    prize_pool TEXT NOT NULL,
    rules_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_code TEXT UNIQUE NOT NULL,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event_slug TEXT NOT NULL REFERENCES events(slug) ON DELETE CASCADE,
    team_name TEXT DEFAULT '',
    team_members_json TEXT NOT NULL DEFAULT '[]',
    phone TEXT NOT NULL,
    college TEXT NOT NULL,
    department TEXT NOT NULL,
    year_of_study TEXT NOT NULL,
    experience_level TEXT NOT NULL,
    project_idea TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, event_slug)
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

const seededEvents = [
  {
    slug: 'zero-shot',
    code: '01 • AI Prompting',
    title: 'Zero Shot',
    tagline: 'Prompt Engineering & AI Dashboard Synthesis',
    description: 'Turn your ideas into powerful AI dashboards with the perfect prompt!',
    team_min: 1,
    team_max: 2,
    venue: 'AI Innovation Lab — Block C, 3rd Floor',
    timing: '12 Dec 2026 • 10:00 AM',
    prize_pool: '₹15,000 + Certificates',
    rules_json: JSON.stringify([
      'Participants may compete solo or in pairs (1–2 members).',
      'Problem statements and sample datasets are revealed at kickoff.',
      'Solutions are judged on prompt precision, dashboard UX, and insight accuracy.',
      'All prompts and generated outputs must be documented cleanly.'
    ])
  },
  {
    slug: 'spectelepathy',
    code: '02 • Web Squad',
    title: 'Spectelepathy',
    tagline: 'Collaborative Web Development Sprint',
    description: 'Turn the client query into a website with a team of developers.',
    team_min: 2,
    team_max: 4,
    venue: 'CSE-B Cyber Arena — Main Auditorium Wing',
    timing: '13 Dec 2026 • 01:15 PM',
    prize_pool: '₹20,000 + Certificates',
    rules_json: JSON.stringify([
      'Teams of 2–4 developers collaborate to decode a live client brief.',
      'Strict requirement checkpoints occur every 45 minutes.',
      'Evaluation covers UI craft, responsiveness, functional depth, and teamwork.',
      'Bring your own laptops; starter boilerplate is unrestricted.'
    ])
  },
  {
    slug: 'autoops',
    code: '03 • ML Ops',
    title: 'AutoOps',
    tagline: 'Machine Learning & Algorithm Engineering',
    description: 'Pick an algorithm and build your own ML solution.',
    team_min: 1,
    team_max: 3,
    venue: 'Neural Compute Studio — Block B, 2nd Floor',
    timing: '14 Dec 2026 • 10:30 AM',
    prize_pool: '₹18,000 + Certificates',
    rules_json: JSON.stringify([
      'Teams of 1–3 members design, train, and evaluate an ML pipeline.',
      'Select from provided benchmark datasets or domain challenges.',
      'Scored on validation metrics, model explainability, and pipeline automation.',
      'Pre-trained weights allowed only when explicitly declared.'
    ])
  }
];

const upsertEvent = db.prepare(`
  INSERT INTO events (slug, code, title, tagline, description, team_min, team_max, venue, timing, prize_pool, rules_json)
  VALUES (@slug, @code, @title, @tagline, @description, @team_min, @team_max, @venue, @timing, @prize_pool, @rules_json)
  ON CONFLICT(slug) DO UPDATE SET
    code = excluded.code,
    title = excluded.title,
    tagline = excluded.tagline,
    description = excluded.description,
    team_min = excluded.team_min,
    team_max = excluded.team_max,
    venue = excluded.venue,
    timing = excluded.timing,
    prize_pool = excluded.prize_pool,
    rules_json = excluded.rules_json
`);

for (const ev of seededEvents) {
  upsertEvent.run(ev);
}

export default db;
