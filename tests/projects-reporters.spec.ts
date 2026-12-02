import { test, expect } from '@playwright/test';
import { PAGE_URLs } from '../constants/pageURL';

test('[SCRUM-13][TC-006] should navigate from Projects to Reporters', async ({ page }) => {
  await page.goto(PAGE_URLs.PLAYWRIGHT.HOME);
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'Projects', exact: true }).click();

  const nextLink = page
    .getByRole('navigation', { name: 'Docs pages' })
    .getByRole('link', { name: 'Next Reporters »' });
  await nextLink.scrollIntoViewIfNeeded();
  await nextLink.click();

  await expect(page).toHaveURL(/\/docs\/test-reporters$/);
  await expect(page.getByRole('heading', { name: 'Reporters', level: 1 })).toBeVisible();
});
