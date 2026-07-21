import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function SuggestionsList({ suggestions = [] }) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-[#00d4ff]/20 space-y-4">
      <div>
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <ArrowUpRight className="w-4 h-4 text-[#00d4ff]" />
          <span>Actionable Improvements</span>
        </h3>
        <p className="text-[11px] text-gray-400">Prioritized checklist to optimize conversions & Accessibility</p>
      </div>

      {suggestions.length === 0 ? (
        <p className="text-xs text-gray-500 italic">No specific recommendations suggested for this audit.</p>
      ) : (
        <div className="space-y-3">
          {suggestions.map((sug, idx) => (
            <div key={idx} className="flex items-start space-x-3 text-xs bg-[#16213e]/70 p-3 rounded-xl border border-[#00d4ff]/15">
              <span className="flex items-center justify-center w-5 h-5 rounded bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[10px] font-bold text-[#00d4ff] flex-shrink-0">
                {idx + 1}
              </span>
              <span className="text-gray-200 leading-relaxed">{sug}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
