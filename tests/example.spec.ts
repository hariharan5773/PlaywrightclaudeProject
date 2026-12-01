import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('[SCRUM-8][TC-002] should navigate to the Writing tests documentation', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'Writing tests', exact: true }).click();

  await expect(page).toHaveURL(/\/docs\/writing-tests/);
  await expect(page.getByRole('heading', { name: 'Writing tests' })).toBeVisible();
});

test('[SCRUM-11][TC-005] should navigate from Agents to Annotations', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'Agents', exact: true }).click();

  const nextLink = page
    .getByRole('navigation', { name: 'Docs pages' })
    .getByRole('link', { name: 'Next Annotations »' });
  await nextLink.scrollIntoViewIfNeeded();
  await nextLink.click();

  await expect(page).toHaveURL(/\/docs\/test-annotations$/);
  await expect(page.getByRole('heading', { name: 'Annotations', level: 1 })).toBeVisible();
});

test('[SCRUM-12][TC-004] should navigate from Parallelism to Parameterize tests', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'Parallelism', exact: true }).click();

  const nextLink = page
    .getByRole('navigation', { name: 'Docs pages' })
    .getByRole('link', { name: 'Next Parameterize tests »' });
  await nextLink.scrollIntoViewIfNeeded();
  await nextLink.click();

  await expect(page).toHaveURL(/\/docs\/test-parameterize$/);
  await expect(page.getByRole('heading', { name: 'Parameterize tests', level: 1 })).toBeVisible();
});

test('[SCRUM-10][TC-004] should navigate from Page object models to Screenshots', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'Page object models', exact: true }).click();

  const nextLink = page
    .getByRole('navigation', { name: 'Docs pages' })
    .getByRole('link', { name: 'Next Screenshots »' });
  await nextLink.scrollIntoViewIfNeeded();
  await nextLink.click();

  await expect(page).toHaveURL(/\/docs\/screenshots$/);
  await expect(page.getByRole('heading', { name: 'Screenshots', level: 1 })).toBeVisible();
});
