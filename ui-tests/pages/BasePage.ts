import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async expectUrlContains(path: RegExp) {
    await expect(this.page).toHaveURL(path);
  }
}
