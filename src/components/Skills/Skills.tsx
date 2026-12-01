import { FunctionComponent, useEffect, useRef } from "react";
import { useLanguage } from "contexts/LanguageContext";
import skills from "data/skills.json";
import { gsap } from "gsap";
import css from "./Skills.module.scss";

const skillKeyMap: Record<string, string> = {
  "Frontend & UI Architecture": "skills.frontend",
  "Backend, Data & Cloud": "skills.backend",
  "Design Systems": "skills.designSystems",
  "AI & Productivity": "skills.aiTools",
  "Tools, SEO & Performance": "skills.toolsPerf",
  Others: "skills.others",
  Languages: "skills.languages",
};

const Skills: FunctionComponent = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const keysRef = useRef<(HTMLSpanElement | null)[]>([]);
  const caretsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const hasAnimatedRef = useRef(false);
  const keyCount = skills.length;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      rowsRef.current.forEach((row) => {
        if (row) {
          row.style.opacity = "1";
          row.style.transform = "none";
        }
      });
      return;
    }

    const clearScan = () => {
      keysRef.current.forEach((el) => el?.classList.remove(css.scanning));
      caretsRef.current.forEach((el) => {
        if (el) {
          el.classList.remove(css.caretActive);
          gsap.set(el, { opacity: 0 });
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimatedRef.current) return;
          hasAnimatedRef.current = true;

          const rows = rowsRef.current.filter(Boolean) as HTMLDivElement[];
          const keys = keysRef.current.filter(Boolean) as HTMLSpanElement[];
          const carets = caretsRef.current.filter(Boolean) as HTMLSpanElement[];
          const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

          if (paneRef.current) {
            tl.fromTo(
              paneRef.current,
              { opacity: 0.75, y: 10 },
              { opacity: 1, y: 0, duration: 0.35 }
            );
          }

          tl.fromTo(
            rows,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.32,
              stagger: 0.06,
            },
            "-=0.08"
          );

          const scanTargets = Math.min(keys.length, carets.length);

          for (let i = 0; i < scanTargets; i++) {
            tl.call(
              () => {
                clearScan();
                keys[i]?.classList.add(css.scanning);
                const caret = carets[i];
                if (caret) {
                  caret.classList.add(css.caretActive);
                  gsap.to(caret, { opacity: 1, duration: 0.12 });
                }
              },
              undefined,
              i === 0 ? "+=0.12" : "+=0.38"
            );
          }

          tl.call(clearScan, undefined, "+=0.4");
          observer.disconnect();
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(sectionEl);
    return () => {
      observer.disconnect();
      clearScan();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={css.root}
      aria-labelledby="skills-heading"
    >
      <div ref={paneRef} className={css.pane}>
        <div className={css.paneHeader} aria-hidden="true">
          <span className={css.paneTab}>
            <span className={css.tabDot} />
            Skills.ts
          </span>
          <span className={css.paneMeta}>
            {keyCount} keys · readonly
          </span>
        </div>

        <div className={css.code}>
          <h2 id="skills-heading" className={css.signature} title="skills">
            <span className={css.kw}>const</span>
            <span className={css.ident}> skills</span>
            <span className={css.op} aria-hidden="true">
              {" = {"}
            </span>
          </h2>

          <div className={css.jsonContent}>
            {skills.map((skill, skillIndex) => {
              const translationKey = skillKeyMap[skill.title] || skill.title;
              const translatedTitle = t(translationKey);

              return (
                <div
                  key={skill.title}
                  className={css.skill}
                  ref={(el) => {
                    rowsRef.current[skillIndex] = el;
                  }}
                >
                  <span
                    className={css.propertyName}
                    ref={(el) => {
                      keysRef.current[skillIndex] = el;
                    }}
                  >
                    &quot;{translatedTitle}&quot;
                    <span
                      className={css.keyCaret}
                      ref={(el) => {
                        caretsRef.current[skillIndex] = el;
                      }}
                      aria-hidden="true"
                    >
                      █
                    </span>
                  </span>
                  <span className={css.op}>: [</span>
                  <span className={css.chipsContainer}>
                    {skill.content.map((value, index) => (
                      <span
                        key={value}
                        className={css.chipWrap}
                        style={{ ["--chip-i" as string]: index }}
                      >
                        <span className={css.chip}>&quot;{value}&quot;</span>
                        {index < skill.content.length - 1 && (
                          <span className={css.comma}>,</span>
                        )}
                      </span>
                    ))}
                  </span>
                  <span className={css.op}>]</span>
                  {skillIndex < skills.length - 1 && (
                    <span className={css.comma}>,</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className={css.closers} aria-hidden="true">
            <span className={css.brace}>{"}"}</span>
            <span className={css.kw}> as</span>
            <span className={css.kw}> const</span>
            <span className={css.punct}>;</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
