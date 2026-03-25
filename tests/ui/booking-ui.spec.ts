import { test, expect } from '../../fixtures';

test.describe('Booking UI — cross-browser', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://automationintesting.online');
  });

  test('home page loads and displays room listings', async ({ page }) => {
    await expect(page).toHaveTitle(/Restful Booker/i);
    const rooms = page.locator('.hotel-room-info');
    await expect(rooms.first()).toBeVisible();
  });

  test('contact form submits successfully', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Name' }).fill('Pritam Dharme');
    await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('01234567890');
    await page.getByRole('textbox', { name: 'Subject' }).fill('Test Enquiry');
    await page.getByRole('textbox', { name: 'Message' }).fill('This is a test message for automation purposes.');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Thanks for getting in touch')).toBeVisible();
  });

  test('room booking calendar is interactive', async ({ page }) => {
    const bookButton = page.getByRole('button', { name: /book this room/i }).first();
    await bookButton.scrollIntoViewIfNeeded();
    await bookButton.click();
    const calendar = page.locator('.rbc-calendar');
    await expect(calendar).toBeVisible();
  });
});

test.describe('Booking UI — mobile viewport', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('home page is responsive on mobile', async ({ page }) => {
    await page.goto('https://automationintesting.online');
    await expect(page.locator('.hotel-room-info').first()).toBeVisible();
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });
});
