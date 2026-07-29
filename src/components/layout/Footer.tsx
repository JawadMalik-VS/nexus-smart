import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Headphones, Sparkles, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-800 text-emerald-400 rounded-xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Global Express Delivery</h4>
              <p className="text-xs text-slate-400">Insured air freight & doorstep tracking</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-800 text-indigo-400 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">AI Fraud Protected</h4>
              <p className="text-xs text-slate-400">Real-time threat monitoring & SSL 256-bit</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-800 text-amber-400 rounded-xl">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">30-Day Easy Returns</h4>
              <p className="text-xs text-slate-400">Zero restocking fee & instant credit</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-slate-800 text-purple-400 rounded-xl">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Enterprise Support</h4>
              <p className="text-xs text-slate-400">Dedicated assistance for buyers & sellers</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <span className="text-xl font-extrabold text-white">
                Nexus<span className="text-indigo-500">Mart</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6 max-w-sm">
              Enterprise multi-vendor marketplace uniting global verified merchants, AI shopping intelligence, automated fraud shield, and multi-tier logistics fulfillment.
            </p>
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-950 text-indigo-400 border border-indigo-800/50">
                <Sparkles className="w-3.5 h-3.5 mr-1" /> Powered by Gemini 3.6 Flash
              </span>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Marketplace</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Trending Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Featured Verified Stores</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Shopping Assistant</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bulk Import CSV</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Cards & Wallet</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Merchant Hub</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Sell on NexusMart</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Product Generator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">KYC Verification Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seller Protection Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Payouts & Wallet</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Enterprise & Legal</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fraud Prevention Engine</a></li>
              <li><a href="#" className="hover:text-white transition-colors">System Status: 99.99%</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} NexusMart Inc. Enterprise Multi-Vendor Platform. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span>ISO 27001 Certified</span>
            <span>•</span>
            <span>PCI-DSS Compliant Level 1</span>
            <span>•</span>
            <span>SOC2 Type II</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
