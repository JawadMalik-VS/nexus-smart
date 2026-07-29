import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Sparkles, 
  User as UserIcon, 
  Store, 
  ShieldCheck, 
  Heart, 
  Wallet, 
  ChevronDown, 
  Mic, 
  SlidersHorizontal,
  X,
  Menu,
  CheckCircle2,
  ArrowRight,
  Package,
  RefreshCcw
} from 'lucide-react';
import { UserRole, User, Category } from '../../types';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  user: User;
  cartCount: number;
  wishlistCount: number;
  refundsCount?: number;
  onOpenCart: () => void;
  onOpenAiAssistant: () => void;
  onOpenOnboarding: () => void;
  onOpenOrdersAndRefunds?: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onOpenWallet: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole = 'buyer',
  onRoleChange = (_role: UserRole) => {},
  user,
  cartCount = 0,
  wishlistCount = 0,
  refundsCount = 0,
  onOpenCart = () => {},
  onOpenAiAssistant = () => {},
  onOpenOnboarding = () => {},
  onOpenOrdersAndRefunds = () => {},
  searchQuery = '',
  onSearchChange = (_query: string) => {},
  categories = [],
  selectedCategory = 'all',
  onSelectCategory = (_catId: string) => {},
  onOpenWallet = () => {}
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);

  const handleVoiceSearch = () => {
    setIsVoiceListening(true);
    setTimeout(() => {
      onSearchChange('OLED Laptop 32GB RAM');
      setIsVoiceListening(false);
    }, 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner - Enterprise Trust & Announcements */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="inline-flex items-center text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5"></span>
            Enterprise Multi-Vendor Engine Active
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            Global Express Delivery • AI Fraud Shield 2.0 • 100% Buyer Protection
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenWallet}
            className="flex items-center space-x-1 hover:text-white transition-colors cursor-pointer"
            id="wallet-top-button"
          >
            <Wallet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Wallet: <strong className="text-white">${user.walletBalance.toFixed(2)}</strong></span>
          </button>
          
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-0.5 rounded text-xs font-medium cursor-pointer transition-colors border border-slate-700"
              id="role-selector-button"
            >
              <span className="capitalize">{currentRole} View</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-1 w-44 bg-white rounded-lg shadow-xl border border-slate-200 py-1 z-50 text-slate-800">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  Switch Active Portal
                </div>
                <button
                  onClick={() => { onRoleChange('buyer'); setIsRoleDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center space-x-2 hover:bg-slate-50 cursor-pointer ${currentRole === 'buyer' ? 'bg-indigo-50 text-indigo-600 font-semibold' : ''}`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Buyer Marketplace</span>
                </button>
                <button
                  onClick={() => { onRoleChange('seller'); setIsRoleDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center space-x-2 hover:bg-slate-50 cursor-pointer ${currentRole === 'seller' ? 'bg-indigo-50 text-indigo-600 font-semibold' : ''}`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Seller Dashboard</span>
                </button>
                <button
                  onClick={() => { onRoleChange('admin'); setIsRoleDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center space-x-2 hover:bg-slate-50 cursor-pointer ${currentRole === 'admin' ? 'bg-indigo-50 text-indigo-600 font-semibold' : ''}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Control Center</span>
                </button>
                <button
                  onClick={() => { onRoleChange('guest'); setIsRoleDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center space-x-2 hover:bg-slate-50 cursor-pointer ${currentRole === 'guest' ? 'bg-indigo-50 text-indigo-600 font-semibold' : ''}`}
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Guest Visitor</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <button 
              className="lg:hidden text-slate-600 hover:text-slate-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onRoleChange('buyer')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
                N
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center">
                  Nexus<span className="text-indigo-600">Mart</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest block uppercase -mt-1">
                  Enterprise Platform
                </span>
              </div>
            </div>
          </div>

          {/* Search Bar & AI Trigger */}
          <div className="hidden md:flex flex-1 max-w-2xl items-center relative">
            <div className="relative w-full flex items-center">
              {/* Category Filter Dropdown */}
              <div className="relative border-r border-slate-200">
                <select
                  value={selectedCategory}
                  onChange={(e) => onSelectCategory(e.target.value)}
                  className="h-11 bg-slate-50 text-xs font-semibold text-slate-700 pl-3 pr-8 rounded-l-xl focus:outline-none cursor-pointer appearance-none border-y border-l border-slate-200"
                >
                  <option value="all">All Categories</option>
                  {(categories || []).map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3.5 pointer-events-none" />
              </div>

              {/* Main Search Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products, stores, SKUs, or ask naturally..."
                className="w-full h-11 bg-slate-50 border-y border-slate-200 text-sm text-slate-900 pl-3 pr-20 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all"
                id="main-search-input"
              />

              {/* Voice & Clear Buttons */}
              <div className="absolute right-12 flex items-center space-x-1">
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  title="Voice Search"
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${isVoiceListening ? 'bg-red-100 text-red-600 animate-pulse' : 'text-slate-400 hover:text-indigo-600'}`}
                >
                  <Mic className="w-4 h-4" />
                </button>
                {searchQuery && (
                  <button 
                    onClick={() => onSearchChange('')}
                    className="text-slate-400 hover:text-slate-600 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Search Submit Button */}
              <button 
                type="button"
                className="h-11 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-r-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Tools & Triggers */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* AI Assistant Button */}
            <button
              onClick={onOpenAiAssistant}
              className="relative group flex items-center space-x-2 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all duration-200 cursor-pointer hover:shadow-indigo-200"
              id="ai-shopping-assistant-button"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
              <span className="hidden sm:inline">AI Assistant</span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-400 text-slate-900 uppercase">
                Gemini 3.6
              </span>
            </button>

            {/* Seller Register CTA */}
            {currentRole === 'buyer' && (
              <button
                onClick={onOpenOnboarding}
                className="hidden xl:flex items-center space-x-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                id="sell-on-nexus-button"
              >
                <Store className="w-4 h-4 text-indigo-600" />
                <span>Sell on Nexus</span>
              </button>
            )}

            {/* Buyer Orders & Refunds Portal CTA */}
            {currentRole === 'buyer' && (
              <button
                onClick={onOpenOrdersAndRefunds}
                className="relative hidden sm:flex items-center space-x-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs"
                title="Orders & Refund Claims"
                id="my-orders-and-refunds-button"
              >
                <RefreshCcw className="w-4 h-4 text-amber-700" />
                <span>Orders & Returns</span>
                {refundsCount > 0 && (
                  <span className="ml-1 bg-amber-600 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full">
                    {refundsCount}
                  </span>
                )}
              </button>
            )}

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="Shopping Cart"
              id="shopping-cart-button"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile Avatar */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-100"
              />
              <div className="hidden lg:block text-left">
                <span className="text-xs font-bold text-slate-800 block truncate max-w-[100px]">
                  {user.name}
                </span>
                <span className="text-[10px] font-semibold text-indigo-600 block capitalize">
                  {user.role} Account
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Category Navigation Strip */}
      <div className="border-t border-slate-100 bg-slate-50/80 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs overflow-x-auto no-scrollbar space-x-6">
          <button
            onClick={() => onSelectCategory('all')}
            className={`font-semibold whitespace-nowrap cursor-pointer transition-colors ${selectedCategory === 'all' ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            🔥 All Marketplace
          </button>
          {(categories || []).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`whitespace-nowrap cursor-pointer transition-colors ${selectedCategory === cat.id ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              {cat.name}
            </button>
          ))}
          <span className="text-slate-300">|</span>
          <button 
            onClick={() => onRoleChange('seller')}
            className="text-indigo-600 hover:text-indigo-800 font-semibold whitespace-nowrap flex items-center space-x-1 cursor-pointer"
          >
            <span>Merchant Hub</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </header>
  );
};
