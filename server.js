import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  let reply = "";
  if (!message) reply = "No entendí tu mensaje.";
  else if (message.toLowerCase().includes("hola")) reply = "¡Hola Gilda! ¿Lista para avanzar con GEMAILLA AI?";
  else if (message.toLowerCase().includes("gemaila")) reply = "GEMAILLA AI es tu asistente conectado a un backend real.";
  else reply = `Recibí tu mensaje: ${message}`;
  res.json({ reply });
});
app.listen(3000, () => console.log("Servidor GEMAILLA AI corriendo en http://localhost:3000"));