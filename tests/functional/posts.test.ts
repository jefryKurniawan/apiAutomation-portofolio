import axios from 'axios';
import type { Post } from '../../types/api.types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Functional test: validasi response API basic (status, structure, data type)
describe('Functional: Posts API', () => {
  
  test('GET /posts should return 200 and array', async () => {
    // fetch list posts, pake type Post[] biar VS Code bantu autocomplete
    const response = await axios.get<Post[]>(`${BASE_URL}/posts`);
    
    expect(response.status).toBe(200);

    // response harus array, bukan object/single item
    expect(Array.isArray(response.data)).toBe(true);

    // validasi struktur data pertama
    expect(response.data[0]).toHaveProperty('id');
    expect(response.data[0]).toHaveProperty('title');
  });

  test('GET /posts/1 should return correct ID', async () => {
    // fetch single post by ID
    const response = await axios.get<Post>(`${BASE_URL}/posts/1`);
    
    expect(response.status).toBe(200);
    expect(response.data.id).toBe(1);
    expect(typeof response.data.title).toBe('string');
  });

});