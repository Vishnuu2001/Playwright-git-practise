import { test, expect } from './fixtures/customFixtures';
test('Verify Dashboard after login', async ({ loginPage }) => {
  
  await expect(loginPage.locator('h6')).toHaveText('Dashboard');

});