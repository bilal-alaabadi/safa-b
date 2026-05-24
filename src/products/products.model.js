const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    category:    { type: String, required: true },
    description: { type: String, required: true },
    price:       { type: Number, required: true },
    image:       { type: [String], required: true },
    oldPrice:    { type: Number },
    rating:      { type: Number, default: 0 },
    author:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // جديد: حالة التوفر
    inStock:     { type: Boolean, default: true },

    // ✅ جديد: الوزن (نصي ليسهل إدخال صيغ مختلفة مثل: 1 كجم / 500 جم / 30 مل)
    weight:      { type: String, default: "" },
  },
  { timestamps: true }
);

const Products = mongoose.model("Product", ProductSchema);

module.exports = Products;
