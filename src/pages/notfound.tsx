import { Link, useNavigate } from "react-router"
import {
  ArrowLeft,
  Compass,
  Home,
  LayoutDashboard,
  PackageX,
  SearchX,
  Sparkles,
  Store,
  Tags,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const quickLinks = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/categories", label: "Categories", icon: Tags },
]

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-16 text-center">
      {/* Icon cluster */}
      <div className="relative flex items-center justify-center" aria-hidden="true">
        <Sparkles className="absolute -top-6 -right-8 size-5 rotate-12 text-muted-foreground/50" />
        <Compass className="absolute -bottom-5 -left-9 size-7 -rotate-12 text-muted-foreground/50" />
        <span className="flex size-24 items-center justify-center rounded-3xl border bg-muted/50 shadow-sm">
          <SearchX className="size-12 text-primary" strokeWidth={1.5} />
        </span>
        <PackageX className="absolute -right-9 -bottom-4 size-6 text-muted-foreground/50" />
      </div>

      {/* Message */}
      <div className="space-y-3">
        <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
          404 &middot; Page not found
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Oops, this page isn&apos;t in our store
        </h1>
        <p className="mx-auto max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist, may have been
          moved, or the link might be broken. Let&apos;s get you back to
          something that&apos;s in stock.
        </p>
      </div>

      {/* Primary actions */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft />
          Go back
        </Button>
        <Button render={<Link to="/" />}>
          <Home />
          Back to dashboard
        </Button>
      </div>

      {/* Quick links */}
      <div className="flex flex-col items-center gap-3">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Store className="size-4" />
          Or jump to one of these pages
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {quickLinks.map(({ to, label, icon: Icon }) => (
            <Button key={to} variant="secondary" size="sm" render={<Link to={to} />}>
              <Icon />
              {label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
