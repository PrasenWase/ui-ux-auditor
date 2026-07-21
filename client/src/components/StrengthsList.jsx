import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function StrengthsList({ strengths = [] }) {
  return (
    <div className="glass-panel p-6 rounded-3xl border border-[#00d4ff]/20 space-y-4">
      <div>
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#00f5d4]" />
          <span>UI/UX Strengths</span>
        </h3>
        <p className="text-[11px] text-gray-400">Best practices successfully detected on the target page</p>
      </div>

      {strengths.length === 0 ? (
        <p className="text-xs text-gray-500 italic">No key strengths reported for this page layout.</p>
      ) : (
        <div className="space-y-2.5">
          {strengths.map((str, idx) => (
            <div key={idx} className="flex items-start space-x-3 text-xs text-gray-200">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#00f5d4] flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{str}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
