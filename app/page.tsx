import React from "react";
import Link from "next/link";
import { Shield, ChevronRight, Activity, Lock, Server } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mb-16">
        <div className="inline-flex items-center justify-center p-2 bg-blue-900/30 rounded-full mb-6 border border-blue-800">
          <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold mr-2">
            INTERNAL
          </span>
          <span className="text-blue-200 text-xs">
            FinPro Corporate Intranet
          </span>
        </div>
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-6">
          FinPro <span className="text-blue-500">Employee Dashboard</span>
        </h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          Access internal tools, administrative portals, and system utilities.
          <br />
          Authorized personnel only. All activities are monitored.
        </p>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Admin Portal Card */}
        <Link
          href="/sqli"
          className="group relative bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all cursor-pointer hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>

          <div className="flex items-start justify-between mb-6">
            <div className="p-3 bg-blue-900/50 rounded-xl border border-blue-800">
              <Lock className="text-blue-400 w-8 h-8" />
            </div>
            <span className="px-3 py-1 bg-slate-900 rounded-full text-xs font-mono text-slate-400 border border-slate-700">
              v2.4.0
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Admin Portal
          </h3>
          <p className="text-slate-400 mb-8 h-12">
            Secure login for system administrators to manage user accounts and
            financial data.
          </p>

          <div className="flex items-center text-sm font-bold text-blue-500 group-hover:translate-x-2 transition-transform">
            Access Portal <ChevronRight size={16} className="ml-1" />
          </div>
        </Link>

        {/* Site Monitor Card */}
        <Link
          href="/cmdi"
          className="group relative bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-green-500 transition-all cursor-pointer hover:shadow-2xl hover:shadow-green-500/10 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-600/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>

          <div className="flex items-start justify-between mb-6">
            <div className="p-3 bg-green-900/50 rounded-xl border border-green-800">
              <Activity className="text-green-400 w-8 h-8" />
            </div>
            <span className="px-3 py-1 bg-slate-900 rounded-full text-xs font-mono text-slate-400 border border-slate-700">
              v1.1.2
            </span>
          </div>

          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
            Site Health Monitor
          </h3>
          <p className="text-slate-400 mb-8 h-12">
            Real-time uptime monitoring tool for checking the availability of
            external services.
          </p>

          <div className="flex items-center text-sm font-bold text-green-500 group-hover:translate-x-2 transition-transform">
            Launch Tool <ChevronRight size={16} className="ml-1" />
          </div>
        </Link>
      </div>

      {/* Footer Info */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center w-full max-w-4xl border-t border-slate-800 pt-10">
        <div className="flex flex-col items-center">
          <div className="mb-2 p-2 bg-slate-800 rounded-full">
            <Shield size={20} className="text-slate-400" />
          </div>
          <h4 className="text-white font-semibold">Secure Infrastructure</h4>
          <p className="text-sm text-slate-500 mt-1">
            Enterprise-grade security protocols
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="mb-2 p-2 bg-slate-800 rounded-full">
            <Server size={20} className="text-slate-400" />
          </div>
          <h4 className="text-white font-semibold">99.9% Uptime</h4>
          <p className="text-sm text-slate-500 mt-1">Reliable cloud hosting</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="mb-2 p-2 bg-slate-800 rounded-full">
            <Activity size={20} className="text-slate-400" />
          </div>
          <h4 className="text-white font-semibold">24/7 Monitoring</h4>
          <p className="text-sm text-slate-500 mt-1">
            Continuous system health checks
          </p>
        </div>
      </div>
    </div>
  );
}
