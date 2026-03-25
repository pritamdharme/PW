import { APIRequestContext, expect } from '@playwright/test';

export class BookingAPI {
  private request: APIRequestContext;
  private token: string = '';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async authenticate(username = 'admin', password = 'password123') {
    const res = await this.request.post('/auth', {
      data: { username, password },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    this.token = body.token;
    return this.token;
  }

  async createBooking(payload: object) {
    const res = await this.request.post('/booking', {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });
    expect(res.status()).toBe(200);
    return res.json();
  }

  async getBooking(id: number) {
    const res = await this.request.get(`/booking/${id}`);
    expect(res.status()).toBe(200);
    return res.json();
  }

  async updateBooking(id: number, payload: object) {
    const res = await this.request.put(`/booking/${id}`, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${this.token}`,
      },
    });
    expect(res.status()).toBe(200);
    return res.json();
  }

  async deleteBooking(id: number) {
    const res = await this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${this.token}` },
    });
    expect(res.status()).toBe(201);
  }

  async getAllBookings() {
    const res = await this.request.get('/booking');
    expect(res.status()).toBe(200);
    return res.json();
  }
}
