import { Seller } from '../../models/index.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const generateToken = (seller) => {
  return jwt.sign({ id: seller._id, role: seller.role }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
};

export const registerSeller = async (req, reply) => {
  try {
    const { name, email, password, phone, storeCategory } = req.body;

    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return reply.code(400).send({ message: 'Seller already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newSeller = new Seller({
      name,
      email,
      password: hashedPassword,
      phone,
      storeCategory,
    });

    await newSeller.save();

    const token = generateToken(newSeller);

    reply.code(201).send({ token });
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const loginSeller = async (req, reply) => {
  try {
    const { email, password } = req.body;

    const seller = await Seller.findOne({ email });
    if (!seller) {
      return reply.code(404).send({ message: 'Seller not found' });
    }

    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    const token = generateToken(seller);

    reply.send({ token });
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};

export const getSellerProfile = async (req, reply) => {
  try {
    const seller = await Seller.findById(req.user.id).select('-password');
    if (!seller) {
      return reply.code(404).send({ message: 'Seller not found' });
    }
    reply.send(seller);
  } catch (error) {
    reply.code(500).send({ message: 'An error occurred', error });
  }
};
