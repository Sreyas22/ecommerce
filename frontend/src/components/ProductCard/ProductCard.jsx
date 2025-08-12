import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { addToCart } from '../../api/cart';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { user } = useAuth();

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id, 1);
      alert('Product added to cart!');
    } catch (error) {
      alert('Failed to add to cart: ' + error.message);
    }
  };


  const formatPrice = (price) => {
    
    const numericPrice = typeof price === 'string' ? parseFloat(price) : price;
    
    
    return !isNaN(numericPrice) 
      ? `$${numericPrice.toFixed(2)}` 
      : 'Price not available';
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>
        <p className="price">{formatPrice(product.price)}</p>
        <p className="description">{product.description}</p>
        {user && (
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;