import React, { useEffect, useState } from 'react';
import { Sparkles, Cpu, RefreshCw } from 'lucide-react';

export default function Navbar({ onReset, hasResult }) {
  const [serverOnline, setServerOnline] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          setServerOnline(true);
        } else {
          setServerOnline(false);
        }
      } catch (err) {
        setServerOnline(false);
      } finally {
        setChecking(false);
      }
    }
    checkHealth();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[#00d4ff]/20 px-4 lg:px-8 py-3.5 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onReset}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00d4ff] via-[#3a86ff] to-[#00f5d4] p-[1px] shadow-lg shadow-[#00d4ff]/25">
            <div className="w-full h-full bg-[#1a1a2e] rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#00d4ff] animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-xl tracking-tight text-white">
                UI<span className="text-[#00d4ff] text-cyan-glow">Reviewer</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/30 rounded-full shadow-sm">
                DevTools Analytics
              </span>
            </div>
            <p className="text-[11px] text-gray-400 hidden sm:block">Playwright Real DOM + Ollama qwen2.5 Audit</p>
          </div>
        </div>

        {/* Right Badges & Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          
          {/* Ollama Model Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#16213e] border border-[#00d4ff]/20 text-xs text-gray-300">
            <Cpu className="w-3.5 h-3.5 text-[#00d4ff]" />
            <span className="text-gray-400">Model:</span>
            <span className="font-mono text-[#00d4ff] font-semibold">qwen2.5:3b</span>
          </div>

          {/* Backend Status Dot */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#16213e] border border-[#00d4ff]/20 text-xs">
            <span className={`w-2 h-2 rounded-full ${serverOnline ? 'bg-[#00f5d4] shadow-[0_0_10px_#00f5d4]' : 'bg-rose-500'}`} />
            <span className="text-gray-300 hidden sm:inline">
              {checking ? 'Connecting...' : serverOnline ? 'Engine Active' : 'Backend Offline'}
            </span>
          </div>

          {/* New Review Button */}
          {hasResult && (
            <button
              onClick={onReset}
              className="flex items-center space-x-2 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[#00d4ff] hover:bg-[#00c2ea] text-[#1a1a2e] transition-all shadow-lg shadow-[#00d4ff]/30 active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>New Audit</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
