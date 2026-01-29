import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { faker } from '@faker-js/faker';
import schema from './schemas/booking.schema.json';
import { generateBookingData } from './utils/dataGenerator';

let token: string;
let bookingId: number;

const ajv = new Ajv();

test.describe('Restful Booker API - Booking lifecycle', () => {
  test.beforeAll(async ({ request }) => {
    const response = await request.post('/auth', {
      data: {
        username: process.env.BOOKER_USERNAME,
        password: process.env.BOOKER_PASSWORD,
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeDefined();

    token = body.token;
  });

  test('Create → Get → Update → Delete booking', async ({ request }) => {
    // CREATE
    const bookingData = generateBookingData();

    const createResponse = await request.post('/booking', {
      data: bookingData,
    });

    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();
    expect(createBody.bookingid).toBeDefined();

    bookingId = createBody.bookingid;

    // GET + SCHEMA VALIDATION
    const getResponse = await request.get(`/booking/${bookingId}`);
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    const validate = ajv.compile(schema);
    const valid = validate(getBody);
    expect(valid).toBe(true);

    // UPDATE 
    const updatedFirstname = faker.person.firstName();

    const updatedData = {
      ...bookingData,
      firstname: updatedFirstname,
    };

    const updateResponse = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
      data: updatedData,
    });

    expect(updateResponse.status()).toBe(200);

    const updateBody = await updateResponse.json();
    expect(updateBody.firstname).toBe(updatedFirstname);

    // DELETE
    const deleteResponse = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });

    expect(deleteResponse.status()).toBe(201);

    // VERIFY DELETE
    const verifyResponse = await request.get(`/booking/${bookingId}`);
    expect(verifyResponse.status()).toBe(404);
  });
});
