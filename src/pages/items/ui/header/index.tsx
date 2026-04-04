import { Row } from "@ui/row";
import { Typography } from "@ui/typography";
import { Input } from "@ui/Input";
import s from "./styles.module.css";
import { useInput } from "@ui/Input/use-input";

export const Header = () => {
  const input = useInput({
    placeholder: "Найти",
  });

  return (
    <header className={s.header}>
      <Row
        maxWidth={1456}
        justifyContent="space-between"
        flex={1}
        alignItems="center"
      >
        <Typography as={"h1"} text="Товары" />
        <Input {...input} maxWidth={1024} />
      </Row>
    </header>
  );
};
