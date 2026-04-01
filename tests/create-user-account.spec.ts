import { test, expect, request } from '@playwright/test';

test('Verify user can create an account with valid details.', async ({ request }) => {
  const response = await request.post('/api/users', {
    data: { username: 'testuser', password: 'Test123!' },
    headers: { 'Content-Type': 'application/json' }
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toHaveProperty('id');
});