
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Search,
  MapPin,
  Building2,
  ShieldCheck,
  Headset,
  Award
} from "lucide-react";

function Home() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const Arrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  const features = [
    {
      icon: Building2,
      title: t("quality"),
      description: t("qualityDescription")
    },
    {
      icon: Headset,
      title: t("support"),
      description: t("supportDescription")
    },
    {
      icon: ShieldCheck,
      title: t("trust"),
      description: t("trustDescription")
    }
  ];

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-overlay" />

        <div className="container hero-content">
          <span className="hero-badge">
            <Award size={16} />
            ESTATE PRO REAL ESTATE
          </span>

          <h1>{t("findHome")}</h1>
          <p>{t("heroDescription")}</p>

          <form
            className="hero-search"
            onSubmit={(event) => {
              event.preventDefault();
              const location = new FormData(event.currentTarget).get("location");
              window.location.href =
                `/properties?location=${encodeURIComponent(location || "")}`;
            }}
          >
            <label className="search-input">
              <MapPin size={20} />
              <input
                name="location"
                type="search"
                placeholder={t("location")}
              />
            </label>

            <button type="submit" className="primary-button">
              <Search size={19} />
              {t("search")}
            </button>
          </form>

          <Link to="/properties" className="hero-link">
            {t("exploreProperties")}
            <Arrow size={19} />
          </Link>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHY ESTATE PRO</span>
            <h2>{t("whyUs")}</h2>
          </div>

          <div className="features-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={27} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container featured-banner">
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER</span>
            <h2>{t("featured")}</h2>
            <p>{t("featuredDescription")}</p>
          </div>

          <Link to="/properties" className="primary-button">
            {t("viewAll")}
            <Arrow size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
