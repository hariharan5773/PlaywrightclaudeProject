import { test } from '@playwright/test';
import { PlaywrightDocsPage } from '../pages/playwrightDocsPage';

test('[SCRUM-14][TC-007] should navigate from TypeScript to UI Mode', async ({ page }) => {
  const docsPage = new PlaywrightDocsPage(page);

  await docsPage.openHome();
  await docsPage.openDocs();
  await docsPage.openTypeScriptPage();
  await docsPage.openUIModeFromNextPageLink();
  await docsPage.expectUIModePage();
});
