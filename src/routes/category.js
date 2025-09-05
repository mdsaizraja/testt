
import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
} from '../controllers/product/category.js';
import { protect, admin } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.post('/', { preHandler: [protect, admin] }, createCategory);
  fastify.get('/', getAllCategories);
  fastify.put('/:categoryId', { preHandler: [protect, admin] }, updateCategory);
  fastify.delete('/:categoryId', { preHandler: [protect, admin] }, deleteCategory);
}
