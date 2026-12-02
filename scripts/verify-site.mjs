import { chromium } from 'playwright';

async function runChecks() {
  console.log('Launching browser for verification...');
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
  } catch (err) {
    console.log('Chromium launch without custom executable failed, trying installed chrome/edge...');
    browser = await chromium.launch({ channel: 'msedge', headless: true });
  }

  const contextDesktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const pageDesktop = await contextDesktop.newPage();
  
  const consoleErrors = [];
  pageDesktop.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  console.log('Navigating to desktop 1440x900...');
  await pageDesktop.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  const desktopOverflow = await pageDesktop.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log('Desktop check:', desktopOverflow);

  await pageDesktop.screenshot({ path: 'public/screenshot-desktop-1440x900.png', fullPage: false });
  console.log('Saved public/screenshot-desktop-1440x900.png');

  // Mobile 390x844
  // Mobile 390x844
  const contextMobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const pageMobile = await contextMobile.newPage();
  pageMobile.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(`[Mobile] ${msg.text()}`);
  });
  pageMobile.on('response', res => {
    if (res.status() >= 400) {
      console.log('FAILED MOBILE REQUEST:', res.status(), res.url());
    }
  });
  await pageMobile.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  const mobileOverflow = await pageMobile.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log('Mobile check:', mobileOverflow);

  await pageMobile.screenshot({ path: 'public/screenshot-mobile-390x844.png', fullPage: false });
  console.log('Saved public/screenshot-mobile-390x844.png');

  console.log('Console errors count:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.log('Errors:', consoleErrors);
  }

  await browser.close();
}

runChecks().catch((err) => {
  console.error('Check failed:', err);
  process.exit(1);
});
