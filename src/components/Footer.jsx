
import { Link } from "react-router-dom";
import { Building2, Facebook, Instagram, Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo">
            <span className="brand-icon">
              <Building2 size={23} />
            </span>
            <span>ESTATE <strong>PRO</strong></span>
          </Link>

          <p>{t("footerDescription")}</p>
        </div>

        <div className="footer-links">
          <h3>{t("quickLinks")}</h3>
          <Link to="/">{t("home")}</Link>
          <Link to="/properties">{t("properties")}</Link>
          <Link to="/about">{t("about")}</Link>
          <Link to="/contact">{t("contact")}</Link>
        </div>

        <div className="footer-social">
          <h3>{t("followUs")}</h3>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} ESTATE PRO. {t("copyright")}.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
