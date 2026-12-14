import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";
import ProjectDetail from "./sections/ProjectDetail";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";

const sectionPaths = {
  "/about": "about",
  "/skills": "skills",
  "/projects": "projects",
  "/resume": "resume",
  "/contact": "contact",
} as const;

function getSectionPath(sectionId: string) {
  if (sectionId === "home") return "/";

  return Object.entries(sectionPaths).find(
    ([, section]) => section === sectionId,
  )?.[0];
}

function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);

  if (!section) return false;

  section.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

function RouteChangeHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash && scrollToSection(decodeURIComponent(hash.slice(1)))) {
        const path = getSectionPath(decodeURIComponent(hash.slice(1)));
        if (path) window.history.replaceState(null, "", path);
        return;
      }

      const sectionId = sectionPaths[pathname as keyof typeof sectionPaths];
      if (sectionId && scrollToSection(sectionId)) return;

      window.scrollTo(0, 0);
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  useEffect(() => {
    const handleHashChange = () => {
      const sectionId = decodeURIComponent(window.location.hash.slice(1));
      if (scrollToSection(sectionId)) {
        const path = getSectionPath(sectionId);
        if (path) window.history.replaceState(null, "", path);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return null;
}

function App() {
  const portfolioSections = (
    <>
      <Home />
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </>
  );

  return (
    <ThemeProvider>
      <div className="portfolio-app">
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <RouteChangeHandler />
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={portfolioSections} />
            <Route path="/about" element={portfolioSections} />
            <Route path="/skills" element={portfolioSections} />
            <Route path="/projects" element={portfolioSections} />
            <Route path="/resume" element={portfolioSections} />
            <Route path="/contact" element={portfolioSections} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
