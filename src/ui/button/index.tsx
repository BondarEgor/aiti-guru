import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { SVG } from "@model/svg";
import { Row } from "@ui/row";
import s from "./styles.module.css";
import cn from "classnames";
type Color = "primary" | "secondary";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
  icon?: SVG;
  color?: Color;
  commandfor?: string;
  command?: "close" | "show-modal";
  loading?: boolean;
};

export const Button = ({
  color = "secondary",
  icon: Icon,
  children,
  className,
  loading,
  type = "button",
  ...rest
}: Props) => {
  return (
    <button
      {...rest}
      type={type}
      disabled={loading || rest.disabled}
      className={cn(s.button, s[color], loading && s.loading, className)}
    >
      {loading && (
        <span className={s.spinner}>
          <div className={s.spinnerIcon} />
        </span>
      )}

      <Row className={s.content} gap={15}>
        {Icon && <Icon />}
        {children}
      </Row>
    </button>
  );
};
