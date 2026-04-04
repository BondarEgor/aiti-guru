import { ITEMS_PER_PAGE } from "@pages/items/constants";
import { useCallback, useState } from "react";

const PAGE_KEY = "page";

const getTotalPages = (total: number) =>
  Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));

const writePageToUrl = (page: number) => {
  const params = new URLSearchParams(window.location.search);
  params.set(PAGE_KEY, String(page));
  window.history.pushState(null, "", `?${params.toString()}`);
};

export const usePagination = ({
  page,
  onPageChange,
  total,
}: {
  page: number;
  onPageChange: (page: number) => void;
  total: number;
}) => {
  const [totalPages] = useState(() => getTotalPages(total));

  const onNext = useCallback(() => {
    const next = page + 1;
    writePageToUrl(next);
    onPageChange(next);
  }, [page, onPageChange]);

  const onPrev = useCallback(() => {
    const next = page - 1;
    writePageToUrl(next);
    onPageChange(next);
  }, [page, onPageChange]);

  const onPageClick = useCallback(
    (p: number) => {
      writePageToUrl(p);
      onPageChange(p);
    },
    [onPageChange]
  );

  return {
    page,
    start: (page - 1) * ITEMS_PER_PAGE + 1,
    end: Math.min(page * ITEMS_PER_PAGE, total),
    total,
    totalPages,
    onPageClick,
    onNext,
    onPrev,
    isLeftDisabled: page === 1,
    isRightDisabled: page === totalPages,
  };
};

export type PaginationState = ReturnType<typeof usePagination>;