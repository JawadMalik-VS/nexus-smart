import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  AlertCircle, 
  ShieldAlert, 
  CheckCircle2, 
  DollarSign, 
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { Order, RefundReason, RefundRequest } from '../../types';

interface RequestRefundModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitRefund: (refundData: Omit<RefundRequest, 'id' | 'requestedAt' | 'updatedAt' | 'status' | 'timeline'>) => void;
}

const REASON_OPTIONS: { value: RefundReason; label: string; description: string }[] = [
  { 
    value: 'damaged_product', 
    label: 'Damaged Product during Shipping', 
    description: 'Item or outer packaging arrived torn, crushed, or visibly physically damaged.' 
  },
  { 
    value: 'defective', 
    label: 'Defective or Malfunctioning Item', 
    description: 'Product does not power on, function properly, or has mechanical/hardware defects.' 
  },
  { 
    value: 'wrong_item', 
    label: 'Wrong Item or Variant Delivered', 
    description: 'Received a completely different item, incorrect color, size, or model.' 
  },
  { 
    value: 'not_as_described', 
    label: 'Item Not as Described / Missing Parts', 
    description: 'Product significantly differs from catalog description, images, or accessories are missing.' 
  },
  { 
    value: 'changed_mind', 
    label: 'Buyer Remorse / Changed Mind', 
    description: 'Unopened package within store return policy window.' 
  },
  { 
    value: 'late_delivery', 
    label: 'Significantly Delayed Delivery', 
    description: 'Delivered long after guaranteed date or no longer needed due to delay.' 
  },
  { 
    value: 'other', 
    label: 'Other Quality or Fulfillment Issue', 
    description: 'Please describe the issue in detail below.' 
  }
];

const SAMPLE_PHOTO_PRESETS = [
  {
    title: 'Box Box Damage',
    url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Cracked Surface',
    url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Wrong Item Label',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'
  }
];

export const RequestRefundModal: React.FC<RequestRefundModalProps> = ({
  order,
  isOpen,
  onClose,
  onSubmitRefund
}) => {
  if (!isOpen || !order) return null;

  const [reason, setReason] = useState<RefundReason>('damaged_product');
  const [description, setDescription] = useState('');
  const [refundType, setRefundType] = useState<'full' | 'partial'>('full');
  const [partialAmount, setPartialAmount] = useState<number>(order.finalAmount);
  const [images, setImages] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedReasonObj = REASON_OPTIONS.find(r => r.value === reason) || REASON_OPTIONS[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files) as File[];
    
    files.forEach((file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (!e.dataTransfer.files) return;
    const files = Array.from(e.dataTransfer.files) as File[];

    files.forEach((file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddSamplePreset = (url: string) => {
    if (!images.includes(url)) {
      setImages(prev => [...prev, url]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || description.length < 10) {
      setErrorMsg('Please provide a brief explanation (at least 10 characters) describing why you are requesting a return/refund.');
      return;
    }

    if (images.length === 0) {
      setErrorMsg('Please upload at least 1 image proof of the item or package to process your return.');
      return;
    }

    const requestedAmount = refundType === 'full' ? order.finalAmount : Math.min(partialAmount, order.finalAmount);

    if (requestedAmount <= 0) {
      setErrorMsg('Requested refund amount must be greater than $0.00.');
      return;
    }

    const firstProduct = order.items[0]?.product;

    onSubmitRefund({
      orderId: order.id,
      buyerId: order.buyerId,
      buyerName: order.buyerName,
      storeId: firstProduct?.storeId || 'store_cybertech',
      storeName: firstProduct?.storeName || 'CyberTech Labs',
      reason,
      reasonLabel: selectedReasonObj.label,
      description: description.trim(),
      requestedAmount,
      items: order.items.map(i => ({
        productTitle: i.product.title,
        productImage: i.product.images?.[0],
        quantity: i.quantity,
        price: i.price
      })),
      images
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl relative border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-400/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg">Request Refund or Return</h3>
              <p className="text-xs text-slate-300">
                Order #{order.id} • Max Refund Available: <strong className="text-amber-400">${order.finalAmount.toFixed(2)}</strong>
              </p>
            </div>
          </div>

          <button 
            onClick={onClose} 
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {errorMsg && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-start space-x-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Order Item Summary */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
            <span className="font-bold text-slate-700 block mb-2 uppercase tracking-wider text-[10px]">
              Item(s) in this Return
            </span>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 bg-white p-2.5 rounded-xl border border-slate-200">
                  <img 
                    src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} 
                    alt={item.product.title} 
                    className="w-12 h-12 rounded-lg object-cover shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-slate-900 truncate">{item.product.title}</h5>
                    <p className="text-slate-500 text-[11px]">Qty: {item.quantity} • Store: {item.product.storeName}</p>
                  </div>
                  <span className="font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reason Selection */}
          <div>
            <label className="text-xs font-extrabold text-slate-900 block mb-2 uppercase tracking-wider">
              1. Reason for Return / Refund <span className="text-red-500">*</span>
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as RefundReason)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-3.5 py-2.5 text-xs font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none cursor-pointer"
            >
              {REASON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[11px] text-slate-500 italic">
              {selectedReasonObj.description}
            </p>
          </div>

          {/* Refund Amount Selection */}
          <div>
            <label className="text-xs font-extrabold text-slate-900 block mb-2 uppercase tracking-wider">
              2. Requested Refund Amount <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3 mb-2">
              <button
                type="button"
                onClick={() => setRefundType('full')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${refundType === 'full' ? 'bg-indigo-50/80 border-indigo-600 ring-2 ring-indigo-600/20' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
              >
                <div>
                  <span className="font-extrabold text-xs block text-slate-900">Full Refund</span>
                  <span className="text-[11px] text-indigo-700 font-bold">${order.finalAmount.toFixed(2)}</span>
                </div>
                {refundType === 'full' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
              </button>

              <button
                type="button"
                onClick={() => setRefundType('partial')}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${refundType === 'partial' ? 'bg-indigo-50/80 border-indigo-600 ring-2 ring-indigo-600/20' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
              >
                <div>
                  <span className="font-extrabold text-xs block text-slate-900">Partial Amount</span>
                  <span className="text-[11px] text-slate-500 font-medium">Custom value</span>
                </div>
                {refundType === 'partial' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
              </button>
            </div>

            {refundType === 'partial' && (
              <div className="relative mt-2">
                <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-500">$</span>
                <input
                  type="number"
                  min={1}
                  max={order.finalAmount}
                  step={0.01}
                  value={partialAmount}
                  onChange={(e) => setPartialAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl pl-8 pr-4 py-2 text-xs font-extrabold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter partial refund amount"
                />
              </div>
            )}
          </div>

          {/* Explanation Textarea */}
          <div>
            <label className="text-xs font-extrabold text-slate-900 block mb-2 uppercase tracking-wider">
              3. Explanation & Details <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Describe what went wrong with the product or shipping package..."
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-3 text-xs focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none resize-none"
            />
          </div>

          {/* Image Upload Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <span>4. Upload Image Proof</span>
                <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-500 font-medium">
                {images.length} photo(s) added
              </span>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-4 sm:p-5 text-center transition-all ${isDragging ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100/80'}`}
            >
              <Upload className="w-7 h-7 text-indigo-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800 mb-1">
                Drag & drop photos of the item or package here
              </p>
              <p className="text-[11px] text-slate-500 mb-3">
                Supports PNG, JPG, WEBP (Max 5MB each)
              </p>

              <label className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer transition-colors shadow-xs">
                <Upload className="w-3.5 h-3.5" />
                <span>Browse Files</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  multiple 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>

              {/* Sample Preset helper buttons for quick testing */}
              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quick Sample Proofs:</span>
                {SAMPLE_PHOTO_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAddSamplePreset(preset.url)}
                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <Sparkles className="w-3 h-3 text-indigo-500" />
                    <span>+ {preset.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Uploaded Images Preview Gallery */}
            {images.length > 0 && (
              <div className="mt-4">
                <span className="text-[11px] font-bold text-slate-700 block mb-2">
                  Attached Proof Photos ({images.length}):
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {images.map((imgUrl, index) => (
                    <div key={index} className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-square">
                      <img 
                        src={imgUrl} 
                        alt={`Proof ${index + 1}`} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1.5 right-1.5 bg-slate-900/80 hover:bg-red-600 text-white p-1 rounded-full opacity-90 transition-all cursor-pointer shadow-md"
                        title="Remove Image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Guarantee Note */}
          <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-800 flex items-start space-x-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Buyer Protection Promise:</span>
              <p className="text-[11px] text-amber-700">
                Nexus Escrow holds merchant funds until your refund request is resolved. Approved refunds are credited directly back to your Wallet balance within 24 hours.
              </p>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-indigo-200 flex items-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Submit Return Request</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
