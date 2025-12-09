const Product = require("../models/Product");

// Crear producto
exports.createProduct = async (req, res) => {
  try {
    const { nombre, descripcion, precio, cantidad, talla, color, categoria, sku } = req.body;

    if (!nombre || !descripcion || !precio || !cantidad || !talla || !color || !categoria) {
      return res.status(400).json({ success: false, message: "Por favor completa todos los campos requeridos" });
    }

    const product = await Product.create({ nombre, descripcion, precio, cantidad, talla, color, categoria, sku });
    res.status(201).json({ success: true, message: "Producto creado exitosamente", product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtener todos los productos
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtener productos por categoría
exports.getProductsByCategory = async (req, res) => {
  try {
    const { categoria } = req.params;
    const products = await Product.find({ categoria });

    if (products.length === 0) {
      return res.status(404).json({ success: false, message: "No hay productos en esta categoría" });
    }

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtener un producto por ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Actualizar producto
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    if (!product) {
      return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }

    res.status(200).json({ success: true, message: "Producto actualizado", product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Eliminar producto
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }

    res.status(200).json({ success: true, message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Buscar productos
exports.searchProducts = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ success: false, message: "Proporciona un término de búsqueda" });
    }

    const products = await Product.find({
      $or: [{ nombre: { $regex: q, $options: "i" } }, { descripcion: { $regex: q, $options: "i" } }],
    });

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Actualizar cantidad (disminuir o aumentar)
exports.updateQuantity = async (req, res) => {
  try {
    const { cantidad } = req.body;

    if (typeof cantidad !== "number") {
      return res.status(400).json({ success: false, message: "La cantidad debe ser un número" });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Producto no encontrado" });
    }

    product.cantidad += cantidad;

    if (product.cantidad < 0) {
      return res.status(400).json({ success: false, message: "La cantidad no puede ser negativa" });
    }

    await product.save();
    res.status(200).json({ success: true, message: "Cantidad actualizada", product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
