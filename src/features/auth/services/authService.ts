import { httpClient } from '@/shared/services/httpClient';
import { LoginRequest, LoginResponse } from '../types/auth.types';

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await httpClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  async refreshToken(refreshToken: string): Promise<LoginResponse> {
    const response = await httpClient.post<LoginResponse>('/auth/refresh', { refreshToken });
    return response.data;
  },

  async logout(): Promise<void> {
    await httpClient.post('/auth/logout').catch(() => {
      // Ignorar errores en logout
    });
  },
};
