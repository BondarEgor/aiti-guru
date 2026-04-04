import { Button } from "@ui/button";
import { Checkbox } from "@ui/checkbox";
import { Col } from "@ui/col";
import { Typography } from "@ui/typography";
import s from "./styles.module.css";
import { Separator } from "../separator";
import cn from "classnames";
import Dots from "@icons/dots.svg?react";
import Plus from "@icons/plus.svg?react";
import type { Product } from "@pages/items/api/get-products/api";
import { Row } from "@ui/row";

const EMPTY_DASH = "-";

export const TableRow = ({
  rating,
  price,
  sku,
  title,
  category,
  brand,
  isSelected,
  onSelectProduct,
}: Product & {
  onSelectProduct: () => void;
  isSelected: boolean;
}) => {
  return (
    <>
      <div
        onClick={onSelectProduct}
        className={cn(s.row, isSelected && s.active)}
      >
        <Checkbox checked={isSelected} />

        <div className={s.main}>
          <div className={s.badge} />
          <Col>
            <Typography className={s.title} text={title} />
            <Typography className={s.category} text={category} />
          </Col>
        </div>

        <Typography className={s.brand} text={brand ?? EMPTY_DASH} />
        <Typography text={sku} className={s.sku} />
      <div>
          <span>
            <Typography
              text={rating}
              className={cn(s.rating, rating <= 3.5 && s.low)}
            />
            {"/5"}
          </span>
        </div>

        <div className={s.priceCell}>
          <Typography text={price ?? EMPTY_DASH} />

          <Row alignItems="center" gap={12}>
            <Button icon={Plus} className={s.plus} />
            <Button icon={Dots} className={s.dots} />
          </Row>
        </div>
      </div>

      <Separator />
    </>
  );
};
