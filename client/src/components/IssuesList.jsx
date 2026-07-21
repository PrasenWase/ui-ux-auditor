import { useState } from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

export default function IssuesList({ issues = [] }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredIssues = issues.filter((issue) => {
    if (activeFilter === 'all') return true;
    return issue.severity?.toLowerCase() === activeFilter;
  });

  const getSeverityStyle = (severity) => {
    const lower = severity?.toLowerCase();
    if (lower === 'high') {
      return {
        bg: 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200',
        badge: 'bg-rose-600 text-white font-bold',
        icon: AlertCircle,
        iconColor: 'text-rose-600 dark:text-rose-400'
      };
    }
    if (lower === 'medium') {
      return {
        bg: 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200',
        badge: 'bg-amber-600 text-white font-bold',
        icon: AlertTriangle,
        iconColor: 'text-amber-600 dark:text-amber-400'
      };
    }
    return {
      bg: 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-950 dark:text-blue-200',
      badge: 'bg-blue-600 text-white font-bold',
      icon: Info,
      iconColor: 'text-blue-600 dark:text-blue-400'
    };
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-xl shadow-slate-200/50 dark:shadow-none">
      
      {/* Title & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Detected UI & UX Issues</span>
            <span className="px-2.5 py-0.5 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg">
              {issues.length}
            </span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Strictly mapped to extracted structural DOM landmarks</p>
        </div>

        {/* Severity Tabs */}
        <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {['all', 'high', 'medium', 'low'].map((filter) => {
            const count = filter === 'all' 
              ? issues.length 
              : issues.filter(i => i.severity?.toLowerCase() === filter).length;

            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                  activeFilter === filter
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{filter}</span>
                <span className={`px-1.5 py-0.2 text-[10px] rounded ${
                  activeFilter === filter ? 'bg-slate-800 dark:bg-blue-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Issues Cards List */}
      {filteredIssues.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
          <Info className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">No issues found matching this filter.</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Perfect score in this section!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {filteredIssues.map((issue, index) => {
            const { bg, badge, icon: Icon, iconColor } = getSeverityStyle(issue.severity);

            return (
              <div
                key={issue.id || index}
                className={`p-4 rounded-2xl border transition-all ${bg} flex items-start space-x-4 shadow-2xs`}
              >
                <div className="flex-shrink-0 mt-0.5 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${badge}`}>
                      {issue.severity || 'low'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] text-slate-800 dark:text-slate-200 font-semibold uppercase tracking-wider shadow-2xs">
                      {issue.category || 'General'}
                    </span>
                    {issue.target && (
                      <code className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                        &lt;{issue.target}&gt;
                      </code>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{issue.title}</h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">{issue.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
