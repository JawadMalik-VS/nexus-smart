import React, { useState } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Eye, 
  SlidersHorizontal, 
  Sparkles, 
  Check, 
  Grid, 
  List, 
  ShieldCheck, 
  ArrowUpDown, 
  Tag, 
  X,
  Plus,
  Zap,
  Store
} from 'lucide-react';
import { Product, FilterOptions, Category } from '../../types';

interface ProductCatalogProps {
  products: Product[];
  categories: Category[];
  filters: FilterOptions;
  onFilterChange: (filters: Partial<FilterOptions>) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenAiAssistant: () => void;
  comparedProductIds: string[];
  onToggleCompare: (productId: string) => void;
  onOpenCompareModal: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  categories,
  filters,
  onFilterChange,
  onAddToCart,
  onQuickView,
  onOpenAiAssistant,
  comparedProductIds,
  onToggleCompare,
  onOpenCompareModal
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Active filter counts
  const activeFiltersCount = 
    (filters.category !== 'all' ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 5000 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.search ? 1 : 0);

  const resetFilters = () => {
    onFilterChange({
      category: 'all',
      minPrice: 0,
      maxPrice: 5000,
      minRating: 0,
      inStockOnly: false,
      search: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Marketplace Promotional Hero Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-12 mb-10 text-white shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI-Driven Multi-Vendor Discovery</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4 text-white">
            Enterprise Grade <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-amber-300">
              Multi-Vendor Marketplace
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
            Browse verified storefronts, automated quality inspections, and real-time AI product matchmakers.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAiAssistant}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-lg shadow-indigo-500/25 flex items-center space-x-2 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI Shopping Assistant</span>
            </button>
            <button
              onClick={() => onFilterChange({ category: 'cat_tech' })}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3 rounded-xl text-xs sm:text-sm backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
            >
              Explore Tech Deals 🔥
            </button>
          </div>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filter Panel */}
        <aside className={`lg:w-64 shrink-0 ${isMobileFilterOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden lg:block'}`}>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
              <h3 className="font-extrabold text-slate-900 text-base">Filter Products</h3>
            </div>
            {isMobileFilterOpen && (
              <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            )}
            {activeFiltersCount > 0 && (
              <button 
                onClick={resetFilters}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="space-y-6 text-sm">
            
            {/* Category Filter */}
            <div>
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">Categories</h4>
              <div className="space-y-2">
                <button
                  onClick={() => onFilterChange({ category: 'all' })}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${filters.category === 'all' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                    {products.length}
                  </span>
                </button>
                {(categories || []).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => onFilterChange({ category: cat.id })}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${filters.category === cat.id ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                      {cat.itemCount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">Price Range ($)</h4>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div>
                  <label className="text-[10px] font-semibold text-slate-400 block mb-1">Min Price</label>
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => onFilterChange({ minPrice: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs p-2 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-400 block mb-1">Max Price</label>
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs p-2 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">Minimum Rating</h4>
              <div className="space-y-1.5">
                {[4, 3, 2].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => onFilterChange({ minRating: filters.minRating === stars ? 0 : stars })}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition-colors ${filters.minRating === stars ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center space-x-1">
                      <div className="flex text-amber-400">
                        {Array.from({ length: stars }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <span>& up</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-bold text-slate-800">In Stock Only</span>
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
              </label>
            </div>

          </div>
        </aside>

        {/* Product Grid & Controls */}
        <main className="flex-1">
          
          {/* Header Controls Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-6 flex flex-wrap items-center justify-between gap-4">
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center space-x-1.5 bg-slate-100 text-slate-800 px-3 py-2 rounded-xl text-xs font-semibold"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
              </button>

              <span className="text-xs font-bold text-slate-600">
                Showing <strong className="text-slate-900">{products.length}</strong> products
              </span>
            </div>

            {/* Sorting & Compare Controls */}
            <div className="flex items-center space-x-3">
              
              {comparedProductIds.length > 0 && (
                <button
                  onClick={onOpenCompareModal}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Compare ({comparedProductIds.length})</span>
                </button>
              )}

              {/* Sort By Dropdown */}
              <div className="flex items-center space-x-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={filters.sortBy}
                  onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
                  className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured Picks</option>
                  <option value="bestselling">Best Selling</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>

              {/* View Switcher */}
              <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl space-x-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Product Cards Container */}
          {products.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">No matching products found</h3>
              <p className="text-slate-500 text-xs mb-6">Try broadening your search query or resetting filters.</p>
              <button
                onClick={resetFilters}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {products.map((product) => {
                const isCompared = comparedProductIds.includes(product.id);

                return (
                  <div
                    key={product.id}
                    className={`group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 overflow-hidden flex ${viewMode === 'list' ? 'flex-row' : 'flex-col'}`}
                  >
                    {/* Image Container */}
                    <div className={`relative bg-slate-100 overflow-hidden ${viewMode === 'list' ? 'w-48 sm:w-64 shrink-0' : 'w-full h-56'}`}>
                      <img
                        src={product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Badges Overlay */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                        {product.discountPercentage > 0 && (
                          <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
                            -{product.discountPercentage}%
                          </span>
                        )}
                        {product.isAiEnhanced && (
                          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-xs">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            <span>AI Verified</span>
                          </span>
                        )}
                      </div>

                      {/* Quick Action Overlay Buttons */}
                      <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                        <button
                          onClick={() => onQuickView(product)}
                          className="p-2.5 bg-white text-slate-800 rounded-full shadow-lg hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                          title="Quick View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Store info */}
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="flex items-center space-x-1.5 font-medium text-slate-600">
                            <Store className="w-3.5 h-3.5 text-indigo-500" />
                            <span className="truncate max-w-[120px]">{product.storeName}</span>
                          </span>
                          
                          {/* Compare Checkbox */}
                          <label className="flex items-center space-x-1 cursor-pointer text-[11px] text-slate-500 hover:text-slate-800">
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={() => onToggleCompare(product.id)}
                              className="w-3.5 h-3.5 text-indigo-600 rounded border-slate-300"
                            />
                            <span>Compare</span>
                          </label>
                        </div>

                        {/* Product Title */}
                        <h3 
                          onClick={() => onQuickView(product)}
                          className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 hover:text-indigo-600 cursor-pointer mb-2 transition-colors"
                        >
                          {product.title}
                        </h3>

                        {/* Rating Stars */}
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="flex text-amber-400">
                            <Star className="w-3.5 h-3.5 fill-current" />
                          </div>
                          <span className="text-xs font-bold text-slate-800">{product.rating}</span>
                          <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[11px] font-semibold text-emerald-600">{product.salesCount}+ sold</span>
                        </div>
                      </div>

                      {/* Pricing & Add to Cart Action */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-lg font-black text-slate-900">
                              ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="text-xs font-medium text-slate-400 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 block">Free Global Express</span>
                        </div>

                        <button
                          onClick={() => onAddToCart(product)}
                          className="bg-slate-900 hover:bg-indigo-600 text-white p-2.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span className="hidden sm:inline">Add</span>
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
