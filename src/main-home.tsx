import React from "react";
import { createRoot } from "react-dom/client";
import heroPortrait from "@/assets/samarth-hero-reference-edit.png";

const projects = [
  { number: "01", title: "Student Management System", tags: "Python · Database Management" },
  { number: "02", title: "Online Library Management System", tags: "Database Management · Web" },
  { number: "03", title: "Personal Portfolio Website", tags: "HTML · CSS · Power BI" },
];

function FolderCard() {
  return <div className="about-folder">
    <div className="folder-card-stage" aria-label="Portfolio files">
      <div className="folder-back" aria-hidden="true" />
      <a className="folder-sheet folder-sheet--resume" href="./resume.html">
        <span className="folder-sheet-type">DOCUMENT 01</span>
        <strong>Resume <span aria-hidden="true">↗</span></strong>
        <span className="folder-sheet-note">Education · Skills · Projects</span>
      </a>
      <a className="folder-sheet folder-sheet--biodata" href="./biodata.html">
        <span className="folder-sheet-type">DOCUMENT 02</span>
        <strong>Bio-data <span aria-hidden="true">↗</span></strong>
        <span className="folder-sheet-note">Personal details</span>
      </a>
      <div className="folder-front">
        <div><strong>About</strong><span>2 documents</span></div>
        <span className="folder-plus" aria-hidden="true">+</span>
      </div>
    </div>
    <p className="folder-hint">HOVER OR FOCUS TO OPEN · SELECT A FILE</p>
  </div>;
}

function Home() {
  return <>
    <main className="editorial-home">
      <section className="editorial-frame" id="home" aria-labelledby="portfolio-title">
        <img className="editorial-portrait" src={heroPortrait} alt="Black-and-white portrait of Samarth A Kulkarni" />
        <div className="editorial-image-wash" />
        <nav className="editorial-nav" aria-label="Portfolio navigation">
          <a className="editorial-copyright" href="#home">© Samarth A Kulkarni</a>
          <a href="./resume.html">Resume</a>
          <a href="./biodata.html">Bio-data</a>
        </nav>
        <div className="editorial-kicker">DATA SCIENCE PORTFOLIO · DHARWAD, INDIA</div>
        <h1 className="editorial-name" id="portfolio-title"><span>Samarth</span> <span>A Kulkarni</span></h1>
        <div className="editorial-links" aria-label="Quick links">
          <a href="https://www.linkedin.com/in/samarthakulkarni/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">in</a>
          <a href="https://github.com/SamarthKulkarni2006" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.24.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.23-5.07-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.98 0 4.28-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg></a>
          <a href="https://x.com/S9marth" target="_blank" rel="noopener noreferrer" aria-label="X profile">X</a>
        </div>
        <div className="editorial-role"><span>Computer Science Engineering</span><span>Data Science &amp; Analytics</span></div>
        <a className="editorial-scroll" href="#about">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </section>

      <section className="editorial-details" id="about">
        <div className="about-side-column"><div className="editorial-section-label">01 / ABOUT</div><FolderCard /></div>
        <div className="editorial-about-copy">
          <h2>Curious about data.<br /><span>Focused on what it can reveal.</span></h2>
          <p>I’m Samarth, a third-year Computer Science Engineering student at Jain College of Engineering and Technology. I’m building my skills in Python, databases, Excel, and Power BI, and exploring how data can answer useful questions.</p>
          <div className="editorial-facts"><span>Dharwad, Karnataka</span><span>Jain College of Engineering and Technology</span><span>3rd Year · B.E.</span></div>
        </div>
      </section>

      <section className="editorial-projects" id="projects">
        <div className="editorial-projects-heading"><div className="editorial-section-label">02 / SELECTED PROJECTS</div><h2>Learning by building.</h2></div>
        <div className="editorial-project-list">{projects.map((project) => <article className="editorial-project" key={project.number}>
          <span className="editorial-project-number">{project.number}</span><h3>{project.title}</h3><span className="editorial-project-tags">{project.tags}</span><span className="editorial-project-arrow" aria-hidden="true">↗</span>
        </article>)}</div>
      </section>

      <section className="editorial-contact" id="contact">
        <div><div className="editorial-section-label">03 / CONTACT</div><h2>Let’s talk data.</h2><p>Have a project idea, opportunity, or just want to connect?</p></div>
        <a href="mailto:samarthkulkarni375@gmail.com">samarthkulkarni375@gmail.com <span aria-hidden="true">↗</span></a>
      </section>
      <footer className="editorial-footer"><span>© 2026 Samarth A Kulkarni</span><a href="#home">Back to top ↑</a></footer>
    </main>
  </>;
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><Home /></React.StrictMode>);
