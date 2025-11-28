import clsx from "clsx";

import css from "./Icon.module.css";

const Icon = ({ name, w, h, active }) => {
  return (
    <svg
      className={clsx(css.icon, active && css.active, css[name])}
      width={w}
      height={h}
    >
      <use href={`#${name}`}></use>
    </svg>
  );
};

export default Icon;
