import s from "./styles.module.css";
import Logo from "@icons/logo.svg?react";
import { Col } from "@ui/col";
import { Typography } from "@ui/typography";
import { Input } from "@ui/Input";
import { Checkbox } from "@ui/checkbox";
import { Button } from "@ui/button";
import { useAuthForm } from "./use-auth-form";
import cn from "classnames";
import User from "@icons/user.svg?react";
import Lock from "@icons/lock.svg?react";
import EyeOff from "@icons/eye-off.svg?react";
import EyeOn from "@icons/eye-on.svg?react";
import { Row } from "@ui/row";
import { useState } from "react";

interface Props {
  onSuccess: () => void;
}

const ICONS_MAP = {
  text: EyeOn,
  password: EyeOff,
};

export const AuthForm = ({ onSuccess }: Props) => {
  const [inputType, setInputType] = useState<"text" | "password">("password");

  const {
    passwordInput,
    loginInput,
    saveCheckbox,
    loading,
    error,
    resetError,
    handleOnSubmit,
  } = useAuthForm({
    onSuccess,
  });

  console.log(loading, " wtf");

  const config = [
    {
      field: loginInput,
      iconLeft: User,
    },
    {
      field: passwordInput,
      iconLeft: Lock,
      type: inputType,
      iconRight: {
        svg: ICONS_MAP[inputType],
        onClick: () =>
          setInputType((prev) => (prev === "password" ? "text" : "password")),
      },
    },
  ];

  return (
    <div className={s.layout}>
      <div className={s.container}>
        <div className={cn(s.wrapper, error && s.error)}>
          <Col gap={32} alignItems="center">
            <div className={s.iconWrapper}>
              <Logo />
            </div>

            <Col gap={12} alignItems="center">
              <Typography
                className={s.title}
                as="h1"
                text={"Добро пожаловать!"}
              />
              <Typography
                className={s.subtitle}
                text={"Пожалуйста, авторизируйтесь"}
              />
            </Col>

            <form
              onChange={resetError}
              onSubmit={handleOnSubmit}
              className={s.form}
            >
              <Col gap={16}>
                {config.map(({ field, ...rest }, idx) => (
                  <Input key={idx} {...field} {...rest} />
                ))}
              </Col>
              <Checkbox {...saveCheckbox} />
              <Button
                loading={loading}
                color="primary"
                children={"Войти"}
                type="submit"
              />

              <Row
                justifyContent="center"
                className={cn(s.errorWrapper, !!error && s.shown)}
              >
                {error && <Typography className={s.error} text={error} />}
              </Row>

              <Row gap={10}>
                <div className={s.separator} />
                <Typography text="или" className={s.or} />
                <div className={s.separator} />
              </Row>
            </form>

            <Row gap={2}>
              <Typography className={s.new} text="Нет аккаунта?" />
              <a
                href=""
                className={s.create}
                onClick={(e) => e.preventDefault()}
              >
                {"Создать"}
              </a>
            </Row>
          </Col>
        </div>
      </div>
    </div>
  );
};
