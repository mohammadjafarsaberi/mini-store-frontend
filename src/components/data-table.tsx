"use client"

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table"
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "@/components/ui/pagination"
import type { PaginationMetadata } from "@/lib/pagination"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { features, type DataTableFeatures } from "./data-table-features"

export type DataTableSort = { key: string; descending: boolean }

const PAGE_SIZES = [10, 15, 25, 50, 100]

function DataTablePagination({
  pagination,
  onPageChange,
  onPageSizeChange,
}: {
  pagination: PaginationMetadata
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
}) {
  const { pageNumber, pageSize, totalCount, totalPages } = pagination
  const offset = (pageNumber - 1) * pageSize
  const firstRow = offset < totalCount ? offset + 1 : 0
  const lastRow = firstRow ? Math.min(offset + pageSize, totalCount) : 0
  const pages = [...new Set([1, 2, pageNumber - 1, pageNumber, pageNumber + 1, totalPages - 1, totalPages])]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)
  const sizes = [...new Set([...PAGE_SIZES, pageSize])].sort((a, b) => a - b)

  const first = { label: "First page", page: 1, url: pagination.firstPageUrl, Icon: ChevronFirstIcon }
  const previous = { label: "Previous page", page: pageNumber - 1, url: pagination.previousPageUrl, Icon: ChevronLeftIcon }
  const next = { label: "Next page", page: pageNumber + 1, url: pagination.nextPageUrl, Icon: ChevronRightIcon }
  const last = { label: "Last page", page: totalPages, url: pagination.lastPageUrl, Icon: ChevronLastIcon }

  function renderControl({ label, page, url, Icon }: typeof first) {
    return (
      <PaginationItem>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={label}
          title={label}
          disabled={url === null || page < 1 || page > totalPages || page === pageNumber}
          onClick={() => onPageChange(page)}
        >
          <Icon aria-hidden="true" />
        </Button>
      </PaginationItem>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-3 py-2">
      <p className="text-sm text-muted-foreground" role="status">
        {firstRow ? `Showing ${firstRow.toLocaleString()} to ${lastRow.toLocaleString()} of ${totalCount.toLocaleString()} results` : `Showing 0 of ${totalCount.toLocaleString()} results`}
      </p>
      {onPageSizeChange && (
        <label className="inline-flex h-8 items-center overflow-hidden rounded-md border text-sm">
          <span className="px-2 text-muted-foreground">Per page</span>
          <select
            className="h-full border-l bg-background px-2"
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      )}
      <Pagination aria-label="Table pages" className="mx-0 w-auto">
        <PaginationContent className="flex-wrap gap-0 divide-x overflow-hidden rounded-md border">
          {renderControl(first)}
          {renderControl(previous)}
          {pages.map((page, index) => (
            <PaginationItem key={page} className="flex items-center">
              {index > 0 && page - pages[index - 1] > 1 && <PaginationEllipsis className="border-r" />}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={page === pageNumber ? "rounded-none bg-muted text-primary" : "rounded-none"}
                aria-label={`Page ${page}`}
                aria-current={page === pageNumber ? "page" : undefined}
                onClick={() => {
                  if (page !== pageNumber) onPageChange(page)
                }}
              >
                {page}
              </Button>
            </PaginationItem>
          ))}
          {renderControl(next)}
          {renderControl(last)}
        </PaginationContent>
      </Pagination>
    </div>
  )
}

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  sort?: DataTableSort
  onSortChange?: (sort: DataTableSort) => void
  pagination?: PaginationMetadata
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  sort,
  onSortChange,
  pagination,
  onPageChange,
  onPageSizeChange,
}: DataTableProps<TData>) {
  const table = useTable({
    features,
    data,
    columns,
  })

  return (
    <div className="min-w-0 overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const definition = header.column.columnDef
                const key = "accessorKey" in definition ? definition.accessorKey : undefined
                const active = sort?.key === key && sort !== undefined
                const direction = active ? (sort.descending ? "descending" : "ascending") : "none"
                const SortIcon = active ? (sort.descending ? ArrowDownIcon : ArrowUpIcon) : ArrowUpDownIcon
                const label = <table.FlexRender header={header} />
  
                return (
                  <TableHead key={header.id} aria-sort={active ? direction : undefined}>
                    {header.isPlaceholder ? null : (
                      typeof key === "string" && onSortChange ? (
                        <Button
                          type="button"
                          variant="ghost"
                          className="-ml-2"
                          onClick={() => onSortChange({ key, descending: active && !sort.descending })}
                        >
                          {label}
                          <SortIcon aria-hidden="true" />
                        </Button>
                      ) : label
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {pagination && onPageChange && (
        <DataTablePagination
          pagination={pagination}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  )
}
