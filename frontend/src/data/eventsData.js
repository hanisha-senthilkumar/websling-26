export const EVENTS_DATA = [
  {
    slug: 'zero-shot',
    code: '01 • First Year',
    yearLabel: '1st Year',
    title: 'Zero Shot',
    titleFirst: 'Zero',
    titleSecond: 'Shot',
    variant: 'red',
    dateLabel: '12 Dec 2026',
    tagline: 'Prompt Engineering & AI Dashboard Synthesis',
    description: 'Turn your ideas into powerful AI dashboards with the perfect prompt!',
    teamMin: 1,
    teamMax: 2,
    venue: 'AI Innovation Lab — Block C, 3rd Floor',
    timing: '10:00 AM – 12:30 PM',
    prizePool: '₹15,000 + Certificates',
    badge: 'AI & Prompting',
    rules: [
      'Participants may compete solo or in pairs (1–2 members).',
      'Problem statements and sample datasets are revealed at kickoff.',
      'Solutions are judged on prompt precision, dashboard UX, and insight accuracy.',
      'All prompts and generated outputs must be documented cleanly.'
    ]
  },
  {
    slug: 'spectelepathy',
    code: '02 • Second Year',
    yearLabel: '2nd Year',
    title: 'Spectelepathy',
    titleFirst: 'Spec',
    titleSecond: 'Telepathy',
    variant: 'black',
    dateLabel: '28 Dec 2026',
    tagline: 'Collaborative Web Development Sprint',
    description: 'Turn the client query into a website with a team of developers.',
    teamMin: 1,
    teamMax: 3,
    venue: 'CSE-B Cyber Arena — Main Auditorium Wing',
    timing: '01:15 PM – 04:00 PM',
    prizePool: '₹20,000 + Certificates',
    badge: 'Team Web Dev',
    rules: [
      'Teams of 2–4 developers collaborate to decode a live client brief.',
      'Strict requirement checkpoints occur every 45 minutes.',
      'Evaluation covers UI craft, responsiveness, functional depth, and teamwork.',
      'Bring your own laptops; starter boilerplate is unrestricted.'
    ]
  },
  {
    slug: 'autoops',
    code: '03 • Third Year',
    yearLabel: '3rd Year',
    title: 'AutoOps',
    titleFirst: 'Auto',
    titleSecond: 'Ops',
    variant: 'red',
    dateLabel: '28 Dec 2026',
    tagline: 'Machine Learning & Algorithm Engineering',
    description: 'Pick an algorithm and build your own ML solution.',
    teamMin: 1,
    teamMax: 3,
    venue: 'Neural Compute Studio — Block B, 2nd Floor',
    timing: '10:30 AM – 01:30 PM',
    prizePool: '₹18,000 + Certificates',
    badge: 'ML & Algorithms',
    rules: [
      'Teams of 1–3 members design, train, and evaluate an ML pipeline.',
      'Select from provided benchmark datasets or domain challenges.',
      'Scored on validation metrics, model explainability, and pipeline automation.',
      'Pre-trained weights allowed only when explicitly declared.'
    ]
  }
];

export function findEventBySlug(slug) {
  return EVENTS_DATA.find((e) => e.slug === slug) || null;
}
