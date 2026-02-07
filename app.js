import express from "express";
import cors from "cors";
import ciudadano from "./src/routes/ciudadanoRoute.js";
import { usuario } from "./modules/usuarios.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).send("API Encendida");
});

// Rutas correctamente montadas
app.use("/api", ciudadano);
app.use("/", usuario);
export default app;
