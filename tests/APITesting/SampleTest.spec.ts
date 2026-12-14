
import { test, expect } from '@playwright/test';

test('GET - Get All Products List', async ({ playwright }) => {

 const api = await playwright.request.newContext({
    ignoreHTTPSErrors: true
  });

  const response = await api.get(
    'https://automationexercise.com/api/productsList'
  );

  // Validate status code
  expect(response.status()).toBe(200);

  // Get response body
  const responseBody = await response.json();

  // Validate response
  expect(responseBody.responseCode).toBe(200);
  expect(responseBody.products).toBeTruthy();
  expect(responseBody.products.length).toBeGreaterThan(0);

  // Print total products
  console.log('Total Products:', responseBody.products.length);

 // await api.dispose();
});
