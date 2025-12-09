const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "Por favor proporciona un nombre de producto"],
      trim: true,
    },
    descripcion: {
      type: String,
      required: [true, "Por favor proporciona una descripción"],
    },
    precio: {
      type: Number,
      required: [true, "Por favor proporciona un precio"],
      min: 0,
    },
    cantidad: {
      type: Number,
      required: [true, "Por favor proporciona la cantidad"],
      min: 0,
    },
    talla: {
      type: String,
      enum: ["XS", "S", "M", "L", "XL", "XXL"],
      required: true,
    },
    color: {
      type: String,
      required: [true, "Por favor proporciona un color"],
    },
    categoria: {
      type: String,
      enum: ["Camisetas", "Pantalones", "Vestidos", "Accesorios", "Calzado", "Otro"],
      required: true,
    },
    imagen: {
      type: String,
      default: null,
    },
    sku: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
