import { MousePointerClick, Link, FormInput, FileText, Image, Heading, Navigation, Layout } from 'lucide-react';

export default function DomStatsGrid({ domData }) {
  if (!domData) return null;

  const stats = [
    {
      title: 'Buttons',
      count: domData.buttons?.total || 0,
      subtext: `${domData.buttons?.withoutText || 0} missing ARIA/text`,
      icon: MousePointerClick,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/60',
      warning: domData.buttons?.withoutText > 0
    },
    {
      title: 'Links',
      count: domData.links?.total || 0,
      subtext: `${domData.links?.internal || 0} internal, ${domData.links?.external || 0} ext`,
      icon: Link,
      color: 'text-slate-700 dark:text-slate-300',
      bgColor: 'bg-slate-100 dark:bg-slate-800',
      warning: domData.links?.empty > 0
    },
    {
      title: 'Forms',
      count: domData.forms?.total || 0,
      subtext: `${domData.inputs?.total || 0} input fields`,
      icon: FormInput,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/60',
      warning: false
    },
    {
      title: 'Inputs',
      count: domData.inputs?.total || 0,
      subtext: `${domData.inputs?.missingLabel || 0} missing labels`,
      icon: FileText,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/60',
      warning: domData.inputs?.missingLabel > 0
    },
    {
      title: 'Images',
      count: domData.images?.total || 0,
      subtext: `${domData.images?.missingAlt || 0} missing alt text`,
      icon: Image,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/60',
      warning: domData.images?.missingAlt > 0
    },
    {
      title: 'Headings',
      count: domData.headings?.total || 0,
      subtext: `${domData.headings?.h1Count || 0} H1, ${domData.headings?.h2Count || 0} H2`,
      icon: Heading,
      color: 'text-rose-600 dark:text-rose-400',
      bgColor: 'bg-rose-50 dark:bg-rose-950/60',
      warning: domData.headings?.h1Count === 0 || domData.headings?.h1Count > 1
    },
    {
      title: 'Navigation',
      count: domData.structure?.navCount || 0,
      subtext: domData.structure?.hasHeader ? 'Header present' : 'No header tag',
      icon: Navigation,
      color: 'text-slate-700 dark:text-slate-300',
      bgColor: 'bg-slate-100 dark:bg-slate-800',
      warning: !domData.structure?.hasHeader
    },
    {
      title: 'Footer',
      count: domData.structure?.footerCount || 0,
      subtext: domData.structure?.footerCount > 0 ? 'Footer present' : 'No footer tag',
      icon: Layout,
      color: 'text-slate-700 dark:text-slate-300',
      bgColor: 'bg-slate-100 dark:bg-slate-800',
      warning: domData.structure?.footerCount === 0
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Extracted Real DOM Metrics</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">100% accurate element counts extracted directly via Playwright engine</p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
          Total Meta Tags: {domData.meta?.totalMetaTags || 0}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-2 relative overflow-hidden shadow-2xs"
            >
              {item.warning && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              )}

              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${item.bgColor} border border-slate-200 dark:border-slate-700`}>
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-mono">
                  {item.count}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.title}</span>
                <p className={`text-[11px] font-medium truncate ${item.warning ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}`}>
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
