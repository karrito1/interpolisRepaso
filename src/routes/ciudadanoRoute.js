//las rutas del modulo ciudadano

import { Router } from "express";
//importamos la logica del controlador para construir cada interacion de la ruta
// cada  interacion puede tener  lso metodos  get post put delete

import * as ciudadanosCTR from "../controllers/ciudadanoControllers.js";

const router = Router();

// las rutas  del modelo
// ruta paar los metodos
router.get("/ciudadano/listarTodos", ciudadanosCTR.getCiudadanos);
router.get("/ciudadano/listarId/:id", ciudadanosCTR.getCiudadanosId);
router.post("/ciudadano/crearCiudadano", ciudadanosCTR.createCiudadno);
router.delete("/ciudadano/eliminarId/:id", ciudadanosCTR.eliminarId);
router.put(
  "/ciudadano/actualizarCiudadano/:id",
  ciudadanosCTR.actualizarCiudadano,
);
export default router;
