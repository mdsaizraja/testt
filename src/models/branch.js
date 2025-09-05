import mongoose from 'mongoose';

const { Schema } = mongoose;

const branchSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  latitude: {
    type: Number
  },
  longitude: {
    type: Number
  },
  address: {
    type: String
  },
  sellers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Seller',
    unique: true
  }],
  deliveryPartners: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryPartner'
  }]
}, { timestamps: true });

// Add a pre-save hook to validate uniqueness of sellers and delivery partners
branchSchema.pre('save', function(next) {
  // Validate sellers
  const sellerIds = this.sellers.map(id => id.toString());
  const uniqueSellerIds = new Set(sellerIds);
  if (sellerIds.length !== uniqueSellerIds.size) {
    return next(new Error('Duplicate seller found in the branch.'));
  }

  // Validate delivery partners
  const partnerIds = this.deliveryPartners.map(id => id.toString());
  const uniquePartnerIds = new Set(partnerIds);
  if (partnerIds.length !== uniquePartnerIds.size) {
    return next(new Error('Duplicate delivery partner found in the branch.'));
  }

  next();
});

const Branch = mongoose.model('Branch', branchSchema);

export default Branch;