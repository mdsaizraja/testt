import { Customer, DeliveryPartner } from '../../models/index.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const generateToken = (user) => {
  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '1d' }
  );
  const refreshToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );
  return { refreshToken, accessToken };
};

export const loginDeliveryPartner = async (req, reply) => {
  try {
    const { email, password } = req.body;
    const deliveryPartner = await DeliveryPartner.findOne({ email });
    if (!deliveryPartner) {
      return reply.code(404).send({ message: 'Delivery Partner not found' });
    }
    const isMatch = await bcrypt.compare(password, deliveryPartner.password);
    if (!isMatch) {
      return reply.code(400).send({ message: 'Invalid Credential' });
    }
    const { accessToken, refreshToken } = generateToken(deliveryPartner);
    return reply.send({
      message: 'Login successful',
      accessToken,
      refreshToken,
      deliveryPartner,
    });
  } catch (error) {
    return reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const refreshToken = async (req, reply) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return reply.code(401).send({ message: 'Refresh token required' });
  }
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    let user;
    if (decoded.role === 'Customer') {
      user = await Customer.findById(decoded.userId);
    } else if (decoded.role === 'DeliveryPartner') {
      user = await DeliveryPartner.findById(decoded.userId);
    } else {
      return reply.code(403).send({ message: 'Invalid Role' });
    }
    if (!user) {
      return reply.code(404).send({ message: 'User Not Found' });
    }
    const { accessToken, refreshToken: newRefreshToken } = generateToken(user);
    return reply.send({
      message: 'Token Refreshed',
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    return reply.code(401).send({ message: 'Invalid Refresh token' });
  }
};

export const fetchUser = async (req, reply) => {
  try {
    const { userId, role } = req.user;
    let user;
    if (role === 'Customer') {
      user = await Customer.findById(userId);
    } else if (role === 'DeliveryPartner') {
      user = await DeliveryPartner.findById(userId);
    } else {
      return reply.code(403).send({ message: 'Invalid Role' });
    }
    if (!user) {
      return reply.code(404).send({ message: 'User Not Found' });
    }

    return reply.send({
      message: 'User Fetched successfully',
      user,
    });
  } catch (error) {
    return reply.code(500).send({ message: 'An error occurred', error });
  }
};
