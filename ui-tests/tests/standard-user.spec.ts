import { test } from '@playwright/test';
import { customers } from './test-data/customers';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Standard user purchase flow', () => {
  test('should complete purchase successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.loginAsStandardUser();

    const selectedItem =
      await inventoryPage.addMostExpensiveItemToCart();

    await inventoryPage.goToCart();
    await cartPage.expectItemInCart(selectedItem);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInformation(
      customers.standard.firstName,
      customers.standard.lastName,
      customers.standard.postalCode
);

    await checkoutPage.completePurchase();
    await checkoutPage.expectOrderSuccess();
  });
});
