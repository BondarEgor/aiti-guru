import { useId } from "react";
import s from "./styles.module.css";
import type { CheckboxProps } from "./types";
import { Typography } from "@ui/typography";
import { Row } from "@ui/row";

export const Checkbox = ({
  onChange,
  label,
  required,
  checked,
}: CheckboxProps) => {
  const id = useId();

  return (
    <Row as={"label"} gap={10} className={s.container}>
      <input
        className={s.checkbox}
        type="checkbox"
        onChange={onChange}
        aria-labelledby={id}
        checked={checked}
        aria-required={required}
        required={required}
      />
      {label && <Typography className={s.label} text={label} id={id} />}
    </Row>
  );
};
