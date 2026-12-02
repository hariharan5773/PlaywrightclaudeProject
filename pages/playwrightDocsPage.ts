import { expect, Locator, Page } from '@playwright/test';
import { PAGE_URLs } from '../constants/pageURL';

export class PlaywrightDocsPage {
  readonly page: Page;
  readonly docsLink: Locator;
  readonly docsSidebar: Locator;
  readonly typeScriptLink: Locator;
  readonly nextUIModeLink: Locator;
  readonly uiModeHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.docsLink = page.getByRole('link', { name: 'Docs', exact: true });
    this.docsSidebar = page.getByRole('navigation', { name: 'Docs sidebar' });
    this.typeScriptLink = this.docsSidebar.getByRole('link', { name: 'TypeScript', exact: true });
    this.nextUIModeLink = page
      .getByRole('navigation', { name: 'Docs pages' })
      .getByRole('link', { name: 'Next UI Mode »' });
    this.uiModeHeading = page.getByRole('heading', { name: 'UI Mode', level: 1 });
  }

  async openHome(): Promise<void> {
    await this.page.goto(PAGE_URLs.PLAYWRIGHT.HOME);
  }

  async openDocs(): Promise<void> {
    await this.docsLink.click();
    await expect(this.docsSidebar).toBeVisible();
    await expect(this.page).toHaveURL(PAGE_URLs.PLAYWRIGHT.DOCS_INTRO);
  }

  async openTypeScriptPage(): Promise<void> {
    await this.typeScriptLink.click();
    await expect(this.page).toHaveURL(PAGE_URLs.PLAYWRIGHT.TYPESCRIPT);
  }

  async openUIModeFromNextPageLink(): Promise<void> {
    await this.nextUIModeLink.scrollIntoViewIfNeeded();
    await this.nextUIModeLink.click();
  }

  async expectUIModePage(): Promise<void> {
    await expect(this.page).toHaveURL(PAGE_URLs.PLAYWRIGHT.UI_MODE);
    await expect(this.uiModeHeading).toBeVisible();
  }
}
