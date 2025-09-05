import { Customer } from '../../models/index.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../auth/auth.js';

export const registerCustomer = async (req, reply) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return reply.code(400).send({ message: 'Customer already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newCustomer = new Customer({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      role: 'Customer',
    });

    await newCustomer.save();

    const { accessToken, refreshToken } = generateToken(newCustomer);

    reply.code(201).send({ accessToken, refreshToken });
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const loginCustomer = async (req, reply) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email });
    if (!customer) {
      return reply.code(404).send({ message: 'Customer not found' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    const { accessToken, refreshToken } = generateToken(customer);

    reply.send({ accessToken, refreshToken });
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const getCustomerProfile = async (req, reply) => {
  try {
    const customer = await Customer.findById(req.user.userId).select('-password');
    if (!customer) {
      return reply.code(404).send({ message: 'Customer not found' });
    }
    reply.send(customer);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};
