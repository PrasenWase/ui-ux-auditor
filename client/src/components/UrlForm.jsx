import React, { useState } from 'react';
import { Globe, ArrowRight, ShieldCheck, Zap, AlertTriangle, Play } from 'lucide-react';

const PRESET_URLS = [
  { label: 'Hacker News', url: 'https://news.ycombinator.com' },
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'Example.com', url: 'https://example.com' },
  { label: 'Wikipedia', url: 'https://wikipedia.org' }
];

export default function UrlForm({ onSubmit, isLoading, errorMessage }) {
  const [urlInput, setUrlInput] = useState('');
  const [validationError, setValidationError] = useState('');

  const validate = (val) => {
    if (!val.trim()) {
      setValidationError('Website URL cannot be empty.');
      return false;
    }
    let formatted = val.trim();
    if (!/^https?:\/\//i.test(formatted)) {
      formatted = 'https://' + formatted;
    }
    try {
      new URL(formatted);
      setValidationError('');
      return formatted;
    } catch (err) {
      setValidationError('Please enter a valid URL (e.g. https://example.com)');
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validUrl = validate(urlInput);
    if (validUrl) {
      onSubmit(validUrl);
    }
  };

  const handlePresetClick = (presetUrl) => {
    setUrlInput(presetUrl);
    setValidationError('');
    onSubmit(presetUrl);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      {/* Hero Header */}
      <div className="text-center space-y-4 mb-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs font-semibold tracking-wide shadow-sm shadow-[#00d4ff]/10">
          <Zap className="w-3.5 h-3.5 text-[#00d4ff]" />
          <span>DevTools & Analytics AI Audit Engine</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          AI Website UI & UX <br className="hidden sm:block" />
          <span className="text-gradient">Analytics Reviewer</span>
        </h1>

        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
          Enter any website URL to extract 100% real DOM element counts, capture Playwright screenshots, and generate deep UX/Accessibility audits with <span className="text-[#00d4ff] font-semibold">Ollama qwen2.5:3b</span>.
        </p>
      </div>

      {/* Main Input Form */}
      <div className="glass-panel p-3 sm:p-4 rounded-2xl shadow-2xl border border-[#00d4ff]/25 relative">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
          
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Globe className="h-5 w-5 text-[#00d4ff]" />
            </div>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Enter website URL (e.g. stripe.com or https://news.ycombinator.com)"
              disabled={isLoading}
              className="w-full pl-11 pr-4 py-3.5 bg-[#16213e] text-white placeholder-gray-400 rounded-xl border border-[#00d4ff]/20 focus:outline-none focus:border-[#00d4ff] focus:ring-2 focus:ring-[#00d4ff]/30 text-sm transition-all font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center space-x-2 transition-all shadow-lg ${
              isLoading
                ? 'bg-[#16213e] text-gray-500 cursor-not-allowed border border-gray-800'
                : 'bg-[#00d4ff] hover:bg-[#00c2ea] text-[#1a1a2e] shadow-[#00d4ff]/30 hover:shadow-[#00d4ff]/50 active:scale-[0.98]'
            }`}
          >
            <span>{isLoading ? 'Analyzing...' : 'Run Analytics'}</span>
            {!isLoading && <ArrowRight className="w-4 h-4 ml-1 stroke-[2.5]" />}
          </button>
        </form>

        {/* Validation or API Error Alerts */}
        {(validationError || errorMessage) && (
          <div className="mt-3 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-3 text-xs text-rose-300 animate-fade-in">
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{validationError || errorMessage}</span>
          </div>
        )}
      </div>

      {/* Quick Test Demo Presets */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-gray-400 font-medium mr-1">Quick Presets:</span>
        {PRESET_URLS.map((preset) => (
          <button
            key={preset.url}
            onClick={() => handlePresetClick(preset.url)}
            disabled={isLoading}
            className="px-3.5 py-1.5 rounded-lg bg-[#16213e] hover:bg-[#0f3460] border border-[#00d4ff]/20 hover:border-[#00d4ff]/50 text-gray-300 hover:text-[#00d4ff] transition-all flex items-center space-x-1.5 font-mono"
          >
            <Play className="w-3 h-3 text-[#00d4ff] fill-[#00d4ff]" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#00d4ff]/15 text-center text-xs text-gray-400">
        <div className="flex items-center justify-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-[#00d4ff]" />
          <span>Playwright Full-Page Screenshots</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <Zap className="w-4 h-4 text-[#00f5d4]" />
          <span>100% Verified DOM Metrics</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <Globe className="w-4 h-4 text-[#3a86ff]" />
          <span>Structured Zero-Hallucination AI</span>
        </div>
      </div>
    </div>
  );
}
