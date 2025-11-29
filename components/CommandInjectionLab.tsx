"use client";
import React, { useState } from "react";
import { TerminalOutput } from "./TerminalOutput";
import { LogEntry } from "../types";
import {
  Activity,
  Globe,
  CheckCircle,
  XCircle,
  Clock,
  Server,
  ShieldAlert,
  Code,
  Copy,
  RefreshCw,
} from "lucide-react";

export const CommandInjectionLab: React.FC = () => {
  const [ip, setIp] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [output, setOutput] = useState("");
  const [isSecure, setIsSecure] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "up" | "down">("idle");
  const [showDebug, setShowDebug] = useState(false);

  const handlePing = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setOutput("");
    setStatus("idle");

    // Simulate checking process
    setTimeout(async () => {
      try {
        const res = await fetch("/api/ping", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ip, isSecure }),
        });
        const result = await res.json();

        setLogs((prev) => [...prev, ...result.logs]);
        setOutput(result.output);

        // Simple heuristic to determine status based on output
        if (
          result.output &&
          !result.output.toLowerCase().includes("error") &&
          !result.output.toLowerCase().includes("could not find")
        ) {
          setStatus("up");
        } else {
          setStatus("down");
        }
      } catch (err) {
        console.error("Check failed", err);
        setStatus("down");
      } finally {
        setIsLoading(false);
      }
    }, 800);
  };

  const realCode = isSecure
    ? `// app/api/ping/route.ts (SECURE)
import { execFile } from 'child_process';

export async function POST(request: Request) {
  const { ip } = await request.json();

  // REMEDIATION: Strict Input Validation & execFile
  if (!/^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}|(?:\d{1,3}\.){3}\d{1,3}$/.test(ip)) {
    return Response.json({ error: 'Invalid Hostname' }, { status: 400 });
  }

  return new Promise((resolve) => {
    execFile('ping', ['-c', '2', ip], (error, stdout, stderr) => {
      resolve(Response.json({ output: stdout || stderr }));
    });
  });
}`
    : `// app/api/ping/route.ts (VULNERABLE)
import { exec } from 'child_process';

export async function POST(request: Request) {
  const { ip } = await request.json();

  // VULNERABILITY: The input 'ip' is concatenated directly into a shell command.
  // A user can enter "google.com; whoami" to execute commands.
  const command = \`ping -c 2 \${ip}\`;

  return new Promise((resolve) => {
    exec(command, (error, stdout, stderr) => {
      resolve(Response.json({ output: stdout || stderr }));
    });
  });
}`;

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-3">
          <Activity className="text-blue-600" size={32} />
          FinPro Uptime Monitor
        </h1>
        <p className="text-gray-500 mt-2">
          Real-time website availability checker for IT Operations.
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-8">
          <form onSubmit={handlePing} className="max-w-2xl mx-auto">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Enter Website URL or Hostname
            </label>
            <div className="flex shadow-sm rounded-md">
              <span className="inline-flex items-center px-4 rounded-l-md border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-slate-700 text-gray-500 dark:text-gray-400 text-sm">
                https://
              </span>
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="flex-1 min-w-0 block w-full px-4 py-3 rounded-none border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                placeholder="example.com"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-r-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
              >
                {isLoading ? (
                  <RefreshCw className="animate-spin" />
                ) : (
                  "Check Status"
                )}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500 text-center">
              Supports IPv4 addresses and standard domain names.
            </p>
          </form>

          {/* Status Result Area */}
          {(status !== "idle" || output) && (
            <div className="mt-10 border-t border-gray-200 dark:border-gray-700 pt-8">
              <div className="flex flex-col items-center justify-center">
                {isLoading ? (
                  <div className="flex items-center gap-2 text-gray-500">
                    <RefreshCw className="animate-spin" /> Checking
                    availability...
                  </div>
                ) : status === "up" ? (
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-full">
                    <CheckCircle size={20} />
                    <span className="font-bold">Website is Online</span>
                  </div>
                ) : status === "down" ? (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-full">
                    <XCircle size={20} />
                    <span className="font-bold">Website Unreachable</span>
                  </div>
                ) : null}

                {/* The "Hidden" Output Area - This is where the vulnerability shines */}
                {output && (
                  <div className="mt-6 w-full max-w-3xl">
                    <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-gray-300 overflow-x-auto whitespace-pre-wrap shadow-inner">
                      <div className="flex items-center gap-2 text-gray-500 mb-2 border-b border-gray-700 pb-2">
                        <Server size={14} /> Raw Server Response
                      </div>
                      {output}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-slate-900 px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Globe size={14} /> Global Nodes
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> Real-time
            </span>
          </div>
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="text-xs text-gray-300 hover:text-gray-500 transition-colors"
          >
            Debug
          </button>
        </div>
      </div>

      {/* Hidden Debug Panel for Report */}
      {showDebug && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-black rounded-lg border border-gray-800 overflow-hidden shadow-2xl">
            <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex justify-between items-center">
              <h3 className="text-xs font-mono text-gray-400 flex items-center gap-2">
                <ShieldAlert size={14} /> VULNERABILITY LAB CONTROLS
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
                  onClick={() => setLogs([])}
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
                  <pre className="text-[10px] text-purple-300 font-mono whitespace-pre-wrap overflow-x-auto max-h-60">
                    {realCode}
                  </pre>
                </div>
              </div>
              <div className="p-4">
                <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  Server Logs
                </h4>
                <TerminalOutput logs={logs} title="System Logs" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
