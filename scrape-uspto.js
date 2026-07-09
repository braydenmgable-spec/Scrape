const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: '/opt/pw-browsers/chromium',
    headless: true
  });
  const page = await browser.newPage();

  console.log('Navigating to USPTO trademark search...');
  await page.goto('https://tmsearch.uspto.gov/search/search-information', {
    waitUntil: 'networkidle',
    timeout: 30000
  });

  // Search for STRATIS with Class 37 filter
  await page.fill('input[name="query"], input[placeholder*="search"], input[type="search"], #search-input, [aria-label*="search"]', 'STRATIS').catch(async () => {
    // Try alternate selectors
    const inputs = await page.$$('input[type="text"]');
    if (inputs.length > 0) await inputs[0].fill('STRATIS');
  });

  // Take screenshot to see what we're working with
  await page.screenshot({ path: '/tmp/uspto-1.png' });
  console.log('Page title:', await page.title());
  console.log('URL:', page.url());

  // Print visible input fields
  const inputs = await page.$$eval('input', els => els.map(e => ({ type: e.type, name: e.name, id: e.id, placeholder: e.placeholder })));
  console.log('Inputs found:', JSON.stringify(inputs, null, 2));

  await browser.close();
})();
