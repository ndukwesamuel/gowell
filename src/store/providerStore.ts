import { create } from 'zustand';
import { apiCall } from '../utils/api';

export interface ProviderProfile {
  _id:         string;
  userId:      string;
  serviceType: string;
  businessName:string;
  status:      'online' | 'offline' | 'busy';
  isVerified:  boolean;
  rating:      number;
  totalJobs:   number;
  earnings: {
    total:   number;
    pending: number;
  };
}

export interface AvailableRequest {
  _id:         string;
  serviceType: string;
  status:      string;
  description: string;
  code:        string;
  location: {
    address:     string;
    coordinates: [number, number];
  };
  userId: {
    _id:         string;
    firstName:   string;
    lastName:    string;
    phoneNumber: string;
  };
}

interface ProviderStore {
  profile:           ProviderProfile | null;
  availableRequests: AvailableRequest[];
  activeJob:         AvailableRequest | null;
  jobSummary:        any | null;
  isLoading:         boolean;
  error:             string | null;

  registerProvider: (token: string, data: { serviceType: string; businessName: string }) => Promise<void>;
  fetchProfile:     (token: string) => Promise<void>;
  updateStatus:     (token: string, status: 'online' | 'offline' | 'busy') => Promise<void>;
  updateLocation:   (token: string, longitude: number, latitude: number) => Promise<void>;
  fetchAvailable:   (token: string) => Promise<void>;
  acceptRequest:    (token: string, requestId: string) => Promise<void>;
  markEnRoute:      (token: string, requestId: string) => Promise<void>;
  markArrived:      (token: string, requestId: string) => Promise<void>;
  completeJob:      (token: string, requestId: string, finalCost: number) => Promise<void>;
  fetchMyJobs:      (token: string) => Promise<AvailableRequest[]>;
  setActiveJob:     (job: AvailableRequest | null) => void;
  clearError:       () => void;
}

export const useProviderStore = create<ProviderStore>((set) => ({
  profile:           null,
  availableRequests: [],
  activeJob:         null,
  jobSummary:        null,
  isLoading:         false,
  error:             null,

  registerProvider: async (token, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/providers/register', { method: 'POST', token, body: data });
      set({ profile: response.data.provider, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  fetchProfile: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/providers/me', { method: 'GET', token });
      set({ profile: response.data.provider, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
    }
  },

  updateStatus: async (token, status) => {
    try {
      await apiCall('/providers/me/status', { method: 'PATCH', token, body: { status } });
      set((s) => ({ profile: s.profile ? { ...s.profile, status } : null }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  updateLocation: async (token, longitude, latitude) => {
    try {
      await apiCall('/providers/me/location', { method: 'PATCH', token, body: { longitude, latitude } });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  fetchAvailable: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/requests/available', { method: 'GET', token });
      set({ availableRequests: response.data.requests ?? [], isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message, availableRequests: [] });
    }
  },

  acceptRequest: async (token, requestId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall(`/requests/${requestId}/accept`, { method: 'PATCH', token });
      set({ activeJob: response.data.request, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  markEnRoute: async (token, requestId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall(`/requests/${requestId}/en-route`, { method: 'PATCH', token });
      set({ activeJob: response.data.request, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  markArrived: async (token, requestId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall(`/requests/${requestId}/arrived`, { method: 'PATCH', token });
      set({ activeJob: response.data.request, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  completeJob: async (token, requestId, finalCost) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall(`/requests/${requestId}/complete`, { method: 'PATCH', token, body: { finalCost } });
      set({ activeJob: null, jobSummary: response.data.summary, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  fetchMyJobs: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/requests/provider-requests', { method: 'GET', token });
      set({ isLoading: false });
      return response.data.requests ?? [];
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      return [];
    }
  },

  setActiveJob: (job) => set({ activeJob: job }),
  clearError:   () => set({ error: null }),
}));
