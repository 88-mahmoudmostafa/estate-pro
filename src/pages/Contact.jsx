
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Mail, Send } from "lucide-react";

function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setSubmitted(true);
    form.reset();
  }

  return (
    <section className="section page-section">
      <div className="container contact-container">
        <div className="contact-heading">
          <Mail size={42} />
          <h1>{t("contactTitle")}</h1>
          <p>{t("contactDescription")}</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            {t("name")}
            <input type="text" name="name" required minLength="3" />
          </label>

          <label>
            {t("email")}
            <input type="email" name="email" required />
          </label>

          <label>
            {t("message")}
            <textarea name="message" rows="5" required minLength="10" />
          </label>

          <button className="primary-button" type="submit">
            <Send size={18} />
            {t("send")}
          </button>

          {submitted && (
            <p className="success-message" role="status">
              {t("send")} ✓
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
