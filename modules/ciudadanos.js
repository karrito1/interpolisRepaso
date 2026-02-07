// modulo para  la manipulacion del cuidadano
// API REST: GET, PUT, DELETE con Express

// Importamos la conexion , Express,
import express from "express";
import { conx } from "../src/models/baseDatos.js";
//listar todos los ciudadanos
export const ciudadano = express.Router();

ciudadano.get("/ciudadano/listartodos", (req, res) => {
  // hacer la consulta  en la base de datos
  let sql = "SELECT * FROM  ciudadano ORDER BY apellido";
  //ejecutar la consulta de l base de datos
  conx.query(sql, (err, results, fields) => {
    res.send(results);
  });
  // devolver la dta en formato json
});

ciudadano.get("/ciudadano/listarid/:id", (req, res) => {
  let id = req.params.id;
  // hacer la consulta  en la base de datos
  let sql = "SELECT * FROM  ciudadano  where codigo=?";
  //ejecutar la consulta de l base de datos
  conx.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});

// modulo para la manipulacion del ciudadano

// borrado real
ciudadano.delete("/ciudadano/borrarid/:id", (req, res) => {
  let id = req.params.id;
  // hacer la consulta  en la base de datos
  let sql = "DELETE  FROM  ciudadano  where codigo=?";
  //ejecutar la consulta de l base de datos
  conx.query(sql, [id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});
ciudadano.post("/ciudadano/crear", (req, res) => {
  // recibmos los parammetros enviqdos en una consulta-payload en obejtco jjavascript
  let datosFormulario = {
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
  // hacer la consulta  en la base de datos
  let sql = "insert into ciudadano set ? ";
  //ejecutar la consulta de l base de datos
  conx.query(sql, [datosFormulario], (err, results, fields) => {
    res.status(200).send({ results });
  });
});
ciudadano.put("/ciudadano/editar/:id", (req, res) => {
  let id = req.params.id;
  let datosFormulario = {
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
  // hacer la consulta  en la base de datos
  let sql = "update ciudadano set ?   where codigo= ? ";
  //ejecutar la consulta de l base de datos
  conx.query(sql, [datosFormulario, id], (err, results, fields) => {
    res.status(200).send({ results });
  });
});
