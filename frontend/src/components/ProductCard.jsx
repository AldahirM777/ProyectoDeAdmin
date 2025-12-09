import "../styles/ProductCard.css";

export default function ProductCard({ product, onEdit, onDelete }) {
  const getStockStatus = (cantidad) => {
    if (cantidad === 0) return "Sin stock";
    if (cantidad < 5) return "Stock bajo";
    return "En stock";
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <h3>{product.nombre}</h3>
        <span className={`stock-badge ${getStockStatus(product.cantidad).toLowerCase().replace(" ", "-")}`}>
          {getStockStatus(product.cantidad)}
        </span>
      </div>

      <p className="product-description">{product.descripcion}</p>

      <div className="product-details">
        <div className="detail">
          <span className="label">Precio:</span>
          <span className="value">${product.precio.toFixed(2)}</span>
        </div>
        <div className="detail">
          <span className="label">Stock:</span>
          <span className="value">{product.cantidad}</span>
        </div>
        <div className="detail">
          <span className="label">Talla:</span>
          <span className="value">{product.talla}</span>
        </div>
        <div className="detail">
          <span className="label">Color:</span>
          <span className="value">{product.color}</span>
        </div>
      </div>

      <div className="product-actions">
        <button className="btn-edit" onClick={() => onEdit(product)}>
          Editar
        </button>
        <button className="btn-delete" onClick={() => onDelete(product._id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
