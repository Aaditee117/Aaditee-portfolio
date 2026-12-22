import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import GeometricLogo from "./GeometricLogo.jsx";
import { trackPageView, trackResumeDownload } from "../analytics.js";

const links = ["Home", "About", "Projects", "Skills", "Experience", "Contact"];
export default function Layout({ children }) {
  const [active, setActive] = useState("home"); const [open, setOpen] = useState(false);
  useEffect(() => { trackPageView(); const observer = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-35% 0px -55%" }); document.querySelectorAll(".portfolio-section").forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  const navigate = (name) => { setOpen(false); document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); const path = `/${name.toLowerCase() === "home" ? "" : name.toLowerCase()}`; history.replaceState(null, "", path); trackPageView(path); };
  return <div className="site-canvas"><div className="grain" /><header className="navbar"><div className="nav-inner"><button className="brand-button" onClick={() => navigate("Home")}><GeometricLogo /></button><nav className="nav-links">{links.map(link => <button key={link} className={`nav-link ${active === link.toLowerCase() ? "active" : ""}`} onClick={() => navigate(link)}>{link}</button>)}</nav><a className="nav-resume-btn" href="/Aaditee-Agrawal-Resume.pdf" download onClick={trackResumeDownload}>Resume</a><button aria-label="Open menu" className="nav-hamburger" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="mobile-menu">{links.map(link => <button key={link} className="mobile-nav-link" onClick={() => navigate(link)}>{link}</button>)}<a href="/Aaditee-Agrawal-Resume.pdf" download onClick={trackResumeDownload}>Download Resume</a></nav>}</header><main>{children}</main></div>;
}
