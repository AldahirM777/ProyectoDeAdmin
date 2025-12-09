import { useState, useEffect } from "react";
import { productService } from "../services/api";
import { useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import CreateEmployee from "../components/CreateEmployee";
import { seedProducts } from "../data/seedData";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [seedLoading, setSeedLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteModal, setDeleteModal] = useState({
    show: false,
    product: null,
  });
  const [showCreateEmployee, setShowCreateEmployee] = useState(false);

  const categories = [
    "Camisetas",
    "Pantalones",
    "Vestidos",
    "Accesorios",
    "Calzado",
    "Otro",
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSampleProducts = async () => {
    setSeedLoading(true);
    try {
      await seedProducts();
      fetchProducts();
      alert("✅ Productos de prueba cargados correctamente");
    } catch (error) {
      alert("❌ Error al cargar productos de prueba");
      console.error(error);
    } finally {
      setSeedLoading(false);
    }
  };

  const filterProducts = useCallback(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.categoria === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const handleProductAdded = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    const product = products.find((p) => p._id === id);
    setDeleteModal({ show: true, product });
  };

  const confirmDelete = async () => {
    try {
      await productService.deleteProduct(deleteModal.product._id);
      alert(
        `✅ Producto "${deleteModal.product.nombre}" eliminado correctamente`
      );
      setDeleteModal({ show: false, product: null });
      fetchProducts();
    } catch (error) {
      alert(`❌ Error al eliminar el producto: ${error.message}`);
      console.error("Error deleting product:", error);
    }
  };

  const cancelDelete = () => {
    setDeleteModal({ show: false, product: null });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Inventario de Ropa</h1>
        <div className="header-buttons">
          {user?.rol === "admin" && (
            <button
              className="btn-add btn-employee"
              onClick={() => setShowCreateEmployee(true)}
            >
              👥 Crear Empleado
            </button>
          )}
          {products.length === 0 && user?.rol === "admin" && (
            <button
              className="btn-add btn-seed"
              onClick={handleLoadSampleProducts}
              disabled={seedLoading}
            >
              {seedLoading ? "Cargando..." : "🌱 Cargar Productos"}
            </button>
          )}
          <button
            className="btn-add"
            onClick={() => {
              setEditingProduct(null);
              setShowForm(!showForm);
            }}
          >
            {showForm ? "Cancelar" : "+ Agregar Producto"}
          </button>
        </div>
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onProductAdded={handleProductAdded}
        />
      )}

      <div className="filters-section">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-select"
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="loading">Cargando productos...</p>
      ) : filteredProducts.length === 0 ? (
        <p className="no-products">No hay productos para mostrar</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {deleteModal.show && deleteModal.product && (
        <DeleteConfirmModal
          product={deleteModal.product}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}

      {showCreateEmployee && (
        <CreateEmployee
          onEmployeeCreated={() => setShowCreateEmployee(false)}
          onCancel={() => setShowCreateEmployee(false)}
        />
      )}
    </div>
  );
}
