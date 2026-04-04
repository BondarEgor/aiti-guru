import { ITEMS_PER_PAGE } from '@pages/items/constants';
import type { Order, SortBy } from './use-get-products';

export type Product = {
  rating: number;
  price: number;
  sku: string;
  title: string;
  category: string;
  brand: string;
  id: number;
};

interface GetProductsReturn {
  total: number;
  products: Product[];
}

export const getProducts = async ({ page = 1, order, sortBy, }: {
  page: number,
  sortBy: SortBy | null;
  order: Order | null;
}): Promise<GetProductsReturn> => {
  const params = new URLSearchParams({
    skip: String((page - 1) * ITEMS_PER_PAGE),
    limit: String(ITEMS_PER_PAGE),
    select: "rating,price,sku,title,category,brand,id",
  });

  if (sortBy) {
    params.append('sortBy', sortBy);
  }

  if (order) {
    params.append('order', order);
  }

  const response = await fetch(
    `https://dummyjson.com/products?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Login error");
  }

  const data: GetProductsReturn = await response.json();

  return data;
};