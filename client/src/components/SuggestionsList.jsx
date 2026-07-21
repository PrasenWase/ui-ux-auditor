import { ArrowUpRight } from 'lucide-react';

export default function SuggestionsList({ suggestions = [] }) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <ArrowUpRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Actionable Improvements</span>
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Prioritized checklist to optimize conversions & Accessibility</p>
      </div>

      {suggestions.length === 0 ? (
        <p className="text-xs text-slate-400 dark:text-slate-500 italic">No specific recommendations suggested for this audit.</p>
      ) : (
        <div className="space-y-3">
          {suggestions.map((sug, idx) => (
            <div key={idx} className="flex items-start space-x-3 text-xs bg-slate-50 dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
              <span className="flex items-center justify-center w-5 h-5 rounded bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700 text-[10px] font-bold text-blue-700 dark:text-blue-300 flex-shrink-0">
                {idx + 1}
              </span>
              <span className="text-slate-800 dark:text-slate-200 leading-relaxed font-medium">{sug}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
