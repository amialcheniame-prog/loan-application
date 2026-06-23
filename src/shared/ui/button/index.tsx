import clsx from "clsx";
import { ButtonHTMLAttributes, FC } from "react";

import cls from "./Button.module.scss";

export type ButtonTheme = "primary" | "secondary";
export type ButtonType = "button" | "submit" | "reset";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  theme?: ButtonTheme;
  type?: ButtonType;
}

export const Button: FC<ButtonProps> = (props) => {
  const {
    className,
    children,
    theme = "secondary",
    type = "button",
    ...otherProps
  } = props;

  return (
    <button
      type={type === "submit" ? "submit" : "button"}
      className={clsx(cls.button, cls[theme], "button", className)}
      {...otherProps}
    >
      {children}
    </button>
  );
};
