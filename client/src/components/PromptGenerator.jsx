import { useState } from 'react';
import { Sparkles, Copy, Check, Wand2, Terminal, Layers } from 'lucide-react';

function buildImprovementPrompt(result) {
  const url = result?.url || 'the target website';
  const review = result?.review || {};
  const dom = result?.domData || {};
  const scores = review?.scores || {};

  const issues = Array.isArray(review.issues) ? review.issues : [];
  const suggestions = Array.isArray(review.suggestions) ? review.suggestions : [];
  const strengths = Array.isArray(review.strengths) ? review.strengths : [];

  const issuesSection = issues.length > 0
    ? issues.map((issue, idx) => {
        if (typeof issue === 'string') return `${idx + 1}. ${issue}`;
        const title = issue.title || issue.category || `Issue ${idx + 1}`;
        const severity = issue.severity ? ` [${issue.severity.toUpperCase()}]` : '';
        const desc = issue.description || issue.detail || '';
        const fix = issue.fix || issue.recommendation ? `\n   - Fix: ${issue.fix || issue.recommendation}` : '';
        return `${idx + 1}. **${title}**${severity}: ${desc}${fix}`;
      }).join('\n')
    : '1. Audit and resolve any visual hierarchy, contrast, or responsive layout inconsistencies.';

  const suggestionsSection = suggestions.length > 0
    ? suggestions.map((s, idx) => `${idx + 1}. ${typeof s === 'string' ? s : s.description || s.title || JSON.stringify(s)}`).join('\n')
    : '1. Improve visual hierarchy, interactive feedback, and mobile responsiveness.';

  const strengthsSection = strengths.length > 0
    ? strengths.map((s) => `- ${typeof s === 'string' ? s : s.description || s.title || JSON.stringify(s)}`).join('\n')
    : '- Preserve existing core brand identity and functional structure.';

  return `You are an expert Senior Frontend Engineer and UI/UX Designer.
Your task is to redesign and improve the user interface and user experience of **${url}**${dom.pageTitle ? ` ("${dom.pageTitle}")` : ''}.

### Current Audit Context
- **Overall Score:** ${scores.overall ?? review.score ?? 'N/A'}/10
- **UI:** ${scores.ui ?? 'N/A'}/10 | **UX:** ${scores.ux ?? 'N/A'}/10 | **Accessibility:** ${scores.accessibility ?? 'N/A'}/10 | **SEO:** ${scores.seo ?? 'N/A'}/10 | **Performance:** ${scores.performance ?? 'N/A'}/10
- **DOM Snapshot:** ${dom.totalElements ?? 'N/A'} total elements, ${dom.headingsCount ?? 'N/A'} headings, ${dom.buttonsCount ?? 'N/A'} buttons, ${dom.linksCount ?? 'N/A'} links, ${dom.imagesCount ?? 'N/A'} images, ${dom.formsCount ?? 'N/A'} forms.

### 1. Identified UI/UX Issues to Fix
${issuesSection}

### 2. Recommended Improvements
${suggestionsSection}

### 3. Existing Strengths to Preserve
${strengthsSection}

### 4. Layout, Typography, Colors & Spacing Guidelines
- **Layout & Structure:** Use a clean, responsive grid/flex architecture with clear visual hierarchy, generous breathing room, and mobile-first breakpoints (sm/md/lg/xl). Ensure primary CTAs sit prominently above the fold.
- **Typography:** Establish a crisp type scale (e.g., Plus Jakarta Sans or Inter for UI, JetBrains Mono for technical/metric labels) with clear contrast between display headings, body copy (15–16px, line-height 1.6), and micro-labels.
- **Color & Contrast:** Maintain WCAG AA/AAA contrast ratios (minimum 4.5:1 for body text). Use a cohesive, restrained palette with a clear primary accent, neutral surfaces, and semantic status colors (success, warning, error).
- **Spacing & Elevation:** Apply a consistent 4px/8px spacing rhythm (padding 16–32px inside cards, 24–32px section gaps), subtle 1px borders, and soft layered shadows or translucent glass surfaces.

### 5. Implementation Instructions
1. Recreate or refactor the interface using modern, semantic HTML5 and clean component-based styling (e.g., React + Tailwind CSS).
2. Fix every accessibility issue listed above (proper \`alt\` attributes, ARIA labels, keyboard focus rings, and form label associations).
3. Ensure all interactive elements (buttons, links, forms, navigation) have clear hover, focus-visible, and active states.
4. Optimize media loading and keep the DOM lean and maintainable.
5. Output complete, production-ready code with no placeholders.`;
}

function buildRecreatePrompt(result) {
  const url = result?.url || 'the reference website';
  const screenshotUrl = result?.screenshotUrl;
  const dom = result?.domData || {};
  const review = result?.review || {};

  const headingsTotal = dom.headings?.total ?? dom.headingsCount ?? 'N/A';
  const h1Count = dom.headings?.h1Count ?? 'N/A';
  const h1List = Array.isArray(dom.headings?.h1) && dom.headings.h1.length > 0
    ? dom.headings.h1.map((h) => `"${h}"`).join(', ')
    : 'See reference screenshot';
  const buttonsTotal = dom.buttons?.total ?? dom.buttonsCount ?? 'N/A';
  const linksTotal = dom.links?.total ?? dom.linksCount ?? 'N/A';
  const imagesTotal = dom.images?.total ?? dom.imagesCount ?? 'N/A';
  const formsTotal = dom.forms?.total ?? dom.formsCount ?? 'N/A';
  const inputsTotal = dom.inputs?.total ?? 'N/A';

  return `You are an expert Frontend Engineer specializing in pixel-accurate UI recreation.
Your task is to recreate the reference website **${url}**${dom.pageTitle ? ` ("${dom.pageTitle}")` : ''} as closely as possible.

### Critical Recreation Rules
- **Prioritize Visual Similarity:** Match the reference layout, proportions, and visual style faithfully. Do NOT redesign, modernize, or "improve" the UI.
- **No Invented Elements:** Do NOT invent sections, buttons, cards, badges, or decorative elements that are absent from the reference.
- **Use Available Reference Data:** Use the captured full-page screenshot${screenshotUrl ? ` (${screenshotUrl})` : ''} and the extracted DOM/analysis data below as your primary source of truth.
- **Asset & Font Fallbacks:** If exact proprietary fonts, icons, or images from the reference are unavailable, specify and use the closest visual alternatives (e.g., matching Google Fonts, Lucide/Heroicons, or proportional placeholder media).

### Reference Snapshot & Analysis Data
- **Target URL:** ${url}
- **Page Title:** ${dom.pageTitle || 'N/A'}
- **Language:** ${dom.language || 'N/A'}
- **DOM Counts:** ${headingsTotal} headings (${h1Count} H1: ${h1List}), ${buttonsTotal} buttons, ${linksTotal} links, ${imagesTotal} images, ${formsTotal} forms, ${inputsTotal} inputs.
- **Observed UI Summary:** ${review.ui || review.summary || 'Match the visual hierarchy and layout shown in the reference screenshot.'}

### 1. Overall Layout, Structure & Section Hierarchy
- Recreate the exact top-to-bottom section order, container max-widths, grid/flex columns, and alignment visible in the reference screenshot.
- Preserve the exact heading hierarchy (${headingsTotal} headings, starting with H1: ${h1List}) and content density.

### 2. Visual Style, Colors, Typography & Spacing
- **Colors:** Sample and match the exact background, surface, text, border, and accent colors from the reference screenshot.
- **Typography:** Match font families, weights, sizes, line-heights, and letter-spacing. If an exact font is unavailable, use the closest Google Font / system-ui fallback.
- **Spacing & Surfaces:** Replicate exact padding, margins, gaps, border-radius, shadows, and glass/surface effects without altering proportions.

### 3. Navigation, Buttons, Cards, Forms & Components
- **Navigation:** Recreate the header/navbar structure, link count/order (${linksTotal} links total on page), and any sticky/fixed behavior.
- **Buttons & CTAs:** Match button shapes, sizes, fills, borders, and labels (${buttonsTotal} buttons detected).
- **Cards & Forms:** Replicate card layouts, dividers, and form/input styling (${formsTotal} forms, ${inputsTotal} inputs) as shown in the reference.

### 4. Images, Icons & Visual Assets
- Account for all ${imagesTotal} image slots with matching aspect ratios, object-fit, and placement.
- Match icon style (stroke weight, size, and placement). Use closest alternatives only when original assets cannot be accessed.

### 5. Animations, Transitions & Interactions
- Replicate hover, focus, active, and transition states consistent with the reference UI without adding unrequested animations.

### 6. Responsive Layouts (Desktop, Tablet & Mobile)
- Implement responsive breakpoints so the layout adapts cleanly across Desktop (>=1024px), Tablet (768px–1023px), and Mobile (<768px) while preserving visual fidelity.

### 7. Component Structure & Implementation Requirements
- Build with clean, modular semantic HTML5 and component-based styling (e.g., React + Tailwind CSS).
- Output complete, runnable code with no omitted sections.`;
}

export default function PromptGenerator({ result }) {
  const [mode, setMode] = useState('improve'); // 'improve' | 'recreate'
  const [prompts, setPrompts] = useState({ improve: '', recreate: '' });
  const [copied, setCopied] = useState(false);

  const generatedPrompt = prompts[mode];

  const handleGeneratePrompt = () => {
    const prompt = mode === 'recreate'
      ? buildRecreatePrompt(result)
      : buildImprovementPrompt(result);
    setPrompts((prev) => ({ ...prev, [mode]: prompt }));
    setCopied(false);
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setCopied(false);
  };

  const handleCopyPrompt = async () => {
    const textToCopy = generatedPrompt || (
      mode === 'recreate' ? buildRecreatePrompt(result) : buildImprovementPrompt(result)
    );
    if (!generatedPrompt) {
      setPrompts((prev) => ({ ...prev, [mode]: textToCopy }));
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-600 dark:text-sky-300 text-xs font-semibold">
            <Terminal className="w-3.5 h-3.5" />
            <span>AI Coding Prompt Builder</span>
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {mode === 'recreate'
              ? 'Ready-to-Use UI Recreation Prompt'
              : 'Ready-to-Use UI/UX Improvement Prompt'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {mode === 'recreate'
              ? 'Generate a detailed prompt to recreate the analyzed reference website as closely as possible without redesigning it.'
              : 'Generate a structured prompt with all audited issues, design tokens, and implementation instructions for Cursor, Windsurf, Antigravity, or Claude.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <div
            role="tablist"
            aria-label="Prompt generation mode"
            className="inline-flex items-center p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700/60 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'improve'}
              onClick={() => handleModeChange('improve')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                mode === 'improve'
                  ? 'bg-white dark:bg-sky-500/20 text-sky-700 dark:text-sky-200 shadow-sm border border-sky-400/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Improve UI</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'recreate'}
              onClick={() => handleModeChange('recreate')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                mode === 'recreate'
                  ? 'bg-white dark:bg-sky-500/20 text-sky-700 dark:text-sky-200 shadow-sm border border-sky-400/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Recreate UI</span>
            </button>
          </div>
          <button
            type="button"
            onClick={handleGeneratePrompt}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/20 transition-all flex items-center space-x-2 cursor-pointer active:scale-[0.98]"
          >
            <Wand2 className="w-4 h-4" />
            <span>{generatedPrompt ? 'Regenerate Prompt' : 'Generate Prompt'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPrompt}
            disabled={!generatedPrompt}
            className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center space-x-2 cursor-pointer active:scale-[0.98] ${
              !generatedPrompt
                ? 'bg-slate-100 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/50 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                : copied
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-600 dark:text-emerald-300'
                : 'bg-white/80 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/80'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Prompt'}</span>
          </button>
        </div>
      </div>

      {generatedPrompt && (
        <div className="relative rounded-2xl bg-slate-950/90 dark:bg-[#030712]/90 border border-slate-800/90 p-4 sm:p-5 shadow-inner animate-fade-in">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>
                {mode === 'recreate' ? 'ai-ui-recreation-prompt.md' : 'ai-ui-improvement-prompt.md'}
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {generatedPrompt.length} chars
            </span>
          </div>
          <pre className="text-xs sm:text-[13px] leading-relaxed font-mono text-slate-200 whitespace-pre-wrap break-words max-h-96 overflow-y-auto pr-2 select-text">
            {generatedPrompt}
          </pre>
        </div>
      )}
    </section>
  );
}
