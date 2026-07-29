import React, { useState } from 'react';
import { 
  X, 
  Package, 
  RefreshCcw, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ChevronRight, 
  Search, 
  ImageIcon, 
  DollarSign, 
  ShieldCheck, 
  ExternalLink,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';
import { Order, RefundRequest, RefundStatus } from '../../types';

interface BuyerOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  refundRequests: RefundRequest[];
  onOpenRefundForm: (order: Order) => void;
  onTrackOrder: (order: Order) => void;
  onCancelRefundRequest?: (requestId: string) => void;
}

export const BuyerOrdersModal: React.FC<BuyerOrdersModalProps> = ({
  isOpen,
  onClose,
  orders,
  refundRequests,
  onOpenRefundForm,
  onTrackOrder,
  onCancelRefundRequest
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'refunds'>('refunds');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPreviewImage, setSelectedPreviewImage] = useState<string | null>(null);
  const [expandedRequestId, setExpandedRequestId] = useState<string | null>(
    refundRequests[0]?.id || null
  );

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesId = o.id.toLowerCase().includes(q);
      const matchesItem = o.items.some(i => i.product.title.toLowerCase().includes(q));
      if (!matchesId && !matchesItem) return false;
    }
    return true;
  });

  // Filtered Refunds
  const filteredRefunds = refundRequests.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesId = r.id.toLowerCase().includes(q) || r.orderId.toLowerCase().includes(q);
      const matchesStore = r.storeName?.toLowerCase().includes(q);
      const matchesReason = r.reasonLabel.toLowerCase().includes(q);
      if (!matchesId && !matchesStore && !matchesReason) return false;
    }
    return true;
  });

  const getStatusBadge = (status: RefundStatus) => {
    switch (status) {
      case 'requested':
      case 'under_review':
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 border border-amber-300">
            <Clock className="w-3.5 h-3.5 text-amber-600 animate-spin-slow" />
            <span>Under Review</span>
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Approved</span>
          </span>
        );
      case 'refunded':
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-800 border border-blue-300">
            <DollarSign className="w-3.5 h-3.5 text-blue-600" />
            <span>Refund Credited</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-800 border border-rose-300">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Request Declined</span>
          </span>
        );
      default:
        return null;
    }
  };

  const totalRefundsClaimed = refundRequests
    .filter(r => r.status === 'refunded' || r.status === 'approved')
    .reduce((sum, r) => sum + r.requestedAmount, 0);

  const pendingCount = refundRequests.filter(r => r.status === 'under_review' || r.status === 'requested').length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl relative border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Banner */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2.5 mb-1">
              <Package className="w-6 h-6 text-indigo-400" />
              <h2 className="font-extrabold text-lg sm:text-xl text-white">Buyer Orders & Returns Portal</h2>
            </div>
            <p className="text-xs text-slate-300">
              Manage your orders, track shipments, and monitor refund & return claim statuses.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {/* Tab Switcher */}
            <div className="bg-slate-800 p-1 rounded-2xl flex items-center border border-slate-700">
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === 'orders' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}`}
              >
                My Orders ({orders.length})
              </button>
              <button
                onClick={() => setActiveTab('refunds')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${activeTab === 'refunds' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'}`}
              >
                <span>Refund Claims</span>
                {refundRequests.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-900">
                    {refundRequests.length}
                  </span>
                )}
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          
          {/* TAB 1: MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search orders by Order ID or item title..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-xs"
                />
              </div>

              {filteredOrders.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
                  <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="font-extrabold text-slate-800 text-sm">No Orders Found</h4>
                  <p className="text-xs text-slate-500 mt-1">You haven't placed any matching orders yet.</p>
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const existingRefund = refundRequests.find(r => r.orderId === order.id);
                  const canRequestRefund = (order.status === 'delivered' || order.status === 'shipped') && !existingRefund;

                  return (
                    <div 
                      key={order.id} 
                      className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all space-y-4"
                    >
                      {/* Order Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-black text-slate-900 text-sm">Order #{order.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                              order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                              'bg-amber-100 text-amber-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400 font-medium">
                            Placed on {new Date(order.createdAt).toLocaleDateString()} • Payment: <strong className="capitalize">{order.paymentMethod}</strong>
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-xs text-slate-500 font-medium block">Total Paid</span>
                          <span className="font-black text-indigo-600 text-base">${order.finalAmount.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Items List */}
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                            <img 
                              src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} 
                              alt={item.product?.title} 
                              className="w-12 h-12 rounded-xl object-cover shrink-0" 
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-bold text-slate-900 text-xs truncate">{item.product?.title}</h5>
                              <p className="text-[11px] text-slate-500">
                                Seller: <strong>{item.product?.storeName}</strong> • Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="font-black text-slate-900 text-xs">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Actions Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <button
                          onClick={() => onTrackOrder(order)}
                          className="text-indigo-600 hover:text-indigo-800 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>Track Shipment & Timeline</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>

                        {existingRefund ? (
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-slate-500">Refund Status:</span>
                            {getStatusBadge(existingRefund.status)}
                          </div>
                        ) : canRequestRefund ? (
                          <button
                            onClick={() => onOpenRefundForm(order)}
                            className="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-xs px-4 py-2 rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
                          >
                            <RefreshCcw className="w-3.5 h-3.5 text-amber-700" />
                            <span>Request Refund / Return</span>
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">
                            {order.status === 'cancelled' ? 'Order Cancelled' : 'In Transit'}
                          </span>
                        )}
                      </div>

                    </div>
                  );
                })
              )}

            </div>
          )}

          {/* TAB 2: REFUND DASHBOARD */}
          {activeTab === 'refunds' && (
            <div className="space-y-6">

              {/* Stats Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-bold block">Under Review</span>
                    <span className="text-lg font-black text-slate-900">{pendingCount} Active</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-bold block">Total Refund Claims</span>
                    <span className="text-lg font-black text-slate-900">{refundRequests.length} Filed</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-bold block">Total Credited</span>
                    <span className="text-lg font-black text-blue-600">${totalRefundsClaimed.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
                {/* Filter Pills */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
                  <span className="text-xs font-bold text-slate-400 px-2 flex items-center space-x-1">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filter:</span>
                  </span>
                  {[
                    { id: 'all', label: 'All Requests' },
                    { id: 'under_review', label: 'Under Review' },
                    { id: 'approved', label: 'Approved' },
                    { id: 'refunded', label: 'Refunded' },
                    { id: 'rejected', label: 'Declined' }
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setStatusFilter(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                        statusFilter === f.id
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-60">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search refund claim..."
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Refund Request Cards */}
              {filteredRefunds.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8">
                  <RefreshCcw className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="font-extrabold text-slate-800 text-sm">No Refund Requests Found</h4>
                  <p className="text-xs text-slate-500 mt-1">You haven't filed any return requests under this filter.</p>
                </div>
              ) : (
                filteredRefunds.map((req) => {
                  const isExpanded = expandedRequestId === req.id;

                  return (
                    <div 
                      key={req.id} 
                      className={`bg-white rounded-3xl border transition-all duration-200 shadow-xs overflow-hidden ${
                        isExpanded ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Card Summary Bar */}
                      <div 
                        onClick={() => setExpandedRequestId(isExpanded ? null : req.id)}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200">
                            <RefreshCcw className="w-5 h-5" />
                          </div>

                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-black text-slate-900 text-sm">Claim #{req.id}</span>
                              <span className="text-xs text-slate-400 font-bold">• Order #{req.orderId}</span>
                            </div>

                            <p className="text-xs font-bold text-slate-800 mt-0.5">
                              {req.reasonLabel}
                            </p>

                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Filed on {new Date(req.requestedAt).toLocaleString()} • Store: <strong>{req.storeName}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end space-x-4">
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">Claim Value</span>
                            <span className="font-black text-indigo-600 text-base">${req.requestedAmount.toFixed(2)}</span>
                          </div>

                          <div>
                            {getStatusBadge(req.status)}
                          </div>
                        </div>
                      </div>

                      {/* Expanded View */}
                      {isExpanded && (
                        <div className="p-5 bg-slate-50/70 border-t border-slate-100 space-y-6">
                          
                          {/* Reason & Description */}
                          <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                            <h5 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                              Buyer Statement & Reason
                            </h5>
                            <p className="text-xs text-slate-700 leading-relaxed font-medium">
                              "{req.description}"
                            </p>
                          </div>

                          {/* Image Proof Gallery */}
                          <div>
                            <h5 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                              <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Attached Image Proof ({req.images?.length || 0})</span>
                            </h5>

                            {req.images && req.images.length > 0 ? (
                              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                                {req.images.map((imgUrl, i) => (
                                  <div
                                    key={i}
                                    onClick={() => setSelectedPreviewImage(imgUrl)}
                                    className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 cursor-pointer group shadow-xs hover:border-indigo-500 transition-all"
                                  >
                                    <img src={imgUrl} alt="Proof" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                                    <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                                      <Search className="w-4 h-4" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-400 italic">No images attached.</p>
                            )}
                          </div>

                          {/* Interactive Refund Timeline Tracker */}
                          <div className="bg-white p-5 rounded-2xl border border-slate-200">
                            <h5 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-4 flex items-center space-x-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Refund Progress Status</span>
                            </h5>

                            <div className="space-y-4 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-slate-200">
                              {(req.timeline || []).map((event, idx) => (
                                <div key={idx} className="relative flex items-start space-x-3 pl-1">
                                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 z-10 font-bold text-[10px] ring-4 ring-indigo-50">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="font-extrabold text-slate-900">{event.title}</span>
                                      <span className="text-[10px] text-slate-400 font-medium">{event.timestamp}</span>
                                    </div>
                                    <p className="text-slate-600 text-[11px]">{event.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Merchant / Support Note */}
                          {req.merchantNotes && (
                            <div className="bg-indigo-50/80 p-4 rounded-2xl border border-indigo-200 text-xs text-indigo-900">
                              <div className="flex items-center space-x-2 mb-1">
                                <MessageSquare className="w-4 h-4 text-indigo-600" />
                                <span className="font-extrabold">Store Support Note from {req.storeName}:</span>
                              </div>
                              <p className="text-indigo-800 text-[11px]">"{req.merchantNotes}"</p>
                            </div>
                          )}

                          {/* Actions */}
                          {(req.status === 'under_review' || req.status === 'requested') && onCancelRefundRequest && (
                            <div className="flex justify-end pt-2">
                              <button
                                onClick={() => onCancelRefundRequest(req.id)}
                                className="text-rose-600 hover:text-rose-800 text-xs font-extrabold hover:underline cursor-pointer"
                              >
                                Withdraw / Cancel Return Claim
                              </button>
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  );
                })
              )}

            </div>
          )}

        </div>

      </div>

      {/* Image Full-screen Preview Modal */}
      {selectedPreviewImage && (
        <div 
          onClick={() => setSelectedPreviewImage(null)}
          className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-3xl w-full max-h-[85vh] flex items-center justify-center">
            <img 
              src={selectedPreviewImage} 
              alt="Enlarged Proof" 
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl border border-white/20" 
            />
            <button
              onClick={() => setSelectedPreviewImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-amber-400 p-2 font-bold cursor-pointer flex items-center space-x-1"
            >
              <X className="w-6 h-6" />
              <span className="text-xs">Close</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
