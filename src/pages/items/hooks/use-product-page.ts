import { getQueryParam, setQueryParam } from '@lib/query-params';
import { useState, useCallback, useMemo } from 'react';
import { type Order, type SortBy, useGetProducts } from '../api/get-products/use-get-products';
import { FILTERS } from '../ui/main-wrapper/constants';

const initializePage = () => {
  const page = Number(getQueryParam("page"));

  if (Number.isNaN(page) || page < 1) return 1;

  return page;
};

export const useProductsPage = () => {
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  const [order, setOrder] = useState<Order | null>(() => {
    const value = getQueryParam("order");
    return value === "asc" || value === "desc" ? value : null;
  });

  const [chosenFilter, setChosenFilter] = useState<SortBy | null>(() => {
    const value = getQueryParam("sortBy");
    return FILTERS.find((f) => f.id === value)?.id ?? null;
  });

  const [page, setPage] = useState(() => initializePage());

  const { loading, refresh, isEmpty, products, total } = useGetProducts({
    page,
    order,
    sortBy: chosenFilter,
  });

  const toggleFilter = useCallback((id: SortBy) => {
    setChosenFilter((prev) => {
      const next = prev === id ? null : id;
      setQueryParam("sortBy", next);
      return next;
    });
  }, []);

  const updateOrder = useCallback(() => {
    setOrder((prev) => {
      const next: Order = prev === "asc" ? "desc" : "asc";
      setQueryParam("order", next);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      const allSelected = products.length === selectedItems.size;

      if (allSelected) {
        products.forEach((p) => next.delete(p.id));
      } else {
        products.forEach((p) => next.add(p.id));
      }

      return next;
    });
  }, [products, selectedItems.size]);

  const isEveryItemSelected = useMemo(
    () => products.every((p) => selectedItems.has(p.id)),
    [products, selectedItems],
  );

  return {
    state: {
      selectedItems,
      order,
      chosenFilter,
      page,
      products,
      total,
      loading,
      isEmpty,
      isEveryItemSelected,
    },
    actions: {
      setPage,
      setSelectedItems,
      toggleFilter,
      updateOrder,
      handleSelectAll,
      refresh,
    },
  };
};