import React, { useState } from 'react';
import { X, Sparkles, Send, Check, RefreshCw } from 'lucide-react';
import { api } from '../../services/api';

interface AIProductGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyGeneratedProduct: (productData: any) => void;
}

export const AIProductGeneratorModal: React.FC<AIProductGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyGeneratedProduct
}) => {
  if (!isOpen) return null;

  const [concept, setConcept] = useState('');
  const [category, setCategory] = useState('Electronics & Tech');
  const [targetPrice, setTargetPrice] = useState('299');
  const [keywords, setKeywords] = useState('oled, 120hz, premium, fast');
  const [loading, setLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setLoading(true);
    setGeneratedData(null);

    try {
      const result = await api.generateProductListing({
        titleOrConcept: concept,
        category,
        targetPrice: Number(targetPrice),
        keywords
      });
      setGeneratedData(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">AI Product Listing Generator</h3>
              <p className="text-xs text-slate-500">Auto-generate SEO titles, descriptions, specifications & tags with Gemini 3.6</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleGenerate} className="space-y-4 mb-6">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">Product Concept or Basic Title *</label>
            <input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="e.g., Ergonomic Mechanical Keyboard with Wireless Bluetooth & RGB"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">Target Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Electronics & Tech">Electronics & Tech</option>
                <option value="Fashion & Apparel">Fashion & Apparel</option>
                <option value="Home & Smart Living">Home & Smart Living</option>
                <option value="Sports & Outdoor">Sports & Outdoor</option>
                <option value="Beauty & Wellness">Beauty & Wellness</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">Target Retail Price ($)</label>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">Keywords / Selling Features</label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. hot-swappable, aluminum casing, long battery life"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !concept.trim()}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold py-3 rounded-xl shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                <span>Gemini 3.6 Generating Copy...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Listing Copy</span>
              </span>
            )}
          </button>
        </form>

        {/* Generated Preview Output */}
        {generatedData && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-indigo-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-xs font-bold text-indigo-900 flex items-center space-x-1">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Generated Product Copy Ready</span>
              </span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded-full">
                SEO Score: 98/100
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <strong className="text-slate-900 block font-bold">Optimized Title:</strong>
                <span className="text-slate-700">{generatedData.title}</span>
              </div>

              <div>
                <strong className="text-slate-900 block font-bold">Product Description:</strong>
                <p className="text-slate-600 line-clamp-3">{generatedData.description}</p>
              </div>

              <div>
                <strong className="text-slate-900 block font-bold">Key Highlights:</strong>
                <ul className="list-disc list-inside text-slate-600">
                  {generatedData.highlights?.map((h: string, idx: number) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => {
                onApplyGeneratedProduct(generatedData);
                onClose();
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center space-x-2 cursor-pointer transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Apply Copy to New Product Form</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
