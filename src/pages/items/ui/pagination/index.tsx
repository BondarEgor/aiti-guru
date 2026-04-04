import { Row } from "@ui/row";
import { Typography } from "@ui/typography";
import s from "./styles.module.css";
import cn from "classnames";
import CaretLeft from "@icons/caret-left.svg?react";
import CaretRight from "@icons/caret-right.svg?react";
import type { PaginationState } from "./use-pagination";
import { ITEMS_PER_PAGE } from "@pages/items/constants";

export const Pagination = ({
  total,
  end,
  page,
  start,
  onNext,
  onPrev,
  isLeftDisabled,
  isRightDisabled,
  onPageClick,
}: PaginationState) => {
  return (
    <Row flex={1} justifyContent="space-between">
      <Typography text={`Показано ${start}-${end} из ${total}`} />

      <Row gap={16}>
        <CaretLeft
          className={cn(s.caret, isLeftDisabled && s.disabled)}
          onClick={onPrev}
        />

        <Row gap={8}>
          {Array.from({ length: Math.round(total / ITEMS_PER_PAGE) })
            .map((_, idx) => idx + 1)
            .map((i, idx) => (
              <div
                onClick={() => onPageClick(i)}
                className={cn(s.number, i === page && s.active)}
                key={idx}
              >
                {i}
              </div>
            ))}
        </Row>

        <CaretRight
          className={cn(s.caret, isRightDisabled && s.disabled)}
          onClick={onNext}
        />
      </Row>
    </Row>
  );
};
