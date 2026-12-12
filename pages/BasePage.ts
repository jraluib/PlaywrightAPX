import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigate to a path relative to baseURL. */
  async goto(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** Remove ads/footers that commonly overlap elements on demoqa.com. */
  async removeAdOverlays(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll('#fixedban, footer, iframe[id^="google_ads"]').forEach((el) => el.remove());
    });
  }
}
