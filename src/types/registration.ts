// Registration form types

export type BankType = 'axis' | 'hdfc' | '';

export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'others' | '';
}

export interface GuardianDetails {
  guardianName: string;
  guardianPhone: string;
  guardianOccupation: string;
  relationship: 'father' | 'mother' | 'brother' | 'sister' | 'other' | '';
  annualFamilyIncome: string;
}

export interface Address {
  address: string;
  state: string;
  district: string;
  city: string;
  pincode: string;
}

export interface AddressDetails {
  correspondence: Address;
  permanent: Address;
  sameAsCorrespondence: boolean;
}

export interface AcademicInfo {
  universityName: string;
  collegeName: string;
  stream: string;
  yearOfPassing: string;
  percentage: string;
}

export interface SchoolInfo {
  board: string;
  schoolName: string;
  stream: string;
  yearOfPassing: string;
  percentage: string;
}

export interface AcademicDetails {
  graduation: AcademicInfo;
  class12: SchoolInfo;
  class10: SchoolInfo;
}

export interface DocumentFile {
  file: File | null;
  preview: string;
  uploadProgress: number;
  uploaded: boolean;
}

export interface DocumentDetails {
  graduationMarksheet: DocumentFile;
  panCard: DocumentFile;
  aadhaarCard: DocumentFile;
  passportPhoto: DocumentFile;
}

export interface RegistrationFormData {
  personal: PersonalDetails;
  guardian: GuardianDetails;
  address: AddressDetails;
  academic: AcademicDetails;
  documents: DocumentDetails;
}

export interface ApplicationStatus {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  updatedAt: string;
}

// Admin types
export interface Application {
  id: string;
  applicationId: string;
  personal: PersonalDetails;
  guardian: GuardianDetails;
  address: AddressDetails;
  academic: AcademicDetails;
  documentUrls: {
    graduationMarksheet: string;
    panCard: string;
    aadhaarCard: string;
    passportPhoto: string;
  };
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}

// Initial form state
export const initialDocumentFile: DocumentFile = {
  file: null,
  preview: '',
  uploadProgress: 0,
  uploaded: false,
};

export const initialAddress: Address = {
  address: '',
  state: '',
  district: '',
  city: '',
  pincode: '',
};

export const initialFormData: RegistrationFormData = {
  personal: {
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
  },
  guardian: {
    guardianName: '',
    guardianPhone: '',
    guardianOccupation: '',
    relationship: '',
    annualFamilyIncome: '',
  },
  address: {
    correspondence: { ...initialAddress },
    permanent: { ...initialAddress },
    sameAsCorrespondence: false,
  },
  academic: {
    graduation: {
      universityName: '',
      collegeName: '',
      stream: '',
      yearOfPassing: '',
      percentage: '',
    },
    class12: {
      board: '',
      schoolName: '',
      stream: '',
      yearOfPassing: '',
      percentage: '',
    },
    class10: {
      board: '',
      schoolName: '',
      stream: '',
      yearOfPassing: '',
      percentage: '',
    },
  },
  documents: {
    graduationMarksheet: { ...initialDocumentFile },
    panCard: { ...initialDocumentFile },
    aadhaarCard: { ...initialDocumentFile },
    passportPhoto: { ...initialDocumentFile },
  },
};
