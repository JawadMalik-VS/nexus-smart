import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Wallet, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Sparkles,
  MapPin,
  Lock
} from 'lucide-react';
import { CartItem, User, Order } from '../../types';
import { api } from '../../services/api';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  user: User;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  user,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [selectedAddress, setSelectedAddress] = useState(user.addresses[0] || null);
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'credit_card' | 'cash_on_delivery'>('wallet');
  const [isProcessing, setIsProcessing] = useState(false);
  const [fraudAnalysis, setFraudAnalysis] = useState<any>(null);

  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return sum + itemPrice * item.quantity;
  }, 0);

  const taxAmount = subtotal * 0.08;
  const totalAmount = subtotal + taxAmount;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    setFraudAnalysis(null);

    // AI Fraud Risk Check
    try {
      const riskCheck = await api.checkOrderFraud({
        buyerId: user.id,
        amount: totalAmount,
        paymentMethod,
        itemsCount: cart.length
      });
      setFraudAnalysis(riskCheck);

      // Create Order payload
      const orderData: Partial<Order> = {
        buyerId: user.id,
        buyerName: user.name,
        items: cart.map(i => ({
          product: i.product,
          variant: i.selectedVariant,
          quantity: i.quantity,
          price: i.selectedVariant ? i.selectedVariant.price : i.product.price
        })),
        totalAmount: subtotal,
        discountAmount: 0,
        shippingFee: 0,
        taxAmount,
        finalAmount: totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === 'cash_on_delivery' ? 'pending' : 'paid',
        shippingAddress: selectedAddress
      };

      const createdOrder = await api.createOrder(orderData);
      
      setTimeout(() => {
        setIsProcessing(false);
        onOrderSuccess(createdOrder);
      }, 1500);

    } catch (e) {
      console.error(e);
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-slate-900 text-lg">Secure Enterprise Checkout</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          
          {/* 1. Shipping Address */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-indigo-600" />
              <span>Select Delivery Address</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(user?.addresses || []).map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddress(addr)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${selectedAddress?.id === addr.id ? 'bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-200' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-extrabold text-slate-900 text-xs">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="text-[9px] bg-indigo-100 text-indigo-700 font-bold px-1.5 py-0.5 rounded">Default</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">{addr.street}, {addr.city}, {addr.state} {addr.zipCode}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Payment Method */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <CreditCard className="w-4 h-4 text-indigo-600" />
              <span>Payment Gateway</span>
            </h4>
            <div className="grid grid-cols-3 gap-3">
              
              {/* Wallet */}
              <button
                type="button"
                onClick={() => setPaymentMethod('wallet')}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
              >
                <Wallet className="w-5 h-5" />
                <span className="text-xs font-bold">Nexus Wallet</span>
                <span className="text-[10px] opacity-80">${user.walletBalance.toFixed(2)}</span>
              </button>

              {/* Card / Stripe */}
              <button
                type="button"
                onClick={() => setPaymentMethod('credit_card')}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition-all ${paymentMethod === 'credit_card' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
              >
                <CreditCard className="w-5 h-5" />
                <span className="text-xs font-bold">Credit / Debit</span>
                <span className="text-[10px] opacity-80">Stripe Secure</span>
              </button>

              {/* COD */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cash_on_delivery')}
                className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 cursor-pointer transition-all ${paymentMethod === 'cash_on_delivery' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
              >
                <Truck className="w-5 h-5" />
                <span className="text-xs font-bold">Pay on Delivery</span>
                <span className="text-[10px] opacity-80">Doorstep Cash</span>
              </button>

            </div>
          </div>

          {/* 3. Order Items Summary */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
            <div className="flex justify-between text-slate-600">
              <span>Items Subtotal ({cart.length})</span>
              <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Estimated Tax (8%)</span>
              <span className="font-bold text-slate-900">${taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Global Express Shipping</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Payment</span>
              <span className="text-indigo-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* AI Security Verification Badge */}
          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 flex items-center space-x-2 text-xs text-emerald-900 font-medium">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Protected by AI Fraud Shield 2.0. Automatic buyer protection & instant escrow verification.</span>
          </div>

          {/* Action Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span className="flex items-center space-x-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>Authorizing Order via AI Shield...</span>
              </span>
            ) : (
              <span>Confirm & Pay ${totalAmount.toFixed(2)}</span>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
