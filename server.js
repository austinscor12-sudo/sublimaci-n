import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://austinscor12_db_user:Julu9200.@cluster0.fobv5oz.mongodb.net/miDB")
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.log(err));

// 👤 Modelo
const User = mongoose.model("User", {
  email: String,
  password: String
});

// 📝 REGISTRO
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    email,
    password: hashedPassword
  });

  await user.save();

  res.send("Usuario registrado");
});

// 🔐 LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).send("Usuario no existe");

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.status(400).send("Contraseña incorrecta");

  const token = jwt.sign({ id: user._id }, "secreto");

  res.json({ token });
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando 🔥");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});