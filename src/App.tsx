import { Route, Routes } from "react-router"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import Dashboard from "@/pages/Dashboard"
import CustomersList from "./features/customers/CustomersList"
import CustomerForm from "./features/customers/CustomerForm"
import CategoriesList from "./features/categories/CategoriesList"
import NotFound from "./pages/notfound"
import ProductsList from "./features/products/ProductsList"
import OrderList from "./features/orders/OrderList"

export default function App() {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="icon"/>
      <SidebarInset>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomersList/>}/>
          <Route path="/customers/create" element={<CustomerForm />} />
          <Route path="/categories" element={<CategoriesList/>}/>
          <Route path="/products" element={<ProductsList/>}/>
          <Route path="/orders" element={<OrderList/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SidebarInset>
    </SidebarProvider>
  )
}
