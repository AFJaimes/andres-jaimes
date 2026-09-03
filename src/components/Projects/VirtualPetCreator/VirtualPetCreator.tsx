import { FunctionComponent } from "react";
import { useLanguage } from "contexts/LanguageContext";
import css from "./VirtualPetCreator.module.scss";

const TOOL_URL = "https://virtual-pet-tools.vercel.app/";

const VirtualPetCreator: FunctionComponent = () => {
  const { t } = useLanguage();

  return (
    <section className={css.root}>
      <p className={css.text}>{t("projects.virtualPetCreator.description")}</p>
      <a
        href={TOOL_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("projects.virtualPetCreator.ariaLabel")}
        className={css.link}
      >
        {t("projects.virtualPetCreator.linkText")}
      </a>

      <div className={css.previewFrame}>
        <iframe
          title={t("projects.virtualPetCreator.previewTitle")}
          src={TOOL_URL}
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default VirtualPetCreator;
