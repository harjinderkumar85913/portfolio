'use client';

import Script from 'next/script';


/**
 * Portfolio — Harjinder Kumar
 * Content sourced from harjinder.online and github.com/harjinderkumar85913.
 *
 * Usage (App Router):
 *   import Portfolio from '@/components/Portfolio';
 *   export default function Page() { return <Portfolio />; }
 *
 * Requires:
 *   - styles/portfolio.css        (imported above)
 *   - public/js/portfolio-animations.js  (loaded below via next/script)
 *   - Google Fonts: Space Grotesk, Inter, JetBrains Mono (loaded below)
 */

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const TYPED_PHRASES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'Next.js & React Builder',
  'REST API & Auth Specialist',
];

const FRONTEND_SKILLS = [
  { name: 'HTML / CSS', value: 95 },
  { name: 'JavaScript (ES6+)', value: 90 },
  { name: 'React.js', value: 85 },
  { name: 'Next.js', value: 80 },
  { name: 'Bootstrap', value: 90 },
];

const BACKEND_SKILLS = [
  { name: 'Node.js / Express.js', value: 85 },
  { name: 'PHP', value: 80 },
  { name: 'MongoDB', value: 85 },
  { name: 'MySQL', value: 80 },
  { name: 'REST APIs & Authentication', value: 85 },
];

const EXPERIENCE = [
  {
    title: 'MERN Stack Developer (Intern)',
    meta: 'O7 Services, Hoshiarpur — 6-Month Paid Internship',
    points: [
      'Developed real-time MERN stack projects and responsive web applications.',
      'Implemented REST APIs, authentication, and secure backend logic.',
      'Completed certified MERN Stack training under O7 Services Institute.',
    ],
  },
  {
    title: 'MERN Stack Developer',
    meta: '1 Year Experience',
    points: [
      'Developed full stack web apps using MongoDB, Express.js, React, and Node.js.',
      'Integrated Razorpay payments for multiple live projects.',
      'Created scalable, modular architectures with a strong focus on UI/UX.',
    ],
  },
  {
    title: 'Bachelor of Computer Application (BCA)',
    meta: 'Government College Hoshiarpur — Aug 2021 to May 2024 · 78%',
    points: ['Core coursework in programming, databases, and web technologies.'],
  },
];

/**
 * Repository links — pulled directly from github.com/harjinderkumar85913.
 * GitHub's profile page only renders 6 "Popular repositories" server-side
 * (the account lists 23 total); these are the ones publicly visible without
 * a signed-in session. Update this array if you want to pull in the rest
 * from the Repositories tab or the GitHub API with a token.
 */
const REPOSITORIES = [
  {
    name: 'Note-Sharing',
    description:
      'A web-based platform that lets students and educators share, organize, and access academic notes online, with uploads categorized by subject.',
    url: 'https://github.com/harjinderkumar85913/Note-Sharing',
    language: 'CSS',
    color: '#563d7c',
  },
  {
    name: 'Fund-Raiser',
    description:
      'A web platform for creating and managing fundraising campaigns — set goals, track donations, and share campaigns to attract support.',
    url: 'https://github.com/harjinderkumar85913/Fund-Raiser',
    language: 'JavaScript',
    color: '#f1e05a',
  },
  {
    name: 'note-sharing-backend',
    description: 'Backend service powering the Note-Sharing platform — APIs, auth, and data handling.',
    url: 'https://github.com/harjinderkumar85913/note-sharing-backend',
    language: 'JavaScript',
    color: '#f1e05a',
  },
  {
    name: 'note-sharing-frontend',
    description: 'Frontend client for the Note-Sharing platform.',
    url: 'https://github.com/harjinderkumar85913/note-sharing-frontend',
    language: 'CSS',
    color: '#563d7c',
  },
  {
    name: 'Fund-raiser-backend',
    description: 'Backend service powering the Fund-Raiser platform — campaign, donation, and auth logic.',
    url: 'https://github.com/harjinderkumar85913/Fund-raiser-backend',
    language: 'JavaScript',
    color: '#f1e05a',
  },
  {
    name: 'no',
    description: 'Public repository on the account (no description provided by the author yet).',
    url: 'https://github.com/harjinderkumar85913/no',
    language: null,
    color: '#6b7280',
  },
];

function GithubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38
        0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
        -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07
        -1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82
        a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82
        2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2
        0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg className="hk-repo-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function Portfolio() {
  return (
    <div className="hk-root">
      {/* External CSS is imported at top of file; external JS below */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      />

      <div className="hk-cursor-glow" />

      {/* ---------- Nav ---------- */}
      <nav className="hk-nav">
        <div className="hk-nav-inner">
          <a href="#home" className="hk-logo">
            harjinder<span>.dev</span>
          </a>
          <button className="hk-nav-toggle" aria-label="Toggle menu">☰</button>
          <div className="hk-nav-links">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ---------- Hero ---------- */}
      <header className="hk-hero" id="home">
        <div className="hk-blob hk-blob--1" />
        <div className="hk-blob hk-blob--2" />
        <div className="hk-container hk-hero-grid">
          <div>
            <div className="hk-eyebrow">
              <span className="hk-dot" />
              Available for freelance &amp; full-time roles · Hoshiarpur, India
            </div>
            <h1>
              Hi, I&apos;m <span className="hk-gradient-text">Harjinder Kumar</span>
            </h1>
            <div className="hk-typed-line">
              <span id="hk-typed" data-phrases={JSON.stringify(TYPED_PHRASES)}>
                Full Stack Developer
              </span>
            </div>
            <p className="hk-lede">
              I build scalable, high-performance web applications with React.js, Next.js, Node.js,
              and MongoDB — focused on clean UI, solid REST APIs, and SEO-friendly performance.
            </p>
            <div className="hk-btn-row">
              <a className="hk-btn hk-btn--primary" href="#projects">
                View Projects
              </a>
              <a
                className="hk-btn hk-btn--ghost"
                href="https://github.com/harjinderkumar85913"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubMark /> GitHub
              </a>
              <a className="hk-btn hk-btn--ghost" href="#contact">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hk-terminal">
            <div className="hk-terminal-bar">
              <span /><span /><span />
              <div className="hk-terminal-title">harjinder.json</div>
            </div>
            <div className="hk-terminal-body">
              <pre>{`{
  `}<span className="hk-key">"name"</span>{`: `}<span className="hk-str">"Harjinder Kumar"</span>{`,
  `}<span className="hk-key">"role"</span>{`: `}<span className="hk-str">"Full Stack Developer"</span>{`,
  `}<span className="hk-key">"stack"</span>{`: [`}<span className="hk-str">"MongoDB"</span>{`, `}<span className="hk-str">"Express"</span>{`, `}<span className="hk-str">"React"</span>{`, `}<span className="hk-str">"Node"</span>{`, `}<span className="hk-str">"Next.js"</span>{`],
  `}<span className="hk-key">"location"</span>{`: `}<span className="hk-str">"Hoshiarpur, Punjab, India"</span>{`,
  `}<span className="hk-key">"experience"</span>{`: `}<span className="hk-str">"1+ years"</span>{`,
  `}<span className="hk-comment">// internship @ O7 Services</span>{`
  `}<span className="hk-key">"openTo"</span>{`: `}<span className="hk-str">"freelance & full-time"</span>{`
}`}</pre>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- About ---------- */}
      <section className="hk-section" id="about">
        <div className="hk-container">
          <div className="hk-section-head reveal">
            <div className="hk-section-tag">01 · About</div>
            <h2>Turning ideas into scalable web solutions</h2>
            <p>
              A passionate Full Stack Developer from Hoshiarpur, Punjab, with hands-on experience
              in the MERN Stack, Next.js, and PHP.
            </p>
          </div>

          <div className="hk-about-grid">
            <div className="reveal">
              <p>
                I&apos;m <strong>Harjinder Kumar</strong>, building{' '}
                <strong>scalable, high-performance, and SEO-optimized</strong> web applications
                that deliver modern, engaging digital experiences.
              </p>
              <p>
                Through my internship at <strong>O7 Services</strong>, I gained real-world
                experience developing REST APIs, authentication systems, Razorpay payment
                integration, and cloud-based architecture. I&apos;m driven by innovation,
                continuous learning, and delivering reliable software for clients and businesses.
              </p>
              <div className="hk-stat-grid">
                <div className="hk-stat">
                  <b>10+</b>
                  <span>Projects Completed</span>
                </div>
                <div className="hk-stat">
                  <b>1+</b>
                  <span>Years of Experience</span>
                </div>
                <div className="hk-stat">
                  <b>100%</b>
                  <span>Commitment to Learning</span>
                </div>
              </div>
            </div>

            <div className="hk-info-card reveal">
              <div className="hk-info-row"><span>Specialization</span><span>Full Stack Web Dev (MERN, Next.js, PHP)</span></div>
              <div className="hk-info-row"><span>Experience Level</span><span>Intermediate Developer</span></div>
              <div className="hk-info-row"><span>Education</span><span>BCA, Govt. College Hoshiarpur</span></div>
              <div className="hk-info-row"><span>Certifications</span><span>MERN Stack (O7 Services), Interview Skills (TCS iON)</span></div>
              <div className="hk-info-row"><span>Location</span><span>Hoshiarpur, Punjab, India</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="hk-section" id="skills">
        <div className="hk-container">
          <div className="hk-section-head reveal">
            <div className="hk-section-tag">02 · Skills</div>
            <h2>Tools I build with</h2>
            <p>Responsive web applications, REST APIs, and payment integrations with modern technologies.</p>
          </div>

          <div className="hk-skills-grid">
            <div className="hk-skills-col reveal">
              <h3>Front-end Development</h3>
              {FRONTEND_SKILLS.map((skill) => (
                <div className="hk-skill" key={skill.name}>
                  <div className="hk-skill-label">
                    <span>{skill.name}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <div className="hk-skill-track">
                    <div className="hk-skill-fill" data-value={skill.value} />
                  </div>
                </div>
              ))}
            </div>

            <div className="hk-skills-col reveal">
              <h3>Back-end Development</h3>
              {BACKEND_SKILLS.map((skill) => (
                <div className="hk-skill" key={skill.name}>
                  <div className="hk-skill-label">
                    <span>{skill.name}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <div className="hk-skill-track">
                    <div className="hk-skill-fill" data-value={skill.value} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Experience / Education ---------- */}
      <section className="hk-section" id="experience">
        <div className="hk-container">
          <div className="hk-section-head reveal">
            <div className="hk-section-tag">03 · Experience</div>
            <h2>Where I&apos;ve worked &amp; studied</h2>
          </div>

          <div className="hk-timeline reveal">
            {EXPERIENCE.map((item) => (
              <div className="hk-timeline-item" key={item.title}>
                <h4>{item.title}</h4>
                <div className="hk-meta">{item.meta}</div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Projects (GitHub repositories) ---------- */}
      <section className="hk-section" id="projects">
        <div className="hk-container">
          <div className="hk-section-head reveal">
            <div className="hk-section-tag">04 · Projects</div>
            <h2>Repositories on GitHub</h2>
            <p>
              Pulled from{' '}
              <a
                href="https://github.com/harjinderkumar85913"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cyan)' }}
              >
                github.com/harjinderkumar85913
              </a>
              .
            </p>
          </div>

          <div className="hk-repo-grid reveal">
            {REPOSITORIES.map((repo) => (
              <a
                className="hk-repo-card"
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                key={repo.name}
              >
                <div className="hk-repo-top">
                  <span className="hk-repo-name">
                    <GithubMark /> {repo.name}
                  </span>
                  <ArrowUpRight />
                </div>
                <p className="hk-repo-desc">{repo.description}</p>
                <div className="hk-repo-foot">
                  {repo.language && (
                    <>
                      <span className="hk-lang-dot" style={{ background: repo.color }} />
                      {repo.language}
                    </>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="hk-section" id="contact">
        <div className="hk-container">
          <div className="hk-contact-card reveal">
            <div className="hk-contact-inner">
              <h2>Let&apos;s build something together</h2>
              <p>
                Whether you need a website, a web app, or a project consultation — feel free to
                reach out.
              </p>
              <div className="hk-contact-links">
                <a className="hk-btn hk-btn--primary" href="mailto:harjinderkumar85913@gmail.com">
                  Email Me
                </a>
                <a className="hk-btn hk-btn--ghost" href="tel:+918283964541">
                  +91 82839 64541
                </a>
                <a
                  className="hk-btn hk-btn--ghost"
                  href="https://github.com/harjinderkumar85913"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubMark /> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="hk-footer">
        <div className="hk-container">
          © {new Date().getFullYear()} <span>Harjinder Kumar</span> — Designed &amp; Developed in Hoshiarpur, Punjab.
        </div>
      </footer>

      {/* External JS — animations, typing effect, scroll reveal, skill bars */}
      
    </div>
  );
}