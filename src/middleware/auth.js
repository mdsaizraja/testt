import jwt from 'jsonwebtoken';
import { Admin, Customer, DeliveryPartner, Seller } from '../models/user.js';

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await findUserById(decoded.id, decoded.role);

      next();
    } catch (error) {
      console.error(error);
      res.status(401).send({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).send({ message: 'Not authorized, no token' });
  }
};

const findUserById = async (id, role) => {
  switch (role) {
    case 'Admin':
      return await Admin.findById(id).select('-password');
    case 'Customer':
      return await Customer.findById(id).select('-password');
    case 'DeliveryPartner':
      return await DeliveryPartner.findById(id).select('-password');
    case 'Seller':
      return await Seller.findById(id).select('-password');
    default:
      return null;
  }
};
