import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: String,
    message: { type: String, required: true },
    image: String,
  },
  { timestamps: true }
);

export default mongoose.model('Feedback', feedbackSchema);
