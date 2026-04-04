import { useEffect } from 'react';
import { useQuery } from '../../../../hooks/use-query';
import { getProducts } from './api';

export type SortBy = 'rating' | 'price' | 'sku' | 'title' | 'category' | 'brand';
export type Order = 'asc' | 'desc';

interface UseGetProductsParams {
  page: number;
  sortBy: SortBy | null;
  order: Order | null;
}

export const useGetProducts = ({ page, order, sortBy }: UseGetProductsParams) => {
  const { fetch, loading, data } = useQuery({
    fetchFn: getProducts
  });

  useEffect(() => {
    fetch({ page, order, sortBy });
  }, [fetch, order, page, sortBy]);


  return {
    refresh: () => fetch({ order, page, sortBy }),
    products: data?.products ?? [],
    total: data?.total ?? 0,
    isEmpty: data?.products.length === 0,
    loading
  };
};

export type ProductsInfo = ReturnType<typeof useGetProducts>;