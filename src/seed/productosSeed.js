import dotenv from "dotenv";
import conectarDB from "../config/db.js";
import Producto from "../models/Producto.js";

dotenv.config();

const productos = [
  { nombre: "Laptop", precio: 1200, stock: 10, categoria: 1 },
  { nombre: "Teclado mecánico", precio: 85, stock: 35, categoria: 1 },
  { nombre: "Monitor 24 pulgadas", precio: 180, stock: 20, categoria: 1 },
  { nombre: "Audífonos inalámbricos", precio: 60, stock: 40, categoria: 1 },
  { nombre: "Webcam HD", precio: 45, stock: 25, categoria: 1 },
  { nombre: "Mouse", precio: 25, stock: 50, categoria: 2 },
  { nombre: "Mouse inalámbrico", precio: 30, stock: 45, categoria: 2 },
  { nombre: "Tapete para mouse", precio: 12, stock: 80, categoria: 2 },
  { nombre: "Soporte para laptop", precio: 28, stock: 30, categoria: 2 },
  { nombre: "Cable USB-C", precio: 15, stock: 100, categoria: 2 },
  { nombre: "Silla ergonómica", precio: 220, stock: 12, categoria: 3 },
  { nombre: "Escritorio", precio: 180, stock: 8, categoria: 3 },
  { nombre: "Lámpara LED", precio: 35, stock: 60, categoria: 3 },
  { nombre: "Organizador de cables", precio: 18, stock: 70, categoria: 3 },
  { nombre: "Impresora", precio: 260, stock: 6, categoria: 3 }
];

const ejecutarSeed = async () => {
  try {
    await conectarDB();

    await Producto.deleteMany({});
    await Producto.insertMany(productos);

    console.log(`Se cargaron ${productos.length} productos correctamente.`);
    process.exit(0);
  } catch (error) {
    console.error("Error cargando productos:", error.message);
    process.exit(1);
  }
};

ejecutarSeed();