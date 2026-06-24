import { useState, useEffect } from "react";

const NAV_LINKS = ["About", "Experience", "Education", "Projects", "Certifications", "Contact"];

const SKILLS = {
  "Languages & Frameworks": ["Java", "Python", "C++", "ASP.NET", "React JS", "CSS"],
  "Backend & Cloud": ["Spring Boot", "Spring Cloud", "Java Microservices", "EJB"],
  "Mobile": ["Android Studio"],
  "Databases": ["PostgreSQL", "MySQL", "Oracle SQL"],
  "Tools & Practices": ["Git", "Jira", "Agile", "REST APIs"],
  "Infrastructure": ["Computer Networking", "System Administration"],
};

const EXPERIENCE = [
  {
    title: "Software Developer",
    company: "Information Network Security Administration",
    location: "Addis Ababa, Ethiopia",
    period: "May 2019 – Present",
    highlights: [
      "Introduced software development coding standards and agile methodologies to elevate team output quality.",
      "Designed and built map visualization prototypes using C++, Python, and PostgreSQL.",
      "Developed location-based applications using Entity Framework / ADO .NET.",
      "Built enterprise-level web applications in Java EJB with PrimeFaces UI.",
      "Wrote SQL queries for CRUD operations across PostgreSQL, MySQL, and Oracle.",
    ],
  },
  {
    title: "System Administrator",
    company: "Ministry of Justice",
    location: "Addis Ababa, Ethiopia",
    period: "Prior to 2019",
    highlights: [
      "Monitored and maintained software and hardware infrastructure.",
      "Configured authentication and authorization via directory services.",
      "Maintained network and system security protocols.",
    ],
  },
  {
    title: "Information Technology Officer",
    company: "Institute of Biodiversity Conservation",
    location: "Addis Ababa, Ethiopia",
    period: "Prior to Ministry of Justice",
    highlights: [
      "Provided technical support for computer systems across the organization.",
      "Installed and configured hardware, software, and networks.",
      "Participated in developing intranet websites.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "Master of Science — Computer Science (Software Engineering)",
    institution: "Addis Ababa University",
    year: "2021",
    detail: "Thesis: Patient Assistant Mobile Application using LBS",
  },
  {
    degree: "Bachelor of Arts — Accounting & Finance",
    institution: "Addis Ababa University",
    year: "2017",
    detail: "College of Business and Economics",
  },
  {
    degree: "Bachelor of Science — Computer Science (Software Engineering)",
    institution: "Microlink Information Technology College",
    year: "2006",
    detail: "Microsoft Certified Partner institution",
  },
];

const PROJECTS = [
  {
    name: "Patient Assistant Mobile App",
    stack: "Android Studio · Java · Oracle SQL",
    desc: "Location-based mobile application that helps patients navigate healthcare services using LBS.",
  },
  {
    name: "Patient Assistant Web App",
    stack: "Java EJB · PrimeFaces · Oracle SQL",
    desc: "Enterprise-grade web portal mirroring the mobile app's functionality with a full PrimeFaces UI.",
  },
  {
    name: "Map Visualization Prototype",
    stack: "C++ · Python · PostgreSQL",
    desc: "Prototype exploring geospatial data rendering and map-based interfaces.",
  },
  {
    name: "Java Spring Boot API",
    stack: "Spring Boot · Spring Cloud · REST",
    desc: "CRUD API prototype demonstrating scalable microservice architecture using Google Cloud patterns.",
  },
];

const CERTS = [
  { name: "Android Developer Fundamentals", issuer: "Udacity (Accenture)", year: "2024" },
  { name: "Building Scalable Java Microservices with Spring Boot & Spring Cloud", issuer: "Google Cloud / Coursera", year: "" },
  { name: "React JS Tutorial", issuer: "Great Learning Academy", year: "2022" },
  { name: "Java Programming", issuer: "Great Learning Academy", year: "2021" },
  { name: "Front End Development – CSS", issuer: "Great Learning Academy", year: "2021" },
  { name: "CompTIA A+", issuer: "New Horizons Learning Center", year: "2013" },
  { name: "Basic Networking", issuer: "ITSC / Cisco Partner", year: "" },
  { name: "Designing Basic Enterprise Networks", issuer: "ITSC / Cisco Partner", year: "" },
  { name: "Implementing Advanced Multilayer Switching", issuer: "ITSC / Cisco Partner", year: "" },
  { name: "Implementing Advanced Interior Gateway Routing Protocols", issuer: "ITSC / Cisco Partner", year: "" },
];

// ─── Design tokens ────────────────────────────────────────────────────────────
// Palette: deep indigo night + warm amber accent + soft chalk surface
// Signature: the "terminal cursor" blink on the hero name — a nod to her roots in software
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --night: #0d0f1a;
    --deep: #161929;
    --surface: #1e2235;
    --border: #2a2f4a;
    --amber: #f5a623;
    --amber-dim: rgba(245,166,35,0.12);
    --teal: #4ecdc4;
    --chalk: #e8e9f0;
    --muted: #7b80a0;
    --font-display: 'Space Mono', monospace;
    --font-body: 'Space Grotesk', sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--night);
    color: var(--chalk);
    font-family: var(--font-body);
    line-height: 1.6;
    font-size: 16px;
  }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(13,15,26,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 clamp(1.5rem, 5vw, 4rem);
    height: 60px;
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 0.85rem;
    color: var(--amber);
    letter-spacing: 0.08em;
  }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a {
    font-size: 0.8rem; font-weight: 500; letter-spacing: 0.06em;
    color: var(--muted); text-decoration: none; text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover, .nav-links a.active { color: var(--chalk); }

  /* HERO */
  #about {
    min-height: 100vh;
    display: flex; align-items: center;
    padding: clamp(6rem, 12vw, 10rem) clamp(1.5rem, 8vw, 8rem) 4rem;
    position: relative;
    overflow: hidden;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    align-items: center;
  }
  .hero-eyebrow {
    font-family: var(--font-display);
    font-size: 0.75rem; letter-spacing: 0.14em; color: var(--amber);
    text-transform: uppercase; margin-bottom: 1rem;
  }
  .hero-name {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 700; line-height: 1.15;
    color: var(--chalk);
    margin-bottom: 0.5rem;
  }
  .cursor {
    display: inline-block;
    width: 3px; height: 1em;
    background: var(--amber);
    margin-left: 4px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  .hero-title {
    font-size: 1.1rem; color: var(--teal); font-weight: 500;
    margin-bottom: 1.5rem; font-family: var(--font-display); font-size: 0.9rem;
    letter-spacing: 0.05em;
  }
  .hero-bio {
    color: var(--muted); line-height: 1.8; max-width: 480px;
    margin-bottom: 2rem; font-size: 0.97rem;
  }
  .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary {
    background: var(--amber); color: var(--night);
    padding: 0.65rem 1.6rem; border-radius: 4px;
    font-weight: 700; font-size: 0.85rem; letter-spacing: 0.06em;
    text-decoration: none; text-transform: uppercase; transition: opacity 0.2s;
    display: inline-block;
  }
  .btn-primary:hover { opacity: 0.85; }
  .btn-ghost {
    border: 1px solid var(--border); color: var(--chalk);
    padding: 0.65rem 1.6rem; border-radius: 4px;
    font-weight: 500; font-size: 0.85rem; letter-spacing: 0.06em;
    text-decoration: none; text-transform: uppercase; transition: border-color 0.2s;
    display: inline-block;
  }
  .btn-ghost:hover { border-color: var(--amber); }

  .hero-stats {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px; padding: 1.5rem;
    position: relative; overflow: hidden;
  }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0;
    height: 2px; background: var(--amber);
  }
  .stat-num {
    font-family: var(--font-display);
    font-size: 2rem; font-weight: 700; color: var(--amber);
    line-height: 1;
  }
  .stat-label { font-size: 0.8rem; color: var(--muted); margin-top: 0.4rem; }

  /* SECTIONS */
  section { padding: 6rem clamp(1.5rem, 8vw, 8rem); }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .section-header { margin-bottom: 3rem; }
  .section-tag {
    font-family: var(--font-display);
    font-size: 0.7rem; letter-spacing: 0.16em; color: var(--amber);
    text-transform: uppercase; margin-bottom: 0.5rem; display: block;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3vw, 2rem);
    font-weight: 700; color: var(--chalk);
  }

  /* SKILLS */
  #skills { background: var(--deep); }
  .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
  .skill-group { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1.5rem; }
  .skill-group-name {
    font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.1em;
    color: var(--teal); text-transform: uppercase; margin-bottom: 1rem;
  }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tag {
    background: var(--amber-dim); border: 1px solid rgba(245,166,35,0.25);
    color: var(--chalk); font-size: 0.78rem; padding: 0.3rem 0.7rem;
    border-radius: 3px; font-weight: 500;
  }

  /* EXPERIENCE */
  .timeline { position: relative; padding-left: 2rem; }
  .timeline::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 1px; background: var(--border);
  }
  .timeline-item { position: relative; margin-bottom: 3rem; }
  .timeline-dot {
    position: absolute; left: -2.4rem; top: 0.25rem;
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--amber); box-shadow: 0 0 0 4px var(--amber-dim);
  }
  .exp-header { margin-bottom: 0.75rem; }
  .exp-title { font-size: 1.05rem; font-weight: 600; color: var(--chalk); }
  .exp-company { color: var(--teal); font-size: 0.9rem; font-weight: 500; }
  .exp-meta {
    font-family: var(--font-display); font-size: 0.72rem; color: var(--muted);
    letter-spacing: 0.06em; margin-top: 0.25rem;
  }
  .exp-list { list-style: none; }
  .exp-list li { color: var(--muted); font-size: 0.92rem; padding: 0.3rem 0; display: flex; gap: 0.6rem; }
  .exp-list li::before { content: '▸'; color: var(--amber); flex-shrink: 0; }

  /* EDUCATION */
  #education { background: var(--deep); }
  .edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
  .edu-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 2rem; position: relative; overflow: hidden;
  }
  .edu-year {
    font-family: var(--font-display); font-size: 0.7rem; color: var(--amber);
    letter-spacing: 0.12em; margin-bottom: 0.75rem; text-transform: uppercase;
  }
  .edu-degree { font-size: 1rem; font-weight: 600; color: var(--chalk); margin-bottom: 0.4rem; line-height: 1.4; }
  .edu-institution { color: var(--teal); font-size: 0.88rem; font-weight: 500; margin-bottom: 0.3rem; }
  .edu-detail { color: var(--muted); font-size: 0.82rem; }

  /* PROJECTS */
  .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; }
  .project-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 1.75rem;
    transition: border-color 0.25s, transform 0.25s;
    cursor: default;
  }
  .project-card:hover { border-color: var(--amber); transform: translateY(-3px); }
  .project-icon { font-size: 1.5rem; margin-bottom: 0.75rem; }
  .project-name { font-size: 1rem; font-weight: 600; color: var(--chalk); margin-bottom: 0.5rem; }
  .project-stack {
    font-family: var(--font-display); font-size: 0.68rem; color: var(--amber);
    letter-spacing: 0.08em; margin-bottom: 0.75rem; text-transform: uppercase;
  }
  .project-desc { color: var(--muted); font-size: 0.88rem; line-height: 1.65; }

  /* CERTIFICATIONS */
  #certifications { background: var(--deep); }
  .certs-list { display: flex; flex-direction: column; gap: 0.75rem; }
  .cert-item {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 6px; padding: 1rem 1.25rem;
    display: flex; justify-content: space-between; align-items: center; gap: 1rem;
    flex-wrap: wrap;
  }
  .cert-name { font-size: 0.92rem; font-weight: 500; color: var(--chalk); }
  .cert-issuer { color: var(--muted); font-size: 0.8rem; margin-top: 0.15rem; }
  .cert-year {
    font-family: var(--font-display); font-size: 0.72rem; color: var(--amber);
    letter-spacing: 0.08em; white-space: nowrap;
  }

  /* CONTACT */
  .contact-box {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 3rem; text-align: center; max-width: 640px; margin: 0 auto;
  }
  .contact-heading {
    font-family: var(--font-display); font-size: 1.5rem; color: var(--chalk);
    margin-bottom: 1rem;
  }
  .contact-sub { color: var(--muted); margin-bottom: 2rem; }
  .contact-links { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  .contact-link {
    display: flex; align-items: center; gap: 0.5rem;
    background: var(--deep); border: 1px solid var(--border);
    color: var(--chalk); padding: 0.65rem 1.25rem; border-radius: 6px;
    text-decoration: none; font-size: 0.88rem; font-weight: 500;
    transition: border-color 0.2s, color 0.2s;
  }
  .contact-link:hover { border-color: var(--amber); color: var(--amber); }

  /* FOOTER */
  footer {
    text-align: center; padding: 2rem;
    border-top: 1px solid var(--border);
    color: var(--muted); font-size: 0.8rem;
    font-family: var(--font-display);
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .hero-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .hero-stats { grid-template-columns: 1fr 1fr; }
    .nav-links { display: none; }
  }

  /* SCROLL ANIMATIONS */
  .fade-in { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
`;

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    // Inject styles
    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);

    // Scroll spy
    const handleScroll = () => {
      const sections = NAV_LINKS.map((l) => l.toLowerCase());
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Fade-in observer
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.head.removeChild(styleEl);
    };
  }, []);

  return (
    <>
      {/* NAV */}
      <nav>
        <span className="nav-logo">WD.dev</span>
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={activeSection === link.toLowerCase() ? "active" : ""}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="about">
        <div className="hero-grid section-inner">
          <div>
            <p className="hero-eyebrow">// Software Developer · Addis Ababa, ET</p>
            <h1 className="hero-name">
              Woinshet<br />Dessalegn<span className="cursor" />
            </h1>
            <p className="hero-title">$ Application Software Developer @ INSA</p>
            <p className="hero-bio">
              Full-stack software developer with 6+ years building enterprise applications,
              mobile apps, and geospatial tools. MSc in Computer Science from Addis Ababa
              University. Equally at home in Java backends, Android frontends, and cloud-native
              microservices.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Get in touch</a>
              <a href="#experience" className="btn-ghost">View experience</a>
            </div>
          </div>

          <div className="hero-stats">
            {[
              { num: "6+", label: "Years of experience" },
              { num: "3", label: "Degrees & qualifications" },
              { num: "10+", label: "Certifications earned" },
              { num: "4", label: "Notable projects" },
            ].map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-inner">
          <div className="section-header fade-in">
            <span className="section-tag">// 01 — Skills</span>
            <h2 className="section-title">Technical toolkit</h2>
          </div>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div className="skill-group fade-in" key={group}>
                <p className="skill-group-name">{group}</p>
                <div className="skill-tags">
                  {items.map((s) => <span className="tag" key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-inner">
          <div className="section-header fade-in">
            <span className="section-tag">// 02 — Experience</span>
            <h2 className="section-title">Work history</h2>
          </div>
          <div className="timeline">
            {EXPERIENCE.map((job) => (
              <div className="timeline-item fade-in" key={job.company}>
                <div className="timeline-dot" />
                <div className="exp-header">
                  <div className="exp-title">{job.title}</div>
                  <div className="exp-company">{job.company}</div>
                  <div className="exp-meta">{job.period} · {job.location}</div>
                </div>
                <ul className="exp-list">
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="section-inner">
          <div className="section-header fade-in">
            <span className="section-tag">// 03 — Education</span>
            <h2 className="section-title">Academic background</h2>
          </div>
          <div className="edu-grid">
            {EDUCATION.map((e) => (
              <div className="edu-card fade-in" key={e.degree}>
                <div className="edu-year">{e.year}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-institution">{e.institution}</div>
                <div className="edu-detail">{e.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-inner">
          <div className="section-header fade-in">
            <span className="section-tag">// 04 — Projects</span>
            <h2 className="section-title">What I've built</h2>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div className="project-card fade-in" key={p.name}>
                <div className="project-icon">
                  {["📍", "🌐", "🗺️", "⚙️"][i]}
                </div>
                <div className="project-name">{p.name}</div>
                <div className="project-stack">{p.stack}</div>
                <p className="project-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications">
        <div className="section-inner">
          <div className="section-header fade-in">
            <span className="section-tag">// 05 — Certifications</span>
            <h2 className="section-title">Credentials</h2>
          </div>
          <div className="certs-list">
            {CERTS.map((c) => (
              <div className="cert-item fade-in" key={c.name}>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                </div>
                {c.year && <div className="cert-year">{c.year}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section-inner">
          <div className="contact-box fade-in">
            <h2 className="contact-heading">Let's connect</h2>
            <p className="contact-sub">
              Open to new opportunities, collaborations, or just a conversation about software.
            </p>
            <div className="contact-links">
              <a href="mailto:woinshet2005@gmail.com" className="contact-link">
                ✉️ woinshet2005@gmail.com
              </a>
              <a href="tel:+251911057807" className="contact-link">
                📞 +251 911 057 807
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Woinshet Dessalegn Alemu · Built with React</p>
      </footer>
    </>
  );
}
