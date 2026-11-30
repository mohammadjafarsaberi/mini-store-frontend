import { Route, Routes } from "react-router"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import Dashboard from "@/pages/Dashboard"
import CustomersList from "./pages/CustomersList"
import CategoriesList from "./pages/CategoriesList"
import NotFound from "./pages/Notfound"

export default function App() {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon"/>
      <SidebarInset>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomersList/>}/>
          <Route path="/categories" element={<CategoriesList/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SidebarInset>
    </SidebarProvider>
  )
}
