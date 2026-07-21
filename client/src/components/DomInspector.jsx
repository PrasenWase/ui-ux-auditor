import { useState } from 'react';
import { Heading, MousePointer, Image, Link, FileJson, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function DomInspector({ domData }) {
  const [activeTab, setActiveTab] = useState('headings');

  if (!domData) return null;

  const tabs = [
    { id: 'headings', label: 'Headings Structure', icon: Heading },
    { id: 'buttons', label: 'Buttons & Inputs', icon: MousePointer },
    { id: 'links', label: 'Link Audit', icon: Link },
    { id: 'images', label: 'Image Alts', icon: Image },
    { id: 'meta', label: 'SEO Meta Tags', icon: FileJson }
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Deep DOM Inspector</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Inspect extracted source node tree elements for accessibility & structure audits</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                activeTab === tab.id
                  ? 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-600 text-white shadow-xs'
                  : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Contents */}
      <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 min-h-[250px]">
        
        {/* Tab 1: Headings */}
        {activeTab === 'headings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Heading Tree Hierarchy</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total: {domData.headings?.total || 0} headings</span>
            </div>

            {/* Validation Warnings */}
            <div className="space-y-2">
              {domData.headings?.h1Count === 0 ? (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-300 flex items-center space-x-2 font-medium">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                  <span>No &lt;h1&gt; tags found. Every landing page needs a single primary &lt;h1&gt; heading.</span>
                </div>
              ) : domData.headings?.h1Count > 1 ? (
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300 flex items-center space-x-2 font-medium">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                  <span>Multiple &lt;h1&gt; tags ({domData.headings.h1Count}) found. Consider keeping only one.</span>
                </div>
              ) : (
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300 flex items-center space-x-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Single Focused &lt;h1&gt; Heading configured correctly.</span>
                </div>
              )}
            </div>

            {/* H1 list */}
            {domData.headings?.h1List?.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Primary Title (H1)</div>
                {domData.headings.h1List.map((h1, i) => (
                  <div key={i} className="text-sm font-extrabold text-slate-900 dark:text-white pl-3 border-l-2 border-blue-600 dark:border-blue-400">
                    "{h1}"
                  </div>
                ))}
              </div>
            )}

            {/* H2 list */}
            {domData.headings?.h2Sample?.length > 0 ? (
              <div className="space-y-2 mt-4">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Sub-Headings (H2 Sample)</div>
                <div className="space-y-1.5 pl-3 border-l border-slate-300 dark:border-slate-700">
                  {domData.headings.h2Sample.map((h2, i) => (
                    <div key={i} className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                      • {h2}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-400 dark:text-slate-500 italic">No H2 subheadings detected.</div>
            )}
          </div>
        )}

        {/* Tab 2: Buttons & Inputs */}
        {activeTab === 'buttons' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Buttons Panel */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-200 dark:border-slate-800 flex justify-between">
                  <span>Button Elements ({domData.buttons?.total || 0})</span>
                  {domData.buttons?.withoutText > 0 && (
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">{domData.buttons.withoutText} unlabeled</span>
                  )}
                </div>

                {domData.buttons?.sampleTexts?.length > 0 ? (
                  <div className="space-y-1.5">
                    {domData.buttons.sampleTexts.map((text, i) => (
                      <div key={i} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-800 dark:text-slate-200 truncate shadow-2xs">
                        "{text}"
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 dark:text-slate-500 italic">No buttons detected on this page.</div>
                )}
              </div>

              {/* Inputs Panel */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-200 dark:border-slate-800 flex justify-between">
                  <span>Form Input Elements ({domData.inputs?.total || 0})</span>
                  {domData.inputs?.missingLabel > 0 && (
                    <span className="text-[10px] text-rose-600 dark:text-rose-400 font-bold">{domData.inputs.missingLabel} missing label</span>
                  )}
                </div>

                {domData.inputs?.total > 0 ? (
                  <div className="space-y-2">
                    {/* Types breakdown */}
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(domData.inputs?.byType || {}).map(([type, count]) => (
                        <span key={type} className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono text-slate-700 dark:text-slate-300 font-medium shadow-2xs">
                          {type}: {count}
                        </span>
                      ))}
                    </div>

                    {/* Accessibility alerts */}
                    {domData.inputs.missingLabel > 0 && (
                      <div className="p-2.5 rounded bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] text-rose-800 dark:text-rose-300 flex items-center space-x-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                        <span>{domData.inputs.missingLabel} inputs missing connected &lt;label&gt; tags</span>
                      </div>
                    )}
                    {domData.inputs.missingPlaceholder > 0 && (
                      <div className="p-2.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-300 flex items-center space-x-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                        <span>{domData.inputs.missingPlaceholder} text fields lack placeholders</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 dark:text-slate-500 italic">No input forms detected on this page.</div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: Links Audit */}
        {activeTab === 'links' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Link Targets (Anchor elements)</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total: {domData.links?.total || 0} links</span>
            </div>

            {domData.links?.empty > 0 && (
              <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300 flex items-center space-x-2 font-medium">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                <span>Found {domData.links.empty} empty links containing no visible text or SVG/Image node.</span>
              </div>
            )}

            {domData.links?.samples?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {domData.links.samples.map((link, idx) => (
                  <div key={idx} className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1 overflow-hidden shadow-2xs">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">"{link.text}"</div>
                    <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400 truncate hover:underline cursor-pointer">
                      {link.href}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 dark:text-slate-500 italic">No hyperlinks detected.</div>
            )}
          </div>
        )}

        {/* Tab 4: Image Alts */}
        {activeTab === 'images' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Image Descriptive Tag Checker</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total: {domData.images?.total || 0} images</span>
            </div>

            {domData.images?.missingAlt > 0 ? (
              <div className="p-2.5 rounded bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-300 flex items-center space-x-2 font-medium">
                <AlertCircle className="w-4.5 h-4.5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                <span>Accessibility warning: {domData.images.missingAlt} of {domData.images.total} images are missing alternative descriptive alt tags!</span>
              </div>
            ) : domData.images?.total > 0 ? (
              <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300 flex items-center space-x-2 font-medium">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Excellent! All images include defined alternate content attributes.</span>
              </div>
            ) : null}

            {domData.images?.samples?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {domData.images.samples.map((img, idx) => (
                  <div key={idx} className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1.5 flex flex-col justify-between shadow-2xs">
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                      Alt: <span className={img.hasAlt ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-rose-600 dark:text-rose-400 font-mono'}>{img.alt}</span>
                    </div>
                    <div className="text-[9px] font-mono text-slate-400 dark:text-slate-500 truncate">{img.src}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400 dark:text-slate-500 italic">No image assets located on this screen.</div>
            )}
          </div>
        )}

        {/* Tab 5: SEO Meta Tags */}
        {activeTab === 'meta' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Indexed Head Meta Tags</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total: {domData.meta?.totalMetaTags || 0} meta items</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1 shadow-2xs">
                <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Document Title</div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">{domData.pageTitle || 'Not defined'}</div>
              </div>

              <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1 shadow-2xs">
                <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Meta Description</div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                  {domData.meta?.description || (
                    <span className="text-rose-600 dark:text-rose-400 italic">Missing meta description (lowered SEO organic reach)</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1 shadow-2xs">
                  <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Viewport Scale</div>
                  <div className="text-xs font-mono text-slate-700 dark:text-slate-300">{domData.meta?.viewport || 'Missing viewport config'}</div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1 shadow-2xs">
                  <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Document Language</div>
                  <div className="text-xs font-mono text-slate-700 dark:text-slate-300">{domData.language}</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
