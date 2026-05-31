const puppeteer = require('puppeteer');
const { default: lighthouse } = require('lighthouse');
const fs = require('fs');

(async () => {
  console.log('Starting Lighthouse audit for article detail page...');
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  const appUrl = 'http://localhost:3000/article/1';
  
  try {
    await page.goto(appUrl, { waitUntil: 'networkidle0', timeout: 30000 });
    
    const { lhr } = await lighthouse(appUrl, {
      port: new URL(browser.wsEndpoint()).port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility'],
    });
    
    if (!fs.existsSync('performance-reports')) {
      fs.mkdirSync('performance-reports', { recursive: true });
    }
    
    fs.writeFileSync('performance-reports/article-detail-lighthouse.json', JSON.stringify(lhr, null, 2));
    
    const perfScore = Math.round(lhr.categories.performance.score * 100);
    const a11yScore = Math.round(lhr.categories.accessibility.score * 100);
    
    console.log('\n=== Article Detail Page Lighthouse Results ===');
    console.log(`Performance Score: ${perfScore}/100 (Target: ≥85)`);
    console.log(`Accessibility Score: ${a11yScore}/100 (Target: ≥90)`);
    console.log('Report saved to: performance-reports/article-detail-lighthouse.json\n');
    
  } catch (error) {
    console.error('Error during Lighthouse audit:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
