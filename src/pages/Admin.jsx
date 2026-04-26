import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";

export default function Admin() {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);

  // formulario
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState("");
  const [categoria, setCategoria] = useState("tazas");

  // 🔽 OBTENER PEDIDOS + PRODUCTOS
  useEffect(() => {
    obtenerPedidos();
    obtenerProductos();
  }, []);

  const obtenerPedidos = async () => {
    const snapshot = await getDocs(collection(db, "pedidos"));
    const lista = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setPedidos(lista);
  };

  const obtenerProductos = async () => {
    const snapshot = await getDocs(collection(db, "productos"));
    const lista = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setProductos(lista);
  };

  // ➕ AGREGAR PRODUCTO
  const agregarProducto = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "productos"), {
      nombre,
      precio: Number(precio),
      imagen,
      categoria,
    });

    alert("Producto agregado ✅");

    setNombre("");
    setPrecio("");
    setImagen("");
    setCategoria("tazas");

    obtenerProductos(); // refrescar lista
  };

  // ❌ ELIMINAR PRODUCTO
  const eliminarProducto = async (id) => {
    await deleteDoc(doc(db, "productos", id));
    obtenerProductos(); // refrescar
  };

  return (
    <div className="p-10 max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">Panel Admin 🛠</h1>

      {/* 🟢 FORMULARIO */}
      <div className="bg-white p-6 rounded shadow mb-10">
        <h2 className="text-xl font-bold mb-4">Agregar Producto</h2>

        <form onSubmit={agregarProducto} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="p-3 border rounded"
            required
          />

          <input
            type="number"
            placeholder="Precio"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            className="p-3 border rounded"
            required
          />

          <input
            type="text"
            placeholder="URL de imagen"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
            className="p-3 border rounded"
            required
          />

          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="p-3 border rounded"
          >
            <option value="tazas">Tazas</option>
            <option value="remeras">Remeras</option>
            <option value="gorras">Gorras</option>
            <option value="otros">Otros</option>
          </select>

          <button className="bg-green-600 text-white py-3 rounded">
            Agregar producto
          </button>
        </form>
      </div>

      {/* 📦 PRODUCTOS */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">🛍 Productos</h2>

        {productos.map((p) => (
          <div key={p.id} className="flex justify-between items-center bg-white p-4 mb-3 rounded shadow">
            <div className="flex items-center gap-4">
              <img src={p.imagen} className="w-16 h-16 object-cover rounded" />
              <div>
                <p className="font-bold">{p.nombre}</p>
                <p>${p.precio}</p>
                <p className="text-sm text-gray-500">{p.categoria}</p>
              </div>
            </div>

            <button
              onClick={() => eliminarProducto(p.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      {/* 📦 PEDIDOS */}
      <div>
        <h2 className="text-2xl font-bold mb-5">📦 Pedidos</h2>

        {pedidos.map((p) => (
          <div key={p.id} className="border p-4 mb-4 rounded bg-white shadow">
            <p className="font-bold">Total: ${p.total}</p>

            <ul>
              {p.items.map((item, i) => (
                <li key={i}>
                  {item.nombre} x{item.cantidad}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </div>
  );
}