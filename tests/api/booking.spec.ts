import { test, expect } from '../fixtures';

const bookingPayload = {
  firstname: 'Pritam',
  lastname: 'Dharme',
  totalprice: 200,
  depositpaid: true,
  bookingdates: {
    checkin: '2025-01-01',
    checkout: '2025-01-07',
  },
  additionalneeds: 'Breakfast',
};

test.describe('Booking API — CRUD', () => {
  let bookingId: number;

  test('POST /booking — creates a new booking', async ({ bookingAPI }) => {
    const res = await bookingAPI.createBooking(bookingPayload);

    expect(res.bookingid).toBeDefined();
    expect(res.booking.firstname).toBe(bookingPayload.firstname);
    expect(res.booking.totalprice).toBe(bookingPayload.totalprice);
    expect(res.booking.depositpaid).toBe(true);

    bookingId = res.bookingid;
  });

  test('GET /booking/:id — retrieves booking by ID', async ({ bookingAPI }) => {
    const created = await bookingAPI.createBooking(bookingPayload);
    const res = await bookingAPI.getBooking(created.bookingid);

    expect(res.firstname).toBe(bookingPayload.firstname);
    expect(res.lastname).toBe(bookingPayload.lastname);
    expect(res.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);
  });

  test('PUT /booking/:id — updates an existing booking', async ({ bookingAPI, authToken }) => {
    const created = await bookingAPI.createBooking(bookingPayload);
    const updated = await bookingAPI.updateBooking(created.bookingid, {
      ...bookingPayload,
      firstname: 'Updated',
      totalprice: 350,
    });

    expect(updated.firstname).toBe('Updated');
    expect(updated.totalprice).toBe(350);
  });

  test('DELETE /booking/:id — deletes a booking', async ({ bookingAPI, authToken }) => {
    const created = await bookingAPI.createBooking(bookingPayload);
    await bookingAPI.deleteBooking(created.bookingid);

    const res = await bookingAPI['request'].get(`/booking/${created.bookingid}`);
    expect(res.status()).toBe(404);
  });

  test('GET /booking — returns list of all bookings', async ({ bookingAPI }) => {
    const res = await bookingAPI.getAllBookings();
    expect(Array.isArray(res)).toBeTruthy();
    expect(res.length).toBeGreaterThan(0);
  });
});

test.describe('Booking API — auth', () => {
  test('POST /auth — returns token with valid credentials', async ({ bookingAPI }) => {
    const token = await bookingAPI.authenticate();
    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');
  });

  test('POST /auth — rejects invalid credentials', async ({ request }) => {
    const res = await request.post('/auth', {
      data: { username: 'wrong', password: 'wrong' },
    });
    const body = await res.json();
    expect(body.reason).toBe('Bad credentials');
  });
});
