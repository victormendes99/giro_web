"use client";

import { useState } from "react";
import {
  DEFAULT_PAGE_SIZE,
  type SortOrder,
} from "@/lib/pagination";

type PagedState<T> = T & {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: SortOrder;
};

export function usePagedFilters<T extends Record<string, unknown>>(
  initialFilters: T,
) {
  const [filters, setFiltersState] = useState<PagedState<T>>({
    ...initialFilters,
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  function setFilters(next: Partial<T>) {
    setFiltersState((prev) => ({
      ...prev,
      ...next,
      page: 1,
      pageSize: prev.pageSize,
    }));
  }

  function setPage(page: number) {
    setFiltersState((prev) => ({ ...prev, page }));
  }

  function setSort(sortBy?: string, sortOrder?: SortOrder) {
    setFiltersState((prev) => ({
      ...prev,
      sortBy,
      sortOrder,
      page: 1,
    }));
  }

  function reset(next: T = initialFilters) {
    setFiltersState({
      ...next,
      page: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      sortBy: undefined,
      sortOrder: undefined,
    });
  }

  return { filters, setFilters, setPage, setSort, reset };
}
