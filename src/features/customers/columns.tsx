import type { ColumnDef } from "@tanstack/react-table"

import type { DataTableFeatures } from "@/components/data-table-features"
import type { Customer } from "@/features/customers/type"

export const customerColumns: ColumnDef<DataTableFeatures, Customer>[] = [
  {
    accessorKey: "fullName",
    header: "Name",
    cell: ({ getValue }) => (
      <span className="font-medium">{String(getValue())}</span>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
]
