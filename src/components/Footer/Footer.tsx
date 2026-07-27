import { FunctionComponent } from "react";
import { useLanguage } from "contexts/LanguageContext";
import css from "./Footer.module.scss";

const EMAIL = "andres_ja_sa@outlook.com";
const LINKEDIN = "https://www.linkedin.com/in/afjaimes/";
const GITHUB = "https://github.com/AFJaimes";
const WHATSAPP = "https://wa.me/573015520340";
const YEAR = new Date().getFullYear();

const Footer: FunctionComponent = () => {
  const { t } = useLanguage();

  return (
    <footer className={css.root} role="contentinfo">
      <div className={css.pane}>
        <div className={css.codeLine} aria-hidden="true">
          <span className={css.kw}>export default</span>
          <span className={css.ident}> Portfolio</span>
          <span className={css.punct}>;</span>
          <span className={css.comment}>
            {" // "}
            {t("footer.tagline")}
          </span>
        </div>

        <div className={css.statusBar}>
          <div className={css.statusGroup}>
            <span className={css.statusItem}>
              <span className={css.statusDot} aria-hidden="true">
                ●
              </span>
              main
            </span>
            <span className={css.statusItem} aria-hidden="true">
              portfolio.tsx
            </span>
          </div>

          <p className={css.credit}>
            © {YEAR} Andrés Felipe Jaimes Sánchez
            <span className={css.creditSep} aria-hidden="true">
              {" · "}
            </span>
            <span className={css.creditMeta}>{t("footer.builtWith")}</span>
          </p>

          <nav className={css.contacts} aria-label={t("footer.contacts")}>
            <a className={css.contactLink} href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a
              className={css.contactLink}
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className={css.contactLink}
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className={css.contactLink}
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
