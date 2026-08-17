import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const url = 'https://luqman121.github.io/luqman-ai-agents/';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const failures = [];
page.on('response', (response) => {
  if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
});
await page.goto(`${url}?verified=1`, { waitUntil: 'networkidle' });
const title = await page.title();
const heading = await page.locator('h1').innerText();
const mailtoCount = await page.locator('a[href^="mailto:luqman@luqmanalhinai.com"]').count();
const direction = await page.locator('html').getAttribute('dir');
const fonts = await page.evaluate(async () => {
  await document.fonts.ready;
  return [...document.fonts].filter((font) => font.family.includes('Thmanyah')).map((font) => `${font.family}:${font.status}`);
});
await page.screenshot({ path: 'artifacts/live-desktop.png', fullPage: true });
console.log(JSON.stringify({ url: page.url(), title, heading: heading.replaceAll('\n', ' / '), direction, mailtoCount, fonts, failures }, null, 2));
if (!title.includes('لقمان') || !heading.includes('وكيل') || direction !== 'rtl' || mailtoCount !== 4 || failures.length || fonts.some((font) => !font.endsWith(':loaded'))) process.exitCode = 1;
await browser.close();
