import { test as base, request } from '@playwright/test';
import { BookingAPI } from '../utils/BookingAPI';
import { BookingPage } from '../pages/BookingPage';

type Fixtures = {
  bookingAPI: BookingAPI;
  bookingPage: BookingPage;
  authToken: string;
};

export const test = base.extend<Fixtures>({
  bookingAPI: async ({ request }, use) => {
    const api = new BookingAPI(request);
    await use(api);
  },

  authToken: async ({ bookingAPI }, use) => {
    const token = await bookingAPI.authenticate();
    await use(token);
  },

  bookingPage: async ({ page }, use) => {
    await use(new BookingPage(page));
  },
});

export { expect } from '@playwright/test';
