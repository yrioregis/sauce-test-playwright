import { test, expect } from '@playwright/test';
import { doLogin } from '../helpers/login';

const URL = 'https://www.saucedemo.com/';

test('has title', async ({ page }) => {
  await page.goto(URL);
  await expect(page).toHaveTitle(/Swag Labs/);
});

test('can log in', async ({ page }) => {
  await doLogin(page);
  await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
});

