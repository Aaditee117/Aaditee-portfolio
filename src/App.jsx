import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { About, Certifications, Contact, Experience, Home, Projects, Skills } from "./pages/Sections.jsx";

function SinglePageApp() {
  return (
    <div className="portfolio-sections">
      <div id="home" className="portfolio-section">
        <Home />
      </div>
      <div id="about" className="portfolio-section"><About /></div>
      <div id="projects" className="portfolio-section">
        <Projects />
      </div>
      <div id="skills" className="portfolio-section"><Skills /></div>
      <div id="experience" className="portfolio-section">
        <Experience />
      </div>
      <div id="certifications" className="portfolio-section">
        <Certifications />
      </div>
      <div id="contact" className="portfolio-section">
        <Contact />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="*" element={<SinglePageApp />} />
      </Routes>
    </Layout>
  );
}

