import { useState } from 'react';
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
    } catch {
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
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950/80 border border-blue-300 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-bold tracking-wide shadow-2xs">
          <Zap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>DevTools & Analytics AI Audit Engine</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          AI Website UI & UX <br className="hidden sm:block" />
          <span className="text-gradient">Analytics Reviewer</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 max-w-2xl mx-auto font-medium">
          Enter any website URL to extract 100% real DOM element counts, capture Playwright screenshots, and generate deep UX/Accessibility audits with <span className="text-blue-600 dark:text-blue-400 font-bold">Google Gemini AI</span>.
        </p>
      </div>

      {/* Main Input Form */}
      <div className="glass-panel p-3 sm:p-4 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800 relative">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
          
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Globe className="h-5 w-5 text-slate-400 dark:text-slate-500" />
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
              className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-600/20 text-sm transition-all font-mono shadow-2xs font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center space-x-2 transition-all shadow-md ${
              isLoading
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-300 dark:border-slate-700'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 active:scale-[0.98]'
            }`}
          >
            <span>{isLoading ? 'Analyzing...' : 'Run Analytics'}</span>
            {!isLoading && <ArrowRight className="w-4 h-4 ml-1 stroke-[2.5]" />}
          </button>
        </form>

        {/* Validation or API Error Alerts */}
        {(validationError || errorMessage) && (
          <div className="mt-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center space-x-3 text-xs text-rose-700 dark:text-rose-300 animate-fade-in font-medium">
            <AlertTriangle className="w-4 h-4 text-rose-500 dark:text-rose-400 flex-shrink-0" />
            <span>{validationError || errorMessage}</span>
          </div>
        )}
      </div>

      {/* Quick Test Demo Presets */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-slate-600 dark:text-slate-400 font-bold mr-1">Quick Presets:</span>
        {PRESET_URLS.map((preset) => (
          <button
            key={preset.url}
            onClick={() => handlePresetClick(preset.url)}
            disabled={isLoading}
            className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-all flex items-center space-x-1.5 font-mono font-medium shadow-2xs"
          >
            <Play className="w-3 h-3 text-blue-600 dark:text-blue-400 fill-blue-600 dark:fill-blue-400" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-slate-300 dark:border-slate-800 text-center text-xs text-slate-700 dark:text-slate-300 font-medium">
        <div className="flex items-center justify-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Playwright Full-Page Screenshots</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>100% Verified DOM Metrics</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Structured Zero-Hallucination AI</span>
        </div>
      </div>
    </div>
  );
}
