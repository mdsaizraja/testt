
import AdminJS from 'adminjs';
import AdminJSFastify from '@adminjs/fastify';
import * as AdminJSMongoose from '@adminjs/mongoose';
import { Customer, Seller, DeliveryPartner, Product, Order } from '../models/index.js';

AdminJS.registerAdapter({ 
    Database: AdminJSMongoose.Database,
    Resource: AdminJSMongoose.Resource,
});

export const buildAdminRouter = (fastifyApp) => {
    const adminJs = new AdminJS({
        resources: [
            { resource: Customer, options: { parent: { name: 'User Management' } } },
            { resource: Seller, options: { parent: { name: 'User Management' } } },
            { resource: DeliveryPartner, options: { parent: { name: 'User Management' } } },
            { resource: Product, options: { parent: { name: 'Product Management' } } },
            { resource: Order, options: { parent: { name: 'Order Management' } } },
        ],
        rootPath: '/admin',
        branding: {
            companyName: 'My E-commerce',
        },
    });

    return AdminJSFastify.buildRouter(adminJs, fastifyApp);
};
