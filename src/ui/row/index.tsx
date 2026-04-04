import type { CSSProperties, ElementType, ReactNode } from "react";
import s from "./styles.module.css";
import cn from "classnames";

type Props = Partial<
  Pick<CSSProperties, "gap" | "flex" | "justifyContent" | "alignItems">
> & {
  children: ReactNode;
  className?: string;
  maxWidth?: number;
  as?: ElementType;
  onClick?: () => void;
};

export const Row = ({
  className,
  onClick,
  children,
  maxWidth,
  alignItems = "center",
  as: Tag = "div",
  ...rest
}: Props) => {
  return (
    <Tag
      onClick={onClick}
      className={cn(s.row, className)}
      style={{ ...rest, alignItems, maxWidth }}
    >
      {children}
    </Tag>
  );
};
