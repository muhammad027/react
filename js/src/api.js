import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/recipes';

export const recipes_api = axios.create({
  baseURL: BASE_URL,
  timeout: 3000,
});

