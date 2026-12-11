
import { GitCompareArrows } from "lucide-react";
import { useTranslation } from "react-i18next";

function Compare() {
  const { t } = useTranslation();

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">ESTATE PRO</span>
        <h1>{t("compare")}</h1>

        <div className="empty-state">
          <GitCompareArrows size={42} />
          <p>{t("noResults")}</p>
        </div>
      </div>
    </section>
  );
}

export default Compare;
