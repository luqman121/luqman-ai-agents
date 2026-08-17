import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

const server = spawn('npm', ['run', 'start'], { stdio: 'ignore' });
await new Promise((resolve) => setTimeout(resolve, 1200));
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({ headless: true });
for (const [name, viewport] of Object.entries({ desktop: { width: 1440, height: 1000 }, mobile: { width: 390, height: 844 } })) {
  const page = await browser.newPage({ viewport });
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `artifacts/${name}.png`, fullPage: true });
  console.log(`${name}: ${await page.title()} | ${await page.evaluate(() => document.documentElement.scrollWidth)}×${await page.evaluate(() => document.documentElement.scrollHeight)}`);
  await page.close();
}
await browser.close();
server.kill('SIGTERM');
