import { useState, useEffect } from "react";
import { productService } from "../services/api";
import "../styles/ProductForm.css";

export default function ProductForm({ product, onProductAdded }) {
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    cantidad: "",
    talla: "M",
    color: "",
    categoria: "Camisetas",
    sku: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (product && product._id) {
        await productService.updateProduct(product._id, formData);
      } else {
        await productService.createProduct(formData);
      }
      onProductAdded();
      setFormData({
        nombre: "",
        descripcion: "",
        precio: "",
        cantidad: "",
        talla: "M",
        color: "",
        categoria: "Camisetas",
        sku: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Error al guardar el producto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>{product ? "Editar Producto" : "Nuevo Producto"}</h2>
      {error && <div className="error-message">{error}</div>}

      <input
        type="text"
        name="nombre"
        placeholder="Nombre del producto"
        value={formData.nombre}
        onChange={handleChange}
        required
      />

      <textarea
        name="descripcion"
        placeholder="Descripción"
        value={formData.descripcion}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={formData.precio}
        onChange={handleChange}
        step="0.01"
        required
      />

      <input
        type="number"
        name="cantidad"
        placeholder="Cantidad en stock"
        value={formData.cantidad}
        onChange={handleChange}
        required
      />

      <select name="talla" value={formData.talla} onChange={handleChange}>
        <option value="XS">XS</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
        <option value="XXL">XXL</option>
      </select>

      <input
        type="text"
        name="color"
        placeholder="Color"
        value={formData.color}
        onChange={handleChange}
        required
      />

      <select name="categoria" value={formData.categoria} onChange={handleChange}>
        <option value="Camisetas">Camisetas</option>
        <option value="Pantalones">Pantalones</option>
        <option value="Vestidos">Vestidos</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Calzado">Calzado</option>
        <option value="Otro">Otro</option>
      </select>

      <input type="text" name="sku" placeholder="SKU (opcional)" value={formData.sku} onChange={handleChange} />

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : product ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
}
