import { useEffect, useState } from 'react';
import {
  getCart,
  updateCartItem,
  removeFromCart,
} from '../../api/cart';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        setCart(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleUpdateQuantity = async (productId, newQuantity) => {
    try {
      if (newQuantity < 1) {
        await removeFromCart(productId);
      } else {
        await updateCartItem(productId, newQuantity);
      }
      const updatedCart = await getCart();
      setCart(updatedCart);
    } catch (error) {
      alert('Failed to update cart: ' + error.message);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await removeFromCart(productId);
      const updatedCart = await getCart();
      setCart(updatedCart);
    } catch (error) {
      alert('Failed to remove item: ' + error.message);
    }
  };

  if (loading) return <div>Loading cart...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!cart || cart.items.length === 0)
    return <div>Your cart is empty</div>;

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const handlecheckout=() =>{alert("order placed")}

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.items.map((item) => (
          <div key={item.product._id} className="cart-item">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="cart-item-image"
            />
            <div className="cart-item-details">
              <h3>{item.product.name}</h3>
              <p>${item.product.price.toFixed(2)}</p>
              <div className="quantity-controls">
                <button
                  onClick={() =>
                    handleUpdateQuantity(item.product._id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    handleUpdateQuantity(item.product._id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              <button
                onClick={() => handleRemoveItem(item.product._id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button onClick={() => handlecheckout()}
         className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;