import { useEffect, useState } from "react";
import { auth } from "./firebase";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Cargando...</p>;

  // 👉 SI NO ESTÁ LOGUEADO → LOGIN
  if (!user) {
    return <Navigate to="/login" />;
  }

  // 👉 TU EMAIL (CAMBIAR)
  const adminEmail = "austinscor12@gmail.com";

  // 👉 SI NO ES ADMIN → HOME
  if (user.email !== adminEmail) {
    return <Navigate to="/" />;
  }

  return children;
}