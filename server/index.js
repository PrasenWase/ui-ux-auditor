require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { validateAndNormalizeUrl } = require('./utils/validateUrl');
const { captureScreenshotAndPage } = require('./services/screenshotService');
const { extractDomData } = require('./services/domExtractor');
const { analyzeWebsiteWithGemini } = require('./services/geminiService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.set('trust proxy', 1);
app.use(cors());
app.use(express.json());

// Serve static screenshots
app.use('/screenshots', express.static(path.join(__dirname, 'screenshots')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'AI Website UI Reviewer Backend'
  });
});

// Temporary route to trigger browser installation on Render
app.get('/api/install-browser', (req, res) => {
  const { exec } = require('child_process');
  res.setHeader('Content-Type', 'text/plain');
  res.write('Starting Playwright Chromium installation...\n');
  
  const child = exec('npx playwright install chromium');
  
  child.stdout.on('data', (data) => {
    res.write(data);
  });
  
  child.stderr.on('data', (data) => {
    res.write(`Error: ${data}`);
  });
  
  child.on('close', (code) => {
    res.write(`\nFinished with code ${code}\n`);
    res.end();
  });
});
app.get('/', (req, res) => {
  res.send('AI UI Reviewer Backend is running 🚀');
});

// Main Analysis Endpoint
app.post('/api/analyze', async (req, res) => {
  console.log('\n----------------------------------------');
  console.log(`[API /api/analyze] Incoming request at ${new Date().toLocaleTimeString()}`);
  
  const { url } = req.body;

  // Step 1: Validate URL
  const validation = validateAndNormalizeUrl(url);
  if (!validation.valid) {
    console.log(`[Validation Error] Invalid URL: "${url}" -> ${validation.error}`);
    return res.status(400).json({
      success: false,
      error: validation.error
    });
  }

  const targetUrl = validation.normalizedUrl;
  console.log(`[Validated URL] ${targetUrl}`);

  let browser = null;
  let page = null;

  try {
    // Step 2 & 3: Playwright Navigation & Full-Page Screenshot
    const screenshotResult = await captureScreenshotAndPage(targetUrl);
    browser = screenshotResult.browser;
    page = screenshotResult.page;

    // Step 4: Extract detailed Real DOM Metrics
    console.log('[DOM Extractor] Extracting real DOM metrics from page...');
    const domData = await extractDomData(page);
    console.log(`[DOM Extractor] Extracted: Title="${domData.pageTitle}", Buttons=${domData.buttons.total}, Links=${domData.links.total}, Images=${domData.images.total}, Headings=${domData.headings.total}`);

    // Close browser after extraction
    await browser.close();
    browser = null;

    // Step 5: AI Evaluation using Google Gemini API
    console.log('[AI Review] Sending screenshot & DOM data to Google Gemini API...');
    const reviewResult = await analyzeWebsiteWithGemini(domData, screenshotResult.base64);

    // Build absolute URL for client
    const publicBaseUrl = process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`;
    const screenshotFullUrl = `${publicBaseUrl}${screenshotResult.relativeUrl}`;

    console.log('[API Success] Analysis completed successfully.');
    res.json({
      success: true,
      url: targetUrl,
      screenshotUrl: screenshotFullUrl,
      timestamp: new Date().toISOString(),
      domData,
      review: reviewResult
    });

  } catch (error) {
    console.error('[API Error]', error);

    res.status(500).json({
      success: false,
      error: error.message || 'Failed to analyze website.'
    });
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch (e) {
        // ignore close error
      }
    }
  }
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 AI UI Reviewer Server running on http://localhost:${PORT}`);
  console.log(`=================================================`);
});
