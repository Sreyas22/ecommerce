// src/pages/CartPage.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Cart from '../../components/Cart/Cart';
import './CartPage.css';

const CartPage = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="cart-page">
      {/* <h1>Your Shopping Cart</h1> */}
      <Cart />
    </div>
  );
};

export default CartPage;