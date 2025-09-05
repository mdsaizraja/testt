
import { Customer, Seller, Order, Product, DeliveryPartner } from '../../models/index.js';

export const getAllUsers = async (req, reply) => {
    try {
        const customers = await Customer.find();
        const sellers = await Seller.find();
        reply.send({ customers, sellers });
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const getAllOrders = async (req, reply) => {
    try {
        const orders = await Order.find();
        reply.send(orders);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const getAllProducts = async (req, reply) => {
    try {
        const products = await Product.find();
        reply.send(products);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const getAllDeliveryPartners = async (req, reply) => {
    try {
        const deliveryPartners = await DeliveryPartner.find();
        reply.send(deliveryPartners);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
