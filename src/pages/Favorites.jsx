
import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";

function Favorites() {
  const { t } = useTranslation();

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">ESTATE PRO</span>
        <h1>{t("favorites")}</h1>

        <div className="empty-state">
          <Heart size={42} />
          <p>{t("emptyFavorites")}</p>
        </div>
      </div>
    </section>
  );
}

export default Favorites;
