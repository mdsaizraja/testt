import {
  registerCustomer,
  loginCustomer,
  getCustomerProfile,
} from '../controllers/customer/auth.js';
import { protect } from '../middleware/fastifyAuth.js';

export default async function (fastify, opts) {
  fastify.post('/register', registerCustomer);
  fastify.post('/login', loginCustomer);
  fastify.get('/profile', { preHandler: [protect] }, getCustomerProfile);
}
