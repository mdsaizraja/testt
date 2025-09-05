
import { loginAdmin } from '../controllers/admin/auth.js';
import { getAllUsers, getAllOrders, getAllProducts, getAllDeliveryPartners } from '../controllers/admin/dashboard.js';
import { getUser, toggleUserActivation, deleteUser } from '../controllers/admin/user.js';
import { getProduct, deleteProduct } from '../controllers/admin/product.js';
import { getDeliveryPartner, toggleDeliveryPartnerApproval, toggleDeliveryPartnerActivation, deleteDeliveryPartner } from '../controllers/admin/delivery.js';
import { getOrder, cancelOrder } from '../controllers/admin/order.js';
import { protect, admin } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
    fastify.post('/login', loginAdmin);
    fastify.get('/users', { preHandler: [protect, admin] }, getAllUsers);
    fastify.get('/orders', { preHandler: [protect, admin] }, getAllOrders);
    fastify.get('/products', { preHandler: [protect, admin] }, getAllProducts);
    fastify.get('/delivery-partners', { preHandler: [protect, admin] }, getAllDeliveryPartners);
    
    fastify.get('/users/:role/:userId', { preHandler: [protect, admin] }, getUser);
    fastify.patch('/users/:role/:userId/toggle-activation', { preHandler: [protect, admin] }, toggleUserActivation);
    fastify.delete('/users/:role/:userId', { preHandler: [protect, admin] }, deleteUser);

    fastify.get('/products/:productId', { preHandler: [protect, admin] }, getProduct);
    fastify.delete('/products/:productId', { preHandler: [protect, admin] }, deleteProduct);

    fastify.get('/delivery-partners/:deliveryPartnerId', { preHandler: [protect, admin] }, getDeliveryPartner);
    fastify.patch('/delivery-partners/:deliveryPartnerId/toggle-approval', { preHandler: [protect, admin] }, toggleDeliveryPartnerApproval);
    fastify.patch('/delivery-partners/:deliveryPartnerId/toggle-activation', { preHandler: [protect, admin] }, toggleDeliveryPartnerActivation);
    fastify.delete('/delivery-partners/:deliveryPartnerId', { preHandler: [protect, admin] }, deleteDeliveryPartner);

    fastify.get('/orders/:orderId', { preHandler: [protect, admin] }, getOrder);
    fastify.patch('/orders/:orderId/cancel', { preHandler: [protect, admin] }, cancelOrder);
}
