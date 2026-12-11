
import { useTranslation } from "react-i18next";
import { Building2 } from "lucide-react";

function About() {
  const { t } = useTranslation();

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">ABOUT ESTATE PRO</span>
        <div className="about-content">
          <Building2 size={55} />
          <h1>{t("aboutTitle")}</h1>
          <p>{t("aboutDescription")}</p>
        </div>
      </div>
    </section>
  );
}

export default About;
