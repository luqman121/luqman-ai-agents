import { test, expect } from '@playwright/test';

test('الصفحة الرئيسية تعرض المحتوى والروابط الأساسية', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/لقمان الهنائي/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('وكيل');
  await expect(page.getByRole('heading', { name: 'لقمان الهنائي' })).toBeVisible();
  const ctas = page.locator('a[href^="mailto:luqman@luqmanalhinai.com"]');
  await expect(ctas).toHaveCount(4);
  await expect(page.locator('footer')).toBeVisible();
  expect(errors).toEqual([]);
});

test('لا يوجد تمرير أفقي وتبقى CTA ظاهرة', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await expect(page.getByRole('link', { name: /ابدأ المحادثة/ })).toBeVisible();
});

test('المسارات الداخلية تعمل', async ({ page }) => {
  await page.goto('/#process');
  await expect(page.locator('#process')).toBeInViewport();
  const missingTargets = await page.locator('a[href^="#"]').evaluateAll((links) => links
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href !== '#' && !document.querySelector(href)));
  expect(missingTargets).toEqual([]);
});
