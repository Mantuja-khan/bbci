import axios from 'axios';
import { RegistrationFormData, Application } from '@/types/registration';

// Configure your backend URL here
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// User Registration APIs
export const registerUser = async (formData: RegistrationFormData): Promise<{ applicationId: string; message: string }> => {
  // For demo without backend, simulate registration
  if (!API_BASE_URL.includes('localhost') || !import.meta.env.VITE_API_BASE_URL) {
    // Simulate API response
    await new Promise(resolve => setTimeout(resolve, 1500));
    const applicationId = `APP${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    return { applicationId, message: 'Registration successful!' };
  }
  
  const response = await api.post('/register-user', formData);
  return response.data;
};

export const uploadDocuments = async (
  applicationId: string,
  documents: FormData,
  onProgress?: (progress: number) => void
): Promise<{ success: boolean; urls: Record<string, string> }> => {
  // For demo without backend, simulate upload
  if (!API_BASE_URL.includes('localhost') || !import.meta.env.VITE_API_BASE_URL) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      success: true,
      urls: {
        graduationMarksheet: 'https://example.com/graduation.pdf',
        panCard: 'https://example.com/pan.pdf',
        aadhaarCard: 'https://example.com/aadhaar.pdf',
        passportPhoto: 'https://example.com/photo.jpg',
      },
    };
  }

  const response = await api.post(`/upload-documents/${applicationId}`, documents, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (progressEvent.total && onProgress) {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(progress);
      }
    },
  });
  return response.data;
};

// Admin APIs
export const adminLogin = async (email: string, password: string): Promise<{ token: string; user: { id: string; name: string; email: string } }> => {
  // For demo without backend, simulate login
  if (!API_BASE_URL.includes('localhost') || !import.meta.env.VITE_API_BASE_URL) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (email === 'admin@example.com' && password === 'admin123') {
      const token = 'demo_token_' + Date.now();
      localStorage.setItem('admin_token', token);
      return {
        token,
        user: { id: '1', name: 'Admin User', email: 'admin@example.com' },
      };
    }
    throw new Error('Invalid credentials');
  }

  const response = await api.post('/admin/login', { email, password });
  localStorage.setItem('admin_token', response.data.token);
  return response.data;
};

export const adminLogout = () => {
  localStorage.removeItem('admin_token');
};

export const getApplications = async (params?: {
  search?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  limit?: number;
}): Promise<{ applications: Application[]; total: number; page: number; totalPages: number }> => {
  // For demo without backend, return mock data
  if (!API_BASE_URL.includes('localhost') || !import.meta.env.VITE_API_BASE_URL) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockApplications: Application[] = [
      {
        id: '1',
        applicationId: 'APP2024001ABC',
        personal: {
          fullName: 'Rahul Sharma',
          email: 'rahul.sharma@email.com',
          phone: '9876543210',
          dateOfBirth: '1998-05-15',
          gender: 'male',
        },
        guardian: {
          guardianName: 'Vijay Sharma',
          guardianPhone: '9876543211',
          guardianOccupation: 'Business',
          relationship: 'father',
          annualFamilyIncome: '500000-1000000',
        },
        address: {
          correspondence: {
            address: '123 Main Street, Sector 21',
            state: 'Maharashtra',
            district: 'Mumbai',
            city: 'Mumbai',
            pincode: '400001',
          },
          permanent: {
            address: '123 Main Street, Sector 21',
            state: 'Maharashtra',
            district: 'Mumbai',
            city: 'Mumbai',
            pincode: '400001',
          },
          sameAsCorrespondence: true,
        },
        academic: {
          graduation: {
            universityName: 'Mumbai University',
            collegeName: 'XYZ College',
            stream: 'Computer Science',
            yearOfPassing: '2020',
            percentage: '78.5',
          },
          class12: {
            board: 'CBSE',
            schoolName: 'ABC School',
            stream: 'Science',
            yearOfPassing: '2016',
            percentage: '85.2',
          },
          class10: {
            board: 'CBSE',
            schoolName: 'ABC School',
            stream: 'General',
            yearOfPassing: '2014',
            percentage: '88.0',
          },
        },
        documentUrls: {
          graduationMarksheet: 'https://example.com/docs/graduation1.pdf',
          panCard: 'https://example.com/docs/pan1.pdf',
          aadhaarCard: 'https://example.com/docs/aadhaar1.pdf',
          passportPhoto: 'https://example.com/docs/photo1.jpg',
        },
        status: 'pending',
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
      },
      {
        id: '2',
        applicationId: 'APP2024002DEF',
        personal: {
          fullName: 'Priya Patel',
          email: 'priya.patel@email.com',
          phone: '9876543220',
          dateOfBirth: '1999-08-22',
          gender: 'female',
        },
        guardian: {
          guardianName: 'Ramesh Patel',
          guardianPhone: '9876543221',
          guardianOccupation: 'Doctor',
          relationship: 'father',
          annualFamilyIncome: '1000000-2000000',
        },
        address: {
          correspondence: {
            address: '456 Park Avenue',
            state: 'Gujarat',
            district: 'Ahmedabad',
            city: 'Ahmedabad',
            pincode: '380001',
          },
          permanent: {
            address: '456 Park Avenue',
            state: 'Gujarat',
            district: 'Ahmedabad',
            city: 'Ahmedabad',
            pincode: '380001',
          },
          sameAsCorrespondence: true,
        },
        academic: {
          graduation: {
            universityName: 'Gujarat University',
            collegeName: 'LMN College',
            stream: 'Commerce',
            yearOfPassing: '2021',
            percentage: '82.3',
          },
          class12: {
            board: 'Gujarat Board',
            schoolName: 'PQR School',
            stream: 'Commerce',
            yearOfPassing: '2017',
            percentage: '79.5',
          },
          class10: {
            board: 'Gujarat Board',
            schoolName: 'PQR School',
            stream: 'General',
            yearOfPassing: '2015',
            percentage: '84.0',
          },
        },
        documentUrls: {
          graduationMarksheet: 'https://example.com/docs/graduation2.pdf',
          panCard: 'https://example.com/docs/pan2.pdf',
          aadhaarCard: 'https://example.com/docs/aadhaar2.pdf',
          passportPhoto: 'https://example.com/docs/photo2.jpg',
        },
        status: 'approved',
        createdAt: '2024-01-14T14:45:00Z',
        updatedAt: '2024-01-16T09:15:00Z',
      },
      {
        id: '3',
        applicationId: 'APP2024003GHI',
        personal: {
          fullName: 'Amit Kumar',
          email: 'amit.kumar@email.com',
          phone: '9876543230',
          dateOfBirth: '1997-12-10',
          gender: 'male',
        },
        guardian: {
          guardianName: 'Suresh Kumar',
          guardianPhone: '9876543231',
          guardianOccupation: 'Teacher',
          relationship: 'father',
          annualFamilyIncome: '300000-500000',
        },
        address: {
          correspondence: {
            address: '789 Lake View Road',
            state: 'Delhi',
            district: 'New Delhi',
            city: 'New Delhi',
            pincode: '110001',
          },
          permanent: {
            address: '321 Village Road',
            state: 'Uttar Pradesh',
            district: 'Lucknow',
            city: 'Lucknow',
            pincode: '226001',
          },
          sameAsCorrespondence: false,
        },
        academic: {
          graduation: {
            universityName: 'Delhi University',
            collegeName: 'St. Stephens College',
            stream: 'Arts',
            yearOfPassing: '2019',
            percentage: '75.0',
          },
          class12: {
            board: 'UP Board',
            schoolName: 'Government School',
            stream: 'Arts',
            yearOfPassing: '2015',
            percentage: '72.5',
          },
          class10: {
            board: 'UP Board',
            schoolName: 'Government School',
            stream: 'General',
            yearOfPassing: '2013',
            percentage: '78.0',
          },
        },
        documentUrls: {
          graduationMarksheet: 'https://example.com/docs/graduation3.pdf',
          panCard: 'https://example.com/docs/pan3.pdf',
          aadhaarCard: 'https://example.com/docs/aadhaar3.pdf',
          passportPhoto: 'https://example.com/docs/photo3.jpg',
        },
        status: 'rejected',
        createdAt: '2024-01-13T08:20:00Z',
        updatedAt: '2024-01-15T16:30:00Z',
      },
    ];

    // Apply filters
    let filtered = [...mockApplications];
    
    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(app => 
        app.personal.fullName.toLowerCase().includes(search) ||
        app.personal.phone.includes(search) ||
        app.applicationId.toLowerCase().includes(search)
      );
    }
    
    if (params?.status && params.status !== 'all') {
      filtered = filtered.filter(app => app.status === params.status);
    }

    return {
      applications: filtered,
      total: filtered.length,
      page: params?.page || 1,
      totalPages: Math.ceil(filtered.length / (params?.limit || 10)),
    };
  }

  const response = await api.get('/admin/applications', { params });
  return response.data;
};

export const getApplicationById = async (id: string): Promise<Application> => {
  // For demo, return mock data
  const result = await getApplications();
  const application = result.applications.find(app => app.id === id);
  if (!application) {
    throw new Error('Application not found');
  }
  return application;
};

export const updateApplicationStatus = async (
  id: string,
  status: 'pending' | 'approved' | 'rejected'
): Promise<Application> => {
  // For demo without backend
  if (!API_BASE_URL.includes('localhost') || !import.meta.env.VITE_API_BASE_URL) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const application = await getApplicationById(id);
    return { ...application, status, updatedAt: new Date().toISOString() };
  }

  const response = await api.patch(`/admin/application/${id}/status`, { status });
  return response.data;
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('admin_token');
};
