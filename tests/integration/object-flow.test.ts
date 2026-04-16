import axios from 'axios';
import type { ApiObject } from '../../types/api.types';

const BASE_URL = 'https://api.restful-api.dev/objects';

// CRUD flow test: create => read => update => delete
describe('🔗 SIT: Object Management Flow (CRUD)', () => {
  
  // nyimpen ID dari POST buat dipake di test berikutnya
  let createdObjectId: string | undefined;

  test('POST /objects should create new object', async () => {
    // payload sesuai docs api.restful-api.dev
    const payload = {
      name: "MacBook Pro 16",
      data: { 
        year: 2024, 
        price: 2499.99 
      }
    };
    
    const response = await axios.post<ApiObject>(BASE_URL, payload);
    
    // cek status & response basic aja dulu
    expect(response.status).toBe(200);
    expect(response.data.name).toBe(payload.name);
    expect(response.data.id).toBeDefined();
    
    // simpen ID buat test selanjutnya
    createdObjectId = response.data.id;
  });

  test('GET /objects/{id} should retrieve created object', async () => {
    // safety check: pastikan ID udah ada
    expect(createdObjectId).toBeDefined();
    
    const response = await axios.get<ApiObject>(`${BASE_URL}/${createdObjectId}`);
    
    expect(response.status).toBe(200);
    expect(response.data.id).toBe(createdObjectId);
  });

  test('PUT /objects/{id} should update object', async () => {
    expect(createdObjectId).toBeDefined();
    
    // update nama & data aja, struktur sama kayak POST
    const updatePayload = {
      name: "MacBook Pro 16 - Updated",
      data: { 
        year: 2025, 
        price: 2399.99 
      }
    };
    
    const response = await axios.put<ApiObject>(
      `${BASE_URL}/${createdObjectId}`, 
      updatePayload
    );
    
    expect(response.status).toBe(200);
    expect(response.data.name).toBe(updatePayload.name); // harus udah berubah
  });

  test('DELETE /objects/{id} should remove object', async () => {
    expect(createdObjectId).toBeDefined();
    
    const response = await axios.delete(`${BASE_URL}/${createdObjectId}`);
    expect(response.status).toBe(200);
    
    // cek beneran kehapus: GET harus 404
    try {
      await axios.get(`${BASE_URL}/${createdObjectId}`);
      fail('Expected 404, but request succeeded'); // kalo gak error, berarti gagal
    } catch (error: any) {
      expect(error.response?.status).toBe(404); // ini yang diharapkan
    }
  });

});