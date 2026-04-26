import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const { cart } = useContext(CartContext);

  const [busqueda, setBusqueda] = useState(""); // 🔍
  const navigate = useNavigate(); // 🔍

  useEffect(() => {
    return auth.onAuthStateChanged((u) => {
      setUser(u);
    });
  }, []);

  const logout = () => {
    signOut(auth);
  };

  return (
    <div className="flex justify-between items-center p-4 bg-black text-white">

      <h1 className="font-bold">Sublimación PRO</h1>

      {/* 🔍 BUSCADOR GLOBAL */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate(`/productos?search=${busqueda}`);
          setBusqueda("");
        }}
      >
        <input
          type="text"
          placeholder="Buscar..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="p-2 rounded text-black"
        />
      </form>

      <div className="flex gap-4">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/contacto">Contacto</Link>

        <Link to="/carrito" className="font-bold">
          🛒 {cart.length}
        </Link>

        {user?.email === "austinscor12@gmail.com" && (
          <Link to="/admin">Admin</Link>
        )}
      </div>

      {user ? (
        <div className="flex items-center gap-3">
          <img src={user.photoURL} className="w-8 h-8 rounded-full" />
          <span>{user.displayName}</span>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <Link to="/login">Login</Link>
      )}

    </div>
  );
}