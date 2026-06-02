import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Home from "./pages/Home"
import Menu from "./pages/Menu"
import About from "./pages/About"
import Contact from "./pages/Contact"
import CartSidebar from "./components/CartSidebar"
import { CartProvider } from "./context/CartContext"
import './App.css'


function App() {
  return (
    <CartProvider> {/* Envolvemos todo aquí */}
      <BrowserRouter>
        <CartSidebar />

        <Routes>
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/menu"
              element={<Menu />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
