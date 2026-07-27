import css from "./TimelineIcon.module.scss";
import { FunctionComponent } from "react";
import { TimelineIconProps } from "./TimelineIcon.proptypes";

const TimelineIcon: FunctionComponent<TimelineIconProps> = ({
  icon,
  last,
  active = false,
}) => {
  return (
    <div className={`${css.rail} ${active ? css.railActive : ""}`}>
      <span
        className={`${css.circle} ${active ? css.circleActive : ""}`}
        data-exp="node"
      >
        <svg
          className={css.icon}
          focusable="false"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d={icon} />
        </svg>
      </span>
      {!last && (
        <span className={css.line} data-exp="connector" aria-hidden="true" />
      )}
    </div>
  );
};

export default TimelineIcon;
