import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface Note {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface CreateNoteData {
  title: string;
  body: string;
}

export interface UpdateNoteData {
  title?: string;
  body?: string;
}

export const authAPI = {
  login: (data: LoginData) => api.post<{ access_token: string; message?: string }>('/login', data),
  register: (data: RegisterData) => api.post<{ access_token: string }>('/register', data),
};

export const notesAPI = {
  getAll: () => api.get<Note[]>('/notes'),
  getOne: (id: number) => api.get<Note>(`/notes/${id}`),
  create: (data: CreateNoteData) => api.post<Note>('/notes', data),
  update: (id: number, data: UpdateNoteData) => api.patch<Note>(`/notes/${id}`, data),
  delete: (id: number) => api.delete<{ message: string }>(`/notes/${id}`),
};

export default api;

