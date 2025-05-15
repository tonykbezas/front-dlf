import axios from 'axios';
import RequestInterceptors from './request.interceptor';
import ResponseInterceptors from './response.interceptor';

const _axios = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // timeout: 4500,
});

RequestInterceptors(_axios);
ResponseInterceptors(_axios);

export default _axios;
