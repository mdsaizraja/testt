
import {
  createProduct,
  getSellerProducts,
  updateProduct,
  deleteProduct,
  getProductsByCategoryId,
} from '../controllers/product/product.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.post('/', { preHandler: [protect] }, createProduct);
  fastify.get('/', { preHandler: [protect] }, getSellerProducts);
  fastify.put('/:productId', { preHandler: [protect] }, updateProduct);
  fastify.delete('/:productId', { preHandler: [protect] }, deleteProduct);
  fastify.get('/category/:categoryId', getProductsByCategoryId);

}
