import React, { useState } from 'react';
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
        bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
        badge: 'bg-rose-500 text-white',
        icon: AlertCircle
      };
    }
    if (lower === 'medium') {
      return {
        bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
        badge: 'bg-amber-400 text-slate-950 font-extrabold',
        icon: AlertTriangle
      };
    }
    return {
      bg: 'bg-[#00d4ff]/10 border-[#00d4ff]/30 text-[#00d4ff]',
      badge: 'bg-[#00d4ff] text-[#1a1a2e] font-extrabold',
      icon: Info
    };
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border border-[#00d4ff]/20 space-y-4">
      
      {/* Title & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#00d4ff]/15">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <span>Detected UI & UX Issues</span>
            <span className="px-2.5 py-0.5 text-xs font-mono bg-[#16213e] border border-[#00d4ff]/30 text-[#00d4ff] rounded-lg">
              {issues.length}
            </span>
          </h3>
          <p className="text-xs text-gray-400">Strictly mapped to extracted structural DOM landmarks</p>
        </div>

        {/* Severity Tabs */}
        <div className="flex items-center space-x-1.5 bg-[#16213e] p-1 rounded-xl border border-[#00d4ff]/20">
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
                    ? 'bg-[#00d4ff] text-[#1a1a2e] shadow-md shadow-[#00d4ff]/20'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <span>{filter}</span>
                <span className={`px-1.5 py-0.2 text-[10px] rounded ${
                  activeFilter === filter ? 'bg-[#1a1a2e] text-[#00d4ff]' : 'bg-[#1a1a2e] text-gray-400 border border-slate-800'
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
        <div className="text-center py-10 border border-dashed border-[#00d4ff]/20 rounded-2xl">
          <Info className="w-8 h-8 text-[#00f5d4] mx-auto mb-2" />
          <p className="text-sm font-semibold text-gray-300">No issues found matching this filter.</p>
          <p className="text-xs text-gray-500">Perfect score in this section!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
          {filteredIssues.map((issue, index) => {
            const { bg, badge, icon: Icon } = getSeverityStyle(issue.severity);

            return (
              <div
                key={issue.id || index}
                className={`p-4 rounded-2xl border transition-all ${bg} flex items-start space-x-4`}
              >
                <div className="flex-shrink-0 mt-0.5 p-2 rounded-xl bg-[#16213e] border border-[#00d4ff]/20">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${badge}`}>
                      {issue.severity || 'low'}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#16213e] border border-[#00d4ff]/20 text-[10px] text-[#00d4ff] font-semibold uppercase tracking-wider">
                      {issue.category || 'General'}
                    </span>
                    {issue.target && (
                      <code className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#16213e] border border-[#00d4ff]/20 text-gray-300">
                        &lt;{issue.target}&gt;
                      </code>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">{issue.title}</h4>
                    <p className="text-xs text-gray-300 mt-1 leading-relaxed">{issue.description}</p>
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
