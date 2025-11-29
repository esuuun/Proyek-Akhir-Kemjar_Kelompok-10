import React, { useRef, useEffect } from 'react';
import { LogEntry } from '../types';

interface TerminalOutputProps {
  logs: LogEntry[];
  title?: string;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ logs, title = "Server Logs" }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="bg-black rounded-lg border border-netlab-surface shadow-lg font-mono text-xs md:text-sm overflow-hidden flex flex-col h-full max-h-[300px]">
      <div className="bg-netlab-surface px-4 py-2 flex items-center justify-between border-b border-gray-700">
        <span className="text-gray-400 font-semibold">{title}</span>
        <div className="flex space-x-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      <div className="p-4 overflow-y-auto flex-1 space-y-2 text-gray-300">
        {logs.length === 0 && <span className="text-gray-600 italic">Waiting for events...</span>}
        {logs.map((log, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="flex items-start">
              <span className="text-gray-500 mr-3 shrink-0">[{log.timestamp}]</span>
              <span className={`font-bold mr-2 shrink-0 ${
                log.type === 'ERROR' ? 'text-red-400' :
                log.type === 'SUCCESS' ? 'text-netlab-accent' :
                log.type === 'QUERY' ? 'text-blue-400' :
                log.type === 'SHELL' ? 'text-purple-400' : 'text-gray-300'
              }`}>
                {log.type}
              </span>
              <span>{log.message}</span>
            </div>
            {log.details && (
              <div className="ml-0 mt-1 pl-4 border-l-2 border-gray-700 text-gray-400 bg-gray-900/50 p-1 rounded whitespace-pre-wrap break-all">
                {log.details}
              </div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};
