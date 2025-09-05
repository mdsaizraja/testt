import mongoose from "mongoose";

const { Schema } = mongoose;

const CounterSchema = new Schema({
  _id: { type: String, required: true }, // the name/key for the counter (e.g. 'orderId')
  sequence_value: { type: Number, default: 0 },
}, { timestamps: true });

export const Counter = mongoose.model("Counter", CounterSchema);
