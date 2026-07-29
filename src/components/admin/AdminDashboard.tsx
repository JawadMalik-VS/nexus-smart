import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  Store, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Search,
  Check
} from 'lucide-react';
import { SellerStore, FraudAlert, Product } from '../../types';

interface AdminDashboardProps {
  stores: SellerStore[];
  fraudAlerts: FraudAlert[];
  products: Product[];
  onApproveStore: (storeId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  stores,
  fraudAlerts,
  products,
  onApproveStore
}) => {
  const [activeTab, setActiveTab] = useState<'approvals' | 'fraud' | 'flags'>('approvals');
  
  // Feature flags state
  const [featureFlags, setFeatureFlags] = useState({
    aiAssistantEnabled: true,
    autoFraudLockout: true,
    cashbackRewards: true,
    instantWalletPayouts: true
  });

  const pendingStores = (stores || []).filter(s => !s.isApproved);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 text-white mb-8 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Platform Operator Governance</span>
            </div>
            <h1 className="text-3xl font-black text-white">Marketplace Master Control Center</h1>
            <p className="text-slate-300 text-xs mt-1">Ecosystem monitoring, seller approvals, and AI fraud threat detection</p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-700">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Platform GMV</span>
              <span className="text-lg font-black text-emerald-400">$1,600,000+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 block mb-1">Total Stores</span>
          <span className="text-2xl font-black text-slate-900">{stores.length}</span>
          <span className="text-[11px] text-indigo-600 font-bold block mt-1">{pendingStores.length} Pending Approval</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 block mb-1">Total Catalog Products</span>
          <span className="text-2xl font-black text-slate-900">{products.length}</span>
          <span className="text-[11px] text-emerald-600 font-bold block mt-1">100% Inspected</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 block mb-1">Active AI Fraud Alerts</span>
          <span className="text-2xl font-black text-red-600">{fraudAlerts.length}</span>
          <span className="text-[11px] text-red-500 font-bold block mt-1">Real-time Isolation Active</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 block mb-1">Ecosystem Threat Score</span>
          <span className="text-2xl font-black text-emerald-600">Low (12/100)</span>
          <span className="text-[11px] text-slate-400 block mt-1">AI Shield 2.0 Operational</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-4 border-b border-slate-200 mb-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('approvals')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'approvals' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Seller Approvals Queue ({pendingStores.length})
        </button>
        <button
          onClick={() => setActiveTab('fraud')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'fraud' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          AI Fraud & Threat Engine ({fraudAlerts.length})
        </button>
        <button
          onClick={() => setActiveTab('flags')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'flags' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          System Feature Flags
        </button>
      </div>

      {/* Tab 1: Approvals */}
      {activeTab === 'approvals' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-extrabold text-slate-900 text-sm">Merchant Store Applications</h3>
          </div>

          <div className="divide-y divide-slate-100">
            {pendingStores.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="font-bold text-slate-800 text-sm">No pending store approval requests.</p>
                <p>All merchant onboarding documents have been processed.</p>
              </div>
            ) : (
              pendingStores.map((s) => (
                <div key={s.id} className="p-5 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={s.logo} alt={s.storeName} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{s.storeName}</h4>
                      <p className="text-xs text-slate-500">{s.description}</p>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Joined: {s.joinedDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onApproveStore(s.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl flex items-center space-x-1 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve Seller</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 2: AI Fraud Alerts */}
      {activeTab === 'fraud' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-extrabold text-slate-900 text-sm">AI Fraud Threat Center Log</h3>
          </div>

          <div className="divide-y divide-slate-100">
            {(fraudAlerts || []).map((alert) => (
              <div key={alert.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-black text-slate-900 text-sm">{alert.targetName}</span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${alert.riskLevel === 'critical' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                      Risk Score: {alert.riskScore}/100 ({alert.riskLevel})
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{alert.reason}</p>
                  <span className="text-[10px] text-slate-400 block mt-1">Detected: {alert.detectedAt}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    Clear Alert
                  </button>
                  <button className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    Block User
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Feature Flags */}
      {activeTab === 'flags' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 max-w-xl space-y-4">
          <h3 className="font-extrabold text-slate-900 text-base mb-2">Marketplace System Toggles</h3>

          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <div>
              <span className="font-bold text-slate-900 text-xs block">Gemini 3.6 AI Shopping Assistant</span>
              <span className="text-[11px] text-slate-500">Enable natural language conversational recommendations</span>
            </div>
            <button 
              onClick={() => setFeatureFlags({ ...featureFlags, aiAssistantEnabled: !featureFlags.aiAssistantEnabled })}
              className="text-indigo-600 cursor-pointer"
            >
              {featureFlags.aiAssistantEnabled ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-400" />}
            </button>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <div>
              <span className="font-bold text-slate-900 text-xs block">Automated AI Fraud Lockout</span>
              <span className="text-[11px] text-slate-500">Automatically isolate transactions exceeding 85 risk score</span>
            </div>
            <button 
              onClick={() => setFeatureFlags({ ...featureFlags, autoFraudLockout: !featureFlags.autoFraudLockout })}
              className="text-indigo-600 cursor-pointer"
            >
              {featureFlags.autoFraudLockout ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-400" />}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
