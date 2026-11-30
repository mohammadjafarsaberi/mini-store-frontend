import { useQuery } from "@tanstack/react-query"

import api from "@/lib/api"

/**
 * Pagination and sorting params accepted by the `/Customers` route.
 */
export interface CustomersParams {
  PageNumber?: number
  PageSize?: number
  Sort?: string
}

/**
 * A customer as returned by the `/Customers` route.
 */
export interface Customer {
  id: number
  fullName: string
  email: string
  phone: string
}

/**
 * Paginated response envelope returned by the `/Customers` route.
 */
export interface PaginatedResponse<T> {
  items: T[]
  pageNumber: number
  pageSize: number
  totalCount: number
  totalPages: number
  firstPageUrl?: string | null
  lastPageUrl?: string | null
  nextPageUrl?: string | null
  previousPageUrl?: string | null
}

export const CUSTOMERS_QUERY_KEY = "customers"

const DEFAULT_PAGE_NUMBER = 1
const DEFAULT_PAGE_SIZE = 10

/**
 * Fetch customers from `/Customers`, paginated and sorted.
 */
export function UseCustomers(params: CustomersParams = {}) {
  const {
    PageNumber = DEFAULT_PAGE_NUMBER,
    PageSize = DEFAULT_PAGE_SIZE,
    Sort,
  } = params

  return useQuery({
    queryKey: [CUSTOMERS_QUERY_KEY, { PageNumber, PageSize, Sort }],
    queryFn: async (): Promise<PaginatedResponse<Customer>> => {
      const response = await api.get("/Customers", {
        params: { PageNumber, PageSize, Sort },
      })
      return response.data
    },
  })
}
