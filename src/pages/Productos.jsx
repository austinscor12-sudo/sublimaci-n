import { useEffect, useState, useContext } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { CartContext } from "../CartContext";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todos");
  const [orden, setOrden] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const obtenerProductos = async () => {
      const querySnapshot = await getDocs(collection(db, "productos"));

      const lista = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setProductos(lista);
    };

    obtenerProductos();
  }, []);

  // 🔍 filtro + categoría
  let productosFiltrados = productos.filter((p) =>
    p.nombre?.toLowerCase().includes(busqueda.toLowerCase()) &&
    (categoria === "todos" || p.categoria === categoria)
  );

  // 💰 ordenamiento
  if (orden === "menor") {
    productosFiltrados.sort((a, b) => a.precio - b.precio);
  } else if (orden === "mayor") {
    productosFiltrados.sort((a, b) => b.precio - a.precio);
  }

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search");

    if (search) {
      setBusqueda(search);
    }
  }, [location.search]);

  return (
    <div className="bg-gray-100 min-h-screen p-10">

      {/* 🔍 BUSCADOR + FILTROS */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto">

        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="flex-1 p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="p-3 rounded-lg border"
        >
          <option value="todos">Todas</option>
          <option value="tazas">Tazas</option>
          <option value="remeras">Remeras</option>
          <option value="gorras">Gorras</option>
        </select>

        <select
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
          className="p-3 rounded-lg border"
        >
          <option value="">Ordenar</option>
          <option value="menor">Menor precio</option>
          <option value="mayor">Mayor precio</option>
        </select>

      </div>

      {/* 📦 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((p) => (
            <Link key={p.id} to={`/producto/${p.id}`}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition duration-300">
                
                <img 
                  src={p.imagen} 
                  alt={p.nombre} 
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-2">{p.nombre}</h2>

                  <p className="text-green-600 text-xl font-bold mb-3">
                    ${p.precio?.toLocaleString()}
                  </p>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(p);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                  >
                    Agregar al carrito
                  </button>
                </div>

              </div>
            </Link>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No se encontraron productos 😕
          </p>
        )}

      </div>
    </div>
  );
}