import { useState } from "react";
import { authService } from "../services/api";
import "../styles/CreateEmployee.css";

export default function CreateEmployee({ onEmployeeCreated, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validaciones
    if (
      !formData.nombre ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Todos los campos son requeridos");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);
      await authService.register({
        nombre: formData.nombre,
        email: formData.email,
        password: formData.password,
        rol: "empleado",
      });

      setSuccess(`✅ Empleado "${formData.nombre}" creado correctamente`);
      setFormData({
        nombre: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        onEmployeeCreated();
      }, 1500);
    } catch (err) {
      console.error("Error detallado:", err);
      console.error("Response data:", err.response?.data);
      setError(err.response?.data?.message || "Error al crear el empleado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-form-container">
      <div className="employee-form-card">
        <h2>👥 Crear Nuevo Empleado</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Empleado X"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="empleadoX@example.com"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={loading}
            />
          </div>

          <div className="form-buttons">
            <button
              type="button"
              className="btn-cancel-form"
              onClick={onCancel}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-create-employee"
              disabled={loading}
            >
              {loading ? "Creando..." : "Crear Empleado"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
