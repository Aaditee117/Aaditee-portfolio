import { useEffect, useState } from "react";
import { Home as HomeIcon } from "lucide-react";
import { trackPageView, trackResumeDownload } from "../analytics.js";

const links = ["Software", "Data", "About", "Skills", "Experience", "Contact"];
export default function Layout({ children }) {
  const [active, setActive] = useState("home");
  useEffect(() => { trackPageView(); const observer = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.replace("-projects", "")); }), { rootMargin: "-35% 0px -55%" }); document.querySelectorAll(".portfolio-section, .project-track").forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  const navigate = (name) => { const section = name === "Software" ? "software-projects" : name === "Data" ? "data-projects" : name.toLowerCase(); document.getElementById(section)?.scrollIntoView({ behavior: "smooth" }); const path = `/${name.toLowerCase() === "home" ? "" : name.toLowerCase()}`; history.replaceState(null, "", path); trackPageView(path); };
  return <div className="site-canvas"><div className="grain" /><header className="navbar"><div className="nav-inner"><button className="brand-button" onClick={() => navigate("Home")} aria-label="Go to home"><HomeIcon size={25} /></button><nav className="nav-links">{links.map(link => <button key={link} className={`nav-link ${active === link.toLowerCase() ? "active" : ""}`} onClick={() => navigate(link)}>{link}</button>)}</nav><a className="nav-resume-btn" href="/Aaditee-Agrawal-Resume.pdf" download onClick={trackResumeDownload}>Resume</a></div><nav className="mobile-menu" aria-label="Mobile navigation">{links.map(link => <button key={link} className="mobile-nav-link" onClick={() => navigate(link)}>{link}</button>)}<a href="/Aaditee-Agrawal-Resume.pdf" download onClick={trackResumeDownload}>Resume</a></nav></header><main>{children}</main></div>;
}
