import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import ProductForm from '../../components/ProductForm/ProductForm';
import { 
  getProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct 
} from '../../api/products';
import './AdminPage.css';

const AdminPage = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddProduct = async (productData) => {
    try {
      const newProduct = await addProduct(productData);
      setProducts([...products, newProduct.product]);
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      const updatedProduct = await updateProduct(editingProduct._id, productData);
      setProducts(products.map(p => 
        p._id === editingProduct._id ? updatedProduct.product : p
      ));
      setEditingProduct(null);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await deleteProduct(productId);
      setProducts(products.filter(p => p._id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      
      <div className="product-management">
        <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
        <ProductForm 
          initialData={editingProduct || {}}
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
        />
        
        {editingProduct && (
          <button 
            onClick={() => setEditingProduct(null)}
            className="cancel-btn"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="product-list">
        <h2>Current Products</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>
                  <button 
                    onClick={() => setEditingProduct(product)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;