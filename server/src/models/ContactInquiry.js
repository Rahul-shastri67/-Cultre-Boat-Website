import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 120 },
    email: { type: String, required: true, maxlength: 200 },
    company: { type: String, default: '', maxlength: 160 },
    projectType: { type: String, required: true },
    budget: { type: String, default: '' },
    message: { type: String, required: true, maxlength: 4000 },
    emailed: { type: Boolean, default: false },
    ip: { type: String, default: '' },
  },
  { timestamps: true }
);
inquirySchema.index({ createdAt: -1 });

export default mongoose.model('ContactInquiry', inquirySchema);
