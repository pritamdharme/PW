export const bookings = {
  standard: {
    firstname: 'Pritam',
    lastname: 'Dharme',
    totalprice: 200,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-06-01',
      checkout: '2025-06-07',
    },
    additionalneeds: 'Breakfast',
  },
  noDeposit: {
    firstname: 'Jane',
    lastname: 'Smith',
    totalprice: 150,
    depositpaid: false,
    bookingdates: {
      checkin: '2025-07-10',
      checkout: '2025-07-14',
    },
    additionalneeds: 'Late checkout',
  },
  longStay: {
    firstname: 'John',
    lastname: 'Doe',
    totalprice: 1200,
    depositpaid: true,
    bookingdates: {
      checkin: '2025-08-01',
      checkout: '2025-08-30',
    },
    additionalneeds: 'Airport transfer',
  },
};
