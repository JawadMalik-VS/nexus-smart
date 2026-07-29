export type UserRole = 'guest' | 'buyer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone?: string;
  walletBalance: number;
  addresses: Address[];
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export interface SellerStore {
  id: string;
  ownerId: string;
  storeName: string;
  slug: string;
  logo: string;
  banner: string;
  description: string;
  rating: number;
  reviewCount: number;
  followersCount: number;
  isApproved: boolean;
  kycVerified: boolean;
  joinedDate: string;
  policies: {
    shipping: string;
    refunds: string;
  };
  stats: {
    totalSales: number;
    totalRevenue: number;
    activeProducts: number;
    completionRate: number;
  };
}

export interface ProductVariant {
  id: string;
  name: string; // e.g. "Space Gray / 512GB"
  sku: string;
  price: number;
  originalPrice: number;
  stock: number;
  attributes: Record<string, string>;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  storeId: string;
  storeName: string;
  storeLogo: string;
  categoryId: string;
  categoryName: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  stock: number;
  sku: string;
  brand: string;
  images: string[];
  description: string;
  highlights: string[];
  specifications: Record<string, string>;
  tags: string[];
  variants: ProductVariant[];
  status: 'published' | 'draft' | 'pending_approval' | 'rejected';
  isFeatured?: boolean;
  isTrending?: boolean;
  isAiEnhanced?: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  items: {
    product: Product;
    variant?: ProductVariant;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  finalAmount: number;
  paymentMethod: 'credit_card' | 'stripe' | 'wallet' | 'cash_on_delivery';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  shippingAddress: Address;
  status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled' | 'returned';
  refundRequestId?: string;
  trackingNumber: string;
  carrier: string;
  createdAt: string;
  timeline: {
    status: string;
    title: string;
    description: string;
    timestamp: string;
    completed: boolean;
  }[];
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  images?: string[];
  helpfulVotes: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  sellerReply?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  itemCount: number;
  subcategories?: { id: string; name: string }[];
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'purchase' | 'cashback' | 'refund' | 'payout';
  amount: number;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'buyer' | 'seller' | 'support';
  receiverId: string;
  content: string;
  timestamp: string;
  orderId?: string;
}

export interface FraudAlert {
  id: string;
  targetType: 'order' | 'seller' | 'review' | 'buyer';
  targetId: string;
  targetName: string;
  riskScore: number; // 0 to 100
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  reason: string;
  status: 'flagged' | 'investigating' | 'cleared' | 'blocked';
  detectedAt: string;
}

export interface FilterOptions {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  storeId?: string;
  brand?: string;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price_low' | 'price_high' | 'rating' | 'newest' | 'bestselling';
}

export type RefundReason = 
  | 'damaged_product' 
  | 'wrong_item' 
  | 'defective' 
  | 'not_as_described' 
  | 'changed_mind' 
  | 'late_delivery' 
  | 'other';

export type RefundStatus = 'requested' | 'under_review' | 'approved' | 'rejected' | 'refunded';

export interface RefundTimelineEvent {
  status: RefundStatus;
  title: string;
  description: string;
  timestamp: string;
}

export interface RefundRequest {
  id: string;
  orderId: string;
  buyerId: string;
  buyerName: string;
  storeId?: string;
  storeName?: string;
  reason: RefundReason;
  reasonLabel: string;
  description: string;
  requestedAmount: number;
  items: {
    productTitle: string;
    productImage?: string;
    quantity: number;
    price: number;
  }[];
  images: string[];
  status: RefundStatus;
  requestedAt: string;
  updatedAt: string;
  merchantNotes?: string;
  adminNotes?: string;
  timeline: RefundTimelineEvent[];
}

