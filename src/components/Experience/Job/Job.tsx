import css from "./Job.module.scss";
import { FunctionComponent } from "react";
import { JobProps } from "./Job.proptypes";

const Job: FunctionComponent<JobProps> = ({
  jobTitle,
  description,
  technologies = [],
  techLabel = "Technologies",
}) => {
  return (
    <div className={css.container}>
      <p className={css.company}>
        <span className={css.punct} aria-hidden="true">
          {"<"}
        </span>
        <span className={css.tag}>{jobTitle}</span>
        <span className={css.punct} aria-hidden="true">
          {" />"}
        </span>
      </p>
      <p className={css.description}>{description}</p>
      {technologies.length > 0 && (
        <ul className={css.techList} aria-label={techLabel}>
          {technologies.map((tech) => (
            <li key={tech} className={css.techChip}>
              {tech}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Job;
