import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Auth from '../components/Auth';
import { Sparkles, Store, Shield, ArrowRight, ChevronRight, Lock } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // Destination after login
  const from = location.state?.from?.pathname;
  const targetPath = (!from || from === '/' || from === '/login') ? '/' : from;

  return (
    <div className="min-h-[85vh] bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-5">
        
        {/* Pure Consumer App Brand Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 group mb-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">
              Wash<span className="text-brand-600">Slot</span>
            </span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Customer Account Access
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Sign in to book detailing bays and track your vehicle wash live
          </p>
        </div>

        {/* Dedicated Customer Auth Card (Sign In & Sign Up) */}
        <Auth
          showBrandHeader={false}
          onSuccess={() => navigate(targetPath, { replace: true })}
        />

        {/* Visible & Clickable Vendor and Admin Portal Access Section (Requirement #1) */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Portal Access
              </span>
            </div>
            <span className="text-[11px] font-semibold text-slate-400">
              Staff & Operations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Partner / Vendor Login */}
            <Link
              to="/partner-login"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200/80 text-amber-950 transition-all hover:shadow-sm group active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform shrink-0">
                  <Store className="w-4 h-4 text-slate-950 stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-amber-900 leading-tight">
                    Partner / Vendor Login
                  </div>
                  <div className="text-[10px] text-amber-800 font-medium mt-0.5">
                    Studio Bay Terminal
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>

            {/* Admin Portal */}
            <Link
              to="/founder-portal"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-purple-50/70 hover:bg-purple-100/80 border border-purple-200/80 text-purple-950 transition-all hover:shadow-sm group active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform shrink-0">
                  <Shield className="w-4 h-4 text-white stroke-[2.2]" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-purple-900 leading-tight">
                    Admin Portal
                  </div>
                  <div className="text-[10px] text-purple-800 font-medium mt-0.5">
                    Founder Operations
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-purple-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </Link>
          </div>
        </div>

        {/* Marketplace Back Link */}
        <div className="text-center pt-1">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition"
          >
            <span>← Return to Bengaluru Studios Directory</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
