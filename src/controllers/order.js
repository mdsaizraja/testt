
import { Order, Product } from '../models/index.js';

export const createOrder = async (req, reply) => {
    try {
        const { cart, shippingAddress } = req.body;
        const customerId = req.user.id;

        // Group cart items by seller
        const ordersBySeller = cart.reduce((acc, item) => {
            const { sellerId, productId, quantity } = item;
            if (!acc[sellerId]) {
                acc[sellerId] = {
                    products: [],
                    totalAmount: 0,
                };
            }
            acc[sellerId].products.push({ productId, quantity });
            return acc;
        }, {});

        const createdOrders = [];

        for (const sellerId in ordersBySeller) {
            const orderData = ordersBySeller[sellerId];
            let totalAmount = 0;

            const items = await Promise.all(
                orderData.products.map(async (item) => {
                    const product = await Product.findById(item.productId);
                    if (!product) {
                        throw new Error(`Product with id ${item.productId} not found`);
                    }
                    totalAmount += product.price * item.quantity;
                    return { product: item.productId, quantity: item.quantity };
                })
            );

            const newOrder = new Order({
                customer: customerId,
                seller: sellerId,
                items,
                totalAmount,
                shippingAddress,
            });

            const savedOrder = await newOrder.save();
            createdOrders.push(savedOrder);
        }

        reply.code(201).send(createdOrders);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const getCustomerOrders = async (req, reply) => {
    try {
        const customerId = req.user.id;
        const orders = await Order.find({ customer: customerId });
        reply.send(orders);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const getSellerOrders = async (req, reply) => {
    try {
        const sellerId = req.user.id;
        const orders = await Order.find({ seller: sellerId });
        reply.send(orders);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const updateOrderStatus = async (req, reply) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;
        const sellerId = req.user.id;

        const order = await Order.findOneAndUpdate(
            { _id: orderId, seller: sellerId },
            { status },
            { new: true }
        );

        if (!order) {
            return reply.code(404).send({ message: 'Order not found' });
        }

        reply.send(order);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const assignDeliveryPartner = async (req, reply) => {
    try {
        const { orderId } = req.params;
        const { deliveryPartnerId } = req.body;
        const sellerId = req.user.id;

        const order = await Order.findOneAndUpdate(
            { _id: orderId, seller: sellerId },
            { deliveryPartner: deliveryPartnerId },
            { new: true }
        );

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
        const customerId = req.user.id;

        const order = await Order.findOneAndUpdate(
            { _id: orderId, customer: customerId },
            { status: 'cancelled' },
            { new: true }
        );

        if (!order) {
            return reply.code(404).send({ message: 'Order not found' });
        }

        reply.send(order);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
