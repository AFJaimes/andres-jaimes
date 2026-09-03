import { Grid } from "@material-ui/core";
import Card from "components/Card/Card";
import {
  FunctionComponent,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { useLanguage } from "contexts/LanguageContext";
import { gsap } from "gsap";
import ArraysObjects from "./ArraysObjects/ArraysObjects";
import AnimationPlayground from "./AnimationPlayground/AnimationPlayground";
import DvdScreensaver from "./DvdScreensaver/DvdScreensaver";
import Fincaraiz from "./Fincaraiz/Fincaraiz";
import FlexboxPlayground from "./FlexboxPlayground/FlexboxPlayground";
import Nba from "./Nba/Nba";
import css from "./Projects.module.scss";
import Abbvie from "./Abbvie/Abbvie";
import Xfinity from "./Xfinity/Xfinity";
import Stellantis from "./Stellantis/Stellantis";
import KeyboardShowcase from "./KeyboardShowcase/KeyboardShowcase";
import Akoya from "./Akoya/Akoya";
import UiUxPlaybook from "./UiUxPlaybook/UiUxPlaybook";
import Coltcg from "./Coltcg/Coltcg";
import Matria from "./Matria/Matria";
import VirtualPetEvolved from "./VirtualPetEvolved/VirtualPetEvolved";
import VirtualPetCreator from "./VirtualPetCreator/VirtualPetCreator";

type ProjectCard = {
  key: string;
  image?: string;
  text: string;
  title: string;
  component: ReactNode;
  noPopup?: boolean;
};

const Projects: FunctionComponent = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const startedRef = useRef(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  const otherWorks: ProjectCard[] = [
    {
      key: "matria",
      image: "/matria.png",
      text: t("projects.matria.text"),
      title: t("projects.matria.title"),
      component: <Matria />,
    },
    {
      key: "coltcg",
      image: "/coltcg.png",
      text: t("projects.coltcg.text"),
      title: t("projects.coltcg.title"),
      component: <Coltcg />,
    },
    {
      key: "uiUxPlaybook",
      image: "/uiuxplaybook.png",
      text: t("projects.uiUxPlaybook.text"),
      title: t("projects.uiUxPlaybook.title"),
      component: <UiUxPlaybook />,
    },
    {
      key: "fincaraiz",
      image: "/fincaraiz.png",
      text: t("projects.fincaraiz.text"),
      title: t("projects.fincaraiz.title"),
      component: <Fincaraiz />,
    },
    {
      key: "nba",
      image: "/nba75.png",
      text: t("projects.nba.text"),
      title: t("projects.nba.title"),
      component: <Nba />,
    },
    {
      key: "xfinity",
      image: "/xfinity.png",
      text: t("projects.xfinity.text"),
      title: t("projects.xfinity.title"),
      component: <Xfinity />,
    },
    {
      key: "stellantis",
      image: "/stellantis.png",
      text: t("projects.stellantis.text"),
      title: t("projects.stellantis.title"),
      component: <Stellantis />,
    },
    {
      key: "abbvie",
      image: "/abbvie.jpeg",
      text: t("projects.abbvie.text"),
      title: t("projects.abbvie.title"),
      component: <Abbvie />,
    },
    {
      key: "akoya",
      image: "/Fintechs hero image.svg",
      text: t("projects.akoya.text"),
      title: t("projects.akoya.title"),
      component: <Akoya />,
    },
  ];

  const hobbyProjects: ProjectCard[] = [
    {
      key: "virtualPet",
      image: "/virtual-pet-evolved.png",
      text: t("projects.virtualPet.text"),
      title: t("projects.virtualPet.title"),
      component: <VirtualPetEvolved />,
    },
    {
      key: "virtualPetCreator",
      image: "/virtual-pet-creator-card.svg",
      text: t("projects.virtualPetCreator.text"),
      title: t("projects.virtualPetCreator.title"),
      component: <VirtualPetCreator />,
    },
    {
      key: "arraysObjects",
      image: "/arraysScreenshot.png",
      text: t("projects.arraysObjects.text"),
      title: t("projects.arraysObjects.title"),
      component: <ArraysObjects />,
    },
    {
      key: "flexbox",
      image: "/flexbox.png",
      text: t("projects.flexbox.text"),
      title: t("projects.flexbox.title"),
      component: <FlexboxPlayground />,
    },
    {
      key: "animations",
      image: "/animationsShowcase.png",
      text: t("projects.animations.text"),
      title: t("projects.animations.title"),
      component: <AnimationPlayground />,
    },
    {
      key: "dvd",
      image: "/dvdCard.png",
      text: t("projects.dvd.text"),
      title: t("projects.dvd.title"),
      component: <DvdScreensaver />,
    },
    {
      key: "keyboard",
      text: t("projects.keyboard.text"),
      title: t("projects.keyboard.title"),
      component: <KeyboardShowcase />,
      noPopup: true,
    },
  ];

  const totalCards = otherWorks.length + hobbyProjects.length;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || startedRef.current) return;
          startedRef.current = true;

          const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            onComplete: () => setHasAnimated(true),
          });

          if (paneRef.current) {
            tl.fromTo(
              paneRef.current,
              { opacity: 0.78, y: 12 },
              { opacity: 1, y: 0, duration: 0.35 }
            );
          }

          tl.fromTo(
            cards,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.36,
              stagger: 0.05,
            },
            "-=0.08"
          );

          observer.disconnect();
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  const renderCard = (project: ProjectCard, index: number) => (
    <Grid item xs={12} sm={6} md={4} lg={3} key={project.key}>
      <div
        ref={(el) => {
          cardRefs.current[index] = el;
        }}
        className={css.cardSlot}
        style={hasAnimated ? undefined : { opacity: 0 }}
      >
        <Card
          image={project.image}
          text={project.text}
          title={project.title}
          component={project.component}
          noPopup={project.noPopup}
        />
      </div>
    </Grid>
  );

  return (
    <section
      ref={sectionRef}
      className={css.root}
      aria-labelledby="projects-heading"
    >
      <div ref={paneRef} className={css.pane}>
        <div className={css.paneHeader} aria-hidden="true">
          <span className={css.paneTab}>
            <span className={css.tabDot} />
            Projects.tsx
          </span>
          <span className={css.paneMeta}>
            {totalCards} exports · gallery
          </span>
        </div>

        <div className={css.code}>
          <div className={css.band}>
            <h2 id="projects-heading" className={css.signature}>
              <span className={css.kw}>const</span>
              <span className={css.ident}> otherWorks</span>
              <span className={css.op} aria-hidden="true">
                {" = ["}
              </span>
            </h2>
            <p className={css.bandHint}>{t("projects.otherWorks")}</p>

            <Grid container className={css.gridContainer}>
              {otherWorks.map((project, index) =>
                renderCard(project, index)
              )}
            </Grid>

            <div className={css.closers} aria-hidden="true">
              <span className={css.brace}>{"]"}</span>
              <span className={css.punct}>;</span>
            </div>
          </div>

          <div className={css.band}>
            <h3 className={css.signatureSecondary}>
              <span className={css.comment}>{"// "}</span>
              <span className={css.kw}>const</span>
              <span className={css.ident}> hobbyProjects</span>
              <span className={css.op} aria-hidden="true">
                {" = ["}
              </span>
            </h3>
            <p className={css.bandHint}>{t("projects.hobbyProjects")}</p>

            <Grid container className={css.gridContainer}>
              {hobbyProjects.map((project, index) =>
                renderCard(project, otherWorks.length + index)
              )}
            </Grid>

            <div className={css.closers} aria-hidden="true">
              <span className={css.brace}>{"]"}</span>
              <span className={css.punct}>;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
