
import { Product } from '../../models/index.js';

export const getProduct = async (req, reply) => {
    try {
        const { productId } = req.params;
        const product = await Product.findById(productId);

        if (!product) {
            return reply.code(404).send({ message: 'Product not found' });
        }

        reply.send(product);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const deleteProduct = async (req, reply) => {
    try {
        const { productId } = req.params;
        const product = await Product.findByIdAndDelete(productId);

        if (!product) {
            return reply.code(404).send({ message: 'Product not found' });
        }

        reply.send({ message: 'Product deleted successfully' });
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
