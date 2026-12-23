// ─── Pagination ──────────────────────────────────────────
export interface PaginationMeta {
  totalItems: number;
  totalPages: number;
  itemsPerPage: number;
  currentPage: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// ─── User Roles ──────────────────────────────────────────
export type UserRole = "Customer" | "Admin" | "Owner";
