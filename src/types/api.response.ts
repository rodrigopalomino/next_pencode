//* src/types/api.response.ts

export interface PaginationMeta {
  page: number;
  limit: number | null;
  total: number;
  totalPages: number | null;
}

export interface ApiResponse<T = unknown> {
  status?: string;
  message?: string;
  data: T; // <- ahora T siempre será un tipo real
  meta?: PaginationMeta;
}
