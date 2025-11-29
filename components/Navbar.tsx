"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Lock, Activity } from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="border-b border-gray-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center cursor-pointer group">
            <div className="bg-blue-600 p-1.5 rounded-lg mr-3 group-hover:bg-blue-500 transition-colors">
              <LayoutGrid className="text-white" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-white">
                FinPro{" "}
                <span className="text-gray-400 font-normal">Intranet</span>
              </span>
            </div>
          </Link>
          <div className="flex space-x-1">
            <Link
              href="/sqli"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isActive("/sqli")
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-gray-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Lock size={14} /> Admin Portal
            </Link>
            <Link
              href="/cmdi"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isActive("/cmdi")
                  ? "bg-green-600 text-white shadow-lg shadow-green-500/20"
                  : "text-gray-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Activity size={14} /> Site Monitor
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
