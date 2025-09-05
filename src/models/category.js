import mongoose from 'mongoose';

const { Schema } = mongoose;

const categorySchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  image: {
    type: String, // URL or path to the image
    required: true
  }
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);

export default Category;
