import { DeliveryPartner, Order } from '../../models/index.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../auth/auth.js';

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

export const getDeliveryPartnerProfile = async (req, reply) => {
  try {
    const deliveryPartner = await DeliveryPartner.findById(req.user.userId).select('-password');
    if (!deliveryPartner) {
      return reply.code(404).send({ message: 'Delivery Partner not found' });
    }
    reply.send(deliveryPartner);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const getAssignedOrders = async (req, reply) => {
  try {
    const deliveryPartnerId = req.user.userId;
    const orders = await Order.find({ deliveryPartner: deliveryPartnerId });
    reply.send(orders);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const updateOrderAsPickedUp = async (req, reply) => {
  try {
    const { orderId } = req.params;
    const deliveryPartnerId = req.user.userId;

    const order = await Order.findOneAndUpdate(
      { _id: orderId, deliveryPartner: deliveryPartnerId },
      { status: 'picked-up' },
      { new: true }
    );

    if (!order) {
      return reply.code(404).send({ message: 'Order not found' });
    }

    reply.send(order);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const updateOrderAsDelivered = async (req, reply) => {
  try {
    const { orderId } = req.params;
    const deliveryPartnerId = req.user.userId;

    const order = await Order.findOneAndUpdate(
      { _id: orderId, deliveryPartner: deliveryPartnerId },
      { status: 'delivered' },
      { new: true }
    );

    if (!order) {
      return reply.code(404).send({ message: 'Order not found' });
    }

    reply.send(order);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};
