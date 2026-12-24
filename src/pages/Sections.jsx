import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, BarChart3, BrainCircuit, BriefcaseBusiness, Cloud, Code2, Cog, Database, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { certifications, profile, projects, skillGroups } from "../data/portfolio.js";
import { useEffect, useRef, useState } from "react";
import { requestLocationShare, trackContactClick, trackProjectClick, trackResumeDownload } from "../analytics.js";

const Fade = ({ children }) => <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>{children}</motion.div>;
const skillGroupIcons = {
  Programming: Code2,
  "Software Engineering": Cog,
  "Data Engineering": Database,
  "Cloud & Databases": Cloud,
  "Analytics & BI": BarChart3,
  "AI & Machine Learning": BrainCircuit
};
function PipelineArt() { return <svg className="pipeline-art" viewBox="0 0 320 160" aria-hidden="true"><path d="M35 82H285" stroke="currentColor" strokeWidth="1" opacity=".35" /><path d="M120 47V117M200 47V117" stroke="currentColor" strokeWidth="1" opacity=".25" /><rect x="23" y="62" width="54" height="40" rx="5" fill="none" stroke="currentColor"/><rect x="93" y="39" width="54" height="40" rx="5" fill="none" stroke="currentColor"/><rect x="173" y="82" width="54" height="40" rx="5" fill="none" stroke="currentColor"/><rect x="243" y="59" width="54" height="40" rx="5" fill="none" stroke="currentColor"/><circle cx="85" cy="82" r="3" fill="currentColor"/><circle cx="160" cy="82" r="3" fill="currentColor"/><circle cx="235" cy="82" r="3" fill="currentColor"/></svg> }
function HeroArt() {
  const [activeTrack, setActiveTrack] = useState("data");
  const swipeStart = useRef(null);
  const reduceMotion = useReducedMotion();
  const isData = activeTrack === "data";
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" };
  const stages = isData
    ? [["01", "Connect sources", "Identify systems and schemas"], ["02", "Ingest & validate", "Reliable, quality-checked loads"], ["03", "Transform & model", "PySpark · Delta Lake"], ["04", "Serve & monitor", "Trusted data and pipeline health"]]
    : [["01", "Plan", "Define requirements and scope"], ["02", "Design", "Shape architecture and interfaces"], ["03", "Develop", "Build features and APIs"], ["04", "Test", "Verify quality and behavior"], ["05", "Deploy", "Release to users"], ["06", "Maintain", "Monitor and improve"]];
  const startSwipe = event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };
  const finishSwipe = event => {
    if (!swipeStart.current) return;
    const deltaX = event.clientX - swipeStart.current.x;
    const deltaY = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    setActiveTrack(deltaX < 0 ? "software" : "data");
  };

  return <div className="hero-art switchable-art">
    <div className="track-switcher" role="group" aria-label="Choose a portfolio focus">
      <button type="button" aria-pressed={isData} onClick={() => setActiveTrack("data")}>Data</button>
      <button type="button" aria-pressed={!isData} onClick={() => setActiveTrack("software")}>Software</button>
    </div>
    <div className="track-stage" aria-live="polite" onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { swipeStart.current = null; }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeTrack} className="process-view" initial={reduceMotion ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }} transition={transition} role="group" aria-label={isData ? "Data engineering workflow" : "Software engineering workflow"}>
          <div className={`process-visual ${isData ? "data-process-visual" : "software-process-visual"}`}>
            {isData ? <img className="data-visual" src="/hero-graphic-reference.png" alt="Layered data pipeline" /> : <Code2 size={88} strokeWidth={1} aria-hidden="true" />}
          </div>
          <div className="process-content">
            <p className="capability-kicker">{isData ? "Data engineering" : "Software development"}</p>
            <h3>{isData ? "From source to insight" : "From idea to release"}</h3>
            <ol className="process-stages">{stages.map(([number, title, description]) => <li key={number}><span>{number}</span><div><b>{title}</b><small>{description}</small></div></li>)}</ol>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  </div>;
}

export function Home() {
  return <section className="hero page-wrap" aria-label={`${profile.name} ${profile.role} introduction`}><div className="hero-copy"><div className="hero-topline"><p className="status-badge"><i/>Available for work</p><p className="hero-location"><MapPin size={15}/>{profile.location}</p></div><p className="hero-eyebrow">AADITEE AGRAWAL <em/> SOFTWARE &amp; DATA ENGINEER</p><h1>I engineer <i>data</i> systems and build <i>software</i> that matters.</h1><p className="hero-sub">Computer Science graduate with hands-on experience in data engineering and software development, working across cloud platforms, APIs, and data solutions.</p><div className="actions"><a className="btn-primary" href="#software-projects">Software projects</a><a className="btn-secondary" href="#data-projects">Data projects</a></div><div className="stats"><div><b>{projects.length}</b><span>Projects</span></div><div><b>6</b><span>Months of internship</span></div><div><b>{certifications.length}</b><span>Certifications</span></div></div><div className="learning-note"><strong>Always learning. Always building.</strong><span>Exploring new technologies and turning what I learn into practical solutions.</span></div></div><HeroArt/><div className="hero-footer"><span/><i>Software</i> • <i>Data</i> • <i>AI</i> • <i>Engineering</i></div></section>
}
export function About() { return <section className="page-wrap section"><Fade><p className="kicker">01 — About</p><div className="split"><h2>Building software and <i>data systems.</i></h2><div className="about-copy"><p>I’m a Computer Science Engineering graduate focused on building reliable software and scalable data systems. My experience spans data engineering, backend development, and cloud technologies, with hands-on work in Python, SQL, PySpark, Microsoft Fabric, Databricks, and Azure.</p><p>During my six-month Software Engineer internship at Optimus Information, I worked on data engineering and software development initiatives, gaining practical experience in data ingestion, transformation, ETL pipelines, and data quality. I was also recognized as Performer of the Month for my contributions to a client project.</p><p>I enjoy solving engineering problems, exploring new technologies, and building solutions that connect applications, data, and business needs.</p><div className="education"><b>Education</b><span>Chandigarh University · B.E. Computer Science Engineering</span><small>Graduated 2026 · CGPA 7.85</small></div></div></div></Fade></section> }
export function Projects() {
  const [activeTrack, setActiveTrack] = useState("software-ai");
  useEffect(() => {
    const selectTrackFromHash = () => {
      if (window.location.hash === "#software-projects") setActiveTrack("software-ai");
      if (window.location.hash === "#data-projects") setActiveTrack("data-analytics");
    };
    selectTrackFromHash();
    window.addEventListener("hashchange", selectTrackFromHash);
    return () => window.removeEventListener("hashchange", selectTrackFromHash);
  }, []);
  const renderProject = p => <article className={`project-card ${p.featured?"featured":""}`} key={p.title}><PipelineArt/><div className="project-meta"><span>{p.category}</span></div><h3>{p.title}</h3><p>{p.text}</p><div className="tags">{p.tools.map(t=><small key={t}>{t}</small>)}</div>{p.github&&!p.private&&<a className="project-github" href={p.github} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} GitHub repository`} onClick={() => trackProjectClick(p.title)}>GitHub repository <ArrowUpRight size={15}/></a>}</article>;
  const activeProjects = projects.filter(project => project.track === activeTrack);
  const trackName = activeTrack === "software-ai" ? "Software & AI" : "Data & Analytics";
  return <section className="page-wrap section"><Fade><p className="kicker">02 — Projects</p><h2>Systems with <i>purpose.</i></h2><div className="track-switcher project-switcher" role="group" aria-label="Filter projects by discipline"><button id="software-projects" type="button" aria-pressed={activeTrack === "software-ai"} onClick={() => setActiveTrack("software-ai")}>Software &amp; AI</button><button id="data-projects" type="button" aria-pressed={activeTrack === "data-analytics"} onClick={() => setActiveTrack("data-analytics")}>Data &amp; Analytics</button></div><div className="project-track" aria-live="polite"><h3 className="project-track-title">{trackName}</h3><div className="project-grid">{activeProjects.map(renderProject)}</div></div></Fade></section>
}
export function Skills() {
  return <section className="page-wrap section"><Fade><p className="kicker">03 — Skills</p><h2>The tools behind <i>the work.</i></h2><div className="skills-grid">{Object.entries(skillGroups).map(([name, items]) => {
    const Icon = skillGroupIcons[name];
    return <div className="skill-group" key={name}><div className="skill-group-title"><Icon size={19} strokeWidth={1.8} aria-hidden="true"/><h3>{name}</h3></div><div>{items.map(x=><span key={x}>{x}</span>)}</div></div>;
  })}</div></Fade></section>
}
export function Experience() { return <section className="page-wrap section"><Fade><p className="kicker">04 — Experience</p><h2>Building for <i>reliability.</i></h2><div className="timeline"><div className="timeline-dot"/><div><p className="role-date">Optimus Information Inc. · March 2026 – August 2026 · Noida (On-site)</p><h3>Software Engineer Intern</h3><ul><li>Developed data processing and ETL workflows using Python, PySpark, SQL, and Microsoft Fabric to support data ingestion, transformation, and integration.</li><li>Implemented reusable data validation components across Bronze, Silver, and Gold layers, following the Medallion Lakehouse architecture.</li><li>Engineered automated data quality checks for null values, duplicates, range constraints, referential integrity, date validation, and schema changes.</li><li>Built validation and exception-handling workflows using Delta Lake logging and quarantine mechanisms to improve data reliability.</li><li>Contributed to software engineering and automation initiatives involving Python, REST APIs, Git, and Azure DevOps.</li><li>Developed Power BI dashboards to monitor data quality, pipeline execution, and processing outcomes.</li></ul></div></div><div className="achievements"><Award size={19}/><div><b>Achievement</b><p>Performer of the Month — Recognized for contributions to a client project.</p></div></div></Fade></section> }
export function Certifications() { const [filter,setFilter]=useState("All"); const filters=["All","Data & Cloud","AI & ML","Programming"]; const shown=filter==="All"?certifications:certifications.filter(c=>c.category===filter); return <section className="page-wrap section"><Fade><p className="kicker">05 — Certifications</p><h2>Always <i>learning.</i></h2><div className="filters">{filters.map(f=><button className={filter===f?"selected":""} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div><div className="cert-grid">{shown.map(c=><article key={c.title}><Code2 size={18}/><span>{c.category}</span><h3>{c.title}</h3><p>{c.issuer}{c.date&&` · ${c.date}`}{c.id&&` · ${c.id}`}</p></article>)}</div></Fade></section> }
export function Contact() {
  const [locationStatus, setLocationStatus] = useState("");
  async function shareLocation() {
    setLocationStatus("Waiting for location permission…");
    try {
      await requestLocationShare();
      setLocationStatus("Location shared for this visit.");
    } catch (error) {
      setLocationStatus(error.code === 1 ? "Location permission was declined; nothing was shared." : "Could not get location. Please try again.");
    }
  }
  return <section className="page-wrap section contact"><Fade><p className="kicker">06 — Contact</p><h2>Let’s build what’s <i>next.</i></h2><p className="lead">Open to software engineering, data engineering, and AI opportunities.</p><div className="contact-grid"><a href={`mailto:${profile.email}`} onClick={() => trackContactClick("email")}><Mail/><span>Email</span><b>{profile.email}</b><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={() => trackContactClick("linkedin")}><Linkedin/><span>LinkedIn</span><b>Connect with Aaditee</b><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer" onClick={() => trackContactClick("github")}><Github/><span>GitHub</span><b>Aaditee117</b><ArrowUpRight/></a><a href={profile.leetcode} target="_blank" rel="noreferrer" onClick={() => trackContactClick("leetcode")}><BriefcaseBusiness/><span>LeetCode</span><b>Aditee_agrawal</b><ArrowUpRight/></a></div><div className="location-share"><button type="button" onClick={shareLocation}>Share precise location (optional)</button><small>Only shared if you allow your browser to access your location.</small>{locationStatus && <small role="status">{locationStatus}</small>}</div><footer>© {new Date().getFullYear()} Aaditee Agrawal <span>Software • Data • AI • Engineering</span></footer></Fade></section>;
}
