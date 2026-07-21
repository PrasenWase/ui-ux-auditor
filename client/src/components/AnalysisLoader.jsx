import { useEffect, useState } from 'react';
import { Camera, Code2, Cpu, CheckCircle2, Loader2, Sparkles, Globe } from 'lucide-react';

const STAGES = [
  { id: 1, text: 'Validating Target URL & DNS Record', icon: Globe },
  { id: 2, text: 'Launching Playwright Browser Engine', icon: Loader2 },
  { id: 3, text: 'Capturing Full-Page High-Res Screenshot', icon: Camera },
  { id: 4, text: 'Extracting Real DOM (Headings, Buttons, Meta)', icon: Code2 },
  { id: 5, text: 'Google Gemini AI Engine Analyzing UI & UX', icon: Cpu },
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
      <div className="glass-panel p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center shadow-xl shadow-slate-200/50 dark:shadow-none space-y-8">
        
        {/* Pulsing Animated Scanner Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-slate-900 via-blue-600 to-slate-700 p-[2px] animate-scanner">
            <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-inner">
              <Sparkles className="w-9 h-9 text-blue-600 dark:text-blue-400 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Analyzing Website Analytics</h2>
          <p className="text-sm font-mono text-slate-700 dark:text-slate-200 truncate max-w-md mx-auto px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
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
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-950 dark:text-blue-200 shadow-xs'
                    : isDone
                    ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    : 'bg-slate-50/50 dark:bg-slate-800/20 border-transparent text-slate-400 dark:text-slate-600'
                }`}
              >
                <div className="flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5 text-slate-400 dark:text-slate-600" />
                  )}
                </div>

                <span className={`text-xs sm:text-sm font-medium ${isCurrent ? 'font-semibold text-blue-700 dark:text-blue-300' : ''}`}>
                  {stage.text}
                </span>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 font-medium">
          Processing DOM tree & screenshot with Google Gemini AI model...
        </p>

      </div>
    </div>
  );
}
