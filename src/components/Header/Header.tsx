import Social from "components/Social/Social";
import Pointer from "components/Pointer/Pointer";
import ThemeBar from "components/ThemeBar/ThemeBar";
import { FunctionComponent, useEffect, useRef } from "react";
import { useLanguage } from "contexts/LanguageContext";
import { gsap } from "gsap";
import css from "./Header.module.scss";

const Header: FunctionComponent = () => {
  const { t } = useLanguage();
  const chromeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.fromTo(
      chromeRef.current,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.35 }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.1"
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35 },
        "-=0.18"
      )
      .fromTo(
        navRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.3 },
        "-=0.12"
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <header className={css.root} role="banner">
      <div ref={chromeRef} className={css.chrome}>
        <div className={css.titleBar}>
          <div className={css.titleBrand} aria-hidden="true">
            <span className={css.traffic}>
              <span className={css.trafficRed} />
              <span className={css.trafficYellow} />
              <span className={css.trafficGreen} />
            </span>
            <span className={css.appName}>afjaimes</span>
            <span className={css.appSep}>—</span>
            <span className={css.appFile}>portfolio.tsx</span>
          </div>
          <div className={css.themeDock}>
            <ThemeBar />
          </div>
        </div>

        <div className={css.tabRow} aria-hidden="true">
          <span className={css.tabActive}>
            <span className={css.tabDot} />
            portfolio.tsx
          </span>
          <span className={css.tabMeta}>UTF-8</span>
        </div>

        <div className={css.breadcrumb} aria-hidden="true">
          <span className={css.crumbMuted}>src</span>
          <span className={css.crumbSep}>/</span>
          <span className={css.crumbActive}>portfolio.tsx</span>
        </div>
      </div>

      <div className={css.stage}>
        <h1 ref={titleRef} className={css.header}>
          <span className={css.lockup}>
            <span className={css.tag} aria-hidden="true">{`<`}</span>
            <span className={css.name}>Andrés Felipe Jaimes </span>
            <span className={css.tail}>
              Sánchez
              <span className={css.closing} aria-hidden="true">
                <span className={css.tag}>{`/>`}</span>
                <Pointer />
              </span>
            </span>
          </span>
        </h1>
        <p ref={subRef} className={css.subheader}>
          <span className={css.codeLine}>
            <span className={css.kw} aria-hidden="true">
              const
            </span>{" "}
            <span className={css.ident} aria-hidden="true">
              roles
            </span>
            <span className={css.op} aria-hidden="true">
              {" = ["}
            </span>
            <span className={css.string}>
              &quot;{t("header.softwareEngineer")}&quot;
            </span>
            <span className={css.op} aria-hidden="true">
              {", "}
            </span>
            <span className={css.string}>
              &quot;{t("header.uiUxSenior")}&quot;
            </span>
            <span className={css.op} aria-hidden="true">
              {", "}
            </span>
            <span className={css.string}>
              &quot;{t("header.catLover")}&quot;
            </span>
            <span className={css.op} aria-hidden="true">
              {"] as "}
            </span>
            <span className={css.kw} aria-hidden="true">
              const
            </span>
            <span className={css.op} aria-hidden="true">
              ;
            </span>
          </span>
        </p>
      </div>

      <nav
        ref={navRef}
        className={css.socialNav}
        aria-label="Social media links"
      >
        <Social />
      </nav>
    </header>
  );
};

export default Header;
