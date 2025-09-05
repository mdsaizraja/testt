import { Product } from "../../models/index.js";

export const getProductsByCategoryId = async (req, reply) => {
  const { categoryId } = req.params;
  try {
    const products = await Product.find({ category: categoryId })
      .select("-category")
      .exec();
    return reply.send(products);
  } catch (error) {
    return reply.code(500).send({ message: " An error occurred", error });
  }
};

export const createProduct = async (req, reply) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const sellerId = req.user.id;

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      stock,
      seller: sellerId,
    });

    await newProduct.save();

    reply.code(201).send(newProduct);
  } catch (error) {
    reply.code(500).send({ message: "An error occurred", error });
  }
};

export const getSellerProducts = async (req, reply) => {
  try {
    const sellerId = req.user.id;
    const products = await Product.find({ seller: sellerId });
    reply.send(products);
  } catch (error) {
    reply.code(500).send({ message: "An error occurred", error });
  }
};

export const updateProduct = async (req, reply) => {
  try {
    const { productId } = req.params;
    const { name, description, price, category, stock } = req.body;
    const sellerId = req.user.id;

    const updatedProduct = await Product.findOneAndUpdate(
      { _id: productId, seller: sellerId },
      { name, description, price, category, stock },
      { new: true }
    );

    if (!updatedProduct) {
      return reply.code(404).send({ message: "Product not found" });
    }

    reply.send(updatedProduct);
  } catch (error) {
    reply.code(500).send({ message: "An error occurred", error });
  }
};

export const deleteProduct = async (req, reply) => {
  try {
    const { productId } = req.params;
    const sellerId = req.user.id;

    const deletedProduct = await Product.findOneAndDelete({ _id: productId, seller: sellerId });

    if (!deletedProduct) {
      return reply.code(404).send({ message: "Product not found" });
    }

    reply.send({ message: "Product deleted successfully" });
  } catch (error) {
    reply.code(500).send({ message: "An error occurred", error });
  }
};
