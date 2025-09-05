
import { createOrder, getCustomerOrders, getSellerOrders, updateOrderStatus, assignDeliveryPartner, cancelOrder } from '../controllers/order.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.post('/', { preHandler: [protect] }, createOrder);
  fastify.get('/customer', { preHandler: [protect] }, getCustomerOrders);
  fastify.get('/seller', { preHandler: [protect] }, getSellerOrders);
  fastify.patch('/:orderId/status', { preHandler: [protect] }, updateOrderStatus);
  fastify.patch('/:orderId/assign-delivery-partner', { preHandler: [protect] }, assignDeliveryPartner);
  fastify.patch('/:orderId/cancel', { preHandler: [protect] }, cancelOrder);
}
