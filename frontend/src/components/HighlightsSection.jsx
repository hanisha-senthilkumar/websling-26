import { motion } from 'framer-motion';
import { Award, Cpu, Globe, ShieldCheck, Sparkles, Terminal } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'Prompt-to-Product AI Labs',
    desc: 'Master rapid AI dashboard synthesis with live datasets and real-time jury evaluation in ZERO SHOT.'
  },
  {
    icon: Globe,
    title: 'Synchronized Team Sprints',
    desc: 'Decode real client briefs in SPECTELEPATHY and ship full-stack web experiences under deadline pressure.'
  },
  {
    icon: Cpu,
    title: 'Algorithmic ML Engineering',
    desc: 'Architect, tune, and explain machine learning models from scratch in the AUTOOPS challenge.'
  },
  {
    icon: Award,
    title: '₹53,000+ Prizes & Honors',
    desc: 'Compete for cash awards, merit trophies, winner badges, and verified participation certificates.'
  },
  {
    icon: ShieldCheck,
    title: 'Instant Cyber Event Passes',
    desc: 'Authenticate once and receive an instant unique WS26 ticket code stored securely in our system.'
  },
  {
    icon: Terminal,
    title: 'Peer & Industry Mentorship',
    desc: 'Interact directly with senior CSE-B engineers, technical mentors, and alumni reviewers.'
  }
];

export default function HighlightsSection() {
  return (
    <section className="highlights-section" id="highlights">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="section-tag">Why Compete</div>
          <h2 className="section-heading" style={{ color: '#09090d' }}>
            Symposium <span className="accent-red">Highlights</span>
          </h2>
          <p className="section-subtext">
            Built for coders who thrive on creativity, speed, and technical precision.
          </p>
        </div>

        <div className="highlights-grid">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="highlight-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
              >
                <div className="highlight-icon">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
