
import "./About.css";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="about-container">
      <h1>{t("about.title")}</h1>
      <p>{t("about.greeting")},</p>
      <p>
        <strong>kisaan-sathi.com</strong> {t("about.intro")}
      </p>
      <p>{t("about.details")}</p>
      <p>{t("about.founded")}</p>
      <p><strong>{t("about.sincerely")},</strong></p>
    </div>
  );
}
