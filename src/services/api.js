// API service for product management
const API_BASE_URL = 'https://fakestoreapi.com'; // Using a test API for demonstration

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // READ - Get all products
  async getProducts() {
    return this.request('/products');
  }

  // READ - Get single product by ID
  async getProduct(id) {
    return this.request(`/products/${id}`);
  }

  // CREATE - Add new product
  async createProduct(product) {
    return this.request('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  // UPDATE - Update existing product
  async updateProduct(id, product) {
    return this.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  // DELETE - Remove product
  async deleteProduct(id) {
    return this.request(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Get product categories
  async getCategories() {
    return this.request('/products/categories');
  }

  // Get products by category
  async getProductsByCategory(category) {
    return this.request(`/products/category/${category}`);
  }
}

export default new ApiService();