const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewTitle: { type: String, required: true, trim: true },
    review: { type: String, required: true, trim: true },
    roomType: { type: String, required: true, trim: true },
    stayDuration: { type: String, required: true, trim: true },
    // Anyone can submit a review, so new ones stay hidden until an administrator approves them.
    // Reviews saved before this field existed have no value and remain visible.
    approved: { type: Boolean, index: true },
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

module.exports = mongoose.model('Testimonial', TestimonialSchema);
