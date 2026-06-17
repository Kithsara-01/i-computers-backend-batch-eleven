import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/", createProduct) ;  // create product
productRouter.get("/", getAllProducts) ;  // get all products
productRouter.get("/:productId", getProductById);  // get product by ID
productRouter.delete("/:productId" , deleteProduct) ;  // delete product
productRouter.put("/:productId" , updateProduct) ;  // update product

export default productRouter;