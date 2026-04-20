import mongoose from "mongoose";

const productoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    categoria: { type: Number, required: true },
    fechaCreacion: { type: Date, default: Date.now }
  },
  { strict: "throw" }
);

export default mongoose.model("Producto", productoSchema);