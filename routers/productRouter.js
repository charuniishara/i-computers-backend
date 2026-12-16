import express from "express";
import {
  createProduct,
  getAllProduct,
  deleteProduct,
  updateProduct,
  getProductById,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/", createProduct);

productRouter.get("/", getAllProduct);
productRouter.get("/search", (req, res) => {
  res.json({ message: "Search Product" });
});

productRouter.delete("/:productId", deleteProduct);

productRouter.put("/:productId", updateProduct);

productRouter.get("/:productId", getProductById);

export default productRouter;
