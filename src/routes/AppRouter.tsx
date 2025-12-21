import Login from "@/pages/Login/Login"
import { Register } from "@/pages/Register/Register"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ProtectedRoute } from "./ProtectedRoute"
import { Home } from "@/pages/Home/Home"
import { LoggedLayout } from "@/layouts/LoggedLayout"
import { Quote } from "@/pages/Quote/Quote"
import { Shippings } from "@/pages/Shippings/Shippings"
import { ShippingDetail } from "@/pages/ShippingDetail/ShippingDetail"

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/*" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        {/* Protected Routes */}
        <Route element={<ProtectedRoute/>} >
          <Route element={<LoggedLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/shippings" element={<Shippings />}/>
            <Route path="/shippings/:idShipping" element={<ShippingDetail />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}
