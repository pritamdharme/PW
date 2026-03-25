import { Page, Locator } from '@playwright/test';

export class BookingPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly totalPriceInput: Locator;
  readonly depositPaidCheckbox: Locator;
  readonly checkinInput: Locator;
  readonly checkoutInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput   = page.getByLabel('First name');
    this.lastNameInput    = page.getByLabel('Last name');
    this.totalPriceInput  = page.getByLabel('Total price');
    this.depositPaidCheckbox = page.getByLabel('Deposit paid');
    this.checkinInput     = page.getByLabel('Check in');
    this.checkoutInput    = page.getByLabel('Check out');
    this.saveButton       = page.getByRole('button', { name: 'Save' });
  }

  async fillBookingForm(data: {
    firstName: string;
    lastName: string;
    totalPrice: number;
    depositPaid: boolean;
    checkin: string;
    checkout: string;
  }) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.totalPriceInput.fill(String(data.totalPrice));
    if (data.depositPaid) await this.depositPaidCheckbox.check();
    await this.checkinInput.fill(data.checkin);
    await this.checkoutInput.fill(data.checkout);
  }

  async saveBooking() {
    await this.saveButton.click();
  }
}
