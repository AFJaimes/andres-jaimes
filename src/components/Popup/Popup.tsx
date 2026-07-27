import css from "./Popup.module.scss";
import {
  FunctionComponent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { PopupProps } from "./Popup.proptypes";
import { useLanguage } from "contexts/LanguageContext";
import { gsap } from "gsap";

let popupTitleId = 0;

const Popup: FunctionComponent<PopupProps> = ({
  handleClose,
  open,
  title,
  children,
}) => {
  const { t } = useLanguage();
  const titleIdRef = useRef(`popup-title-${++popupTitleId}`);
  const titleId = titleIdRef.current;
  const [rendered, setRendered] = useState(open);
  const [portalReady, setPortalReady] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const fileName = `${title.replace(/\s+/g, "")}.tsx`;

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (open) {
      setRendered(true);
    }
  }, [open]);

  useEffect(() => {
    if (!rendered || !portalReady) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const backdrop = backdropRef.current;
    const modal = modalRef.current;
    if (!backdrop || !modal) return;

    timelineRef.current?.kill();

    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      document.body.style.overflow = "hidden";

      if (prefersReducedMotion) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(modal, { opacity: 1, y: 0, scale: 1 });
        closeBtnRef.current?.focus();
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => closeBtnRef.current?.focus(),
      });
      timelineRef.current = tl;

      tl.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.22 }
      ).fromTo(
        modal,
        { opacity: 0, y: 22, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.34 },
        "-=0.08"
      );

      return;
    }

    const finishClose = () => {
      document.body.style.overflow = "";
      setRendered(false);
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    };

    if (prefersReducedMotion) {
      finishClose();
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.in" },
      onComplete: finishClose,
    });
    timelineRef.current = tl;

    tl.to(modal, { opacity: 0, y: 14, scale: 0.97, duration: 0.2 }).to(
      backdrop,
      { opacity: 0, duration: 0.16 },
      "<0.04"
    );
  }, [open, rendered, portalReady]);

  useEffect(() => {
    if (!open || !rendered) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [open, rendered, handleClose]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (!rendered || !portalReady) return null;

  return createPortal(
    <div
      ref={backdropRef}
      className={css.backdrop}
      onClick={handleClose}
      style={{ opacity: 0 }}
    >
      <div
        ref={modalRef}
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        style={{ opacity: 0 }}
      >
        <div className={css.titleBar}>
          <div className={css.titleBrand}>
            <span className={css.traffic} aria-hidden="true">
              <button
                type="button"
                className={`${css.trafficBtn} ${css.trafficRed}`}
                onClick={handleClose}
                aria-label={t("common.closeModal")}
                ref={closeBtnRef}
              />
              <span className={css.trafficYellow} />
              <span className={css.trafficGreen} />
            </span>
            <span className={css.appName}>afjaimes</span>
            <span className={css.appSep} aria-hidden="true">
              —
            </span>
            <span className={css.appFile}>preview</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className={css.closeBtn}
            aria-label={t("common.closeModal")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className={css.tabRow} aria-hidden="true">
          <span className={css.tabActive}>
            <span className={css.tabDot} />
            <span className={css.tabLabel}>{fileName}</span>
          </span>
          <span className={css.tabMeta}>readonly · preview</span>
        </div>

        <h2 id={titleId} className={css.srOnly}>
          {title}
        </h2>

        <div className={css.content}>{children}</div>

        <footer className={css.statusBar} aria-hidden="true">
          <span className={css.statusItem}>
            <span className={css.statusAccent}>●</span> Preview
          </span>
          <span className={css.statusItem}>{title}</span>
          <span className={css.statusItem}>UTF-8</span>
        </footer>
      </div>
    </div>,
    document.body
  );
};

export default Popup;
