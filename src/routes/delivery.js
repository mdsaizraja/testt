import {
  loginDeliveryPartner,
  getDeliveryPartnerProfile,
  getAssignedOrders,
  updateOrderAsPickedUp,
  updateOrderAsDelivered,
} from '../controllers/delivery/auth.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.post('/login', loginDeliveryPartner);
  fastify.get('/profile', { preHandler: [protect] }, getDeliveryPartnerProfile);
  fastify.get('/orders', { preHandler: [protect] }, getAssignedOrders);
  fastify.patch(
    '/orders/:orderId/picked-up',
    { preHandler: [protect] },
    updateOrderAsPickedUp
  );
  fastify.patch(
    '/orders/:orderId/delivered',
    { preHandler: [protect] },
    updateOrderAsDelivered
  );
}
