import React, { useEffect, useState } from 'react';
import { Camera, Code2, Cpu, CheckCircle2, Loader2, Sparkles, Globe } from 'lucide-react';

const STAGES = [
  { id: 1, text: 'Validating Target URL & DNS Record', icon: Globe },
  { id: 2, text: 'Launching Playwright Browser Engine', icon: Loader2 },
  { id: 3, text: 'Capturing Full-Page High-Res Screenshot', icon: Camera },
  { id: 4, text: 'Extracting Real DOM (Headings, Buttons, Meta)', icon: Code2 },
  { id: 5, text: 'Ollama LLM Model (qwen2.5:3b) Analyzing UI & UX', icon: Cpu },
  { id: 6, text: 'Generating Categorized SaaS Score Card', icon: Sparkles }
];

export default function AnalysisLoader({ url }) {
  const [currentStage, setCurrentStage] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev < STAGES.length ? prev + 1 : prev));
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto py-16 px-4">
      <div className="glass-panel p-8 rounded-3xl border border-[#00d4ff]/30 text-center shadow-2xl space-y-8">
        
        {/* Pulsing Animated Scanner Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#00d4ff] via-[#3a86ff] to-[#00f5d4] p-[2px] animate-scanner">
            <div className="w-full h-full bg-[#1a1a2e] rounded-full flex items-center justify-center">
              <Sparkles className="w-9 h-9 text-[#00d4ff] animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Analyzing Website Analytics</h2>
          <p className="text-sm font-mono text-[#00d4ff] truncate max-w-md mx-auto px-3 py-1 rounded-md bg-[#16213e] border border-[#00d4ff]/25">
            {url}
          </p>
        </div>

        {/* Stage Timeline Checklist */}
        <div className="space-y-3 text-left max-w-md mx-auto pt-2">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            const isDone = currentStage > stage.id;
            const isCurrent = currentStage === stage.id;

            return (
              <div
                key={stage.id}
                className={`flex items-center space-x-3 p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-[#00d4ff]/10 border-[#00d4ff]/50 text-white shadow-md'
                    : isDone
                    ? 'bg-[#16213e]/60 border-[#00d4ff]/15 text-gray-400'
                    : 'bg-[#16213e]/20 border-transparent text-gray-600'
                }`}
              >
                <div className="flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-[#00f5d4]" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-[#00d4ff] animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5 text-gray-600" />
                  )}
                </div>

                <span className={`text-xs sm:text-sm font-medium ${isCurrent ? 'font-semibold text-[#00d4ff]' : ''}`}>
                  {stage.text}
                </span>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-400 pt-2">
          Processing DOM tree & screenshot with Ollama qwen2.5 model...
        </p>

      </div>
    </div>
  );
}
