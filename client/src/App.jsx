import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UrlForm from './components/UrlForm';
import AnalysisLoader from './components/AnalysisLoader';
import ScoreCard from './components/ScoreCard';
import DomStatsGrid from './components/DomStatsGrid';
import ScreenshotPreview from './components/ScreenshotPreview';
import IssuesList from './components/IssuesList';
import StrengthsList from './components/StrengthsList';
import SuggestionsList from './components/SuggestionsList';
import DomInspector from './components/DomInspector';
import PromptGenerator from './components/PromptGenerator';
import { RefreshCw } from 'lucide-react';
import { apiUrl, ANALYSIS_TIMEOUT_MS } from './config/api';

function App() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState(null);

  // Theme State: 'light' or 'dark' (defaults to midnight-sky 'dark')
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleRunAudit = async (targetUrl) => {
    setIsLoading(true);
    setErrorMessage('');
    setUrl(targetUrl);
    setResult(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), ANALYSIS_TIMEOUT_MS);

    try {
      const response = await fetch(apiUrl('/api/analyze'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: targetUrl }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Unable to scan this website. Make sure the site is public and online.');
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      if (err.name === 'AbortError') {
        setErrorMessage('Website analysis timed out after 3 minutes. Please try again.');
      } else {
        setErrorMessage(err.message);
      }
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setIsLoading(false);
    setErrorMessage('');
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans select-none pb-12 selection:bg-slate-900 selection:text-white dark:selection:bg-blue-600 transition-colors duration-300">
      {/* Navigation */}
      <Navbar onReset={handleReset} hasResult={!!result} theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!isLoading && !result && (
          <UrlForm onSubmit={handleRunAudit} isLoading={isLoading} errorMessage={errorMessage} />
        )}

        {isLoading && (
          <AnalysisLoader url={url} />
        )}

        {/* Dashboard Content Grid */}
        
        {result && (
          <div className="space-y-6 py-8 animate-fade-in">
            
            {/* Header Status Bar */}
            <div className="glass-panel px-6 py-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-mono">Website Audit Complete</span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-lg">{result.url}</h2>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-500 dark:text-slate-400">Audited:</span>
                <span className="font-mono text-slate-700 dark:text-slate-200 font-semibold">
                  {new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <button
                  onClick={handleReset}
                  className="ml-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center space-x-1 font-medium"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Audit Another</span>
                </button>
              </div>
            </div>

            {/* Scorecard Hero Panel */}
            <ScoreCard review={result.review} />

            {/* Side-by-Side: Screenshot View & Real DOM Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Playwright Capture */}
              <div className="lg:col-span-5 h-full">
                <ScreenshotPreview 
                  screenshotUrl={result.screenshotUrl} 
                  title={result.domData?.pageTitle} 
                />
              </div>

              {/* Right Column: DOM Counters */}
              <div className="lg:col-span-7 space-y-6">
                <DomStatsGrid domData={result.domData} />
                
                {/* Strengths & Improvements quick overview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <StrengthsList strengths={result.review?.strengths} />
                  <SuggestionsList suggestions={result.review?.suggestions} />
                </div>
              </div>
            </div>

            {/* Issues audit cards list */}
            <IssuesList issues={result.review?.issues} />

            {/* AI Prompt Generator */}
            <PromptGenerator result={result} />

            {/* Deep DOM Inspector Tabs */}
            <DomInspector domData={result.domData} />

          </div>
        )}

      </main>
    </div>
  );
}

export default App;
