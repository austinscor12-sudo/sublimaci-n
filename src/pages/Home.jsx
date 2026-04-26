import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

export default function Home() {
  const [destacados, setDestacados] = useState([]);

  // 🔥 SLIDER
  const slides = [
    {
      titulo: "Tazas personalizadas",
      texto: "Diseños únicos para vos",
      imagen: "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5"
    },
    {
      titulo: "Remeras sublimadas",
      texto: "Calidad premium",
      imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
      titulo: "Regalos originales",
      texto: "Sorprendé a quien quieras",
      imagen: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4"
    }
  ];

  const [index, setIndex] = useState(0);

  // 🔄 slider automático
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 📦 productos destacados
  useEffect(() => {
    const obtener = async () => {
      const snapshot = await getDocs(collection(db, "productos"));

      const lista = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const filtrados = lista.filter(p => p.destacado);
      setDestacados(filtrados);
    };

    obtener();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* 🔥 SLIDER */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <img
          src={slides[index].imagen}
          className="w-full h-full object-cover transition-all duration-700"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center">
          <h1 className="text-4xl font-bold mb-3">
            {slides[index].titulo}
          </h1>
          <p className="text-lg">
            {slides[index].texto}
          </p>
        </div>
      </div>

      {/* 🟣 HERO */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-16 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Sublimación PRO
        </h1>
        <p className="text-lg">
          Productos personalizados únicos para vos
        </p>
      </div>

      {/* ⭐ DESTACADOS */}
      <div className="p-10">
        <h2 className="text-2xl font-bold mb-6">
          ⭐ Productos destacados
        </h2>

        {destacados.length === 0 ? (
          <p>No hay productos destacados</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {destacados.map((p) => (
              <Link key={p.id} to={`/producto/${p.id}`}>
                <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-4">

                  <img
                    src={p.imagen}
                    className="w-full h-40 object-cover rounded mb-3"
                  />

                  <h3 className="font-semibold">{p.nombre}</h3>

                  <p className="text-green-600 font-bold">
                    ${p.precio?.toLocaleString()}
                  </p>

                </div>
              </Link>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}