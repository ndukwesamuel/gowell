import { create } from 'zustand';
import { apiCall } from '../utils/api';

type UserMode = 'user' | 'provider' | null;

interface UserData {
  id:          string;
  firstName:   string;
  lastName:    string;
  email:       string;
  phoneNumber: string;
  roles:       string[];
  isVerified:  boolean;
}

interface AuthState {
  isLoggedIn:  boolean;
  userMode:    UserMode;
  token:       string | null;
  user:        UserData | null;
  isLoading:   boolean;
  error:       string | null;

  register:        (data: RegisterData) => Promise<void>;
  login:           (email: string, password: string, mode: 'user' | 'provider') => Promise<void>;
  verifyOTP:       (email: string, otp: string) => Promise<void>;
  sendOTP:         (email: string) => Promise<void>;
  forgotPassword:  (email: string) => Promise<void>;
  resetPassword:   (email: string, otp: string, password: string) => Promise<void>;
  logout:          () => void;
  clearError:      () => void;
}

interface RegisterData {
  firstName:   string;
  lastName:    string;
  email:       string;
  phoneNumber: string;
  password:    string;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isLoggedIn:  false,
  userMode:    null,
  token:       null,
  user:        null,
  isLoading:   false,
  error:       null,

  register: async (data: RegisterData) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/auth/register', {
        method: 'POST',
        body: data,
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  login: async (email: string, password: string, mode: 'user' | 'provider') => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/auth/login', {
        method: 'POST',
        body: { email, password },
      });

      const { user, token } = response.data;

      set({
        isLoggedIn: true,
        userMode:   mode,
        token,
        user,
        isLoading:  false,
        error:      null,
      });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  verifyOTP: async (email: string, otp: string) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/auth/verify-otp', {
        method: 'POST',
        body: { email, otp },
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  sendOTP: async (email: string) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/auth/send-otp', {
        method: 'POST',
        body: { email },
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  forgotPassword: async (email: string) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/auth/forgot-password', {
        method: 'POST',
        body: { email },
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  resetPassword: async (email: string, otp: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/auth/reset-password', {
        method: 'POST',
        body: { email, otp, password },
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  logout: () => set({
    isLoggedIn: false,
    userMode:   null,
    token:      null,
    user:       null,
    error:      null,
  }),

  clearError: () => set({ error: null }),
}));