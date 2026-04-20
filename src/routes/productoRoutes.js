import { Router } from "express";
import {
  crearProducto,
  obtenerProductos,
  pruebaError500,
  obtenerProducto,
  actualizarProducto,
  eliminarProducto
} from "../controllers/productoController.js";

const router = Router();

router.post("/", crearProducto);
router.get("/", obtenerProductos);
router.get("/error500", pruebaError500);
router.get("/:id", obtenerProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

export default router;