import { FunctionComponent, useRef, useEffect } from "react";
import { useLanguage } from "contexts/LanguageContext";
import experience from "data/experience.json";
import css from "./Experience.module.scss";
import Header from "./Header/Header";
import Job from "./Job/Job";
import TimelineIcon from "./TimelineIcon/TimelineIcon";
import { gsap } from "gsap";

const companyKeyMap: Record<string, string> = {
  GoDaddy: "godaddy",
  BairesDev: "bairesdev",
  "HUGE INC.": "huge",
  "FINCARAIZ.COM.CO": "fincaraiz",
  "ISMOCOL S.A": "ismocol",
  "BUCARAMANGA CITY HALL": "bucaramanga",
  IMAGENGROUP: "imagengroup",
};

const Experience: FunctionComponent = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const jobRefs = useRef<(HTMLElement | null)[]>([]);
  const hasAnimatedRef = useRef(false);
  const roleCount = experience.length;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      jobRefs.current.forEach((ref) => {
        if (ref) {
          ref.style.opacity = "1";
          ref.style.transform = "none";
        }
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimatedRef.current) return;
          hasAnimatedRef.current = true;

          const rows = jobRefs.current.filter(Boolean) as HTMLElement[];
          const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

          if (paneRef.current) {
            tl.fromTo(
              paneRef.current,
              { opacity: 0.75, y: 10 },
              { opacity: 1, y: 0, duration: 0.35 }
            );
          }

          rows.forEach((row, index) => {
            const content = row.querySelector<HTMLElement>(
              `[data-exp="content"]`
            );
            const node = row.querySelector<HTMLElement>(`[data-exp="node"]`);
            const connector = row.querySelector<HTMLElement>(
              `[data-exp="connector"]`
            );
            const rowAt = index === 0 ? "-=0.05" : "+=0.08";

            tl.fromTo(
              row,
              { opacity: 0 },
              { opacity: 1, duration: 0.18 },
              rowAt
            );

            if (node) {
              tl.fromTo(
                node,
                { opacity: 0, scale: 0.55 },
                { opacity: 1, scale: 1, duration: 0.28 },
                "<"
              );
            }

            if (connector) {
              tl.fromTo(
                connector,
                { scaleY: 0 },
                {
                  scaleY: 1,
                  duration: 0.38,
                  transformOrigin: "top center",
                },
                "<0.05"
              );
            }

            if (content) {
              tl.fromTo(
                content,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.34 },
                "<0.04"
              );
            }
          });

          observer.disconnect();
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={css.root}
      aria-labelledby="experience-heading"
    >
      <div ref={paneRef} className={css.pane}>
        <div className={css.paneHeader} aria-hidden="true">
          <span className={css.paneTab}>
            <span className={css.tabDot} />
            Experience.tsx
          </span>
          <span className={css.paneMeta}>
            {roleCount} roles · timeline
          </span>
        </div>

        <div className={css.code}>
          <h2 id="experience-heading" className={css.signature}>
            <span className={css.kw}>let</span>
            <span className={css.ident}> career</span>
            <span className={css.op} aria-hidden="true">
              {" = ["}
            </span>
          </h2>

          <div className={css.timeline}>
            {experience.map((job, index) => {
              const companyKey = companyKeyMap[job.companyName] || "";
              const translatedJobTitle = companyKey
                ? t(`experience.jobs.${companyKey}.jobTitle`)
                : job.jobTitle;
              const translatedDescription = companyKey
                ? t(`experience.jobs.${companyKey}.description`)
                : job.jobDescription;
              const finalDate =
                job.finalDate === "TODAY"
                  ? t("experience.today")
                  : job.finalDate;
              const isLast = index === experience.length - 1;
              const isActive = index === 0;

              return (
                <article
                  key={`${job.companyName}-${job.initialDate}`}
                  ref={(el) => {
                    jobRefs.current[index] = el;
                  }}
                  className={`${css.jobRow} ${isActive ? css.jobRowActive : ""}`}
                  style={{ opacity: 0 }}
                >
                  <div className={css.railCol} data-exp="rail">
                    <TimelineIcon
                      icon={job.iconPath}
                      last={isLast}
                      active={isActive}
                    />
                  </div>

                  <div className={css.contentCol} data-exp="content">
                    <Header
                      initialDate={job.initialDate}
                      finalDate={finalDate}
                      job={translatedJobTitle}
                    />
                    <Job
                      description={translatedDescription}
                      jobTitle={job.companyName}
                      technologies={job.technologies}
                      techLabel={t("experience.technologies")}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <div className={css.closers} aria-hidden="true">
            <span className={css.brace}>{"]"}</span>
            <span className={css.punct}>;</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
