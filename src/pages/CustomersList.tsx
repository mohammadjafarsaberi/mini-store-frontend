import { UseCustomers } from "@/features/customers/hooks/UseCustomers"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const CustomersList = () => {
  const { data, isLoading, error } = UseCustomers()

  const customers = data?.items ?? []

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4 lg:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>

      {isLoading && (
        <p className="text-muted-foreground">Loading customers…</p>
      )}

      {error && (
        <p className="text-destructive">
          Failed to load customers: {error.message}
        </p>
      )}

      {!isLoading && !error && customers.length === 0 && (
        <p className="text-muted-foreground">No customers found.</p>
      )}

      {!isLoading && !error && customers.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">
                  {customer.fullName}
                </TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell>{customer.phone}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}

export default CustomersList
