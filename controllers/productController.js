import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

//admin or not
export async function createProduct(req, res) {
  console.log("Received Body:", req.body);

  try {
    if (isAdmin(req)) {
      //if is admin,then create product
      const product = new Product(req.body);

      //save to db
      await product.save();

      res.json({ message: "products saved successfully" });
    } else {
      res
        .status(403)
        .json({ message: "You need to  login as an able to create a product" });
    }
  } catch (error) {
    console.error("Error creating product", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
}

//product reviews'
export async function getAllProduct(req, res) {
  try {
    if (isAdmin(req)) {
      const products = await Product.find();
      res.json(products);
    } else {
      const products = await Product.find({ isAvailable: true });
      res.json(products);
    }
  } catch (error) {
    console.error("Error fetching products", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

//delete req
export async function deleteProduct(req, res) {
  try {
    const productId = req.params.productId;

    if (isAdmin(req)) {
      const product = await Product.findOne({ productId: productId });

      if (product == null) {
        res.status(404).json({ message: "Product does not exist" });
        return;
      } else {
        res
          .status(403)
          .json({ message: "You need login as and able to delete products" });
      }

      await Product.findOneAndDelete({ productId: productId });
      res.json({ message: "Product deleted successfully" });
    } else {
      res
        .status(403)
        .json({ message: "You need login as admin to delete products" });
      return;
    }
  } catch (error) {
    console.error("Error deleting products", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

//update req
export async function updateProduct(req, res) {
  try {
    const productId = req.params.productId;

    console.log("Updating Product ID:", productId);
    console.log("Received Body:", req.body);

    if (isAdmin(req)) {
      const product = await Product.findOne({ productId: productId });

      if (product == null) {
        return res.status(404).json({ message: "Product does not not exist" });
      }

      await Product.findOneAndUpdate({ productId: productId }, req.body, {
        new: true,
        runValidators: true,
      });

      return res.status(200).json({
        message: "Product updated successfully",
      });
    } else {
      return res
        .status(403)
        .json({ message: "You need login as and admin to update products" });
    }
  } catch (error) {
    console.error("Error updating products :", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

//retrieve of only one product
export async function getProductById(req, res) {
  try {
    const productId = req.params.productId;

    const product = await Product.findOne({ productID: productId });

    if (!product) {
      return res.status(404).json({ message: "Product does not exist" });
    }

    if (product.isAvailable) {
      res.json(product);
    } else {
      if (isAdmin) {
        res.json(product);
      } else {
        return res.status(404).json({ message: "Product does not exist" });
      }
    }
  } catch (error) {
    console.error("Error fetching product :", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
