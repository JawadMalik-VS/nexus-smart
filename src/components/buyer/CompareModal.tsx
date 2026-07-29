import React from 'react';
import { X, Star, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../../types';

interface CompareModalProps {
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  products,
  onClose,
  onRemove,
  onAddToCart
}) => {
  if (products.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <h3 className="font-extrabold text-slate-900 text-lg">Product Specifications Comparison</h3>
          <button onClick={onClose} className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-3 bg-slate-50 font-bold text-slate-700 w-40">Feature</th>
                {products.map((p) => (
                  <th key={p.id} className="p-3 min-w-[220px]">
                    <div className="relative bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      <button
                        onClick={() => onRemove(p.id)}
                        className="absolute top-2 right-2 text-slate-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'} alt={p.title} className="w-16 h-16 rounded-xl object-cover mb-2" />
                      <h4 className="font-bold text-slate-900 line-clamp-2 mb-1">{p.title}</h4>
                      <span className="text-sm font-black text-indigo-600 block mb-2">${p.price.toFixed(2)}</span>
                      <button
                        onClick={() => onAddToCart(p)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 rounded-xl flex items-center justify-center space-x-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add To Cart</span>
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3 font-bold text-slate-900 bg-slate-50">Rating & Reviews</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <span className="font-bold text-slate-900">{p.rating} / 5.0</span> ({p.reviewCount} reviews)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 bg-slate-50">Store Merchant</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 font-semibold text-slate-700">{p.storeName}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 bg-slate-50">Brand</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 font-semibold text-slate-700">{p.brand}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 bg-slate-50">Stock Availability</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    <span className={`font-bold ${p.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {p.stock > 0 ? `${p.stock} units available` : 'Out of stock'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 bg-slate-50">Key Highlights</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-slate-600">
                    <ul className="space-y-1">
                      {(p.highlights || []).slice(0, 3).map((h, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mr-1 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
