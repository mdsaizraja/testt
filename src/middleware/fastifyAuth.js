
import jwt from 'jsonwebtoken';
import * as models from '../models/user.js';

async function findUserById(id, role) {
  const User = models[role];
  if (User) {
    return await User.findById(id).select('-password');
  }
  return null;
}

export const protect = async (request, reply) => {
  try {
    if (!request.headers.authorization || !request.headers.authorization.startsWith('Bearer')) {
      reply.code(401).send({ message: 'Not authorized, no token' });
      return;
    }

    const token = request.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    request.user = await findUserById(decoded.id, decoded.role);

    if (!request.user) {
        reply.code(401).send({ message: 'Not authorized, user not found' });
        return;
    }

  } catch (error) {
    console.error(error);
    reply.code(401).send({ message: 'Not authorized, token failed' });
  }
};

export const admin = async (request, reply) => {
    if (request.user.role !== 'Admin') {
        reply.code(401).send({ message: 'Not authorized as an admin' });
        return;
    }
};
