import axios from 'axios';
const BASE_URL = 'https://69cdc60e33a09f831b7c816b.mockapi.io/'; 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;