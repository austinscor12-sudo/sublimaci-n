import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { CartContext } from "../CartContext";

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const obtenerProducto = async () => {
      const docRef = doc(db, "productos", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProducto({ id: docSnap.id, ...docSnap.data() });
      }
    };

    obtenerProducto();
  }, [id]);

  if (!producto) return <p className="p-10">Cargando...</p>;

  return (
    <div className="p-10 flex flex-col md:flex-row gap-10">

      <img
        src={producto.imagen || "https://via.placeholder.com/500"}
        alt={producto.nombre}
        className="w-full md:w-1/2 rounded-xl shadow"
      />

      <div>
        <h1 className="text-3xl font-bold mb-4">{producto.nombre}</h1>

        <p className="text-green-600 text-2xl font-bold mb-4">
          ${producto.precio?.toLocaleString()}
        </p>

        <p className="mb-6">
          {producto.descripcion || "Producto de sublimación personalizado"}
        </p>

        <div className="flex flex-col gap-3">

          {/* 🛒 AGREGAR */}
          <button
            onClick={() => addToCart(producto)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg w-full"
          >
            Agregar al carrito
          </button>

          {/* ⚡ COMPRAR */}
          <button
            onClick={() => {
              addToCart(producto);
              window.location.href = "/carrito";
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg w-full"
          >
            Comprar ahora
          </button>

        </div>
      </div>

    </div> // 👈 ESTE FALTABA
  );
}