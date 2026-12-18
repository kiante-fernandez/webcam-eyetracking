import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = '/webcam-eyetracking';

test.describe('Accessibility (WCAG AA)', () => {
  // The axe scan covers color contrast, link names, image alt text and the lang attribute.
  test('home page should have no accessibility violations', async ({ page }) => {
    await page.goto(BASE_URL);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('skip to content link should be functional', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.keyboard.press('Tab');

    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');

    const mainContent = page.locator('#main-content');
    await expect(mainContent).toBeFocused();
  });

  test('headings should follow logical hierarchy', async ({ page }) => {
    await page.goto(BASE_URL);

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    await expect(page.locator('h1')).toBeVisible();
  });

  test('interactive elements should be keyboard accessible', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.keyboard.press('Tab'); // Skip link
    await page.keyboard.press('Tab'); // First nav link

    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});
