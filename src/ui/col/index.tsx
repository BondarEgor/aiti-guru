import type { CSSProperties, ReactNode } from "react";
import s from "./styles.module.css";
import cn from "classnames";

type Props = Partial<
  Pick<
    CSSProperties,
    "flex" | "alignItems" | "alignSelf" | "justifyContent" | "gap"
  >
> & {
  children: ReactNode;
  className?: string;
};
export const Col = ({
  alignSelf,
  alignItems,
  justifyContent,
  children,
  gap,
  flex,
  className,
}: Props) => {
  return (
    <div
      style={{
        gap,
        flex,
        alignSelf,
        alignItems,
        justifyContent,
      }}
      className={cn(s.col, className)}
    >
      {children}
    </div>
  );
};
