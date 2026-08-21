import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = {
  loginPage: Page;
};

export const test = base.extend<MyFixtures>({

  loginPage: async ({ page }, use) => {

    // Open application
    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Wait for login page
    await expect(
      page.locator('input[name="username"]')
    ).toBeVisible();

    // Login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');

    await Promise.all([
      page.waitForURL('**/dashboard/**'),
      page.locator('button[type="submit"]').click()
    ]);

    // Wait until Dashboard is completely loaded
    await expect(
      page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

    await use(page);

  },

});

export { expect };