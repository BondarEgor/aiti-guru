import { Input } from "@ui/Input";
import s from "./styles.module.css";
import { useInput } from "@ui/Input/use-input";
import { Col } from "@ui/col";
import { Row } from "@ui/row";
import { Button } from "@ui/button";
import { useForm } from "../../../../features/auth-form/use-form";
import { useCallback, useRef } from "react";

export const AddItemModal = ({ onOpenToast }: { onOpenToast: () => void }) => {
  const name = useInput({ placeholder: "Наименование" });
  const price = useInput({ placeholder: "Цена" });
  const vendor = useInput({ placeholder: "Вендор" });
  const article = useInput({ placeholder: "Артикул" });

  const ref = useRef<HTMLDialogElement>(null);

  const closeDialog = useCallback(() => {
    if (ref.current) {
      ref.current.close();
    }
  }, []);

  const { handleOnSubmit, handleReset } = useForm({
    onSubmit: () => {
      closeDialog();
      onOpenToast();
    },
    fields: [name, price, vendor, article],
  });

  return (
    <dialog ref={ref} className={s.dialog} id="add-item" onClose={handleReset}>
      <form onSubmit={handleOnSubmit}>
        <Col gap={16}>
          <h3>Добавьте товар</h3>

          <Col gap={8}>
            {[name, price, vendor, article].map((props, idx) => (
              <Input {...props} key={idx} />
            ))}
          </Col>

          <Row gap={10}>
            <Button type="submit" color="primary">
              Добавить
            </Button>

            <Button type="button" onClick={handleReset}>
              Сбросить
            </Button>
            <Button type="button" onClick={closeDialog}>
              Закрыть
            </Button>
          </Row>
        </Col>
      </form>
    </dialog>
  );
};
