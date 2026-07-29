import React, { useState } from 'react';
import { 
  Plus, 
  Sparkles, 
  Image, 
  Package, 
  DollarSign, 
  ShoppingBag, 
  Star, 
  TrendingUp, 
  Store, 
  Check, 
  Truck, 
  X,
  Edit2,
  Trash2,
  Upload,
  Building
} from 'lucide-react';
import { Product, Order, SellerStore, RefundRequest, RefundStatus } from '../../types';
import { AIProductGeneratorModal } from './AIProductGeneratorModal';
import { AIImageEnhancerModal } from './AIImageEnhancerModal';

interface SellerDashboardProps {
  store: SellerStore;
  products: Product[];
  orders: Order[];
  refundRequests?: RefundRequest[];
  onCreateProduct: (productData: Partial<Product>) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onUpdateRefundStatus?: (requestId: string, status: RefundStatus, notes?: string) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  store,
  products,
  orders,
  refundRequests = [],
  onCreateProduct,
  onUpdateOrderStatus,
  onUpdateRefundStatus
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'refunds'>('products');
  const [selectedProofImg, setSelectedProofImg] = useState<string | null>(null);
  const [isAiGeneratorOpen, setIsAiGeneratorOpen] = useState(false);
  const [isAiImageEnhancerOpen, setIsAiImageEnhancerOpen] = useState(false);
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);

  // New Product Form state
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('199.00');
  const [newCategory, setNewCategory] = useState('cat_tech');
  const [newDescription, setNewDescription] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80');

  const handleApplyAiGenerated = (genData: any) => {
    setNewTitle(genData.title || '');
    setNewPrice(String(genData.suggestedPrice || 199));
    setNewDescription(genData.description || '');
    setIsNewProductModalOpen(true);
  };

  const handleApplyAiImage = (imgUrl: string) => {
    setNewImage(imgUrl);
  };

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onCreateProduct({
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      storeId: store.id,
      storeName: store.storeName,
      storeLogo: store.logo,
      categoryId: newCategory,
      categoryName: 'Electronics & Tech',
      price: Number(newPrice),
      originalPrice: Number(newPrice) * 1.2,
      discountPercentage: 15,
      rating: 5.0,
      reviewCount: 0,
      salesCount: 0,
      stock: 25,
      sku: `SKU-${Date.now().toString().slice(-6)}`,
      brand: 'NexusBrand',
      images: [newImage],
      description: newDescription || 'Enterprise quality marketplace product.',
      highlights: ['Premium high-density construction', 'Full manufacturer warranty'],
      specifications: { Material: 'Aerospace Grade', Warranty: '2 Years' },
      tags: ['seller-added', 'featured'],
      variants: [],
      status: 'published'
    });

    setIsNewProductModalOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Store Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="h-44 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 relative">
          <img src={store.banner} alt="Store Banner" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 -mt-16 relative z-10">
          <div className="flex items-center space-x-4">
            <img
              src={store.logo}
              alt={store.storeName}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-xl border border-slate-200 bg-white"
            />
            <div>
              <h1 className="text-2xl font-black text-slate-900 flex items-center space-x-2">
                <span>{store.storeName}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full border border-emerald-200">
                  Approved Merchant
                </span>
              </h1>
              <p className="text-xs text-slate-500 font-medium max-w-lg mt-0.5">
                {store.description}
              </p>
            </div>
          </div>

          {/* Quick AI Action Triggers */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsAiGeneratorOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md flex items-center space-x-1.5 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI Listing Generator</span>
            </button>

            <button
              onClick={() => setIsAiImageEnhancerOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 cursor-pointer transition-colors"
            >
              <Image className="w-4 h-4" />
              <span>AI Studio Enhancer</span>
            </button>

            <button
              onClick={() => setIsNewProductModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Gross Sales</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl font-black text-slate-900">${store.stats.totalRevenue.toLocaleString()}</span>
          <span className="text-[11px] text-emerald-600 font-bold block mt-1">+18.4% this month</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Total Orders</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl font-black text-slate-900">{orders.length + 140}</span>
          <span className="text-[11px] text-slate-400 block mt-1">99.4% Fulfillment Rate</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Active Listings</span>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl font-black text-slate-900">{products.length}</span>
          <span className="text-[11px] text-purple-600 font-bold block mt-1">Unlimited Allowed</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">Store Score</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Star className="w-4 h-4 fill-current" />
            </div>
          </div>
          <span className="text-2xl font-black text-slate-900">{store.rating} / 5.0</span>
          <span className="text-[11px] text-slate-400 block mt-1">{store.reviewCount} Reviews</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-6 border-b border-slate-200 mb-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'products' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Product Catalog ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'orders' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Customer Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('refunds')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors relative ${activeTab === 'refunds' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          <span>Returns & Refund Claims</span>
          {refundRequests.length > 0 && (
            <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-300">
              {refundRequests.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab 1: Product Catalog */}
      {activeTab === 'products' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 text-sm">Store Products Management</h3>
            <button
              onClick={() => setIsNewProductModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Listing</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(products || []).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} alt={p.title} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <span className="font-bold text-slate-900 block truncate max-w-[200px]">{p.title}</span>
                          <span className="text-[10px] text-slate-400">SKU: {p.sku}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-slate-600">{p.categoryName}</td>
                    <td className="p-3 font-extrabold text-slate-900">${p.price.toFixed(2)}</td>
                    <td className="p-3 font-bold text-slate-700">{p.stock} units</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full capitalize">
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center space-x-2">
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Orders Fulfillment */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-extrabold text-slate-900 text-sm">Order Fulfillment Center</h3>
          </div>

          <div className="divide-y divide-slate-200">
            {(orders || []).map((ord) => (
              <div key={ord.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-extrabold text-slate-900 text-sm">Order #{ord.id}</span>
                    <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full capitalize">
                      {ord.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Buyer: <strong>{ord.buyerName}</strong> • Date: {ord.createdAt?.split('T')?.[0] || 'Recently'}
                  </p>
                  <p className="text-xs font-extrabold text-slate-900 mt-1">
                    Amount: ${ord.finalAmount?.toFixed(2) || '0.00'} ({(ord.items || []).length} items)
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {ord.status === 'pending' && (
                    <button
                      onClick={() => onUpdateOrderStatus(ord.id, 'confirmed')}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl"
                    >
                      Confirm Order
                    </button>
                  )}
                  {ord.status === 'confirmed' && (
                    <button
                      onClick={() => onUpdateOrderStatus(ord.id, 'shipped')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Mark Shipped</span>
                    </button>
                  )}
                  {ord.status === 'shipped' && (
                    <span className="text-xs text-emerald-600 font-bold flex items-center">
                      <Check className="w-4 h-4 mr-1" /> Package In Transit
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Returns & Refund Claims */}
      {activeTab === 'refunds' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-6 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Return & Refund Claims Management</h3>
              <p className="text-xs text-slate-500">
                Inspect buyer claims, uploaded item proof photos, and resolve disputes.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {refundRequests.length} Total Claims
            </span>
          </div>

          {refundRequests.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="font-extrabold text-slate-800 text-sm">No Active Refund Claims</h4>
              <p className="text-xs text-slate-500 mt-1">Your store currently has zero open return or refund disputes.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {refundRequests.map((req) => (
                <div key={req.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-slate-900 text-sm">Claim #{req.id}</span>
                        <span className="text-xs font-bold text-slate-400">• Order #{req.orderId}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          req.status === 'refunded' || req.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                          req.status === 'rejected' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Buyer: <strong>{req.buyerName}</strong> • Filed: {new Date(req.requestedAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Claimed Amount</span>
                      <span className="font-black text-indigo-600 text-lg">${req.requestedAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Reason & Description */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 uppercase text-[10px] tracking-wider">
                        Reason: {req.reasonLabel}
                      </span>
                    </div>
                    <p className="text-slate-700 italic">"{req.description}"</p>
                  </div>

                  {/* Uploaded Photo Proofs */}
                  {req.images && req.images.length > 0 && (
                    <div>
                      <span className="text-xs font-extrabold text-slate-800 block mb-2 uppercase text-[10px] tracking-wider">
                        Uploaded Buyer Photo Proofs ({req.images.length}):
                      </span>
                      <div className="flex items-center space-x-3 overflow-x-auto pb-1">
                        {req.images.map((img, i) => (
                          <div
                            key={i}
                            onClick={() => setSelectedProofImg(img)}
                            className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 cursor-pointer group shadow-xs hover:border-indigo-500 transition-all"
                          >
                            <img src={img} alt="Proof" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Merchant Notes & Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      {req.merchantNotes ? (
                        <>Seller Note: <strong>"{req.merchantNotes}"</strong></>
                      ) : (
                        <span>Inspect the damage proof before taking resolution action.</span>
                      )}
                    </p>

                    {(req.status === 'under_review' || req.status === 'requested') && onUpdateRefundStatus && (
                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={() => {
                            const note = prompt('Enter resolution note for buyer (optional):', 'Approved after damage inspection.');
                            onUpdateRefundStatus(req.id, 'approved', note || undefined);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer shadow-xs"
                        >
                          Approve Refund (${req.requestedAmount.toFixed(2)})
                        </button>
                        <button
                          onClick={() => {
                            const note = prompt('Reason for declining refund:', 'Item within normal variance / user error.');
                            onUpdateRefundStatus(req.id, 'rejected', note || undefined);
                          }}
                          className="bg-slate-100 hover:bg-rose-50 text-rose-700 font-extrabold text-xs px-3.5 py-2 rounded-xl border border-slate-200 hover:border-rose-300 transition-colors cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Proof Image Enlarge Lightbox */}
      {selectedProofImg && (
        <div 
          onClick={() => setSelectedProofImg(null)}
          className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-2xl w-full">
            <img src={selectedProofImg} alt="Proof" className="max-w-full max-h-[80vh] rounded-2xl object-contain mx-auto shadow-2xl border border-white/20" />
            <button
              onClick={() => setSelectedProofImg(null)}
              className="absolute -top-10 right-0 text-white font-bold text-xs"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <AIProductGeneratorModal
        isOpen={isAiGeneratorOpen}
        onClose={() => setIsAiGeneratorOpen(false)}
        onApplyGeneratedProduct={handleApplyAiGenerated}
      />

      <AIImageEnhancerModal
        isOpen={isAiImageEnhancerOpen}
        onClose={() => setIsAiImageEnhancerOpen(false)}
        onApplyImage={handleApplyAiImage}
      />

      {/* Manual Add Product Modal */}
      {isNewProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
              <h3 className="font-extrabold text-slate-900 text-base">Add New Listing</h3>
              <button onClick={() => setIsNewProductModalOpen(false)} className="p-1 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProductSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Product Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">Price ($)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">Image URL</label>
                  <input
                    type="text"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 rounded-xl cursor-pointer"
              >
                Publish Listing
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
