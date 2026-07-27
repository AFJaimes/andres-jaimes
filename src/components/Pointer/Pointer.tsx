import { FunctionComponent } from "react";
import css from "./Pointer.module.scss";

const Pointer: FunctionComponent = () => {
  return (
    <span className={css.root} aria-hidden="true">
      █
    </span>
  );
};

export default Pointer;
