// import { create } from 'zustand';
// import { ACTIVE_REQUEST, ServiceType } from '../utils/dummyData';

// export type RequestStatus =
//   | 'idle'
//   | 'requesting'
//   | 'matching'
//   | 'matched'
//   | 'en_route'
//   | 'arrived'
//   | 'completed'
//   | 'cancelled';

// interface RequestStore {
//   status:           RequestStatus;
//   serviceType:      ServiceType | null;
//   issueDescription: string;
//   activeRequest:    typeof ACTIVE_REQUEST | null;
//   eta:              number;

//   setServiceType:   (type: ServiceType) => void;
//   setIssue:         (desc: string) => void;
//   startRequest:     () => void;
//   startMatching:    () => void;
//   confirmMatch:     () => void;
//   startEnRoute:     () => void;
//   markArrived:      () => void;
//   completeJob:      () => void;
//   cancelRequest:    () => void;
//   resetRequest:     () => void;
// }

// export const useRequestStore = create<RequestStore>((set) => ({
//   status:           'idle',
//   serviceType:      null,
//   issueDescription: '',
//   activeRequest:    null,
//   eta:              4,

//   setServiceType: (type)  => set({ serviceType: type }),
//   setIssue:       (desc)  => set({ issueDescription: desc }),

//   startRequest:  () => set({ status: 'requesting' }),
//   startMatching: () => set({ status: 'matching', activeRequest: ACTIVE_REQUEST }),
//   confirmMatch:  () => set({ status: 'matched', eta: 4 }),
//   startEnRoute:  () => set({ status: 'en_route', eta: 4 }),
//   markArrived:   () => set({ status: 'arrived', eta: 0 }),
//   completeJob:   () => set({ status: 'completed' }),
//   cancelRequest: () => set({ status: 'cancelled', activeRequest: null }),
//   resetRequest:  () => set({ status: 'idle', serviceType: null, issueDescription: '', activeRequest: null, eta: 4 }),
// }));


import { create } from 'zustand';
import { apiCall } from '../utils/api';

export type ServiceType = 'mechanic' | 'vulcanizer' | 'tow';

export type RequestStatus =
  | 'idle'
  | 'pending'
  | 'accepted'
  | 'en_route'
  | 'arrived'
  | 'completed'
  | 'cancelled';

export interface ActiveRequest {
  _id:         string;
  serviceType: ServiceType;
  status:      RequestStatus;
  description: string;
  code:        string;
  location: {
    address:     string;
    coordinates: [number, number];
  };
  providerId: {
    _id:         string;
    businessName:string;
    serviceType: ServiceType;
    rating:      number;
    location:    any;
  } | null;
  userId: {
    _id:         string;
    firstName:   string;
    lastName:    string;
    phoneNumber: string;
  };
  estimatedCost: number | null;
  finalCost:     number | null;
  timeline:      any;
}

interface RequestStore {
  status:        RequestStatus;
  serviceType:   ServiceType | null;
  activeRequest: ActiveRequest | null;
  isLoading:     boolean;
  error:         string | null;

  setServiceType:    (type: ServiceType) => void;
  createRequest:     (token: string, data: { serviceType: ServiceType; description: string; longitude: number; latitude: number; address: string }) => Promise<void>;
  pollRequestStatus: (token: string, requestId: string) => Promise<void>;
  cancelRequest:     (token: string, requestId: string, reason?: string) => Promise<void>;
  submitRating:      (token: string, data: { requestId: string; providerId: string; rating: number; tags: string[]; comment: string }) => Promise<void>;
  fetchMyRequests:   (token: string) => Promise<ActiveRequest[]>;
  resetRequest:      () => void;
  clearError:        () => void;
}

export const useRequestStore = create<RequestStore>((set, get) => ({
  status:        'idle',
  serviceType:   null,
  activeRequest: null,
  isLoading:     false,
  error:         null,

  setServiceType: (type) => set({ serviceType: type }),

  createRequest: async (token, data) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/requests', {
        method: 'POST',
        token,
        body: data,
      });
      set({
        activeRequest: response.data.request,
        status:        'pending',
        isLoading:     false,
      });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  pollRequestStatus: async (token, requestId) => {
    try {
      const response = await apiCall(`/requests/${requestId}`, {
        method: 'GET',
        token,
      });
      const request: ActiveRequest = response.data.request;
      set({
        activeRequest: request,
        status:        request.status as RequestStatus,
      });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  cancelRequest: async (token, requestId, reason) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall(`/requests/${requestId}/cancel`, {
        method: 'PATCH',
        token,
        body: { cancelReason: reason ?? '' },
      });
      set({ status: 'cancelled', isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  submitRating: async (token, data) => {
    set({ isLoading: true, error: null });
    try {
      await apiCall('/ratings', {
        method: 'POST',
        token,
        body: data,
      });
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  fetchMyRequests: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiCall('/requests/my-requests', {
        method: 'GET',
        token,
      });
      set({ isLoading: false });
      return response.data.requests;
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      return [];
    }
  },

  resetRequest: () => set({
    status:        'idle',
    serviceType:   null,
    activeRequest: null,
    error:         null,
  }),

  clearError: () => set({ error: null }),
}));