import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Visual regression - visual user', () => {
  test('inventory page should visually differ from standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Standard user - baseline snapshot
    await loginPage.open();
    await loginPage.loginAsStandardUser();
    await expect(page).toHaveURL(/inventory/);

    await expect(page).toHaveScreenshot('standard-user-inventory.png');

    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    // Visual user - should differ
    await loginPage.loginAsVisualUser();
    await expect(page).toHaveURL(/inventory/);

    await expect(page).not.toHaveScreenshot('standard-user-inventory.png', {
      threshold: 0.1,
    });
  });
});
