import css from "./About.module.scss";
import { FunctionComponent, useRef, useEffect, useState } from "react";
import { useLanguage } from "contexts/LanguageContext";
import Pointer from "components/Pointer/Pointer";
import { gsap } from "gsap";

const About: FunctionComponent = () => {
  const { t } = useLanguage();
  const descriptionText = t("about.description");
  const paragraphs = descriptionText.split("\n\n");

  const sectionRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const animatedTextRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [lineCount, setLineCount] = useState(8);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    const codeEl = codeRef.current;
    if (!codeEl) return;

    const syncGutter = () => {
      const styles = window.getComputedStyle(codeEl);
      const lineHeight = parseFloat(styles.lineHeight);
      const usable =
        Number.isFinite(lineHeight) && lineHeight > 0
          ? lineHeight
          : parseFloat(styles.fontSize) * 1.65;
      const next = Math.max(1, Math.round(codeEl.scrollHeight / usable));
      setLineCount((prev) => (prev === next ? prev : next));
    };

    syncGutter();
    const observer = new ResizeObserver(syncGutter);
    observer.observe(codeEl);
    return () => observer.disconnect();
  }, [descriptionText, reducedMotion]);

  useEffect(() => {
    hasAnimatedRef.current = false;

    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    if (animatedTextRef.current) {
      animatedTextRef.current.innerHTML = "";
    }

    if (reducedMotion) {
      hasAnimatedRef.current = true;
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const paragraphsForAnimation = descriptionText.split("\n\n");

    const runAnimation = () => {
      const animatedTextElement = animatedTextRef.current;
      if (!animatedTextElement || hasAnimatedRef.current) return;

      hasAnimatedRef.current = true;
      animatedTextElement.innerHTML = "";

      if (paneRef.current) {
        gsap.fromTo(
          paneRef.current,
          { opacity: 0.72, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
        );
      }

      const tl = gsap.timeline();
      timelineRef.current = tl;

      const baseDelay = 0.007;
      let totalDelay = 0;

      paragraphsForAnimation.forEach((paragraph, paragraphIndex) => {
        const words = paragraph.split(/(\s+)/);
        const totalWords = words.length;
        let lastWordDelay = 0;

        for (let i = 0; i < totalWords; i++) {
          const progress = i / Math.max(totalWords - 1, 1);
          const easeInOut =
            progress < 0.5
              ? 2 * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          const delayVariation = baseDelay * (0.9 + easeInOut * 0.2);
          const currentDelay = totalDelay + i * delayVariation;
          lastWordDelay = currentDelay;

          tl.call(
            () => {
              let currentText = "";
              for (let j = 0; j <= i; j++) {
                currentText += words[j];
              }

              const existingParagraph = animatedTextElement.querySelector(
                `[data-paragraph="${paragraphIndex}"]`
              );
              if (existingParagraph) {
                existingParagraph.textContent = currentText;
              } else {
                const paragraphElement = document.createElement("span");
                paragraphElement.setAttribute(
                  "data-paragraph",
                  paragraphIndex.toString()
                );
                paragraphElement.textContent = currentText;
                animatedTextElement.appendChild(paragraphElement);
              }
            },
            undefined,
            currentDelay
          );
        }

        totalDelay = lastWordDelay + baseDelay;

        if (paragraphIndex < paragraphsForAnimation.length - 1) {
          tl.call(
            () => {
              const existingBr = animatedTextElement.querySelector(
                `[data-paragraph-break="${paragraphIndex}"]`
              );
              if (!existingBr) {
                const br1 = document.createElement("br");
                const br2 = document.createElement("br");
                br1.setAttribute(
                  "data-paragraph-break",
                  paragraphIndex.toString()
                );
                br2.setAttribute(
                  "data-paragraph-break",
                  paragraphIndex.toString()
                );
                animatedTextElement.appendChild(br1);
                animatedTextElement.appendChild(br2);
              }
            },
            undefined,
            totalDelay
          );
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
    };
  }, [descriptionText, reducedMotion]);

  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <section
      ref={sectionRef}
      className={css.root}
      aria-labelledby="about-heading"
    >
      <div ref={paneRef} className={css.pane}>
        <div className={css.paneHeader} aria-hidden="true">
          <span className={css.paneTab}>
            <span className={css.tabDot} />
            About.tsx
          </span>
          <span className={css.paneMeta}>export</span>
        </div>

        <div className={css.editor}>
          <div className={css.gutter} aria-hidden="true">
            {lineNumbers.map((n) => (
              <span key={n} className={css.lineNo}>
                {n}
              </span>
            ))}
          </div>

          <div ref={codeRef} className={css.code}>
            <h2 id="about-heading" className={css.signature} title="about me">
              <span className={css.kw}>const</span>
              <span className={css.component}> About</span>
              <span className={css.op} aria-hidden="true">
                {" = ("}
              </span>
              <span className={css.param}>me</span>
              <span className={css.op} aria-hidden="true">
                {") => {"}
              </span>
            </h2>

            <div className={css.returnLine} aria-hidden="true">
              <span className={css.kw}>return</span>
              <span className={css.op}>{" ("}</span>
            </div>

            <article className={css.body}>
              <p className={css.description} aria-live="polite" aria-atomic="true">
                <span className={css.stringOpen} aria-hidden="true">
                  `
                </span>
                {reducedMotion ? (
                  <span className={css.animatedText}>
                    {paragraphs.map((paragraph, index) => (
                      <span key={index}>
                        {paragraph}
                        {index < paragraphs.length - 1 && (
                          <>
                            <br />
                            <br />
                          </>
                        )}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span ref={animatedTextRef} className={css.animatedText} />
                )}
                <span className={css.pointer}>
                  <Pointer />
                </span>
                <span className={css.stringClose} aria-hidden="true">
                  `
                </span>
              </p>
              <span className="sr-only">{descriptionText}</span>
            </article>

            <div className={css.closers} aria-hidden="true">
              <div>
                <span className={css.op}>{")"}</span>
                <span className={css.punct}>;</span>
              </div>
              <div className={css.brace}>{"}"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
