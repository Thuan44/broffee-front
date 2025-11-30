import { env } from '@/config/env';
import { is } from 'zod/locales';

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

export class ApiClientError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.errors = errors;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (response.status === 401) {
    let payload;
    try {
      payload = await response.json();
    } catch {
      payload = { message: response.statusText || 'Non autorisé', status: 401 };
    }
    localStorage.clear();
    if (payload.message === 'Unauthorized') {
      window.location.href = '/connexion';
    }
    throw new ApiClientError(payload.message, 401, payload.errors);
  }

  if (!response.ok) {
    let payload;
    try {
      payload = await response.json();
    } catch {
      payload = {
        message: response.statusText || 'Erreur',
        status: response.status,
      };
    }
    throw new ApiClientError(payload.message, payload.status, payload.errors);
  }

  if (response.status === 204) return undefined as T;

  const txt = await response.text();
  if (!txt) return undefined as T;

  try {
    return JSON.parse(txt) as T;
  } catch {
    return txt as unknown as T;
  }
}

function getAuthHeaders(isFormData = false): HeadersInit {
  const token = localStorage.getItem('auth_token');
  const headers: HeadersInit = isFormData
    ? {}
    : {
        'Content-Type': 'application/json',
      };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
}

export const apiClient = {
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${env.API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse<T>(response);
  },

  async post<T>(
    endpoint: string,
    data?: unknown,
    isFormData = false
  ): Promise<T> {
    const response = await fetch(`${env.API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: isFormData ? getAuthHeaders(true) : getAuthHeaders(),
      body: data
        ? isFormData
          ? (data as FormData)
          : JSON.stringify(data)
        : undefined,
    });
    return handleResponse<T>(response);
  },

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    const response = await fetch(`${env.API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(response);
  },

  async patch<T>(
    endpoint: string,
    data?: unknown,
    isFormData = false
  ): Promise<T> {
    const response = await fetch(`${env.API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: isFormData ? getAuthHeaders(true) : getAuthHeaders(),
      body: data
        ? isFormData
          ? (data as FormData)
          : JSON.stringify(data)
        : undefined,
    });
    return handleResponse<T>(response);
  },

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${env.API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse<T>(response);
  },
};
