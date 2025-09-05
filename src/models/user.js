import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const { Schema } = mongoose;

// Base user schema
const userSchema = new Schema({
  name: { type: String },
  role: {
    type: String,
    enum: ['Customer', 'Admin', 'DeliveryPartner', 'Seller'],
    required: true,
  },
  isActivated: { type: Boolean, default: false },
  email: { type: String, unique: true, sparse: true }, // optional for Customer
}, { timestamps: true });

// Regex for basic phone validation (modify as needed)
const phoneValidator = {
  validator: function(v) {
    return /\+?\d{7,15}/.test(v); // allows optional + and 7-15 digits
  },
  message: props => `${props.value} is not a valid phone number!`
};

// Customer schema with phone as string and verification flag
const customerSchema = new Schema({
  ...userSchema.obj,
  phone: { type: String, required: true, unique: true, validate: phoneValidator },
  isPhoneVerified: { type: Boolean, default: false },
  role: { type: String, enum: ['Customer'], default: 'Customer' },
  liveLocation: {
    latitude: { type: Number },
    longitude: { type: Number }
  },
  address: { type: String },
}, { timestamps: true });

// Delivery partner schema
const deliveryPartnerSchema = new Schema({
  ...userSchema.obj,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true, validate: phoneValidator },
  role: { type: String, enum: ['DeliveryPartner'], default: 'DeliveryPartner' },
  location: {
    latitude: { type: Number },
    longitude: { type: Number },
  },
  address: { type: String },
}, { timestamps: true });

// Admin schema
const adminSchema = new Schema({
  ...userSchema.obj,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Admin'], default: 'Admin' },
}, { timestamps: true });

adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

adminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Seller schema
const sellerSchema = new Schema({
  ...userSchema.obj,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true, validate: phoneValidator },
  role: { type: String, enum: ['Seller'], default: 'Seller' },
  address: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
  storeCategory: {
    type: String,
    enum: ['grocery', 'food', 'pharmacy', 'print'],
    required: true,
  },
}, { timestamps: true });

export const Customer = mongoose.model('Customer', customerSchema);
export const DeliveryPartner = mongoose.model('DeliveryPartner', deliveryPartnerSchema);
export const Admin = mongoose.model('Admin', adminSchema);
export const Seller = mongoose.model('Seller', sellerSchema);
