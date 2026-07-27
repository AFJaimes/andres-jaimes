import { FunctionComponent, useState, useRef, useEffect } from "react";
import { useTheme, Theme } from "contexts/ThemeContext";
import { useLanguage } from "contexts/LanguageContext";
import css from "./ThemeBar.module.scss";

const ThemeBar: FunctionComponent = () => {
  const { theme, setTheme, themes } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const themeDropdownRef = useRef<HTMLDivElement>(null);
  const languageDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        themeDropdownRef.current &&
        !themeDropdownRef.current.contains(target)
      ) {
        setIsThemeOpen(false);
      }
      if (
        languageDropdownRef.current &&
        !languageDropdownRef.current.contains(target)
      ) {
        setIsLanguageOpen(false);
      }
    };

    if (isThemeOpen || isLanguageOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isThemeOpen, isLanguageOpen]);

  const handleThemeSelect = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
    setIsThemeOpen(false);
  };

  const handleLanguageSelect = (selectedLanguage: "en" | "es") => {
    setLanguage(selectedLanguage);
    setIsLanguageOpen(false);
  };

  const themeLabels: Record<string, string> = {
    light: t("theme.light"),
    dark: t("theme.dark"),
    walnut: t("theme.walnut"),
    grape: t("theme.grape"),
  };

  const languageShort: Record<"en" | "es", string> = {
    en: "en",
    es: "es",
  };

  const languageLabels: Record<"en" | "es", string> = {
    en: "English",
    es: "Español",
  };

  return (
    <div className={css.root} role="group" aria-label="Editor preferences">
      <div className={css.dropdown} ref={languageDropdownRef}>
        <button
          type="button"
          className={css.selectButton}
          onClick={() => {
            setIsLanguageOpen(!isLanguageOpen);
            setIsThemeOpen(false);
          }}
          aria-label={t("theme.selectLanguage")}
          aria-expanded={isLanguageOpen}
          aria-haspopup="listbox"
        >
          <span className={css.key}>locale</span>
          <span className={css.value}>{languageShort[language]}</span>
          <span className={css.arrow} aria-hidden="true">
            {isLanguageOpen ? "▴" : "▾"}
          </span>
        </button>
        {isLanguageOpen && (
          <div className={css.dropdownMenu} role="listbox">
            {(["en", "es"] as const).map((code) => (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={language === code}
                className={`${css.menuItem} ${
                  language === code ? css.active : ""
                }`}
                onClick={() => handleLanguageSelect(code)}
              >
                <span className={css.menuKey}>{code}</span>
                <span className={css.menuLabel}>{languageLabels[code]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={css.dropdown} ref={themeDropdownRef}>
        <button
          type="button"
          className={css.selectButton}
          onClick={() => {
            setIsThemeOpen(!isThemeOpen);
            setIsLanguageOpen(false);
          }}
          aria-label={t("theme.selectTheme")}
          aria-expanded={isThemeOpen}
          aria-haspopup="listbox"
        >
          <span className={css.key}>theme</span>
          <span className={css.value}>{theme}</span>
          <span className={css.arrow} aria-hidden="true">
            {isThemeOpen ? "▴" : "▾"}
          </span>
        </button>
        {isThemeOpen && (
          <div className={css.dropdownMenu} role="listbox">
            {themes.map((themeOption) => (
              <button
                key={themeOption}
                type="button"
                role="option"
                aria-selected={theme === themeOption}
                className={`${css.menuItem} ${
                  theme === themeOption ? css.active : ""
                }`}
                onClick={() => handleThemeSelect(themeOption)}
              >
                <span className={css.menuLabel}>
                  {themeLabels[themeOption]}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ThemeBar;
