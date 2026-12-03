import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = ['Social', 'Branding', 'Design', 'Photography', 'PR', 'Collaborations'];

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    client: { type: String, default: '' },
    categories: [{ type: String, enum: PROJECT_CATEGORIES }],
    discipline: { type: String, default: '' },
    summary: { type: String, default: '' },
    overview: { type: String, default: '' },
    deliverables: [String],
    cover: { type: String, required: true },
    coverAlt: { type: String, default: '' },
    gallery: [{ _id: false, src: String, alt: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ categories: 1, order: 1 });

export default mongoose.model('Project', projectSchema);
