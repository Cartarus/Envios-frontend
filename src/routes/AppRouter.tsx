import Login from "@/pages/Login/Login"
import { Register } from "@/pages/Register/Register"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ProtectedRoute } from "./ProtectedRoute"
import { Home } from "@/pages/Home/Home"
import { LoggedLayout } from "@/layouts/LoggedLayout"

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
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}
