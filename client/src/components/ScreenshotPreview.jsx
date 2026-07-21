import { useState } from 'react';
import { Maximize2, X, Download, ZoomIn, ZoomOut } from 'lucide-react';

export default function ScreenshotPreview({ screenshotUrl, title }) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  if (!screenshotUrl) return null;

  return (
    <div className="glass-panel p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col h-full shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Full-Page Capture</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">Playwright dynamic render snapshot</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsOpen(true)}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all"
            title="Expand Preview"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Embedded Screenshot view */}
      <div 
        onClick={() => setIsOpen(true)}
        className="flex-1 min-h-[300px] max-h-[500px] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 cursor-pointer relative group"
      >
        <img
          src={screenshotUrl}
          alt={`Screenshot of ${title}`}
          className="w-full h-auto object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
        />
        <div className="absolute inset-0 bg-slate-900/0 dark:bg-slate-950/0 group-hover:bg-slate-900/20 dark:group-hover:bg-slate-950/40 transition-all flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-1.5 transition-all transform translate-y-2 group-hover:translate-y-0">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to Expand</span>
          </span>
        </div>
      </div>

      {/* Modal Zoom Viewer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
          
          <div className="relative glass-panel rounded-3xl border border-slate-200 dark:border-slate-800 max-w-5xl w-full h-[85vh] flex flex-col overflow-hidden z-10 shadow-2xl">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-lg truncate max-w-md">{title || 'Website Capture'}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">Use controls to zoom & scroll screenshot</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setZoom(prev => Math.max(0.5, prev - 0.25))}
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom(1)}
                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                  title="Reset Zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  onClick={() => setZoom(prev => Math.min(2.5, prev + 0.25))}
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <a
                  href={screenshotUrl}
                  download="website_screenshot.png"
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                  title="Download Image"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body Scroll Container */}
            <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-950 p-6 flex justify-center items-start">
              <div 
                className="transition-transform duration-200 origin-top shadow-xl rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                style={{ transform: `scale(${zoom})`, width: '100%', maxWidth: '1280px' }}
              >
                <img
                  src={screenshotUrl}
                  alt={`Full screenshot zoom`}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
