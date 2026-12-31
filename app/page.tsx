"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Cpu, Orbit, Wrench, Code2, Layers3, Rocket, GraduationCap, Trophy,
  BriefcaseBusiness, Users, ExternalLink, ChevronRight
} from "lucide-react";

const PortfolioScene = dynamic(() => import("@/components/PortfolioScene"), { ssr: false });

const projects = [
  {
    number: "01", category: "SPACE · AI · GEOSPATIAL", title: "astrasAI",
    description: "An environmental intelligence platform using AI and multi-source satellite imagery to surface insights for disaster preparedness, urban planning and a changing planet.",
    stack: "TensorFlow · DeepLabV3+ · Google Earth Engine · GDAL · Mapbox · PostgreSQL",
    tone: "mint", url: "https://astrasai.netlify.app/", label: "Explore platform"
  },
  {
    number: "02", category: "MECHANICAL · RENEWABLE ENERGY", title: "Solar-assisted VAWT",
    description: "Designed and prototyped a vertical-axis roadside wind turbine that harvests vehicle-induced airflow, with ESP32-based P&O MPPT control and a PWM-regulated buck converter.",
    stack: "ESP32 · Embedded C/C++ · ACS712 · MPPT · Power electronics",
    tone: "copper", label: "Hardware project"
  },
  {
    number: "03", category: "PRODUCT · FULL-STACK", title: "AmazeCC",
    description: "A unified student productivity platform bringing academic records, attendance, marks, timetables, CGPA prediction, campus utilities and offline-first access into one experience.",
    stack: "Next.js · React · TypeScript · PostgreSQL · PWA · Vercel",
    tone: "blue", url: "https://amazecc.com/", label: "Visit AmazeCC"
  },
  {
    number: "04", category: "ENGINEERING · MATERIALS AI", title: "CoatLab",
    description: "An AI-powered materials intelligence platform exploring coating processes and material properties, with prediction tools, microstructure image analysis and a 3D crystal visualisation.",
    stack: "Next.js · FastAPI · XGBoost · LangGraph · OpenCV · Gemini",
    tone: "violet", label: "Materials intelligence"
  },
  {
    number: "05", category: "THERMAL · SIMULATION", title: "ThermoSim 203",
    description: "An interactive thermodynamics simulator for Ideal Diesel and Rankine cycles, with live calculations, P–V and T–S diagrams, animated cycle visualisations and scenario comparisons.",
    stack: "React · TypeScript · Recharts · SVG · Framer Motion",
    tone: "copper", url: "https://thermo-sim-203.vercel.app/", label: "Open simulator"
  },
  {
    number: "06", category: "COMPUTER VISION · DEFENCE", title: "InfraVision AI",
    description: "An infrared intelligence workflow combining image enhancement, thermal colourisation, YOLO-based object detection and image-quality analytics for satellite imagery.",
    stack: "PyTorch · YOLO · OpenCV · FastAPI · PSNR · SSIM · LPIPS",
    tone: "mint", label: "AI vision platform"
  },
  {
    number: "07", category: "HEALTHCARE · AGENTIC AI", title: "Dharth HealthTwin",
    description: "An AI healthcare platform that transforms unstructured medical documents into structured, interoperable records using HL7 FHIR R4 and a multi-agent workflow.",
    stack: "Next.js · FastAPI · Azure AI · PostgreSQL · FHIR R4",
    tone: "blue", url: "https://healthtwin.app/", label: "Visit HealthTwin"
  },
  {
    number: "08", category: "WEB · ORGANISATION PLATFORM", title: "ASME VIT Chennai",
    description: "A full-stack student chapter platform for member authentication, event and workshop management, attendance, project showcases and administration.",
    stack: "Next.js · React Three Fiber · FastAPI · PostgreSQL · Firebase",
    tone: "violet", url: "https://asme-vit-chennai-student-chapter.vercel.app/", label: "Visit chapter site"
  }
];

const experiences = [
  { date: "MAY — JUN 2026", place: "Hindustan Aeronautics Limited", role: "Aerospace Division Intern · Bangalore", text: "Supported Semi-Cryo SITS assembly fastener standardisation, verified assembly data against engineering drawings, and worked with the Tool Planning & Tool Design team on Gaganyaan jigs and fixtures using SolidWorks and DraftSight." },
  { date: "JUN — JUL 2026", place: "Blue Dart Aviation", role: "Engineering Department · Chennai", text: "Worked with Boeing 757-200 Freighter technical services, including aircraft maintenance data, flight service records, schedule verification, technical documentation and maintenance scrutiny." },
  { date: "AUG — NOV 2025", place: "IIRS · ISRO", role: "Remote Sensing, GIS & GNSS", text: "Completed training in remote sensing, geospatial analysis and satellite data analysis. Certificate of Merit · Grade A+ · 96% attendance." },
  { date: "DEC 2025 — JAN 2026", place: "Bharat Space Education Research Centre", role: "Def-Space Winter Internship", text: "Completed the Def-Space Winter Internship Technical Training Programme." },
  { date: "JAN 2026", place: "Indian Space Academy", role: "Astronomy & Astrophysics", text: "Completed winter training focused on astronomy and astrophysics." }
];

const leadership = [
  ["ASME · VIT Chennai", "Events Lead"],
  ["SEDS Antariksh", "Events Lead"],
  ["IEEE Vehicular Technology Society", "Technical Team Member"],
  ["180 Degrees Consulting · VITC", "R&D and Technical Member"],
  ["Computer Society of India", "Technical Member · CSI ORIGIN’26 OC Technical Team Lead & Jury"],
  ["Team Blitz Racing", "Powertrain Member · GKDC 14 Finance Lead"]
];

const skills = [
  { icon: Wrench, title: "Mechanical & Design", items: "SolidWorks · Fusion 360 · MATLAB · LTSpice · Engineering drawings · Thermodynamics" },
  { icon: Code2, title: "Software Engineering", items: "Python · C/C++ · JavaScript · TypeScript · React · Next.js · Node.js · FastAPI" },
  { icon: Cpu, title: "AI & Data", items: "TensorFlow · PyTorch · XGBoost · OpenCV · Scikit-learn · LangChain · LangGraph" },
  { icon: Layers3, title: "Platforms & Infrastructure", items: "PostgreSQL · Docker · AWS · Azure · Vercel · Kubernetes · Git" }
];

const awards = [
  { year: "2026", title: "Special Mention", detail: "National Space Science Symposium · Presented research on cryogenic laser-based space debris mitigation and active removal." },
  { year: "2026", title: "1st Place · Best Poster Team", detail: "AI Powered Solution Expo, VNEST VIT Chennai · astrasAI." },
  { year: "2026", title: "3rd Place", detail: "SkillSphere · AI-powered portfolio and internship discovery platform." },
  { year: "2026", title: "Lightest Kart Vehicle Award", detail: "Coastt Kartmania · CV Kart category · Team Blitz Racing." },
  { year: "2024", title: "1st Place", detail: "Space Debris Mitigation and Active Removal · APJ Abdul Kalam Memorial." },
  { year: "2024", title: "2nd Place", detail: "Python Puzzle Hunt · CICADA’24." }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>;
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "#about"], ["Work", "#work"], ["Experience", "#experience"],
    ["Research", "#recognition"], ["Contact", "#contact"]
  ];

  return (
    <main>
      <div className="progress-track"><motion.div className="progress-bar" style={{ scaleX: scrollYProgress, transformOrigin: "0%" }} /></div>
      <PortfolioScene progress={scrollYProgress} />
      <div className="scene-vignette" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">K<span>.</span></span><span>KEERTHANA N T<small>ENGINEERING · TECHNOLOGY</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-resume" href="/resume">Download resume <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <span className="status-dot" /> MECHANICAL ENGINEERING · VIT CHENNAI
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.28 }}>
            I build at the<br /><em>intersection</em> of<br />engineering & intelligence.
          </motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            Exploring machines, space systems and intelligent software — turning curiosity into things that work.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
            <a className="button button-primary" href="#work">Explore my work <ArrowDown size={16} /></a>
            <a className="text-link" href="https://www.linkedin.com/in/n-tkeerrthana30a819316/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
          </motion.div>
        </div>
        <div className="hero-visual-note"><span>01 / 05</span><i /> SCROLL TO EXPLORE</div>
        <div className="hero-side-note">DESIGN · BUILD · ITERATE</div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-strip" id="about">
        <div className="intro-meta"><SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel><span className="meta-index">CHENNAI, INDIA · 2026</span></div>
        <div className="intro-grid">
          <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>Curiosity is my<br /><em>starting point.</em></motion.h2>
          <motion.div className="intro-body" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <p>I’m Keerthana, a Mechanical Engineering undergraduate at VIT Chennai. I’m drawn to problems that sit between physical systems and computation — from propulsion, thermal systems and aerospace manufacturing to AI, computer vision and full-stack products.</p>
            <p>My work moves between the workshop, the research paper and the code editor. I enjoy learning across disciplines, building practical systems and bringing teams together to make ideas real.</p>
            <div className="intro-facts">
              <div><strong>VIT</strong><span>Chennai · B.Tech Mechanical</span></div>
              <div><strong>ISRO</strong><span>Space science & remote sensing</span></div>
              <div><strong>Build</strong><span>Hardware + software + AI</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div><SectionLabel number="02">SELECTED WORK</SectionLabel><h2>Ideas, engineered<br /><em>into reality.</em></h2></div>
          <p>A selection of projects across mechanical systems, aerospace, AI and software. Each one taught me a different way to approach a problem.</p>
        </div>
        <div className="project-list">
          {projects.map((project, i) => (
            <motion.article className={`project-row ${project.tone}`} key={project.number} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }}>
              <div className="project-number">{project.number}<span> / 08</span></div>
              <div className="project-art"><img src={`/projects/${project.number}.svg`} alt={`${project.title} engineering illustration`} loading="lazy" /></div>
              <div className="project-main">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack}</div>
              </div>
              <div className="project-action">
                {project.url ? <a href={project.url} target="_blank" rel="noreferrer" aria-label={project.label}><ArrowUpRight /></a> : <span className="project-symbol"><Orbit /></span>}
                <small>{project.label}</small>
              </div>
              <div className="project-watermark">{String(i + 1).padStart(2, "0")}</div>
            </motion.article>
          ))}
        </div>
        <div className="work-footnote"><span>MORE EXPERIMENTS, ITERATIONS & BUILDS</span><a href="https://github.com/Keerrthanahey" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <div><SectionLabel number="03">WHERE I’VE LEARNED</SectionLabel><h2>Learning by<br /><em>doing.</em></h2></div>
          <p>From aerospace manufacturing and aircraft technical services to satellite data and space-focused training.</p>
        </div>
        <div className="timeline">
          {experiences.map((item, i) => (
            <motion.div className="timeline-item" key={item.place} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content"><span className="timeline-index">0{i + 1}</span><h3>{item.place}</h3><h4>{item.role}</h4><p>{item.text}</p></div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="recognition-section" id="recognition">
        <div className="section-heading">
          <div><SectionLabel number="04">RESEARCH & RECOGNITION</SectionLabel><h2>Milestones that<br /><em>move me forward.</em></h2></div>
          <p>Research presentations, competitions and recognition that reflect a continuing interest in space, engineering and technology.</p>
        </div>
        <div className="recognition-grid">
          {awards.map((award, i) => (
            <motion.div className="award-card" key={award.title + award.year} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <span className="award-year">{award.year} <Trophy size={15} /></span>
              <h3>{award.title}</h3><p>{award.detail}</p>
              <span className="award-count">0{i + 1}</span>
            </motion.div>
          ))}
        </div>
        <div className="research-feature">
          <div className="research-kicker"><Orbit size={16} /> RESEARCH PRESENTATION · NSSS 2026</div>
          <h3>Cryogenic Laser Based<br /><em>Space Debris Mitigation</em><br />and Active Removal</h3>
          <p>Presented research at the National Space Science Symposium 2026, organised by ISRO and NESAC in Umiam, Meghalaya. Received Special Mention.</p>
          <span className="research-date">23 — 27 FEBRUARY 2026</span>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <div><SectionLabel number="05">MY TOOLKIT</SectionLabel><h2>Different tools.<br /><em>One mindset.</em></h2></div>
          <p>I like combining engineering fundamentals with modern software and data tools to solve problems from more than one angle.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return <motion.div className="skill-card" key={skill.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <div className="skill-icon"><Icon size={20} /></div><span>0{i + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p>
            </motion.div>;
          })}
        </div>
      </section>

      <section className="leadership-section" id="leadership">
        <div className="section-heading">
          <div><SectionLabel number="06">BEYOND THE BUILD</SectionLabel><h2>Teams, events<br /><em>& initiative.</em></h2></div>
          <p>Learning to lead, collaborate and create spaces where other people can build too.</p>
        </div>
        <div className="leadership-list">
          {leadership.map(([name, role], i) => <div className="leadership-row" key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{role}</p><ChevronRight size={18} /></div>)}
        </div>
      </section>

      <section className="education-section">
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={25} /></div>
          <div><SectionLabel number="07">EDUCATION</SectionLabel><h2>Vellore Institute of Technology</h2><p>B.Tech · Mechanical Engineering · Chennai</p><span>2025 — PRESENT</span></div>
          <div className="education-side"><strong>100%</strong><small>Merit scholarship<br />2025–26 & 2026–27</small></div>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <SectionLabel number="08">HAVE A GOOD PROBLEM?</SectionLabel>
        <h2>Let’s make<br /><em>something matter.</em></h2>
        <p>Open to research conversations, engineering projects, collaborations and opportunities to learn.</p>
        <a className="contact-email" href="/resume">Download my resume <ArrowDown /> </a>
        <a className="contact-email" href="mailto:ntkeerrthana148b@gmail.com">ntkeerrthana148b@gmail.com <ArrowUpRight /></a>
        <div className="contact-bottom">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">K<span>.</span></span><span>KEERTHANA N T<small>ENGINEERING · TECHNOLOGY</small></span></a>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/n-tkeerrthana30a819316/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://github.com/Keerrthanahey" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="mailto:ntkeerrthana148b@gmail.com"><Mail size={17} /> Email</a>
          </div>
          <span className="copyright">© 2026 · BUILT WITH CURIOSITY</span>
        </div>
      </footer>
    </main>
  );
}