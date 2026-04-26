import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Login() {
  const navigate = useNavigate();

  const loginGoogle = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);

const user = result.user;

// 🔥 guardar en Firestore
await setDoc(doc(db, "usuarios", user.uid), {
  nombre: user.displayName,
  email: user.email,
  foto: user.photoURL
});

navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl mb-5">Login</h1>

      <button
        onClick={loginGoogle}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Iniciar sesión con Google
      </button>
    </div>
  );
}