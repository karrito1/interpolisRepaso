//controlador para ciudadano es el encargado de responder y escuchar
// const db = require("../models/baseDatos");
import { ciudadanoModel } from "../models/ciudadanoModels.js";

export const getCiudadanos = async (req, res) => {
  // codigo protegidocon try catch
  try {
    const results = await ciudadanoModel.findALL();
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error en el sistema ",
    });
  }
};
export const getCiudadanosId = async (req, res) => {
  // codigo protegidocon try catch
  try {
    const results = await ciudadanoModel.buscarCodigo(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al buscar id ",
    });
  }
};
export const createCiudadno = async (req, res) => {
  // codigo protegidocon try catch
  const data = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    apodo: req.body.apodo,
    fechaNaciemiento: req.body.fechaNaciemiento,
    planetaOrigen: req.body.planetaOrigen,
    planetaResidencia: req.body.planetaResidencia,
    foto: req.body.foto,
    codigoQR: req.body.codigoQR,
    estado: req.body.estado,
  };
  try {
    const results = await ciudadanoModel.create(data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "ocuriio un error en la insert",
    });
  }
};
export const eliminarId = async (req, res) => {
  // codigo protegidocon try catch
  try {
    const results = await ciudadanoModel.delete(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al elimnar id ",
    });
  }
};
export const actualizarCiudadano = async (req, res) => {
  // codigo protegidocon try catch
  // const data = {
  //   nombre: req.body.nombre,
  //   apellido: req.body.apellido,
  //   apodo: req.body.apodo,
  //   fechaNaciemiento: req.body.fechaNaciemiento,
  //   planetaOrigen: req.body.planetaOrigen,
  //   planetaResidencia: req.body.planetaResidencia,
  //   foto: req.body.foto,
  //   codigoQR: req.body.codigoQR,
  //   estado: req.body.estado,

  // };
  try {
    const results = await ciudadanoModel.update(req.params.id, req.body);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "ocuriio un error en actualizar",
    });
  }
};
