import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addMostExpensiveItemToCart(): Promise<string> {
    const count = await this.inventoryItems.count();

    let highestPrice = 0;
    let selectedItemName = '';

    for (let i = 0; i < count; i++) {
      const item = this.inventoryItems.nth(i);

      const priceText = await item
        .locator('[data-test="inventory-item-price"]')
        .innerText();

      const price = Number(priceText.replace('$', ''));

      if (price > highestPrice) {
        highestPrice = price;
        selectedItemName = await item
          .locator('[data-test="inventory-item-name"]')
          .innerText();

        await item.locator('button[data-test^="add-to-cart"]').click();
      }
    }

    return selectedItemName;
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
