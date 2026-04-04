import { Col } from "@ui/col";
import { Pagination } from "../pagination";
import { Separator } from "../separator";
import { TableRow } from "../table-row";
import s from "./styles.module.css";
import {
  type ProductsInfo,
  type SortBy,
} from "@pages/items/api/get-products/use-get-products";
import { usePagination } from "../pagination/use-pagination";
import type { Dispatch, SetStateAction } from "react";

type Props = Pick<ProductsInfo, "products" | "total"> & {
  page: number;
  chosenFilter: SortBy | null;
  onPageChange: (page: number) => void;
  onSelectProduct: Dispatch<SetStateAction<Set<number>>>;
  selectedItems: Set<number>;
};

export const ProductsTable = ({
  products,
  total,
  selectedItems,
  onPageChange,
  onSelectProduct,
  page,
}: Props) => {
  const pagination = usePagination({ total, page, onPageChange });

  return (
    <main className={s.main}>
      <Col flex={1} gap={40}>
        <Col flex={1}>
          <Separator />

          {products.map(({ id: productId, ...product }) => (
            <TableRow
              {...product}
              id={productId}
              onSelectProduct={() =>
                onSelectProduct((prev) => {
                  const next = new Set(prev);

                  if (next.has(productId)) {
                    next.delete(productId);
                  } else {
                    next.add(productId);
                  }

                  return next;
                })
              }
              isSelected={selectedItems.has(productId)}
              key={productId}
            />
          ))}
        </Col>

        {total > 0 && <Pagination {...pagination} />}
      </Col>
    </main>
  );
};
