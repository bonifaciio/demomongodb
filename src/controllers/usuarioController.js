import Usuario from "../models/Usuario.js";
import mongoose from "mongoose";

// ========================
// VALIDAR ID
// ========================
const esObjectIdValido = (id) => mongoose.Types.ObjectId.isValid(id);

// ========================
// ERRORES
// ========================
const responderError = (res, error) => {
  console.log("ERROR REAL:", error); // 👈 IMPORTANTE

  if (error?.name === "ValidationError") {
    return res.status(400).json({
      ok: false,
      mensaje: "Error de validación",
      errores: error.errors
    });
  }

  if (error?.name === "CastError") {
    return res.status(400).json({
      ok: false,
      mensaje: "ID inválido"
    });
  }

  if (error?.code === 11000) {
    return res.status(400).json({
      ok: false,
      mensaje: "Valor duplicado"
    });
  }

  return res.status(500).json({
    ok: false,
    mensaje: "Error del servidor",
    error: error.message // 👈 CLAVE
  });
};

// ========================
// CREAR
// ========================
export const crearUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    return res.status(201).json({ ok: true, data: usuario });
  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// OBTENER TODOS
// ========================
export const obtenerUsuarios = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const usuarios = await Usuario.find()
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.json({ ok: true, data: usuarios });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// OBTENER UNO
// ========================
export const obtenerUsuario = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, data: usuario });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// ACTUALIZAR
// ========================
export const actualizarUsuario = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, data: usuario });

  } catch (error) {
    return responderError(res, error);
  }
};

// ========================
// ELIMINAR
// ========================
export const eliminarUsuario = async (req, res) => {
  try {
    if (!esObjectIdValido(req.params.id)) {
      return res.status(400).json({ ok: false, mensaje: "ID inválido" });
    }

    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, mensaje: "Usuario eliminado" });

  } catch (error) {
    return responderError(res, error);
  }
};