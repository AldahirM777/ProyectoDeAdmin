import "../styles/DeleteConfirmModal.css";

export default function DeleteConfirmModal({ product, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>⚠️ Confirmar Eliminación</h2>
        </div>

        <div className="modal-body">
          <p className="modal-text">
            ¿Estás seguro de que deseas eliminar este producto?
          </p>

          <div className="product-info">
            <div className="info-item">
              <span className="info-label">Producto:</span>
              <span className="info-value">{product.nombre}</span>
            </div>
            <div className="info-item">
              <span className="info-label">SKU:</span>
              <span className="info-value">{product.sku}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Cantidad:</span>
              <span className="info-value">{product.cantidad} unidades</span>
            </div>
            <div className="info-item">
              <span className="info-label">Precio:</span>
              <span className="info-value">${product.precio.toFixed(2)}</span>
            </div>
          </div>

          <p className="warning-text">
            ⚠️ Esta acción <strong>NO se puede deshacer</strong>
          </p>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onCancel}>
            Cancelar
          </button>
          <button className="btn-delete" onClick={onConfirm}>
            Eliminar Producto
          </button>
        </div>
      </div>
    </div>
  );
}
