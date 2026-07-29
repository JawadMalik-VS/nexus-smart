import React, { useState } from 'react';
import { X, Sparkles, Image, RefreshCw, Check } from 'lucide-react';
import { api } from '../../services/api';

interface AIImageEnhancerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyImage: (enhancedUrl: string) => void;
}

export const AIImageEnhancerModal: React.FC<AIImageEnhancerModalProps> = ({
  isOpen,
  onClose,
  onApplyImage
}) => {
  if (!isOpen) return null;

  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80');
  const [mode, setMode] = useState<'remove_bg' | 'upscale' | 'white_bg' | 'lighting'>('white_bg');
  const [loading, setLoading] = useState(false);
  const [enhancedResult, setEnhancedResult] = useState<any>(null);

  const handleEnhance = async () => {
    if (!imageUrl) return;
    setLoading(true);
    setEnhancedResult(null);

    try {
      const res = await api.enhanceImage(imageUrl, mode);
      setEnhancedResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-2">
            <Image className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900 text-lg">AI Studio Image Enhancer</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">Image URL or Upload Preview</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-2">Enhancement Action Mode</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'white_bg', label: 'Studio White Clean Background' },
                { id: 'remove_bg', label: 'Remove Background (Transparent)' },
                { id: 'upscale', label: '4K Resolution Upscale' },
                { id: 'lighting', label: 'Pro Lighting & Shadow Adjust' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as any)}
                  className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${mode === m.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleEnhance}
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-extrabold py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing AI Studio Visual Pipeline...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Process Image Enhancement</span>
              </span>
            )}
          </button>
        </div>

        {/* Enhanced Output Comparison */}
        {enhancedResult && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-indigo-200 space-y-4">
            <h4 className="font-bold text-slate-900 text-xs">Enhanced Result Preview:</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-1">Original</span>
                <img src={enhancedResult.originalUrl} alt="Original" className="w-full h-32 object-cover rounded-xl border" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-indigo-600 block mb-1">AI Enhanced (4K Studio)</span>
                <img src={enhancedResult.enhancedUrl} alt="Enhanced" className="w-full h-32 object-cover rounded-xl border border-indigo-300 ring-2 ring-indigo-200" />
              </div>
            </div>

            <button
              onClick={() => {
                onApplyImage(enhancedResult.enhancedUrl);
                onClose();
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Use Enhanced Image in Product</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
