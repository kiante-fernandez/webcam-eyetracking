import { test, expect } from '@playwright/test';

// The trailing slash matters: it is the path the deployed page is served at, and a link
// that points at a different path (even the same one without the slash) reloads the page.
const BASE_URL = '/webcam-eyetracking/';

test.describe('Navigation', () => {
  test('should load home page', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('h1').first()).toContainText('Webcam Eye-Tracking');
  });

  test('header Guides link scrolls to guides section', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('nav a:has-text("Guides")').first().click();
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}#guides$`));
    await expect(page.locator('#guides h2')).toContainText('Integration Guides');
  });

  test('header Paper link scrolls to paper section', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('nav a:has-text("Paper")').first().click();
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}#paper$`));
    await expect(page.locator('#paper h2')).toContainText('Companion Paper');
  });

  test('primary button keeps white text and no underline when hovered', async ({ page }) => {
    await page.goto(BASE_URL);
    const button = page.locator('a.btn-primary').first();
    await button.hover();
    // .btn animates its colours, so wait for the settled style, not the first frame.
    await button.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(button).toHaveCSS('text-decoration-line', 'none');
  });

  test('phone menu link jumps within the page and closes the menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE_URL);
    await page.evaluate(() => document.body.setAttribute('data-same-document', ''));
    const menu = page.locator('nav[aria-label="Mobile navigation"]');
    await page.locator('summary').click();
    await menu.locator('a:has-text("Paper")').click();
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}#paper$`));
    await expect(menu).toBeHidden();
    // The marker survives only if the click did not reload the page.
    await expect(page.locator('body')).toHaveAttribute('data-same-document', '');
  });

  test('head has a trailing-slash canonical URL and a favicon that loads', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/webcam-eyetracking\/$/);
    const icon = await page.locator('link[rel="icon"]').getAttribute('href');
    expect((await page.request.get(icon!)).ok()).toBe(true);
  });

  test('guide cards render', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator('#guides h3')).toHaveText([
      'jsPsych Integration (WebGazer)',
      'jsPsych Integration (SaccadeJS)',
      'oTree Integration',
      'PsychoPy Integration',
      'Plain HTML Demo',
      'Qualtrics Integration',
    ]);
  });
});
