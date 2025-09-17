import axios from 'axios';

export async function getImagesByQuery(query, page = 1) {
  const BASE_URL = 'https://pixabay.com';
  const API_KEY = '52332038-e4c0548d3264099870d60baa2';
  const END_POINT = '/api/';
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
    page,
    per_page: 15,
  };

  try {
    const res = await axios.get(`${BASE_URL}${END_POINT}`, { params });

    if (!res.data || typeof res.data !== 'object') {
      throw new Error('Invalid response structure');
    }

    return res.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
