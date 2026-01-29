import { faker } from '@faker-js/faker';

export const generateBookingData = () => {
  // Check-in: en erken yarın, en geç 10 gün sonrası
  const checkinDate = faker.date.soon({
    days: 10,
    refDate: new Date(),
  });

  // Check-out: check-in'den en az 1, en fazla 5 gün sonrası
  const checkoutDate = faker.date.soon({
    days: 5,
    refDate: checkinDate,
  });

  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 100, max: 2000 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: {
      checkin: checkinDate.toISOString().split('T')[0],
      checkout: checkoutDate.toISOString().split('T')[0],
    },
    additionalneeds: faker.helpers.arrayElement([
      'Breakfast',
      'Late Checkout',
      'Mini Bar',
      'WiFi',
    ]),
  };
};
