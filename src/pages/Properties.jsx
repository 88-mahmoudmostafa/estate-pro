
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Building2 } from "lucide-react";

function Properties() {
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  const location = searchParams.get("location") || "";

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">ESTATE PRO</span>
        <h1>{t("properties")}</h1>
        <p className="page-description">{t("featuredDescription")}</p>

        {location && (
          <p className="search-notice">
            {t("location")}: {location}
          </p>
        )}

        <div className="empty-state">
          <Building2 size={42} />
          <h3>{t("loading")}</h3>
          <p>{t("noResults")}</p>
        </div>
      </div>
    </section>
  );
}

export default Properties;
