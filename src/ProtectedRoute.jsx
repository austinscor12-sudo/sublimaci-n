import { Navigate } from "react-router-dom";
import { auth } from "./firebase";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      setUser(u);
    });

    return () => unsub();
  }, []);

  if (user === undefined) return <p>Cargando...</p>;

  if (!user) return <Navigate to="/login" />;

  return children;
}