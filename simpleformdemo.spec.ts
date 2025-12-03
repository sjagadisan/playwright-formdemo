import { test, expect } from '@playwright/test';


test.only('Simple form demo', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground/simple-form-demo');
  await page.getByRole('textbox', { name: 'Please enter first value' }).fill('15');
    await page.getByRole('textbox', { name: 'Please enter second value' }).fill('50');
    await page.getByRole('button', { name: 'Get Sum' }).click();
    await expect(page.locator('#addmessage')).toHaveText("65");

});

