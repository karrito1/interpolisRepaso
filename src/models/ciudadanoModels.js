//capa modelo para el modulo de cuidadanos

// importamos de la conexion
import { conx } from "./baseDatos.js";

// activar el manejo de promesas(asincronicas)
const db = conx.promise();

export const ciudadanoModel = {
  //Listar todos:Aplicamos funciones asincronicas para aprovehcar las promesas:
  // las promesas (los hilos de ejecucion)
  findALL: async () => {
    let sql = "SELECT * FROM  ciudadano ORDER BY apellido";
    const [rows] = await db.query(sql);
    return rows;
  },
  buscarCodigo: async (id) => {
    let sql = "SELECT * FROM  ciudadano where codigo=?";
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  delete: async (id) => {
    let sql = "DELETE  FROM  ciudadano where codigo=?";
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  create: async (data) => {
    let sql = "INSERT INTO ciudadano SET ?";
    const [rows] = await db.query(sql, [data]);
    return rows;
  },
  update: async (id, data) => {
    let sql = "update ciudadano set ? where codigo =?";
    const [rows] = await db.query(sql, [data, id]);
    return rows;
  },
};
