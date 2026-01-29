import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly checkoutButton: Locator;
  readonly cartItemNames: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async expectItemInCart(itemName: string) {
    const item = this.cartItemNames.filter({ hasText: itemName });
    await expect(item).toHaveCount(1);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
