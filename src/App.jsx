import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./ProtectedRoute";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Carrito from "./pages/Carrito";
import ProductoDetalle from "./pages/ProductoDetalle";
import Admin from "./pages/Admin";
import AdminRoute from "./AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route 
          path="/productos" 
          element={
            <ProtectedRoute>
              <Productos />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/contacto" 
          element={
            <ProtectedRoute>
              <Contacto />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/admin" 
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          } 
        />

        <Route path="/carrito" element={<Carrito />} />

        <Route path="/login" element={<Login />} />

        <Route path="/producto/:id" element={<ProductoDetalle />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;