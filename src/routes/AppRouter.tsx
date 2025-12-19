import Login from "@/pages/Login/Login"
import { Register } from "@/pages/Register/Register"
import { BrowserRouter, Routes, Route } from "react-router-dom"

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Login/>} />
        <Route path="/register*" element={<Register/>} />

      </Routes>
    </BrowserRouter>
  )
}
