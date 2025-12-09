const express = require("express");
const {
  createProduct,
  getAllProducts,
  getProductsByCategory,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  updateQuantity,
} = require("../controllers/productController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, createProduct);
router.get("/", getAllProducts);
router.get("/search", searchProducts);
router.get("/categoria/:categoria", getProductsByCategory);
router.get("/:id", getProductById);
router.put("/:id", protect, updateProduct);
router.delete("/:id", protect, deleteProduct);
router.patch("/:id/cantidad", protect, updateQuantity);

module.exports = router;
