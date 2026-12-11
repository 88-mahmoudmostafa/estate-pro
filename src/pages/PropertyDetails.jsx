
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Building2 } from "lucide-react";

function PropertyDetails() {
  const { id } = useParams();
  const { t } = useTranslation();

  return (
    <section className="section page-section">
      <div className="container">
        <Link to="/properties" className="back-link">
          <ArrowLeft size={18} />
          {t("properties")}
        </Link>

        <div className="empty-state">
          <Building2 size={42} />
          <h1>{t("propertyNotFound")}</h1>
          <p>ID: {id}</p>
          <Link to="/properties" className="primary-button">
            {t("backHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PropertyDetails;
