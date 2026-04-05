import { Typography } from "@ui/typography";
import s from "./styles.module.css";
import type { InputProps } from "./types";
import { useId } from "react";
import Clear from "@icons/clear.svg?react";
import { Row } from "@ui/row";

export const Input = ({
  maxWidth,
  label,
  onInput,
  required,
  iconLeft: IconLeft,
  iconRight,
  value,
  placeholder,
  type,
}: InputProps) => {
  const id = useId();

  return (
    <label style={{ maxWidth }} className={s.container}>
      {label && <Typography id={id} text={label} className={s.label} />}
      <Row gap={14} className={s.inputWrapper}>
        {IconLeft && <IconLeft />}

        <input
          placeholder={placeholder}
          type={type}
          value={value}
          className={s.input}
          aria-labelledby={id}
          onInput={(e) => onInput((e.target as HTMLInputElement).value)}
          required={required}
          aria-required={required}
        />

        <div className={s.rightIcon}>
          {iconRight ? (
            <iconRight.svg onClick={iconRight.onClick} />
          ) : (
            value && <Clear onClick={() => onInput("")} />
          )}
        </div>
      </Row>
    </label>
  );
};
