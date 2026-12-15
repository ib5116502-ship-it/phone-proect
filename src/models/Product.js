import mongoose, { model } from "mongoose";

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  level: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  // images: [{type: String }],
  images: {
    type: Array
  },

  author: {
    // type: mongoose.Schema.Types.ObjectId,
    type: Object,
    ref: "User",
    required: true
  }
});


export default mongoose.model("Product" , productSchema)
