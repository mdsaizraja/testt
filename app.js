
import fastify from 'fastify';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AdminJS from 'adminjs';
import * as AdminJSMongoose from '@adminjs/mongoose';
import AdminJSFastify from '@adminjs/fastify';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { Admin, Customer, DeliveryPartner, Seller } from './src/models/user.js';
import Branch from './src/models/branch.js';
import Category from './src/models/category.js';
import Product from './src/models/products.js';
import Order from './src/models/order.js';

// Import routes
import authRoutes from './src/routes/auth.js';
import adminApiRoutes from './src/routes/admin.js';
import categoryRoutes from './src/routes/category.js';
import orderRoutes from './src/routes/order.js';
import productRoutes from './src/routes/products.js';
import customerRoutes from './src/routes/customer.js';

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

AdminJS.registerAdapter({
  Database: AdminJSMongoose.Database,
  Resource: AdminJSMongoose.Resource,
});

const start = async () => {
  try {
    await mongoose.connect(MONGO_URL);

    const app = fastify();

    const commonOptions = {
      properties: {
        updatedAt: { isVisible: { edit: false, new: false, list: true, show: true, filter: true } },
        createdAt: { isVisible: { edit: false, new: false, list: true, show: true, filter: true } },
      },
    };

    const adminOptions = {
      resources: [
        {
            resource: Admin,
            options: {
                ...commonOptions,
                properties: {
                    ...commonOptions.properties,
                    password: { isVisible: { list: false, show: false, edit: true, filter: false } },
                },
                actions: {
                    edit: {
                        before: async (request) => {
                            if (request.payload.password && request.payload.password.length > 0) {
                                const hashedPassword = await bcrypt.hash(request.payload.password, 10);
                                request.payload = {
                                    ...request.payload,
                                    password: hashedPassword,
                                };
                            }
                            return request;
                        },
                    },
                },
            },
        },
        { resource: Customer, options: commonOptions },
        { resource: DeliveryPartner, options: commonOptions },
        { resource: Seller, options: commonOptions },
        { resource: Branch, options: commonOptions },
        { resource: Product, options: commonOptions },
        { resource: Category, options: commonOptions },
        { resource: Order, options: commonOptions },
      ],
    };

    const admin = new AdminJS(adminOptions);

    await AdminJSFastify.buildAuthenticatedRouter(
        admin,
        {
            authenticate: async (email, password) => {
                const user = await Admin.findOne({ email }).select('+password');
                if (user && (await bcrypt.compare(password, user.password))) {
                    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'a-secure-jwt-secret-with-at-least-32-characters', {
                        expiresIn: '30d',
                    });
                    return { ...user.toObject(), token };
                }
                return false;
            },
            cookiePassword: process.env.COOKIE_PASSWORD || 'a-super-secret-password-for-cookies-that-is-at-least-32-characters-long',
            cookieName: 'adminjs',
        },
        app,
        {
            secret: process.env.SESSION_SECRET || 'a-super-secret-password-for-session-that-is-at-least-32-characters-long',
            cookie: {
                secure: false,
            },
        }
    );

    // Register API routes
    app.register(authRoutes, { prefix: '/api/auth' });
    app.register(adminApiRoutes, { prefix: '/api/admin' });
    app.register(categoryRoutes, { prefix: '/api/categories' });
    app.register(orderRoutes, { prefix: '/api/orders' });
    app.register(productRoutes, { prefix: '/api/products' });
    app.register(customerRoutes, { prefix: '/api/customer' });

    app.get('/health', (req, res) => {
      res.send({
        status: 'ok',
        message: 'Healthy'
      });
    });

    await app.listen({ port: PORT });
    console.log(`AdminJS started on http://localhost:${PORT}${admin.options.rootPath}`);
    console.log(`Server listening on http://localhost:${PORT}`);

  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1);
  }
};

start();
