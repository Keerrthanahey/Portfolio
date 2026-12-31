"use client";

import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
  return (
    <main className="resume-shell">
      <div className="resume-actions">
        <Link href="/"><ArrowLeft size={16} /> Back to portfolio</Link>
        <button onClick={() => window.print()}><Download size={16} /> Save as PDF</button>
      </div>
      <article className="resume-paper">
        <header className="resume-head">
          <div>
            <p className="resume-kicker">ENGINEERING · AEROSPACE · INTELLIGENT SYSTEMS</p>
            <h1>Keerthana N T</h1>
            <p className="resume-summary">Mechanical Engineering undergraduate at VIT Chennai, interested in aerospace systems, mechanical design, thermal engineering and applied AI. I enjoy working across physical engineering and software to build practical, research-led solutions.</p>
          </div>
          <div className="resume-contact">
            <a href="mailto:ntkeerrthana148b@gmail.com">ntkeerrthana148b@gmail.com</a>
            <a href="https://www.linkedin.com/in/n-t-keerrthana30a819316/">LinkedIn / n-t-keerrthana30a819316</a>
            <a href="https://github.com/Keerrthanahey">github.com/Keerrthanahey</a>
            <span>Chennai, India</span>
          </div>
        </header>
        <section className="resume-section">
          <h2>Education</h2>
          <div className="resume-entry"><div><h3>Vellore Institute of Technology, Chennai</h3><p>B.Tech · Mechanical Engineering</p></div><time>2025 — Present</time></div>
          <p className="resume-note">Awarded a 100% merit scholarship for the 2025–26 and 2026–27 academic years.</p>
        </section>
        <section className="resume-section">
          <h2>Experience & Training</h2>
          <div className="resume-entry"><div><h3>Hindustan Aeronautics Limited</h3><p>Aerospace Division Intern · Bangalore</p><ul><li>Supported Semi-Cryo SITS assembly fastener standardisation and engineering drawing checks.</li><li>Worked with the Tool Planning & Tool Design team on Gaganyaan jigs and fixtures using SolidWorks and DraftSight.</li></ul></div><time>May — Jun 2026</time></div>
          <div className="resume-entry"><div><h3>Blue Dart Aviation</h3><p>Engineering Department · Chennai</p><ul><li>Worked with Boeing 757-200 Freighter technical services, maintenance data, flight service records, schedule verification and technical documentation.</li></ul></div><time>Jun — Jul 2026</time></div>
          <div className="resume-entry"><div><h3>Indian Institute of Remote Sensing · ISRO</h3><p>Remote Sensing, GIS & GNSS · Remote</p><ul><li>Completed training in remote sensing, geospatial information systems and GNSS; Certificate of Merit, Grade A+.</li></ul></div><time>Aug — Nov 2025</time></div>
          <div className="resume-entry"><div><h3>Bharat Space Education Research Centre</h3><p>Def-Space Winter Internship Technical Training Programme</p></div><time>Dec 2025 — Jan 2026</time></div>
        </section>
        <section className="resume-section">
          <h2>Selected Projects</h2>
          <div className="resume-entry"><div><h3>astrasAI · Satellite & Environmental Intelligence</h3><p>AI-powered environmental monitoring using multi-source satellite imagery for disaster preparedness and urban planning. TensorFlow, DeepLabV3+, Google Earth Engine, GDAL and Mapbox.</p></div><a href="https://astrasai.netlify.app/">View project ↗</a></div>
          <div className="resume-entry"><div><h3>Solar-assisted Vertical Axis Wind Turbine</h3><p>Roadside VAWT prototype harvesting vehicle-induced airflow, with ESP32-based P&amp;O MPPT control and a PWM-regulated buck converter.</p></div></div>
          <div className="resume-entry"><div><h3>ThermoSim 203</h3><p>Interactive Ideal Diesel and Rankine cycle simulator with live calculations, P–V and T–S diagrams and animated cycle visualisations.</p></div><a href="https://thermo-sim-203.vercel.app/">View project ↗</a></div>
          <div className="resume-entry"><div><h3>InfraVision AI</h3><p>Infrared image enhancement, thermal colourisation, YOLO-based object detection and image-quality analytics.</p></div></div>
        </section>
        <section className="resume-section">
          <h2>Research & Recognition</h2>
          <ul className="resume-list">
            <li><strong>Special Mention · National Space Science Symposium 2026:</strong> Presented “Cryogenic Laser Based Space Debris Mitigation and Active Removal” at the ISRO and NESAC-organised symposium.</li>
            <li><strong>1st Place · Best Poster Team, AI Powered Solution Expo 2026:</strong> astrasAI, VNEST VIT Chennai.</li>
            <li><strong>3rd Place · SkillSphere, 2026:</strong> AI-powered student portfolio and internship discovery platform.</li>
            <li><strong>Lightest Kart Vehicle Award · Coastt Kartmania 2026:</strong> CV Kart category, Team Blitz Racing.</li>
            <li><strong>1st Place · Space Debris Mitigation and Active Removal, 2024.</strong></li>
            <li><strong>2nd Place · Python Puzzle Hunt, CICADA’24, 2024.</strong></li>
          </ul>
        </section>
        <section className="resume-section">
          <h2>Leadership & Activities</h2>
          <div className="resume-entry"><div><h3>ASME · VIT Chennai</h3><p>Events Lead</p></div></div>
          <div className="resume-entry"><div><h3>SEDS Antariksh</h3><p>Events Lead</p></div></div>
          <div className="resume-entry"><div><h3>Team Blitz Racing</h3><p>Powertrain Member · GKDC 14 Finance Lead</p></div></div>
          <div className="resume-entry"><div><h3>IEEE Vehicular Technology Society · 180 Degrees Consulting · Computer Society of India</h3><p>Technical and R&amp;D team roles; CSI ORIGIN’26 OC Technical Team Lead & Jury.</p></div></div>
        </section>
        <section className="resume-section">
          <h2>Technical Skills</h2>
          <p><strong>Mechanical & Design:</strong> SolidWorks, Fusion 360, MATLAB, LTSpice, engineering drawings, thermodynamics.</p>
          <p><strong>Programming & Web:</strong> Python, C, C++, Java, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, FastAPI.</p>
          <p><strong>AI & Data:</strong> TensorFlow, PyTorch, XGBoost, OpenCV, scikit-learn, LangChain, LlamaIndex, PostgreSQL, Docker, Azure ML, AWS.</p>
          <p><strong>Languages:</strong> English, Tamil and Sanskrit.</p>
        </section>
        <footer className="resume-footer">KEERTHANA N T · ENGINEERING WITH CURIOSITY</footer>
      </article>
    </main>
  );
}
