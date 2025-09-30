// src/utils/request.ts
import axios,{ type AxiosInstance }  from 'axios';

// 创建 axios 实例
const service: AxiosInstance = axios.create({
  baseURL:  'http://localhost:5173/api', // 修改为你自己的后端地址
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 可添加 token 等
    // const token = localStorage.getItem('token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('请求失败:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default service;
