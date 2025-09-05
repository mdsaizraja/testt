
import * as models from '../../models/index.js';

const getUserModel = (role) => {
    const modelName = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
    return models[modelName];
};

export const getUser = async (req, reply) => {
    try {
        const { userId, role } = req.params;
        const User = getUserModel(role);

        if (!User) {
            return reply.code(400).send({ message: 'Invalid user role' });
        }

        const user = await User.findById(userId).select('-password');

        if (!user) {
            return reply.code(404).send({ message: 'User not found' });
        }

        reply.send(user);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const toggleUserActivation = async (req, reply) => {
    try {
        const { userId, role } = req.params;
        const User = getUserModel(role);

        if (!User) {
            return reply.code(400).send({ message: 'Invalid user role' });
        }

        const user = await User.findById(userId);

        if (!user) {
            return reply.code(404).send({ message: 'User not found' });
        }

        user.isActivated = !user.isActivated;
        await user.save();

        reply.send(user);
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};

export const deleteUser = async (req, reply) => {
    try {
        const { userId, role } = req.params;
        const User = getUserModel(role);

        if (!User) {
            return reply.code(400).send({ message: 'Invalid user role' });
        }

        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return reply.code(404).send({ message: 'User not found' });
        }

        reply.send({ message: 'User deleted successfully' });
    } catch (error) {
        reply.code(500).send({ message: 'An error occurred', error: error.message });
    }
};
