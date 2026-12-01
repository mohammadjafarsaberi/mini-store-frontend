import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosError } from "axios"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CUSTOMERS_QUERY_KEY } from "@/features/customers/hooks/UseCustomers"
import type { Customer } from "@/features/customers/type"
import api from "@/lib/api"

type CustomerFields = Omit<Customer, "id">

export default function CustomerForm() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const create = useMutation({
    mutationFn: (fields: CustomerFields) => api.post("/Customers", fields),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [CUSTOMERS_QUERY_KEY] })
      navigate("/customers", { replace: true })
    },
  })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (create.isPending) return
    const form = new FormData(event.currentTarget)
    create.mutate({
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
    })
  }

  const details = create.error instanceof AxiosError ? create.error.response?.data : undefined
  const validationErrors = details?.errors as Record<string, string[]> | undefined

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4 lg:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Create customer</h1>
      <form className="grid w-full max-w-md gap-4" onSubmit={submit}>
        <div className="grid gap-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" name="fullName" autoComplete="name" required minLength={50} aria-describedby="fullName-hint" />
          <p id="fullName-hint" className="text-sm text-muted-foreground">Enter at least 50 characters.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        {create.isError && (
          <p role="alert" className="text-sm text-destructive">
            {validationErrors ? Object.values(validationErrors).flat().join(" ") : "Could not create the customer. Please try again."}
          </p>
        )}
        <div className="flex gap-2">
          <Button type="submit" disabled={create.isPending}>
            {create.isPending ? "Creating…" : "Create customer"}
          </Button>
          <Link to="/customers" className={buttonVariants({ variant: "outline" })}>Cancel</Link>
        </div>
      </form>
    </div>
  )
}
