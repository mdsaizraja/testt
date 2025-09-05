
import {
  loginDeliveryPartner,
  refreshToken,
  fetchUser,
} from '../controllers/auth/auth.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
    fastify.post('/delivery-partner/login', loginDeliveryPartner);
    fastify.post('/refresh-token', refreshToken);
    fastify.get('/me', { preHandler: [protect] }, fetchUser);
}
