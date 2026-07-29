import { Product, SellerStore, Category, Order, WalletTransaction, FraudAlert } from '../types';

export const api = {
  // Shopping Assistant
  async askShoppingAssistant(prompt: string) {
    try {
      const res = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      if (!res.ok) throw new Error('Assistant API error');
      return await res.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // AI Product Generator
  async generateProductListing(params: { titleOrConcept: string; category?: string; targetPrice?: number; keywords?: string }) {
    try {
      const res = await fetch('/api/gemini/product-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (!res.ok) throw new Error('Product generator API error');
      return await res.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // AI Image Enhancer
  async enhanceImage(imageUrl: string, mode: 'remove_bg' | 'upscale' | 'white_bg' | 'lighting') {
    try {
      const res = await fetch('/api/gemini/image-enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl, mode })
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // AI Fraud Check
  async checkOrderFraud(orderDetails: any) {
    try {
      const res = await fetch('/api/gemini/fraud-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderDetails })
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      throw e;
    }
  },

  // Products
  async fetchProducts(params?: { category?: string; search?: string; minPrice?: number; maxPrice?: number; storeId?: string }): Promise<Product[]> {
    try {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      if (params?.minPrice) query.append('minPrice', String(params.minPrice));
      if (params?.maxPrice) query.append('maxPrice', String(params.maxPrice));
      if (params?.storeId) query.append('storeId', params.storeId);

      const res = await fetch(`/api/products?${query.toString()}`);
      if (!res.ok) throw new Error('Fetch products failed');
      return await res.json();
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async createProduct(productData: Partial<Product>): Promise<Product> {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    return await res.json();
  },

  // Stores
  async fetchStores(): Promise<SellerStore[]> {
    const res = await fetch('/api/stores');
    return await res.json();
  },

  async registerStore(storeData: Partial<SellerStore>): Promise<SellerStore> {
    const res = await fetch('/api/stores/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(storeData)
    });
    return await res.json();
  },

  async approveStore(storeId: string) {
    const res = await fetch(`/api/stores/${storeId}/approve`, { method: 'POST' });
    return await res.json();
  },

  // Categories
  async fetchCategories(): Promise<Category[]> {
    const res = await fetch('/api/categories');
    return await res.json();
  },

  // Orders
  async fetchOrders(): Promise<Order[]> {
    const res = await fetch('/api/orders');
    return await res.json();
  },

  async createOrder(orderData: Partial<Order>): Promise<Order> {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    return await res.json();
  },

  // Wallet
  async fetchWallet(): Promise<{ balance: number; transactions: WalletTransaction[] }> {
    const res = await fetch('/api/wallet');
    return await res.json();
  },

  async depositWallet(amount: number) {
    const res = await fetch('/api/wallet/deposit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    });
    return await res.json();
  },

  // Fraud Alerts
  async fetchFraudAlerts(): Promise<FraudAlert[]> {
    const res = await fetch('/api/fraud-alerts');
    return await res.json();
  }
};
