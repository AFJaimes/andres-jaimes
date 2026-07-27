import css from "./Header.module.scss";
import { FunctionComponent } from "react";
import { HeaderProps } from "./Header.proptypes";

const Header: FunctionComponent<HeaderProps> = ({ ...job }) => {
  return (
    <div className={css.container}>
      <p className={css.range}>
        <span className={css.date}>{job.initialDate}</span>
        <span className={css.rangeOp} aria-hidden="true">
          {" <=> "}
        </span>
        <span className={css.date}>{job.finalDate}</span>
      </p>
      <p className={css.role}>{job.job}</p>
    </div>
  );
};

export default Header;
