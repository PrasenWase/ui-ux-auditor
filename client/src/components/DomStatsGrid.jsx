import React from 'react';
import { MousePointerClick, Link, FormInput, FileText, Image, Heading, Navigation, Layout } from 'lucide-react';

export default function DomStatsGrid({ domData }) {
  if (!domData) return null;

  const stats = [
    {
      title: 'Buttons',
      count: domData.buttons?.total || 0,
      subtext: `${domData.buttons?.withoutText || 0} missing ARIA/text`,
      icon: MousePointerClick,
      color: 'text-[#00d4ff]',
      bgColor: 'bg-[#00d4ff]/10',
      warning: domData.buttons?.withoutText > 0
    },
    {
      title: 'Links',
      count: domData.links?.total || 0,
      subtext: `${domData.links?.internal || 0} internal, ${domData.links?.external || 0} ext`,
      icon: Link,
      color: 'text-[#00f5d4]',
      bgColor: 'bg-[#00f5d4]/10',
      warning: domData.links?.empty > 0
    },
    {
      title: 'Forms',
      count: domData.forms?.total || 0,
      subtext: `${domData.inputs?.total || 0} input fields`,
      icon: FormInput,
      color: 'text-[#3a86ff]',
      bgColor: 'bg-[#3a86ff]/10',
      warning: false
    },
    {
      title: 'Inputs',
      count: domData.inputs?.total || 0,
      subtext: `${domData.inputs?.missingLabel || 0} missing labels`,
      icon: FileText,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      warning: domData.inputs?.missingLabel > 0
    },
    {
      title: 'Images',
      count: domData.images?.total || 0,
      subtext: `${domData.images?.missingAlt || 0} missing alt text`,
      icon: Image,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      warning: domData.images?.missingAlt > 0
    },
    {
      title: 'Headings',
      count: domData.headings?.total || 0,
      subtext: `${domData.headings?.h1Count || 0} H1, ${domData.headings?.h2Count || 0} H2`,
      icon: Heading,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      warning: domData.headings?.h1Count === 0 || domData.headings?.h1Count > 1
    },
    {
      title: 'Navigation',
      count: domData.structure?.navCount || 0,
      subtext: domData.structure?.hasHeader ? 'Header present' : 'No header tag',
      icon: Navigation,
      color: 'text-[#00d4ff]',
      bgColor: 'bg-[#00d4ff]/10',
      warning: !domData.structure?.hasHeader
    },
    {
      title: 'Footer',
      count: domData.structure?.footerCount || 0,
      subtext: domData.structure?.footerCount > 0 ? 'Footer present' : 'No footer tag',
      icon: Layout,
      color: 'text-[#3a86ff]',
      bgColor: 'bg-[#3a86ff]/10',
      warning: domData.structure?.footerCount === 0
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">Extracted Real DOM Metrics</h3>
          <p className="text-xs text-gray-400">100% accurate element counts extracted directly via Playwright engine</p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#16213e] border border-[#00d4ff]/25 text-[#00d4ff]">
          Total Meta Tags: {domData.meta?.totalMetaTags || 0}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="glass-card p-4 rounded-2xl border border-[#00d4ff]/15 flex flex-col justify-between space-y-2 relative overflow-hidden"
            >
              {item.warning && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}

              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${item.bgColor} border border-[#00d4ff]/20`}>
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <span className="text-2xl font-extrabold text-white tracking-tight font-mono">
                  {item.count}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-gray-200">{item.title}</span>
                <p className={`text-[11px] font-medium truncate ${item.warning ? 'text-amber-400' : 'text-gray-400'}`}>
                  {item.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
