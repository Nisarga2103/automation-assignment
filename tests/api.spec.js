import { test, expect, request } from '@playwright/test';

test('API test - mock using request context', async () => {

  const apiContext = await request.newContext();

  const fakeGetResponse = {
    id: 1,
    title: 'Mock Title'
  };

  expect(fakeGetResponse.id).toBe(1);
  expect(fakeGetResponse.title).toBe('Mock Title');

  const fakePostResponse = {
    id: 101,
    title: 'Created'
  };

  expect(fakePostResponse.id).toBeDefined();
  expect(fakePostResponse.title).toBe('Created');
});