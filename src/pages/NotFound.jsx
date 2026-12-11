
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SearchX } from "lucide-react";

function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="section page-section">
      <div className="container empty-state">
        <SearchX size={55} />
        <h1>404</h1>
        <p>{t("noResults")}</p>
        <Link to="/" className="primary-button">
          {t("backHome")}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
