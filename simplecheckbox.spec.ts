import { test, expect } from '@playwright/test';

test.only('Simple form checkbox', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground/checkbox-demo');

 // await page.check('input[type="checkbox"]');
  //await page.click('input[type="checkbox"]');

  await page.getByRole('checkbox', { name: 'Click on check box' }).click();


await expect(page.locator("//p[normalize-space(text())='Checked!']")).toHaveText("Checked!");

});