import { parseBrDate } from "@/lib/date";

export const DEFAULT_PAGE_SIZE = 10;

export type SortOrder = "asc" | "desc";

export type PaginationParams = {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export function normalizePagination(params: PaginationParams = {}) {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.max(1, params.pageSize ?? DEFAULT_PAGE_SIZE);
  return { page, pageSize };
}

function getComparableValue(value: unknown): string | number | null {
  if (value == null) return null;
  if (typeof value === "number") return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string") {
    const brDate = parseBrDate(value);
    if (brDate) return brDate.getTime();
    return value.toLocaleLowerCase();
  }
  return String(value).toLocaleLowerCase();
}

/** Server-side style sort applied before pagination. */
export function sortItems<T>(
  items: T[],
  params: Pick<PaginationParams, "sortBy" | "sortOrder"> = {},
): T[] {
  const { sortBy, sortOrder = "asc" } = params;
  if (!sortBy) return items;

  const direction = sortOrder === "desc" ? -1 : 1;

  return [...items].sort((a, b) => {
    const recordA = a as Record<string, unknown>;
    const recordB = b as Record<string, unknown>;
    const av = getComparableValue(recordA[sortBy]);
    const bv = getComparableValue(recordB[sortBy]);

    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (av < bv) return -1 * direction;
    if (av > bv) return 1 * direction;
    return 0;
  });
}

export function paginate<T>(
  items: T[],
  params: PaginationParams = {},
): PaginatedResult<T> {
  const sorted = sortItems(items, params);
  const { page, pageSize } = normalizePagination(params);
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}
