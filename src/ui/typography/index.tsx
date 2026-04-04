import cn from "classnames";
import type { ElementType } from "react";

export const Typography = ({
  text,
  className,
  as: Tag = "span",
  id,
}: {
  className?: string;
  text: string | number;
  as?: ElementType;
  id?: string;
}) => {
  return (
    <Tag className={cn(className)} id={id}>
      {text}
    </Tag>
  );
};
