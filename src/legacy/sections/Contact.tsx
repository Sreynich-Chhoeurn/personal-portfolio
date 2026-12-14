import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const contactEmail = "sreynich.chhoeurn.dev@gmail.com";

const socials = [
  { name: "GitHub", icon: Github, url: "https://github.com/Sreynich-Chhoeurn" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/sreynich-chhoeurn-a92119401/",
  },
];

export default function Contact() {
  const { t, language } = useLanguage();

  return (
    <section id="contact" className="portfolio-contact" aria-labelledby="contact-heading">
      <div className="portfolio-container">
        <header className="contact-heading">
          <span className="contact-eyebrow">
            <MessageSquare size={18} aria-hidden="true" />
            {t("Get in Touch")}
          </span>
          <h2 id="contact-heading">
            {language === "en" ? <>Let&apos;s Work <span>Together!</span></> : t("Let's Work Together!")}
          </h2>
          <p>{t("Have a project in mind or want to collaborate? I'd love to hear from you!")}</p>
        </header>

        <div className="contact-layout">
          <article className="contact-availability-card">
            <span className="contact-availability-icon"><CheckCircle2 size={25} aria-hidden="true" /></span>
            <p className="contact-card-label">{t("Open to new opportunities")}</p>
            <h3>{t("Open to new opportunities")}</h3>
            <p>{t("I am available for full-stack web development roles, thoughtful collaborations, and projects that create real value.")}</p>
            <ul className="contact-highlights">
              <li>{t("Full-stack web development")}</li>
              <li>{t("Frontend")}</li>
              <li>{t("Quality Assurance")}</li>
              <li>{t("Team collaboration and project support")}</li>
            </ul>
          </article>

          <div className="contact-connect-card">
            <div className="contact-connect-heading">
              <span className="contact-connect-icon"><MessageSquare size={23} aria-hidden="true" /></span>
              <div>
                <p className="contact-card-label">{t("Contact details")}</p>
                <h3>{t("Let’s connect")}</h3>
              </div>
            </div>

            <dl className="contact-details">
              <div className="contact-detail-item">
                <dt><Mail size={18} aria-hidden="true" />{t("Email")}</dt>
                <dd>{contactEmail}</dd>
              </div>
              <div className="contact-detail-item">
                <dt><Phone size={18} aria-hidden="true" />{t("Phone")}</dt>
                <dd>{t("Available Upon Request")}</dd>
              </div>
              <div className="contact-detail-item">
                <dt><MapPin size={18} aria-hidden="true" />{t("Location")}</dt>
                <dd>{t("Phnom Penh, Cambodia")}</dd>
              </div>
            </dl>

            <div className="contact-socials">
              <p>{t("Follow Me")}</p>
              <div>
                {socials.map(({ name, icon: Icon, url }) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                    <Icon size={18} aria-hidden="true" />
                    <span>{name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
