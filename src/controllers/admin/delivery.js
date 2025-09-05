
import { DeliveryPartner } from '../../models/index.js';

export const getDeliveryPartner = async (req, reply) => {
    try {
        const { deliveryPartnerId } = req.params;
        const deliveryPartner = await DeliveryPartner.findById(deliveryPartnerId);

        if (!deliveryPartner) {
            return reply.code(404).send({ message: 'Delivery partner not found' });
        }

        reply.send(deliveryPartner);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const toggleDeliveryPartnerApproval = async (req, reply) => {
    try {
        const { deliveryPartnerId } = req.params;
        const { isApproved } = req.body;

        const deliveryPartner = await DeliveryPartner.findByIdAndUpdate(
            deliveryPartnerId,
            { isApproved },
            { new: true }
        );

        if (!deliveryPartner) {
            return reply.code(404).send({ message: 'Delivery partner not found' });
        }

        reply.send(deliveryPartner);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const toggleDeliveryPartnerActivation = async (req, reply) => {
    try {
        const { deliveryPartnerId } = req.params;
        const deliveryPartner = await DeliveryPartner.findById(deliveryPartnerId);

        if (!deliveryPartner) {
            return reply.code(404).send({ message: 'Delivery partner not found' });
        }

        deliveryPartner.isActivated = !deliveryPartner.isActivated;
        await deliveryPartner.save();

        reply.send(deliveryPartner);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const deleteDeliveryPartner = async (req, reply) => {
    try {
        const { deliveryPartnerId } = req.params;
        const deliveryPartner = await DeliveryPartner.findByIdAndDelete(deliveryPartnerId);

        if (!deliveryPartner) {
            return reply.code(404).send({ message: 'Delivery partner not found' });
        }

        reply.send({ message: 'Delivery partner deleted successfully' });
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
