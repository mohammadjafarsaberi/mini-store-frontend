import { useSearchParams } from "react-router"
import { CreateButton } from "@/components/create-button"
import { DataTable } from "@/components/data-table"
import { customerColumns } from "@/features/customers/columns"
import { UseCustomers } from "@/features/customers/hooks/UseCustomers"

const CustomersList = () => {
  const [params, setParams] = useSearchParams()
  const requestedPage = Number(params.get("page"))
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1
  const requestedSize = Number(params.get("pageSize"))
  const pageSize = Number.isInteger(requestedSize) && requestedSize >= 1 && requestedSize <= 100
    ? requestedSize
    : 15
  const sortParam = params.get("sort") ?? ""
  const key = sortParam.replace(/^-/, "")
  const sort = ["fullName", "email", "phone"].includes(key)
    ? { key, descending: sortParam.startsWith("-") }
    : undefined
  const { data, isLoading, error } = UseCustomers({
    PageNumber: page,
    PageSize: pageSize,
    Sort: sort ? sortParam : undefined,
  })

  const customers = data?.items ?? []
  const pageParams = (nextPage: number) => {
    const next = new URLSearchParams(params)
    next.set("page", String(nextPage))
    return next
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4 lg:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
        <CreateButton to="/customers/create" label="Create customer" />
      </div>

      {isLoading && (
        <p className="text-muted-foreground">Loading customers…</p>
      )}

      {error && (
        <p className="text-destructive">
          Failed to load customers: {error.message}
        </p>
      )}

      {!isLoading && !error && (
        <DataTable
          columns={customerColumns}
          data={customers}
          sort={sort}
          pagination={data}
          onPageChange={(nextPage) => setParams(pageParams(nextPage))}
          onPageSizeChange={(size) => {
            const next = pageParams(1)
            next.set("pageSize", String(size))
            setParams(next)
          }}
          onSortChange={({ key, descending }) => {
            const next = pageParams(1)
            next.set("sort", descending ? `-${key}` : key)
            setParams(next)
          }}
        />
      )}

    </div>
  )

}

export default CustomersList
