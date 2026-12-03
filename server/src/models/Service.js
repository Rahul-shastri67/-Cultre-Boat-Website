import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    points: [String],
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
