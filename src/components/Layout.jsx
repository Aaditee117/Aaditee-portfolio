import { useEffect, useRef, useState } from "react";
import { Home as HomeIcon } from "lucide-react";
import { trackPageView, trackResumeDownload } from "../analytics.js";

const links = ["About", "Projects", "Skills", "Experience", "Contact"];
export default function Layout({ children }) {
  const [active, setActive] = useState("home");
  const lastResumeDownload = useRef(0);
  useEffect(() => { trackPageView(); const observer = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-35% 0px -55%" }); document.querySelectorAll(".portfolio-section").forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  const navigate = (name) => { const section = name.toLowerCase(); document.getElementById(section)?.scrollIntoView({ behavior: "smooth" }); const path = `/${name.toLowerCase() === "home" ? "" : name.toLowerCase()}`; history.replaceState(null, "", path); trackPageView(path); };
  const handleResumeDownload = (event) => {
    const now = Date.now();
    if (now - lastResumeDownload.current < 1200) {
      event.preventDefault();
      return;
    }
    lastResumeDownload.current = now;
    trackResumeDownload();
  };
  return <div className="site-canvas"><div className="grain" /><header className="navbar"><div className="nav-inner"><button className="brand-button" onClick={() => navigate("Home")} aria-label="Go to home"><HomeIcon size={25} /></button><nav className="nav-links">{links.map(link => <button key={link} className={`nav-link ${active === link.toLowerCase() ? "active" : ""}`} onClick={() => navigate(link)}>{link}</button>)}</nav><a className="nav-resume-btn" href="/Aaditee_Agrawal_Resume.pdf" download="Aaditee_Agrawal_Resume.pdf" onClick={handleResumeDownload}>Resume</a></div><nav className="mobile-menu" aria-label="Mobile navigation">{links.map(link => <button key={link} className="mobile-nav-link" onClick={() => navigate(link)}>{link}</button>)}<a href="/Aaditee_Agrawal_Resume.pdf" download="Aaditee_Agrawal_Resume.pdf" onClick={handleResumeDownload}>Resume</a></nav></header><main>{children}</main></div>;
}
