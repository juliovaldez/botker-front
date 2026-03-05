import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'react-toastify';

// En desarrollo (Docker / Vite dev server) usa URL relativa para que el proxy reenvíe al backend
const API_URL = import.meta.env.DEV
  ? '/api/v1'
  : (import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1');

class HttpClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Adjuntar JWT a cada petición
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('accessToken');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Manejo de respuestas: refresh token si expira (401/403)
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        if (
          (error.response?.status === 401 || error.response?.status === 403) &&
          !originalRequest.url?.includes('/auth/login') &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;
          try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
              const base = API_URL.startsWith('/') ? `${window.location.origin}${API_URL}` : API_URL;
              const res = await axios.post(`${base}/auth/refresh`, { refreshToken });
              const { accessToken } = res.data;
              localStorage.setItem('accessToken', accessToken);
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
              }
              return this.client(originalRequest);
            }
          } catch {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            window.location.href = '/';
            return Promise.reject(error);
          }
        }

        const message = (error.response?.data as any)?.message || error.message || 'Error en la solicitud';
        if (error.response?.status !== 401 && error.response?.status !== 403) {
          toast.error(message);
        }

        return Promise.reject(error);
      }
    );
  }

  public getInstance(): AxiosInstance {
    return this.client;
  }
}

export const httpClient = new HttpClient().getInstance();
