export interface PaginationParams {
  PageNumber?: number
  PageSize?: number
}

export interface PaginationMetadata {
  pageNumber: number
  pageSize: number
  totalCount: number
  totalPages: number
  firstPageUrl?: string | null
  lastPageUrl?: string | null
  nextPageUrl?: string | null
  previousPageUrl?: string | null
}

export interface PaginatedResponse<T> extends PaginationMetadata {
  items: T[]
}
