import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://feedthisdragon4.chall.malicecyber.com/');
  await page.getByText('Play', { exact: true }).click();

  for (let i = 0; true; i++) {
    
    await expect(async () => {
      const r1 = page.getByRole('img', {
        name: /coin item|food item|veggy item|lilboo item|candy item|gem item|life item|burger item/i
      });
      const r1all = await r1.all();
      console.log(r1all);
      for (const element of r1all) {
        const r1el = element;
        await r1el.click();
      }
    }).toPass({ timeout: 100000 });

    await page.waitForTimeout(250);
    
  }
  await page.locator('#ShopMenu i').click();
});