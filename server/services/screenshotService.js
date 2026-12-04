const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

/**
 * Captures a full-page screenshot and returns screenshot metadata.
 * @param {string} targetUrl 
 * @returns {Promise<{ screenshotPath: string, relativeUrl: string, base64: string, browser: import('playwright').Browser, page: import('playwright').Page }>}
 */
async function captureScreenshotAndPage(targetUrl) {
  const screenshotsDir = path.join(__dirname, '..', 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const fileName = `site_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.png`;
  const screenshotPath = path.join(screenshotsDir, fileName);

  console.log(`[Playwright] Launching browser for: ${targetUrl}`);

  console.log("[Playwright Executable]", chromium.executablePath());

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  let page = null;

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });

    page = await context.newPage();

    // Navigate with domcontentloaded and a sensible timeout
    await page.goto(targetUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Wait briefly for network-idle where possible, without blocking indefinitely
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

    // Short pause for dynamic CSS/fonts rendering
    await page.waitForTimeout(800);

    console.log(`[Playwright] Capturing full-page screenshot...`);
    const imageBuffer = await page.screenshot({
      path: screenshotPath,
      fullPage: true,
      timeout: 30000
    });

    const base64 = imageBuffer.toString('base64');
    const relativeUrl = `/screenshots/${fileName}`;

    return {
      screenshotPath,
      relativeUrl,
      base64,
      browser,
      page
    };
  } catch (err) {
    if (page) {
      await page.close().catch(() => {});
    }
    await browser.close().catch(() => {});
    throw new Error(`Failed to capture website: ${err.message}`);
  }
}

module.exports = { captureScreenshotAndPage };
