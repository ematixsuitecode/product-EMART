import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productName: { type: String, required: true, trim: true },
  productDescription: { type: String, required: true },
  brand: { type: String, required: true },
  prodctCategory: { type: String, required: true },
  Productprice: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 },
  imageUrl: {
    type: [String],
    validate: {
      validator: function (v) {
        return v.length <= 4;
      },
      message: "You can upload a maximum of 4 images",
    },
    required: true,
  },
  tags: { type: [String] }, // Keywords for SEO
  ratings: { type: Number, default: 0 },
  reviews: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      comment: { type: String },
      rating: { type: Number },
      date: { type: Date, default: Date.now },
    },
  ],
  slug: { type: String, required: true, unique: true },
  status: { type: String, default: "in stock" },
  weight: { type: String },
  SKU: { type: String, unique: true },
});

export default mongoose.model("Product", productSchema);
