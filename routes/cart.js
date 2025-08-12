// routes/cart.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cart');

// @desc    Get user's cart

router.get('/', authMiddleware, getCart);

// @desc    Add item to cart

router.post('/', authMiddleware, addToCart);

// @desc    Update cart item quantity

router.put('/:productId', authMiddleware, updateCartItem);

// @desc    Remove item from cart

router.delete('/:productId', authMiddleware, removeFromCart);

// @desc    Clear entire cart

router.delete('/', authMiddleware, clearCart);

module.exports = router;