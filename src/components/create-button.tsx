import { PlusIcon } from "lucide-react"
import { Link } from "react-router"

import { buttonVariants } from "@/components/ui/button"

export function CreateButton({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className={buttonVariants()}>
      <PlusIcon aria-hidden="true" />
      {label}
    </Link>
  )
}
