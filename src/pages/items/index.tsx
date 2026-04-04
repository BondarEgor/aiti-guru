import s from "./styles.module.css";
import { Col } from "@ui/col";
import { Header } from "./ui/header";
import { MainWrapper } from "./ui/main-wrapper";

export const Items = () => {
  return (
    <Col className={s.layout}>
      <Col flex={1} gap={30}>
        <Header />

        <MainWrapper />
      </Col>
    </Col>
  );
};
