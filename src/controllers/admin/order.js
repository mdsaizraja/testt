
import { Order } from '../../models/index.js';

export const getOrder = async (req, reply) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findById(orderId);

        if (!order) {
            return reply.code(404).send({ message: 'Order not found' });
        }

        reply.send(order);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const cancelOrder = async (req, reply) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findById(orderId);

        if (!order) {
            return reply.code(404).send({ message: 'Order not found' });
        }

        order.status = 'Cancelled';
        await order.save();

        reply.send(order);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
