import Login from "@/pages/Login/Login"
import { Register } from "@/pages/Register/Register"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ProtectedRoute } from "./ProtectedRoute"

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/*" element={<Login/>} />
        <Route path="/register*" element={<Register/>} />
        {/* Protected Routes */}
        <Route element={<ProtectedRoute/>} >
          <Route path="/home" element={<div>Dashboard - Protected</div>} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}
