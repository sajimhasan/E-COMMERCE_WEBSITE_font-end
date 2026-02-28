// Local product service using SotaSari mock data
import {
  getProducts as getProductsData,
  getProductById,
  getProductBySlug,
  getFeaturedProducts,
  getTrendingProducts,
  getRelatedProducts,
  productReviews,
} from '../data/products';

export const productService = {
  async getProducts(filters = {}) {
    return Promise.resolve(getProductsData(filters));
  },

  async getProduct(idOrSlug) {
    const id = parseInt(idOrSlug, 10);
    const product = Number.isNaN(id) ? getProductBySlug(idOrSlug) : getProductById(idOrSlug);
    return product ? Promise.resolve(product) : Promise.reject(new Error('Product not found'));
  },

  getFeaturedProducts() {
    return Promise.resolve(getFeaturedProducts());
  },

  getTrendingProducts() {
    return Promise.resolve(getTrendingProducts());
  },

  getRelatedProducts(productId, limit = 4) {
    return Promise.resolve(getRelatedProducts(productId, limit));
  },

  getReviews(productId) {
    return Promise.resolve(productReviews[productId] || []);
  },
};

export default productService;
