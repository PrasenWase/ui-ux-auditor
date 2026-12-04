import { useEffect, useState } from 'react';
import { Sparkles, Cpu, RefreshCw, Sun, Moon } from 'lucide-react';
import { apiUrl } from '../config/api';

export default function Navbar({ onReset, hasResult, theme, onToggleTheme }) {
  const [serverOnline, setServerOnline] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch(apiUrl('/api/health'));
        if (res.ok) {
          setServerOnline(true);
        } else {
          setServerOnline(false);
        }
      } catch {
        setServerOnline(false);
      } finally {
        setChecking(false);
      }
    }
    checkHealth();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#060c1d]/70 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/70 px-4 lg:px-8 py-3.5 shadow-sm dark:shadow-[0_4px_24px_-8px_rgba(2,6,23,0.7)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onReset}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-blue-600 to-sky-400 p-[1px] shadow-md shadow-slate-900/10 dark:shadow-sky-500/15">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                UI<span className="text-blue-600 dark:text-sky-400">Reviewer</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 rounded-full shadow-2xs">
                DevTools Analytics
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">Playwright Real DOM + Gemini AI Audit</p>
          </div>
        </div>

        {/* Right Badges & Controls */}
        <div className="flex items-center space-x-2.5 sm:space-x-3.5">
          
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-2xs flex items-center justify-center cursor-pointer active:scale-95"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Gemini Model Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="text-slate-500 dark:text-slate-400">Model:</span>
            <span className="font-mono text-slate-900 dark:text-white font-semibold">Gemini 2.0 Flash</span>
          </div>

          {/* Backend Status Dot */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs">
            <span className={`w-2 h-2 rounded-full ${serverOnline ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-rose-500'}`} />
            <span className="text-slate-700 dark:text-slate-300 font-medium hidden sm:inline">
              {checking ? 'Connecting...' : serverOnline ? 'Engine Active' : 'Backend Offline'}
            </span>
          </div>

          {/* New Review Button */}
          {hasResult && (
            <button
              onClick={onReset}
              className="flex items-center space-x-2 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white transition-all shadow-md active:scale-95"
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
