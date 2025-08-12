const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  price: { 
    type: Number, 
    required: [true, 'Product price is required'],
    min: [0.01, 'Price must be at least 0.01']
  },
  description: { 
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  image: { 
    type: String,
    trim: true
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Product", productSchema);