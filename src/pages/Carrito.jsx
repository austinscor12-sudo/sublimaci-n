import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useContext } from "react";
import { CartContext } from "../CartContext";

export default function Carrito() {
  const { cart, removeFromCart, total, clearCart } = useContext(CartContext);
  const comprarPorWhatsApp = async () => {
  const numero = "5493794860604";

  const pedido = {
    items: cart,
    total: total,
    fecha: new Date(),
  };

  try {
    await addDoc(collection(db, "pedidos"), pedido);

    const mensaje = cart
      .map(
        (item) =>
          `• ${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`
      )
      .join("%0A");

    const totalMensaje = `%0ATotal: $${total}`;

    const url = `https://wa.me/${numero}?text=Hola!%20Quiero%20realizar%20el%20siguiente%20pedido:%0A%0A${mensaje}${totalMensaje}%0A%0AGracias!`;

    window.open(url, "_blank");

    // 🧹 Vaciar carrito
    clearCart();

    // 💬 Confirmación
    alert("Pedido enviado correctamente ✅");
  } catch (error) {
    console.error("Error guardando pedido:", error);
  }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">🛒 Tu Carrito</h1>

      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border p-4 mb-3 rounded"
            >
              <div className="flex items-center gap-4">
                <img src={item.imagen} className="w-20" />
                <div>
                  <h2 className="font-bold">{item.nombre}</h2>
                  <p>Cantidad: {item.cantidad}</p>
                  <p>${item.precio}</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Eliminar
              </button>
            </div>
          ))}

          <h2 className="text-xl font-bold mt-5">
            Total: ${total}
          </h2>
          <button
            onClick={comprarPorWhatsApp}
            className="bg-green-500 text-white px-5 py-2 mt-4 rounded"
          >
            Comprar por WhatsApp
          </button>
        </>
      )}
    </div>
  );
}