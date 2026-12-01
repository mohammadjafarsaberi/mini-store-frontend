import { useQuery } from "@tanstack/react-query"

import type { Customer } from "@/features/customers/type"
import api from "@/lib/api"
import type { PaginatedResponse, PaginationParams } from "@/lib/pagination"

export type { PaginatedResponse } from "@/lib/pagination"

/**
 * Pagination and sorting params accepted by the `/Customers` route.
 */
export interface CustomersParams extends PaginationParams {
  Sort?: string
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
