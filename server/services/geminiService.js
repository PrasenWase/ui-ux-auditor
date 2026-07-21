const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Evaluates website UI, UX, Accessibility, and SEO using Google Gemini API.
 * @param {Object} domData Real extracted DOM metrics
 * @param {string} screenshotBase64 Base64 screenshot (optional)
 * @returns {Promise<Object>} Structured review results matching exact UI schema
 */
async function analyzeWebsiteWithGemini(domData, screenshotBase64) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('[Gemini AI] GEMINI_API_KEY not found in environment. Using DOM-based fallback review.');
    return generateDeterministicFallbackReview(domData);
  }

  const domSummaryString = JSON.stringify({
    title: domData.pageTitle,
    language: domData.language,
    meta: domData.meta,
    headings: domData.headings,
    buttons: domData.buttons,
    links: domData.links,
    forms: domData.forms,
    inputs: domData.inputs,
    images: domData.images,
    structure: domData.structure
  }, null, 2);

  const prompt = `
You are an expert AI Web Design, UX, Accessibility (A11y), and SEO Auditor.

I will provide you with the REAL extracted DOM data of a webpage.

REAL EXTRACTED DOM METRICS:
${domSummaryString}

CRITICAL RULES:
1. DO NOT HALLUCINATE. Base all findings STRICTLY on the extracted DOM data provided above.
2. Refer to actual element counts (e.g. ${domData.buttons.total} buttons, ${domData.images.missingAlt} missing alt images, ${domData.headings.h1Count} H1 headings).
3. Provide scores out of 10 for Overall, UI, UX, Accessibility, SEO, and Performance.
4. Categorize issues into "high", "medium", or "low" severity.

RETURN ONLY VALID JSON matching this exact schema:
{
  "score": 8,
  "scores": {
    "overall": 8,
    "ui": 8,
    "ux": 7,
    "accessibility": 6,
    "seo": 8,
    "performance": 7
  },
  "summary": "Concise 2-sentence summary of the UI review.",
  "ui": "Detailed UI review sentence based on real element layout.",
  "ux": "Detailed UX review based on navigation, input labels, and interactive targets.",
  "accessibility": "Detailed accessibility review highlighting missing alt text, missing ARIA labels, and heading hierarchy.",
  "seo": "Detailed SEO review covering meta description, title, viewport, and H1 elements.",
  "performance": "Detailed performance review based on image count and document structure.",
  "strengths": [
    "Strength 1 based on real DOM",
    "Strength 2 based on real DOM",
    "Strength 3 based on real DOM"
  ],
  "issues": [
    {
      "id": "issue-1",
      "severity": "high",
      "category": "Accessibility",
      "title": "Title of issue",
      "description": "Detailed explanation mentioning exact count from DOM.",
      "target": "img / button / meta"
    }
  ],
  "suggestions": [
    "Actionable suggestion 1",
    "Actionable suggestion 2",
    "Actionable suggestion 3"
  ]
}

DO NOT INCLUDE ANY MARKDOWN WRAPPERS OR TEXT OUTSIDE THE JSON OBJECT.
`;

  try {
    console.log('[Gemini AI] Requesting UI analysis using Google Gemini model "gemini-2.0-flash"...');
    
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const contentParts = [prompt];

    if (screenshotBase64) {
      contentParts.push({
        inlineData: {
          data: screenshotBase64,
          mimeType: 'image/png'
        }
      });
    }

    const result = await model.generateContent(contentParts);
    const response = await result.response;
    const responseContent = response.text();

    console.log(`[Gemini AI] Received response from Gemini API (${responseContent.length} chars).`);

    const parsedJSON = cleanAndParseJSON(responseContent);
    if (parsedJSON && parsedJSON.scores && parsedJSON.issues) {
      return parsedJSON;
    } else {
      console.warn('[Gemini AI] Response could not be parsed cleanly. Using fallback analysis engine.');
      return generateDeterministicFallbackReview(domData);
    }
  } catch (err) {
    console.error(`[Gemini AI] Error calling Gemini API (${err.message}). Using DOM-based fallback review.`);
    return generateDeterministicFallbackReview(domData);
  }
}

/**
 * Attempts to parse raw response into JSON even if formatted with markdown or leading text.
 */
function cleanAndParseJSON(rawText) {
  if (!rawText) return null;

  try {
    return JSON.parse(rawText.trim());
  } catch (e) {
    const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || rawText.match(/(\{[\s\S]*\})/);
    if (jsonMatch && jsonMatch[1]) {
      try {
        return JSON.parse(jsonMatch[1].trim());
      } catch (err2) {
        return null;
      }
    }
    return null;
  }
}

/**
 * Deterministic review generator based 100% on real DOM data.
 * Used when Gemini API is loading, offline, or returns malformed text.
 */
function generateDeterministicFallbackReview(dom) {
  const issues = [];
  const strengths = [];
  const suggestions = [];

  let uiScore = 8;
  let uxScore = 8;
  let a11yScore = 9;
  let seoScore = 9;
  let perfScore = 8;

  // 1. Accessibility Checks
  if (dom.images.missingAlt > 0) {
    a11yScore -= Math.min(4, Math.ceil(dom.images.missingAlt * 0.8));
    issues.push({
      id: 'a11y-missing-alt',
      severity: dom.images.missingAlt > 3 ? 'high' : 'medium',
      category: 'Accessibility',
      title: `${dom.images.missingAlt} Image(s) Missing Alt Text`,
      description: `Found ${dom.images.missingAlt} image(s) out of ${dom.images.total} missing descriptive alt attributes, making them unreadable for screen readers.`,
      target: 'img'
    });
    suggestions.push(`Add descriptive 'alt' tags to all ${dom.images.missingAlt} unlabeled images.`);
  } else if (dom.images.total > 0) {
    strengths.push(`All ${dom.images.total} images include accessible alt attributes.`);
  }

  if (dom.inputs.missingLabel > 0) {
    a11yScore -= Math.min(3, dom.inputs.missingLabel);
    issues.push({
      id: 'a11y-missing-label',
      severity: 'high',
      category: 'Accessibility',
      title: `${dom.inputs.missingLabel} Form Input(s) Missing Labels`,
      description: `${dom.inputs.missingLabel} input element(s) lack associated <label> tags or aria-label attributes.`,
      target: 'input'
    });
    suggestions.push(`Associate explicit <label for="..."> tags with all form inputs.`);
  }

  if (dom.buttons.withoutText > 0) {
    a11yScore -= 2;
    issues.push({
      id: 'a11y-empty-buttons',
      severity: 'medium',
      category: 'Accessibility',
      title: `${dom.buttons.withoutText} Icon/Empty Button(s) Without ARIA Label`,
      description: `Found ${dom.buttons.withoutText} button element(s) with no text content or aria-label attribute.`,
      target: 'button'
    });
    suggestions.push(`Provide aria-label="Action Name" on icon-only buttons.`);
  }

  // 2. SEO Checks
  if (!dom.meta.description) {
    seoScore -= 3;
    issues.push({
      id: 'seo-missing-description',
      severity: 'high',
      category: 'SEO',
      title: 'Missing Meta Description',
      description: 'The webpage has no meta description tag, reducing search engine click-through visibility.',
      target: 'meta'
    });
    suggestions.push('Add a concise <meta name="description" content="..."> tag (150-160 characters).');
  } else {
    strengths.push('Meta description tag is properly specified.');
  }

  if (dom.headings.h1Count === 0) {
    seoScore -= 3;
    issues.push({
      id: 'seo-missing-h1',
      severity: 'high',
      category: 'SEO & Hierarchy',
      title: 'Missing Primary H1 Heading',
      description: 'No <h1> tag was detected on the page. Each page should contain exactly one H1 heading.',
      target: 'h1'
    });
    suggestions.push('Include a prominent <h1> heading describing the main topic of the page.');
  } else if (dom.headings.h1Count > 1) {
    seoScore -= 1;
    issues.push({
      id: 'seo-multiple-h1',
      severity: 'medium',
      category: 'SEO & Hierarchy',
      title: `Multiple H1 Headings Detected (${dom.headings.h1Count})`,
      description: `Found ${dom.headings.h1Count} separate <h1> tags. Using multiple H1s can dilute document hierarchy.`,
      target: 'h1'
    });
    suggestions.push('Consolidate page structure into 1 primary <h1> and use <h2>/<h3> for sub-sections.');
  } else {
    strengths.push(`Page features a single, focused H1 heading: "${dom.headings.h1List[0] || 'Heading'}"`);
  }

  if (!dom.meta.viewport) {
    seoScore -= 2;
    uiScore -= 2;
    issues.push({
      id: 'seo-missing-viewport',
      severity: 'high',
      category: 'Mobile Responsiveness',
      title: 'Missing Meta Viewport Tag',
      description: 'The viewport tag is missing, which breaks responsive scaling on mobile devices.',
      target: 'meta'
    });
  }

  // 3. UI & Structure Checks
  if (dom.structure.hasHeader && dom.structure.hasMain && dom.structure.footerCount > 0) {
    strengths.push('Clean HTML5 semantic document structure (<header>, <main>, <footer>).');
  } else {
    uiScore -= 1;
    issues.push({
      id: 'ui-structure-incomplete',
      severity: 'low',
      category: 'Semantic Layout',
      title: 'Incomplete HTML5 Semantic Tags',
      description: `Missing standard landmark tags (${!dom.structure.hasHeader ? '<header> ' : ''}${!dom.structure.hasMain ? '<main> ' : ''}${dom.structure.footerCount === 0 ? '<footer>' : ''}).`,
      target: 'structure'
    });
    suggestions.push('Wrap major page sections in <header>, <main>, and <footer> tags.');
  }

  // 4. UX Checks
  if (dom.links.empty > 0) {
    uxScore -= 2;
    issues.push({
      id: 'ux-empty-links',
      severity: 'medium',
      category: 'User Experience',
      title: `${dom.links.empty} Unlabeled / Empty Link(s)`,
      description: `Found ${dom.links.empty} link(s) without inner text or child elements.`,
      target: 'a'
    });
  }

  if (dom.inputs.missingPlaceholder > 0) {
    uxScore -= 1;
    suggestions.push(`Provide clear placeholder hints for ${dom.inputs.missingPlaceholder} text input fields.`);
  }

  // Normalize scores between 1 and 10
  const clamp = (val) => Math.max(1, Math.min(10, Math.round(val)));
  
  uiScore = clamp(uiScore);
  uxScore = clamp(uxScore);
  a11yScore = clamp(a11yScore);
  seoScore = clamp(seoScore);
  perfScore = clamp(perfScore);
  const overall = clamp((uiScore + uxScore + a11yScore + seoScore + perfScore) / 5);

  return {
    score: overall,
    scores: {
      overall,
      ui: uiScore,
      ux: uxScore,
      accessibility: a11yScore,
      seo: seoScore,
      performance: perfScore
    },
    summary: `Extracted ${dom.buttons.total} buttons, ${dom.links.total} links, and ${dom.images.total} images across the DOM structure. Found ${issues.length} areas for potential enhancement.`,
    ui: `DOM contains ${dom.buttons.total} interactive buttons and ${dom.headings.total} headings. Page visual structure utilizes ${dom.structure.navCount} navigation element(s).`,
    ux: `Navigation structure features ${dom.links.internal} internal and ${dom.links.external} external links. Input fields total ${dom.inputs.total}.`,
    accessibility: `Accessibility score evaluated at ${a11yScore}/10 with ${dom.images.missingAlt} unlabeled images and ${dom.inputs.missingLabel} unlabeled form inputs.`,
    seo: `SEO rating is ${seoScore}/10 based on meta description presence, page title length, and ${dom.headings.h1Count} H1 heading(s).`,
    performance: `Document size includes ${dom.images.total} total image tags and ${dom.meta.totalMetaTags} meta tags.`,
    strengths,
    issues,
    suggestions
  };
}

module.exports = { analyzeWebsiteWithGemini };
