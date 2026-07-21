import React, { useState } from 'react';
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
    <div className="glass-panel p-6 rounded-3xl border border-[#00d4ff]/20 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-white">Deep DOM Inspector</h3>
        <p className="text-xs text-gray-400">Inspect extracted source node tree elements for accessibility & structure audits</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#00d4ff]/15 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                activeTab === tab.id
                  ? 'bg-[#00d4ff]/15 border-[#00d4ff]/50 text-[#00d4ff] shadow-sm shadow-[#00d4ff]/10'
                  : 'bg-transparent border-transparent text-gray-400 hover:text-gray-200 hover:bg-[#16213e]/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Contents */}
      <div className="bg-[#16213e]/60 rounded-2xl border border-[#00d4ff]/15 p-5 min-h-[250px]">
        
        {/* Tab 1: Headings */}
        {activeTab === 'headings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#00d4ff]/10">
              <span className="text-xs font-bold text-gray-300">Heading Tree Hierarchy</span>
              <span className="text-[11px] text-gray-400">Total: {domData.headings?.total || 0} headings</span>
            </div>

            {/* Validation Warnings */}
            <div className="space-y-2">
              {domData.headings?.h1Count === 0 ? (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span>No &lt;h1&gt; tags found. Every landing page needs a single primary &lt;h1&gt; heading.</span>
                </div>
              ) : domData.headings?.h1Count > 1 ? (
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Multiple &lt;h1&gt; tags ({domData.headings.h1Count}) found. Consider keeping only one.</span>
                </div>
              ) : (
                <div className="p-3 rounded-lg bg-[#00f5d4]/10 border border-[#00f5d4]/20 text-xs text-[#00f5d4] flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00f5d4] flex-shrink-0" />
                  <span>Single Focused &lt;h1&gt; Heading configured correctly.</span>
                </div>
              )}
            </div>

            {/* H1 list */}
            {domData.headings?.h1List?.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Primary Title (H1)</div>
                {domData.headings.h1List.map((h1, i) => (
                  <div key={i} className="text-sm font-extrabold text-white pl-3 border-l-2 border-[#00d4ff]">
                    "{h1}"
                  </div>
                ))}
              </div>
            )}

            {/* H2 list */}
            {domData.headings?.h2Sample?.length > 0 ? (
              <div className="space-y-2 mt-4">
                <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Sub-Headings (H2 Sample)</div>
                <div className="space-y-1.5 pl-3 border-l border-[#00d4ff]/20">
                  {domData.headings.h2Sample.map((h2, i) => (
                    <div key={i} className="text-xs text-gray-300 font-medium">
                      • {h2}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-500 italic">No H2 subheadings detected.</div>
            )}
          </div>
        )}

        {/* Tab 2: Buttons & Inputs */}
        {activeTab === 'buttons' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Buttons Panel */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-gray-300 pb-2 border-b border-[#00d4ff]/10 flex justify-between">
                  <span>Button Elements ({domData.buttons?.total || 0})</span>
                  {domData.buttons?.withoutText > 0 && (
                    <span className="text-[10px] text-amber-400">{domData.buttons.withoutText} unlabeled</span>
                  )}
                </div>

                {domData.buttons?.sampleTexts?.length > 0 ? (
                  <div className="space-y-1.5">
                    {domData.buttons.sampleTexts.map((text, i) => (
                      <div key={i} className="px-3 py-1.5 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-lg text-xs font-mono text-gray-300 truncate">
                        "{text}"
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 italic">No buttons detected on this page.</div>
                )}
              </div>

              {/* Inputs Panel */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-gray-300 pb-2 border-b border-[#00d4ff]/10 flex justify-between">
                  <span>Form Input Elements ({domData.inputs?.total || 0})</span>
                  {domData.inputs?.missingLabel > 0 && (
                    <span className="text-[10px] text-rose-400">{domData.inputs.missingLabel} missing label</span>
                  )}
                </div>

                {domData.inputs?.total > 0 ? (
                  <div className="space-y-2">
                    {/* Types breakdown */}
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(domData.inputs?.byType || {}).map(([type, count]) => (
                        <span key={type} className="px-2 py-0.5 rounded bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[10px] font-mono text-[#00d4ff]">
                          {type}: {count}
                        </span>
                      ))}
                    </div>

                    {/* Accessibility alerts */}
                    {domData.inputs.missingLabel > 0 && (
                      <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 flex items-center space-x-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                        <span>{domData.inputs.missingLabel} inputs missing connected &lt;label&gt; tags</span>
                      </div>
                    )}
                    {domData.inputs.missingPlaceholder > 0 && (
                      <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 flex items-center space-x-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span>{domData.inputs.missingPlaceholder} text fields lack placeholders</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 italic">No input forms detected on this page.</div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: Links Audit */}
        {activeTab === 'links' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#00d4ff]/10">
              <span className="text-xs font-bold text-gray-300">Link Targets (Anchor elements)</span>
              <span className="text-[11px] text-gray-400">Total: {domData.links?.total || 0} links</span>
            </div>

            {domData.links?.empty > 0 && (
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Found {domData.links.empty} empty links containing no visible text or SVG/Image node.</span>
              </div>
            )}

            {domData.links?.samples?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {domData.links.samples.map((link, idx) => (
                  <div key={idx} className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1 overflow-hidden">
                    <div className="text-xs font-bold text-white truncate">"{link.text}"</div>
                    <div className="text-[10px] font-mono text-[#00d4ff] truncate hover:underline cursor-pointer">
                      {link.href}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-gray-500 italic">No hyperlinks detected.</div>
            )}
          </div>
        )}

        {/* Tab 4: Image Alts */}
        {activeTab === 'images' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#00d4ff]/10">
              <span className="text-xs font-bold text-gray-300">Image Descriptive Tag Checker</span>
              <span className="text-[11px] text-gray-400">Total: {domData.images?.total || 0} images</span>
            </div>

            {domData.images?.missingAlt > 0 ? (
              <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center space-x-2">
                <AlertCircle className="w-4.5 h-4.5 text-rose-400 flex-shrink-0" />
                <span>Accessibility warning: {domData.images.missingAlt} of {domData.images.total} images are missing alternative descriptive alt tags!</span>
              </div>
            ) : domData.images?.total > 0 ? (
              <div className="p-2.5 rounded bg-[#00f5d4]/10 border border-[#00f5d4]/20 text-xs text-[#00f5d4] flex items-center space-x-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#00f5d4] flex-shrink-0" />
                <span>Excellent! All images include defined alternate content attributes.</span>
              </div>
            ) : null}

            {domData.images?.samples?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {domData.images.samples.map((img, idx) => (
                  <div key={idx} className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1.5 flex flex-col justify-between">
                    <div className="text-xs font-semibold text-gray-200 truncate">
                      Alt: <span className={img.hasAlt ? 'text-[#00d4ff]' : 'text-rose-400 font-mono'}>{img.alt}</span>
                    </div>
                    <div className="text-[9px] font-mono text-gray-400 truncate">{img.src}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-gray-500 italic">No image assets located on this screen.</div>
            )}
          </div>
        )}

        {/* Tab 5: SEO Meta Tags */}
        {activeTab === 'meta' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#00d4ff]/10">
              <span className="text-xs font-bold text-gray-300">Indexed Head Meta Tags</span>
              <span className="text-[11px] text-gray-400">Total: {domData.meta?.totalMetaTags || 0} meta items</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1">
                <div className="text-[10px] font-bold text-[#00d4ff] uppercase tracking-wider">Document Title</div>
                <div className="text-xs font-semibold text-white">{domData.pageTitle || 'Not defined'}</div>
              </div>

              <div className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1">
                <div className="text-[10px] font-bold text-[#00d4ff] uppercase tracking-wider">Meta Description</div>
                <div className="text-xs font-semibold text-white leading-relaxed">
                  {domData.meta?.description || (
                    <span className="text-rose-400 italic">Missing meta description (lowered SEO organic reach)</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1">
                  <div className="text-[10px] font-bold text-[#00d4ff] uppercase tracking-wider">Viewport Scale</div>
                  <div className="text-xs font-mono text-gray-300">{domData.meta?.viewport || 'Missing viewport config'}</div>
                </div>

                <div className="p-3 bg-[#1a1a2e] border border-[#00d4ff]/20 rounded-xl space-y-1">
                  <div className="text-[10px] font-bold text-[#00d4ff] uppercase tracking-wider">Document Language</div>
                  <div className="text-xs font-mono text-gray-300">{domData.language}</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
