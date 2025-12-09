const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes.js");
const productRoutes = require("./routes/products.routes.js");
const connectDB = require("./config/db.js");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Conectar base de datos
connectDB();

// Rutas
app.get("/", (req, res) => res.json({ message: "API online ✅" }));
app.get("/api/health", (req, res) =>
  res.json({ message: "Backend working", timestamp: new Date() })
);

app.use("/api/auth", authRoutes);
app.use("/api/productos", productRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Ruta no encontrada" });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ success: false, message: "Error interno del servidor" });
});

const PORT = process.env.PORT || 7777;

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
