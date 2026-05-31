const puppeteer = require('puppeteer');
const { default: lighthouse } = require('lighthouse');
const fs = require('fs');

(async () => {
  console.log('Starting Lighthouse audit for articles page...');
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  const appUrl = 'http://localhost:3000/articles';
  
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
    
    fs.writeFileSync('performance-reports/articles-lighthouse.json', JSON.stringify(lhr, null, 2));
    
    const perfScore = Math.round(lhr.categories.performance.score * 100);
    const a11yScore = Math.round(lhr.categories.accessibility.score * 100);
    const fcp = Math.round(lhr.audits['first-contentful-paint'].numericValue);
    const lcp = Math.round(lhr.audits['largest-contentful-paint'].numericValue);
    const cls = lhr.audits['cumulative-layout-shift'].numericValue.toFixed(3);
    const tbt = Math.round(lhr.audits['total-blocking-time'].numericValue);
    
    console.log('\n=== Articles Page Lighthouse Results ===');
    console.log(`Performance Score: ${perfScore}/100 (Target: ≥85)`);
    console.log(`Accessibility Score: ${a11yScore}/100 (Target: ≥90)`);
    console.log(`First Contentful Paint: ${fcp}ms (Target: ≤2000ms)`);
    console.log(`Largest Contentful Paint: ${lcp}ms (Target: ≤2500ms)`);
    console.log(`Cumulative Layout Shift: ${cls} (Target: ≤0.1)`);
    console.log(`Total Blocking Time: ${tbt}ms (Target: ≤300ms)`);
    console.log('Report saved to: performance-reports/articles-lighthouse.json\n');
    
  } catch (error) {
    console.error('Error during Lighthouse audit:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
