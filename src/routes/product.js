import {
  createProduct,
  getSellerProducts,
  updateProduct,
  deleteProduct,
  getProductsByCategoryId
} from '../controllers/product/product.js';

import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/product/category.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.get(
    '/category/:categoryId',
    {
      preHandler: [protect],
    },
    getProductsByCategoryId
  );
  fastify.post(
    '/',
    {
      preHandler: [protect],
    },
    createProduct
  );

  fastify.get(
    '/seller',
    {
      preHandler: [protect],
    },
    getSellerProducts
  );

  fastify.patch(
    '/:productId',
    {
      preHandler: [protect],
    },
    updateProduct
  );

  fastify.delete(
    '/:productId',
    {
      preHandler: [protect],
    },
    deleteProduct
  );
  fastify.get(
    '/category',
    {
      preHandler: [protect],
    },
    getAllCategories
  );

  fastify.post(
    '/category',
    {
      preHandler: [protect],
    },
    createCategory
  );

  fastify.patch(
    '/category/:categoryId',
    {
      preHandler: [protect],
    },
    updateCategory
  );

  fastify.delete(
    '/category/:categoryId',
    {
      preHandler: [protect],
    },
    deleteCategory
  );
}
