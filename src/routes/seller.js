
import {
  registerSeller,
  loginSeller,
  getSellerProfile,
} from '../controllers/seller/auth.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
    fastify.post('/register', registerSeller);
    fastify.post('/login', loginSeller);
    fastify.get('/profile', { preHandler: [protect] }, getSellerProfile);
}
