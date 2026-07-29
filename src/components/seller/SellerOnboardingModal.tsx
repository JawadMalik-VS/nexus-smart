import React, { useState } from 'react';
import { X, Building, Store, ShieldCheck, Check, Upload, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';

interface SellerOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const SellerOnboardingModal: React.FC<SellerOnboardingModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');
  const [businessType, setBusinessType] = useState('LLC / Registered Enterprise');
  const [taxId, setTaxId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await api.registerStore({
        storeName: storeName || 'Apex Global Store',
        slug: (storeName || 'apex-global').toLowerCase().replace(/\s+/g, '-'),
        description: description || 'High performance electronics and lifestyle gear.',
        logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
        banner: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
        policies: {
          shipping: 'Dispatch within 24 hours via air express courier.',
          refunds: '30-day return policy.'
        }
      });

      setTimeout(() => {
        setIsSubmitting(false);
        onSuccess();
        onClose();
      }, 1000);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-2">
            <Store className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900 text-lg">Seller Store Onboarding</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-800 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6 text-xs font-bold text-slate-500">
          <span className={step >= 1 ? 'text-indigo-600 font-extrabold' : ''}>1. Business Info</span>
          <span>•</span>
          <span className={step >= 2 ? 'text-indigo-600 font-extrabold' : ''}>2. Store Setup</span>
          <span>•</span>
          <span className={step >= 3 ? 'text-indigo-600 font-extrabold' : ''}>3. KYC Verification</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Legal Business Name</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Apex Global Technologies LLC"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Business Registration Type</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="LLC / Registered Enterprise">LLC / Registered Enterprise</option>
                  <option value="Sole Proprietor">Sole Proprietor</option>
                  <option value="Corporation">Corporation / INC</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Tax Identification Number (EIN / VAT)</label>
                <input
                  type="text"
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  placeholder="e.g. US-882019203"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Continue to Store Setup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">Store Description & Mission</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your products, dispatch speeds, and customer commitment..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="w-2/3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Upload KYC Documents</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-300 text-center">
                <Upload className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                <h4 className="font-bold text-slate-900 text-xs mb-1">Government Passport / Business License</h4>
                <p className="text-[11px] text-slate-500 mb-3">PDF, PNG, or JPG up to 10MB</p>
                <div className="inline-block bg-white text-indigo-600 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                  Identity File Uploaded (Encrypted)
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-2/3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Application...</span>
                  ) : (
                    <span>Submit Store for Approval</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

      </div>
    </div>
  );
};
