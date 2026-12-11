
import { Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <button
      className="icon-button language-button"
      type="button"
      onClick={() => changeLanguage(language === "ar" ? "en" : "ar")}
      aria-label="Change language"
      title="Change language"
    >
      <Languages size={19} />
      <span>{language === "ar" ? "EN" : "عربي"}</span>
    </button>
  );
}

export default LanguageSwitcher;
