import axios from 'axios';

const API_URL = 'http://localhost:5000/api/cart';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getCart = async () => {
  try {
    const response = await axios.get(API_URL, getAuthHeader());
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const addToCart = async (productId, quantity) => {
  try {
    const response = await axios.post(
      API_URL,
      { productId, quantity },
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const updateCartItem = async (productId, quantity) => {
  try {
    const response = await axios.put(
      `${API_URL}/${productId}`,
      { quantity },
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const removeFromCart = async (productId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${productId}`,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
