import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-tag">About The Symposium</div>
            <h2 className="section-heading">
              Inside <span className="accent-red">WebSling 2026</span>
            </h2>
            <p>
              Engineered by the Department of Computer Science &amp; Engineering (CSE-B), WebSling
              2026 is an annual high-intensity technical symposium uniting AI prompt architects,
              full-stack web squads, and machine learning builders under one interconnected cyber
              arena.
            </p>
            <p>
              Inspired by precision, speed, and interconnected engineering webs, every challenge
              tests real-world execution under pressure—transforming raw concepts into deployed
              dashboards, live web products, and automated ML pipelines.
            </p>

            <div className="about-pillars">
              <div className="about-pillar">
                <div className="about-pillar-val">
                  03<span>+</span>
                </div>
                <div className="about-pillar-label">Flagship Arenas</div>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-val">
                  ₹53<span>K</span>
                </div>
                <div className="about-pillar-label">Total Prize Pool</div>
              </div>
              <div className="about-pillar">
                <div className="about-pillar-val">
                  100<span>%</span>
                </div>
                <div className="about-pillar-label">Hands-On Coding</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-visual-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-terminal-head">
              <span className="term-dot term-dot--red" />
              <span className="term-dot term-dot--white" />
              <span className="term-dot term-dot--dark" />
              <span className="term-title">websling-2026.manifest.json</span>
            </div>

            <div className="about-code-lines">
              <div><span className="code-dim">&#123;</span></div>
              <div>&nbsp;&nbsp;<span className="code-key">&quot;organizer&quot;</span>: <span className="code-str">&quot;CSE-B Technical Wing&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="code-key">&quot;edition&quot;</span>: <span className="code-str">&quot;WebSling 2026&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="code-key">&quot;motto&quot;</span>: <span className="code-str">&quot;Code • Create • Compete&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="code-key">&quot;tracks&quot;</span>: [</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-str">&quot;ZERO SHOT (AI &amp; Prompting)&quot;</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-str">&quot;SPECTELEPATHY (Team Web Dev)&quot;</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-str">&quot;AUTOOPS (ML &amp; Algorithms)&quot;</span></div>
              <div>&nbsp;&nbsp;],</div>
              <div>&nbsp;&nbsp;<span className="code-key">&quot;status&quot;</span>: <span className="code-str">&quot;REGISTRATIONS_OPEN&quot;</span></div>
              <div><span className="code-dim">&#125;</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
