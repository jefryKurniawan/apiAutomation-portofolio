// tests/negative/error-handling.test.ts
import axios from 'axios';

const BASE_URL = 'https://api.restful-api.dev/objects';

describe('Negative Scenarios: Error Handling & Edge Cases', () => {
  
  test('GET non-existent ID should return 404', async () => {
    try {
      await axios.get(`${BASE_URL}/invalid-id-123`);
      fail('Expected 404 Not Found');
    } catch (error: any) {
      expect(error.response?.status).toBe(404);
    }
  });

  test('DELETE non-existent ID should return 404', async () => {
    try {
      await axios.delete(`${BASE_URL}/does-not-exist`);
      fail('Expected 404 Not Found');
    } catch (error: any) {
      expect(error.response?.status).toBe(404);
    }
  });

  test('Request with very low timeout should throw network error', async () => {
    try {
      // Paksa timeout biar catch block jalan
      await axios.get(`${BASE_URL}`, { timeout: 1 });
      fail('Expected timeout error');
    } catch (error: any) {
      // Axios lempar code 'ECONNABORTED' saat timeout
      expect(error.code).toBe('ECONNABORTED');
    }
  });

});