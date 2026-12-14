import React, { useEffect, useState } from "react";
import { ArrowRight, Code2, Github, Linkedin, Mail } from "lucide-react";
import SectionLink from "../components/SectionLink";
import { useLanguage } from "../context/LanguageContext";
import PortraitLanguages from "../components/PortraitLanguages";

const Home = () => {
  const { t, language } = useLanguage();
  const [activeBackground, setActiveBackground] = useState<
    "network" | "aura"
  >("network");
  const [isSlideshowPaused, setIsSlideshowPaused] = useState(false);

  useEffect(() => {
    if (
      isSlideshowPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveBackground((currentBackground) =>
          currentBackground === "network" ? "aura" : "network",
      );
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [isSlideshowPaused]);

  return (
    <section
      id="home"
      className="portfolio-home"
      aria-labelledby="hero-name"
      data-hero-background={activeBackground}
      onMouseEnter={() => setIsSlideshowPaused(true)}
      onMouseLeave={() => setIsSlideshowPaused(false)}
    >
      <div className="hero-background-slider" aria-hidden="true">
        <div
          className={
          activeBackground === "network"
              ? "hero-background-slide hero-background-slide-network is-active"
              : "hero-background-slide hero-background-slide-network"
          }
        />
        <div
          className={
          activeBackground === "aura"
              ? "hero-background-slide hero-background-slide-aura is-active"
              : "hero-background-slide hero-background-slide-aura"
          }
        />
      </div>
      <div className="portfolio-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="hero-index" aria-hidden="true">
              <span>01</span>
              <i />
              <span>PORTFOLIO</span>
            </div>
            <p className="hero-greeting">{t("Hello, I'm")}</p>
            <h1 id="hero-name" className="hero-name">
              <span>{t(language === "km" ? "Chhoeurn" : "Sreynich")}</span>{" "}
              <span className="hero-surname" lang={language}>
                {t(language === "km" ? "Sreynich" : "Chhoeurn")}
              </span>
            </h1>
            <p className="hero-role">
              <strong>{t("Gen Z Junior Full-Stack Developer")}</strong>{" "}
              {t("building modern, reliable, and well-tested web applications")}
            </p>
            <p className="hero-description">
              {t(
                "I build and maintain user-friendly digital products across the front end and back end, with a focus on quality, testing, and continuous improvement.",
              )}
            </p>
            <div className="hero-actions">
              <SectionLink
                className="portfolio-button portfolio-button-primary"
                sectionId="projects"
              >
                {t("Explore My Projects")}
                <ArrowRight size={20} aria-hidden="true" />
              </SectionLink>
              <SectionLink
                className="portfolio-button portfolio-button-outline"
                sectionId="contact"
              >
                {t("Request CV")}
                <Mail size={19} aria-hidden="true" />
              </SectionLink>
            </div>
            <div className="hero-connect">
              <div className="hero-socials" aria-label={t("Follow Me")}>
                <a
                  href="https://github.com/Sreynich-Chhoeurn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/sreynich-chhoeurn-a92119401/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={21} />
                </a>
                <SectionLink sectionId="contact" aria-label={t("Contact")}>
                  <Mail size={23} />
                </SectionLink>
              </div>
            </div>
          </div>
          <div className="hero-showcase">
            <div className="hero-visual">
              <div className="hero-stage-frame" aria-hidden="true" />
              <div className="hero-stage-grid" aria-hidden="true" />
              <div className="hero-portrait-backdrop" aria-hidden="true" />
              <div
                className="hero-ribbon hero-ribbon-light"
                aria-hidden="true"
              />
              <div
                className="hero-ribbon hero-ribbon-teal"
                aria-hidden="true"
              />
              <img
                className="hero-portrait"
                src="/image_home.png"
                alt={t("Sreynich Chhoeurn")}
                fetchPriority="high"
                width="4020"
                height="5120"
              />
              <PortraitLanguages />
            </div>
            <div className="hero-note">
              <span className="hero-note-icon">
                <Code2 size={27} aria-hidden="true" />
              </span>
              <div>
                <p>{t("Turning Ideas into Real Solutions")}</p>
                <span className="hero-note-line" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
