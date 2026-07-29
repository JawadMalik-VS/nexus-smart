import React, { useState, useMemo } from 'react';
import { 
  INITIAL_USER, 
  CATEGORIES as MOCK_CATEGORIES, 
  PRODUCTS as INITIAL_PRODUCTS, 
  STORES as INITIAL_STORES, 
  INITIAL_ORDERS, 
  FRAUD_ALERTS as INITIAL_FRAUD_ALERTS,
  INITIAL_REFUND_REQUESTS
} from './data/mockData';
import { Product, ProductVariant, CartItem, Order, User, FilterOptions, SellerStore, FraudAlert, RefundRequest, RefundStatus } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ProductCatalog } from './components/buyer/ProductCatalog';
import { ProductDetailModal } from './components/buyer/ProductDetailModal';
import { CartDrawer } from './components/buyer/CartDrawer';
import { CheckoutModal } from './components/buyer/CheckoutModal';
import { OrderTrackingModal } from './components/buyer/OrderTrackingModal';
import { AIShoppingAssistant } from './components/buyer/AIShoppingAssistant';
import { CompareModal } from './components/buyer/CompareModal';
import { RequestRefundModal } from './components/buyer/RequestRefundModal';
import { BuyerOrdersModal } from './components/buyer/BuyerOrdersModal';
import { SellerDashboard } from './components/seller/SellerDashboard';
import { SellerOnboardingModal } from './components/seller/SellerOnboardingModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  // Global State
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USER);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [stores, setStores] = useState<SellerStore[]>(INITIAL_STORES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>(INITIAL_FRAUD_ALERTS);
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>(INITIAL_REFUND_REQUESTS);

  // Cart & Orders State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [comparedProductIds, setComparedProductIds] = useState<string[]>([]);

  // Modals & Drawers state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isSellerOnboardingOpen, setIsSellerOnboardingOpen] = useState(false);
  const [isBuyerOrdersOpen, setIsBuyerOrdersOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<Order | null>(null);
  const [selectedOrderForRefund, setSelectedOrderForRefund] = useState<Order | null>(null);

  // Filter State
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'featured',
    search: ''
  });

  // Filter & Sort Products Logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (filters.category !== 'all' && product.categoryId !== filters.category) return false;
      if (product.price < filters.minPrice || product.price > filters.maxPrice) return false;
      if (filters.minRating > 0 && product.rating < filters.minRating) return false;
      if (filters.inStockOnly && product.stock <= 0) return false;
      if (filters.search && !product.title.toLowerCase().includes(filters.search.toLowerCase()) && !product.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price_low') return a.price - b.price;
      if (filters.sortBy === 'price_high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'bestselling') return b.salesCount - a.salesCount;
      return 0;
    });
  }, [products, filters]);

  // Cart Handler Actions
  const handleAddToCart = (product: Product, variant?: ProductVariant, quantity = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => 
        item.product.id === product.id && item.selectedVariant?.id === variant?.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, selectedVariant: variant, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number, variantId?: string) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedVariant?.id === variantId) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (productId: string, variantId?: string) => {
    setCart(prev => prev.filter(item => 
      !(item.product.id === productId && item.selectedVariant?.id === variantId)
    ));
  };

  // Compare Handler
  const handleToggleCompare = (productId: string) => {
    setComparedProductIds(prev => {
      if (prev.includes(productId)) return prev.filter(id => id !== productId);
      if (prev.length >= 4) {
        alert('You can compare up to 4 products simultaneously.');
        return prev;
      }
      return [...prev, productId];
    });
  };

  // Order Completion Action
  const handleOrderSuccess = (createdOrder: Order) => {
    setOrders(prev => [createdOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setSelectedOrderForTracking(createdOrder);
  };

  // Seller Actions
  const handleCreateProduct = (productData: Partial<Product>) => {
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      title: productData.title || 'New Product Listing',
      slug: productData.slug || 'new-product',
      storeId: productData.storeId || 'store_nexus_1',
      storeName: productData.storeName || 'Nexus Enterprise Store',
      storeLogo: productData.storeLogo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
      categoryId: productData.categoryId || 'cat_tech',
      categoryName: productData.categoryName || 'Electronics & Tech',
      price: productData.price || 199.00,
      originalPrice: productData.originalPrice || 249.00,
      discountPercentage: 20,
      rating: 5.0,
      reviewCount: 1,
      salesCount: 0,
      stock: productData.stock || 50,
      sku: productData.sku || `SKU-${Date.now().toString().slice(-6)}`,
      brand: productData.brand || 'Nexus',
      images: productData.images || ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'],
      description: productData.description || 'Enterprise grade multi-vendor item.',
      highlights: productData.highlights || ['Verified authentic merchant', 'Express shipping included'],
      specifications: productData.specifications || { Condition: 'Brand New' },
      tags: productData.tags || ['seller-added'],
      variants: [],
      isAiEnhanced: true,
      status: 'published',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Refund & Return Handlers
  const handleSubmitRefundRequest = (newRequest: RefundRequest) => {
    setRefundRequests(prev => [newRequest, ...prev]);
    setOrders(prev => prev.map(o => o.id === newRequest.orderId ? { ...o, refundRequestId: newRequest.id } : o));
    setSelectedOrderForRefund(null);
    setIsBuyerOrdersOpen(true);
  };

  const handleUpdateRefundStatus = (requestId: string, newStatus: RefundStatus, merchantNotes?: string) => {
    setRefundRequests(prev => prev.map(req => {
      if (req.id !== requestId) return req;

      const newTimeline = [...req.timeline];
      if (newStatus === 'approved') {
        newTimeline.push({
          status: 'approved',
          title: 'Refund Approved by Merchant',
          description: merchantNotes || 'Merchant approved the refund request after inspecting item proof photos.',
          timestamp: new Date().toLocaleString()
        });
        newTimeline.push({
          status: 'refunded',
          title: 'Funds Credited to Buyer Digital Wallet',
          description: `$${req.requestedAmount.toFixed(2)} automatically credited to buyer wallet balance.`,
          timestamp: new Date().toLocaleString()
        });
      } else if (newStatus === 'rejected') {
        newTimeline.push({
          status: 'rejected',
          title: 'Request Declined by Merchant',
          description: merchantNotes || 'Return request was declined by the merchant.',
          timestamp: new Date().toLocaleString()
        });
      }

      const finalStatus = newStatus === 'approved' ? 'refunded' : newStatus;

      if (newStatus === 'approved' || newStatus === 'refunded') {
        setCurrentUser(u => ({ ...u, walletBalance: u.walletBalance + req.requestedAmount }));
        setOrders(ordersArr => ordersArr.map(o => o.id === req.orderId ? { ...o, paymentStatus: 'refunded', status: 'returned' } : o));
      }

      return {
        ...req,
        status: finalStatus,
        merchantNotes: merchantNotes || req.merchantNotes,
        timeline: newTimeline
      };
    }));
  };

  const handleCancelRefundRequest = (requestId: string) => {
    if (window.confirm('Are you sure you want to cancel and withdraw this refund claim?')) {
      setRefundRequests(prev => prev.filter(r => r.id !== requestId));
    }
  };

  // Admin Actions
  const handleApproveStore = (storeId: string) => {
    setStores(prev => prev.map(s => s.id === storeId ? { ...s, isApproved: true } : s));
  };

  const sellerStore = stores[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 font-sans antialiased">
      
      {/* Top Main Navigation Bar */}
      <Navbar
        user={currentUser}
        currentRole={currentUser.role}
        onRoleChange={(role) => setCurrentUser({ ...currentUser, role })}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={0}
        refundsCount={refundRequests.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        onOpenOnboarding={() => setIsSellerOnboardingOpen(true)}
        onOpenOrdersAndRefunds={() => setIsBuyerOrdersOpen(true)}
        searchQuery={filters.search}
        onSearchChange={(search) => setFilters({ ...filters, search })}
        categories={MOCK_CATEGORIES}
        selectedCategory={filters.category}
        onSelectCategory={(catId) => setFilters({ ...filters, category: catId })}
        onOpenWallet={() => alert(`Wallet Balance: $${currentUser.walletBalance.toFixed(2)}`)}
      />

      {/* Primary Role View Switcher */}
      <main className="flex-1">
        {currentUser.role === 'buyer' && (
          <ProductCatalog
            products={filteredProducts}
            categories={MOCK_CATEGORIES}
            filters={filters}
            onFilterChange={(newFilters) => setFilters({ ...filters, ...newFilters })}
            onAddToCart={(prod) => handleAddToCart(prod)}
            onQuickView={(prod) => setSelectedProductForDetail(prod)}
            onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            comparedProductIds={comparedProductIds}
            onToggleCompare={handleToggleCompare}
            onOpenCompareModal={() => setIsCompareModalOpen(true)}
          />
        )}

        {currentUser.role === 'seller' && (
          <SellerDashboard
            store={sellerStore}
            products={products.filter(p => p.storeId === sellerStore.id)}
            orders={orders}
            refundRequests={refundRequests}
            onCreateProduct={handleCreateProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateRefundStatus={handleUpdateRefundStatus}
          />
        )}

        {currentUser.role === 'admin' && (
          <AdminDashboard
            stores={stores}
            fraudAlerts={fraudAlerts}
            products={products}
            onApproveStore={handleApproveStore}
          />
        )}
      </main>

      {/* Global Modals & Drawers */}
      <ProductDetailModal
        product={selectedProductForDetail}
        onClose={() => setSelectedProductForDetail(null)}
        onAddToCart={(prod, variant, qty) => {
          handleAddToCart(prod, variant, qty);
          setSelectedProductForDetail(null);
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        user={currentUser}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        user={currentUser}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderTrackingModal
        order={selectedOrderForTracking}
        onClose={() => setSelectedOrderForTracking(null)}
      />

      <AIShoppingAssistant
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onAddToCart={(prod) => handleAddToCart(prod)}
        onQuickView={(prod) => setSelectedProductForDetail(prod)}
      />

      <CompareModal
        products={products.filter(p => comparedProductIds.includes(p.id))}
        onClose={() => setIsCompareModalOpen(false)}
        onRemove={(id) => setComparedProductIds(prev => prev.filter(pId => pId !== id))}
        onAddToCart={(prod) => handleAddToCart(prod)}
      />

      <SellerOnboardingModal
        isOpen={isSellerOnboardingOpen}
        onClose={() => setIsSellerOnboardingOpen(false)}
        onSuccess={() => {
          alert('Seller application submitted for Admin approval!');
          setCurrentUser({ ...currentUser, role: 'seller' });
        }}
      />

      <BuyerOrdersModal
        isOpen={isBuyerOrdersOpen}
        onClose={() => setIsBuyerOrdersOpen(false)}
        orders={orders}
        refundRequests={refundRequests}
        onOpenRefundForm={(order) => {
          setSelectedOrderForRefund(order);
        }}
        onTrackOrder={(order) => {
          setSelectedOrderForTracking(order);
        }}
        onCancelRefundRequest={handleCancelRefundRequest}
      />

      <RequestRefundModal
        order={selectedOrderForRefund}
        onClose={() => setSelectedOrderForRefund(null)}
        onSubmitRefund={handleSubmitRefundRequest}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
