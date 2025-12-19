import Login from "@/pages/Login/Login"
import { BrowserRouter, Routes, Route } from "react-router-dom"
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Login/>} />

      </Routes>
    </BrowserRouter>
  )
}
