import { FunctionComponent, useEffect, useState } from "react";
import { useLanguage } from "contexts/LanguageContext";
import { useTheme } from "contexts/ThemeContext";
import css from "./VirtualPetEvolved.module.scss";

const GAME_URL = "https://afjaimes.itch.io/virtual-pet-evolved";
const GAME_ID = "4916805";
const UPLOAD_ID = "18901494";

type ItchColors = {
  bg: string;
  fg: string;
  border: string;
};

const DEFAULT_COLORS: ItchColors = {
  bg: "1e1e1e",
  fg: "d4d4d4",
  border: "3e3e42",
};

const readThemeColors = (): ItchColors => {
  if (typeof window === "undefined") return DEFAULT_COLORS;

  const styles = getComputedStyle(document.documentElement);
  const strip = (token: string, fallback: string) => {
    const value = styles.getPropertyValue(token).trim().replace(/^#/, "");
    return value || fallback;
  };

  return {
    bg: strip("--color-bg-main", DEFAULT_COLORS.bg),
    fg: strip("--color-text-primary", DEFAULT_COLORS.fg),
    border: strip("--popup-border", DEFAULT_COLORS.border),
  };
};

const VirtualPetEvolved: FunctionComponent = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [colors, setColors] = useState<ItchColors>(DEFAULT_COLORS);

  useEffect(() => {
    setColors(readThemeColors());
  }, [theme]);

  const widgetSrc = `https://itch.io/embed/${GAME_ID}?bg_color=${colors.bg}&fg_color=${colors.fg}&border_color=${colors.border}`;
  const playSrc = `https://itch.io/embed-upload/${UPLOAD_ID}?color=${colors.bg}`;

  return (
    <section className={css.root}>
      <p className={css.text}>{t("projects.virtualPet.description")}</p>
      <a
        href={GAME_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("projects.virtualPet.ariaLabel")}
        className={css.link}
      >
        {t("projects.virtualPet.linkText")}
      </a>

      <div className={css.widgetFrame}>
        <iframe
          key={`widget-${theme}-${colors.bg}`}
          title={t("projects.virtualPet.widgetTitle")}
          frameBorder={0}
          src={widgetSrc}
          loading="lazy"
        >
          <a href={GAME_URL}>{t("projects.virtualPet.linkText")}</a>
        </iframe>
      </div>

      <div className={css.playFrame}>
        <iframe
          key={`play-${theme}-${colors.bg}`}
          title={t("projects.virtualPet.playTitle")}
          frameBorder={0}
          src={playSrc}
          allowFullScreen
          loading="lazy"
        >
          <a href={GAME_URL}>{t("projects.virtualPet.linkText")}</a>
        </iframe>
      </div>
    </section>
  );
};

export default VirtualPetEvolved;
