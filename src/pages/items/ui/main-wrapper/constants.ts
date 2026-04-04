import type { SortBy } from '@pages/items/api/get-products/use-get-products';

export const FILTERS: Array<{ id: SortBy; value: string; }> = [
  {
    id: "title",
    value: "Наименование",
  },
  {
    id: "brand",
    value: "Вендор",
  },
  {
    id: "sku",
    value: "Артикул",
  },
  {
    id: "rating",
    value: "Оценка",
  },
  {
    id: "price",
    value: "Цена, ₽",
  },
];
