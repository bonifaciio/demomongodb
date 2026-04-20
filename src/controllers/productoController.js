import mongoose from "mongoose";
import Producto from "../models/Producto.js";

// ========================
// VALIDAR ID
// ========================
const esObjectIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

// ========================
// MANEJO DE ERRORES
// ========================
const responderError = (res, error) => {
  if (error?.name === "ValidationError") {
    return res.status(400).json({ ok: false, mensaje: "Error de validación" });
  }

  if (error?.name === "CastError") {
    return res.status(400).json({ ok: false, mensaje: "ID inválido" });
  }

  if (error?.code === 11000) {
    return res.status(400).json({ ok: false, mensaje: "Valor duplicado" });
  }

  return res.status(500).json({ ok: false, mensaje: "Error del servidor" });
};

// ========================
// CREAR
// ========================
export const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body);
    return res.status(201).json({ ok: true, data: producto });
  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// OBTENER TODOS (PAGINACIÓN + FILTRO + BÚSQUEDA + ORDEN)
// ========================
export const obtenerProductos = async (req, res) => {
  try {
    if (req.query.error500 === "1") {
      throw new Error("Error forzado de prueba");
    }

    const {
      page = 1,
      limit = 5,
      categoria,
      q,
      sort = "fechaCreacion",
      order = "desc"
    } = req.query;

    const filtro = {};

    if (categoria) filtro.categoria = Number(categoria);

    if (q) {
      filtro.nombre = { $regex: q, $options: "i" };
    }

    const sortOptions = {};
    sortOptions[sort] = order === "asc" ? 1 : -1;

    const productos = await Producto.find(filtro)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Producto.countDocuments(filtro);

    return res.json({
      ok: true,
      data: productos,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// PRUEBA DE ERROR 500
// ========================
export const pruebaError500 = async (req, res) => {
  try {
    throw new Error("Error forzado de prueba");
  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// OBTENER UNO
// ========================
export const obtenerProducto = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const producto = await Producto.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({ ok: false, mensaje: "Producto no encontrado" });
    }

    return res.json({ ok: true, data: producto });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// ACTUALIZAR
// ========================
export const actualizarProducto = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const producto = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!producto) {
      return res.status(404).json({ ok: false, mensaje: "Producto no encontrado" });
    }

    return res.json({ ok: true, data: producto });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// ELIMINAR
// ========================
export const eliminarProducto = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const producto = await Producto.findByIdAndDelete(req.params.id);

    if (!producto) {
      return res.status(404).json({ ok: false, mensaje: "Producto no encontrado" });
    }

    return res.json({ ok: true, mensaje: "Producto eliminado" });

  } catch (error) {
    return responderError(res, error);
  }
};