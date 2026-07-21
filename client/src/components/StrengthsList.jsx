import { CheckCircle2, Sparkles } from 'lucide-react';

export default function StrengthsList({ strengths = [] }) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>UI/UX Strengths</span>
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Best practices successfully detected on the target page</p>
      </div>

      {strengths.length === 0 ? (
        <p className="text-xs text-slate-400 dark:text-slate-500 italic">No key strengths reported for this page layout.</p>
      ) : (
        <div className="space-y-2.5">
          {strengths.map((str, idx) => (
            <div key={idx} className="flex items-start space-x-3 text-xs text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{str}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
