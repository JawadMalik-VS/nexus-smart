import React from 'react';
import { 
  X, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  FileText, 
  MapPin, 
  ShieldCheck,
  Building
} from 'lucide-react';
import { Order } from '../../types';

interface OrderTrackingModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  order,
  onClose
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div>
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-indigo-600" />
              <h3 className="font-extrabold text-slate-900 text-lg">Order #{order.id}</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Carrier: <strong>{order.carrier}</strong> • Tracking ID: <strong>{order.trackingNumber}</strong>
            </span>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Timeline Tracker */}
        <div className="mb-8">
          <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-4">
            Shipment Delivery Timeline
          </h4>

          <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
            {(order.timeline || []).map((node, idx) => (
              <div key={idx} className="relative flex items-start space-x-4">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 font-bold text-xs ${node.completed ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : 'bg-slate-100 text-slate-400 border border-slate-300'}`}>
                  {node.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>

                <div className="flex-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 text-xs">{node.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{node.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600">{node.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ordered Items Summary */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 text-xs space-y-3">
          <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Package Contents</h4>
          {(order.items || []).map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-0">
              <div className="flex items-center space-x-2">
                <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} alt={item.product?.title} className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <span className="font-bold text-slate-900 block truncate max-w-[240px]">{item.product.title}</span>
                  <span className="text-[10px] text-slate-500">Qty: {item.quantity}</span>
                </div>
              </div>
              <span className="font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between font-black text-slate-900 text-sm pt-2 border-t border-slate-200">
            <span>Total Paid</span>
            <span className="text-indigo-600">${order.finalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Invoice */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Escrow Protected Purchase</span>
          </div>

          <button
            onClick={() => alert(`Invoice generated for Order #${order.id}. PDF downloaded.`)}
            className="bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Download Official Invoice</span>
          </button>
        </div>

      </div>
    </div>
  );
};
