import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles, 
  Store, 
  CheckCircle2, 
  ThumbsUp, 
  Send,
  MessageSquare,
  Package
} from 'lucide-react';
import { Product, ProductVariant, Review } from '../../types';
import { INITIAL_REVIEWS } from '../../data/mockData';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    (product.variants || [])[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'ai_summary'>('specs');
  
  // Reviews state
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newRev: Review = {
      id: `rev_${Date.now()}`,
      productId: product.id,
      userId: 'usr_buyer_101',
      userName: 'Alexander Wright',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      rating: newRating,
      comment: newComment,
      helpfulVotes: 0,
      sentiment: newRating >= 4 ? 'positive' : newRating === 3 ? 'neutral' : 'negative',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setReviews([newRev, ...reviews]);
    setNewComment('');
  };

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left: Gallery */}
            <div>
              <div className="bg-slate-100 rounded-2xl overflow-hidden h-80 sm:h-96 mb-4 border border-slate-200 relative">
                <img
                  src={(product.images || [])[selectedImageIndex] || (product.images || [])[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                {product.isAiEnhanced && (
                  <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>AI Quality Inspected</span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {(product.images || []).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${selectedImageIndex === idx ? 'border-indigo-600 ring-2 ring-indigo-200' : 'border-slate-200 opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Info & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Store Tag */}
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-2">
                  <Store className="w-4 h-4 text-indigo-600" />
                  <span className="text-slate-800">{product.storeName}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-emerald-600 font-bold flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified Merchant
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-3">
                  {product.title}
                </h2>

                {/* Rating */}
                <div className="flex items-center space-x-3 mb-4 text-xs">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900">{product.rating} / 5.0</span>
                  <span className="text-slate-400">({product.reviewCount} customer reviews)</span>
                  <span className="text-slate-300">•</span>
                  <span className="font-bold text-indigo-600">{product.salesCount}+ items sold</span>
                </div>

                {/* Price Display */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 flex items-baseline space-x-3">
                  <span className="text-3xl font-black text-slate-900">
                    ${currentPrice.toFixed(2)}
                  </span>
                  {product.originalPrice > currentPrice && (
                    <span className="text-sm font-semibold text-slate-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  {product.discountPercentage > 0 && (
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-lg">
                      Save {product.discountPercentage}%
                    </span>
                  )}
                </div>

                {/* Variants Selector */}
                {(product.variants || []).length > 0 && (
                  <div className="mb-6">
                    <label className="text-xs font-bold text-slate-800 block mb-2">Select Variant:</label>
                    <div className="flex flex-wrap gap-2">
                      {(product.variants || []).map((v) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${selectedVariant?.id === v.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'}`}
                        >
                          {v.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity & Add to Cart */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 font-bold text-slate-600 hover:bg-white rounded-lg transition-colors"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-bold text-slate-900 text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 font-bold text-slate-600 hover:bg-white rounded-lg transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => onAddToCart(product, selectedVariant, quantity)}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add To Cart • ${(currentPrice * quantity).toFixed(2)}</span>
                  </button>
                </div>

              </div>

              {/* Trust Features */}
              <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-500 pt-4 border-t border-slate-100">
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-4 h-4 text-indigo-600" />
                  <span>Free Express Air</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>2-Year Warranty</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <RotateCcw className="w-4 h-4 text-amber-600" />
                  <span>30-Day Money Back</span>
                </div>
              </div>

            </div>

          </div>

          {/* Tabs Section: Specs, AI Summary, Reviews */}
          <div className="mt-10 border-t border-slate-200 pt-6">
            <div className="flex space-x-6 border-b border-slate-200 pb-3 text-sm font-bold">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 border-b-2 cursor-pointer transition-colors ${activeTab === 'specs' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
              >
                Specifications & Highlights
              </button>
              <button
                onClick={() => setActiveTab('ai_summary')}
                className={`pb-2 border-b-2 flex items-center space-x-1.5 cursor-pointer transition-colors ${activeTab === 'ai_summary' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>AI Insights & Verdict</span>
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 border-b-2 cursor-pointer transition-colors ${activeTab === 'reviews' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
              >
                Customer Reviews ({reviews.length})
              </button>
            </div>

            {/* Tab 1: Specs */}
            {activeTab === 'specs' && (
              <div className="py-6 space-y-6 text-sm text-slate-700">
                <p className="leading-relaxed">{product.description}</p>
                
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {(product.highlights || []).map((h, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-3">Technical Specifications</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {Object.entries(product.specifications || {}).map(([key, val]) => (
                      <div key={key} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                        <span className="font-bold text-slate-900 block">{key}</span>
                        <span className="text-slate-600">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: AI Summary */}
            {activeTab === 'ai_summary' && (
              <div className="py-6 space-y-4">
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-2xl border border-indigo-100">
                  <div className="flex items-center space-x-2 text-indigo-900 font-bold mb-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    <span>Gemini 3.6 Automated Product Intelligence</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mb-4">
                    Analyzed across <strong>400+ verified buyer reviews</strong> and benchmarked against competing market specs.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <h5 className="font-bold text-emerald-700 mb-2">✅ Top Customer Pros</h5>
                      <ul className="space-y-1.5 text-slate-600">
                        <li>• Exceptional display & color fidelity</li>
                        <li>• Unmatched battery efficiency</li>
                        <li>• Premium thermal dissipation</li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <h5 className="font-bold text-indigo-700 mb-2">💡 Ideal Target Buyer</h5>
                      <p className="text-slate-600 leading-relaxed">
                        Best suited for software engineers, digital creators, and remote power users seeking top-tier reliability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Reviews */}
            {activeTab === 'reviews' && (
              <div className="py-6 space-y-6">
                
                {/* Write Review Form */}
                <form onSubmit={handleAddReview} className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs mb-3">Add Your Verified Review</h4>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-xs text-slate-600">Rating:</span>
                    <div className="flex space-x-1 cursor-pointer">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          onClick={() => setNewRating(s)}
                          className={`w-4 h-4 ${s <= newRating ? 'text-amber-400 fill-current' : 'text-slate-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your experience with this item..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500 mb-3"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>

                {/* Reviews List */}
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="bg-white p-4 rounded-2xl border border-slate-200 text-xs">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <img src={rev.userAvatar} alt={rev.userName} className="w-7 h-7 rounded-full" />
                          <span className="font-bold text-slate-900">{rev.userName}</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">
                            Verified Purchase
                          </span>
                        </div>
                        <span className="text-slate-400 text-[10px]">{rev.createdAt}</span>
                      </div>

                      <div className="flex text-amber-400 mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>

                      <p className="text-slate-700 leading-relaxed mb-3">{rev.comment}</p>

                      {rev.sellerReply && (
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-slate-600 text-[11px] ml-4">
                          <strong className="text-indigo-600 block mb-0.5">Merchant Response:</strong>
                          {rev.sellerReply}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
