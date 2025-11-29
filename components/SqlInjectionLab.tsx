"use client";
import React, { useState } from "react";
import { TerminalOutput } from "./TerminalOutput";
import { LogEntry, User } from "../types";
import {
  Lock,
  Database,
  Code,
  ShieldCheck,
  Copy,
  UserCircle,
  Key,
} from "lucide-react";

export const SqlInjectionLab: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isSecure, setIsSecure] = useState(false);
  const [resultUser, setResultUser] = useState<User | null>(null);
  const [showDebug, setShowDebug] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setResultUser(null);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, isSecure }),
      });
      const result = await res.json();

      setLogs((prev) => [...prev, ...result.logs]);
      if (result.success && result.data) {
        setResultUser(result.data);
      }
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const clearLogs = () => {
    setLogs([]);
    setResultUser(null);
  };

  const realCode = isSecure
    ? `// app/api/login/route.ts (SECURE)
import { neon } from '@neondatabase/serverless';

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const sql = neon(process.env.DATABASE_URL);

  // REMEDIATION: Using Parameterized Queries
  // The database driver treats input as data, not executable code.
  const query = 'SELECT * FROM users WHERE username = $1 AND password = $2';
  const users = await sql(query, [username, password]);

  if (users.length > 0) {
    return Response.json({ success: true, user: users[0] });
  }
  return Response.json({ success: false }, { status: 401 });
}`
    : `// app/api/login/route.ts (VULNERABLE)
import { neon } from '@neondatabase/serverless';

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const sql = neon(process.env.DATABASE_URL);

  // VULNERABILITY: Direct String Concatenation
  // This allows attackers to alter the SQL logic.
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  
  // Executing the tainted query directly
  const users = await sql(query);

  if (users.length > 0) {
    return Response.json({ success: true, user: users[0] });
  }
  return Response.json({ success: false }, { status: 401 });
}`;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 h-full flex flex-col items-center justify-center min-h-[80vh]">
      {/* Corporate Login Card */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="bg-blue-900 p-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-800 mb-4">
            <Database className="text-white w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">FinPro Admin Portal</h2>
          <p className="text-blue-200 text-sm mt-1">
            Authorized Personnel Only
          </p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserCircle className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md leading-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                  placeholder="admin"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md leading-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm"
            >
              Sign In
            </button>
          </form>

          {resultUser && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <ShieldCheck
                    className="h-5 w-5 text-green-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800 dark:text-green-300">
                    Login Successful
                  </h3>
                  <div className="mt-2 text-sm text-green-700 dark:text-green-400">
                    <p>Welcome back, {resultUser.username}.</p>
                    <p className="mt-1 font-mono text-xs bg-green-100 dark:bg-green-900/40 p-1 rounded inline-block">
                      Role: {resultUser.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-50 dark:bg-slate-950 px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <p className="text-xs text-gray-500">
            © 2025 FinPro Corp. All rights reserved.
          </p>
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            v1.2.4
          </button>
        </div>
      </div>

      {/* Hidden Debug Console for Pentest Report */}
      {showDebug && (
        <div className="w-full max-w-4xl mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-black rounded-lg border border-gray-800 overflow-hidden shadow-2xl">
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex justify-between items-center">
              <h3 className="text-xs font-mono text-gray-400 flex items-center gap-2">
                <Code size={14} /> DEVELOPER CONSOLE
              </h3>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <span
                    className={`text-xs font-bold ${
                      isSecure ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {isSecure ? "SECURE MODE" : "VULNERABLE MODE"}
                  </span>
                  <div className="relative inline-block w-8 h-4 rounded-full bg-gray-700">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={isSecure}
                      onChange={() => setIsSecure(!isSecure)}
                    />
                    <span className="absolute left-1 top-1 bg-white w-2 h-2 rounded-full transition-all peer-checked:left-5"></span>
                  </div>
                </label>
                <button
                  onClick={clearLogs}
                  className="text-xs text-gray-500 hover:text-white"
                >
                  Clear Logs
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-800">
              <div className="p-4">
                <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  Backend Logic
                </h4>
                <div className="relative group">
                  <button
                    className="absolute top-2 right-2 p-1 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => navigator.clipboard.writeText(realCode)}
                  >
                    <Copy size={12} />
                  </button>
                  <pre className="text-[10px] text-blue-300 font-mono whitespace-pre-wrap overflow-x-auto max-h-60">
                    {realCode}
                  </pre>
                </div>
              </div>
              <div className="p-4">
                <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  Database Logs
                </h4>
                <TerminalOutput logs={logs} title="Query Log" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
