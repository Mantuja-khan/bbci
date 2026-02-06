import { z } from 'zod';

// Phone validation regex (Indian phone numbers)
const phoneRegex = /^[6-9]\d{9}$/;

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pincode validation (6 digits)
const pincodeRegex = /^\d{6}$/;

// Personal Details Schema
export const personalDetailsSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100, 'Full name must be less than 100 characters'),
  email: z.string().trim().regex(emailRegex, 'Please enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit phone number'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['male', 'female', 'others'], { errorMap: () => ({ message: 'Please select a gender' }) }),
});

// Guardian Details Schema
export const guardianDetailsSchema = z.object({
  guardianName: z.string().trim().min(2, 'Guardian name must be at least 2 characters').max(100, 'Guardian name must be less than 100 characters'),
  guardianPhone: z.string().regex(phoneRegex, 'Please enter a valid 10-digit phone number'),
  guardianOccupation: z.string().trim().min(2, 'Occupation is required').max(100, 'Occupation must be less than 100 characters'),
  relationship: z.enum(['father', 'mother', 'brother', 'sister', 'other'], { errorMap: () => ({ message: 'Please select a relationship' }) }),
  annualFamilyIncome: z.string().trim().min(1, 'Annual family income is required'),
});

// Address Schema
export const addressSchema = z.object({
  address: z.string().trim().min(10, 'Address must be at least 10 characters').max(200, 'Address must be less than 200 characters'),
  state: z.string().trim().min(2, 'State is required'),
  district: z.string().trim().min(2, 'District is required'),
  city: z.string().trim().min(2, 'City is required'),
  pincode: z.string().regex(pincodeRegex, 'Please enter a valid 6-digit pincode'),
});

// Address Details Schema
export const addressDetailsSchema = z.object({
  correspondence: addressSchema,
  permanent: addressSchema,
  sameAsCorrespondence: z.boolean(),
});

// Step 1 Complete Schema
export const step1Schema = z.object({
  personal: personalDetailsSchema,
  guardian: guardianDetailsSchema,
  address: addressDetailsSchema,
});

// Academic Info Schema
export const academicInfoSchema = z.object({
  universityName: z.string().trim().min(2, 'University name is required'),
  collegeName: z.string().trim().min(2, 'College name is required'),
  stream: z.string().trim().min(2, 'Stream is required'),
  yearOfPassing: z.string().min(4, 'Year of passing is required'),
  percentage: z.string()
    .min(1, 'Percentage is required')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 0 && num <= 100;
    }, 'Percentage must be between 0 and 100'),
});

// School Info Schema
export const schoolInfoSchema = z.object({
  board: z.string().trim().min(2, 'Board is required'),
  schoolName: z.string().trim().min(2, 'School name is required'),
  stream: z.string().trim().min(2, 'Stream is required'),
  yearOfPassing: z.string().min(4, 'Year of passing is required'),
  percentage: z.string()
    .min(1, 'Percentage is required')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 0 && num <= 100;
    }, 'Percentage must be between 0 and 100'),
});

// Step 2 Complete Schema
export const step2Schema = z.object({
  graduation: academicInfoSchema,
  class12: schoolInfoSchema,
  class10: schoolInfoSchema,
});

// File validation
export const validateFile = (file: File, maxSizeMB: number = 5): { valid: boolean; error?: string } => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only JPG, PNG, and PDF files are allowed' };
  }

  const maxSize = maxSizeMB * 1024 * 1024; // Convert to bytes
  if (file.size > maxSize) {
    return { valid: false, error: `File size must be less than ${maxSizeMB}MB` };
  }

  return { valid: true };
};

// Validation helper functions
export const validateStep1 = (data: { personal: any; guardian: any; address: any }) => {
  return step1Schema.safeParse(data);
};

export const validateStep2 = (data: { graduation: any; class12: any; class10: any }) => {
  return step2Schema.safeParse(data);
};

export const validateStep3 = (documents: {
  graduationMarksheet: { file: File | null };
  panCard: { file: File | null };
  aadhaarCard: { file: File | null };
  passportPhoto: { file: File | null };
}) => {
  const errors: Record<string, string> = {};
  
  if (!documents.graduationMarksheet.file) {
    errors.graduationMarksheet = 'Graduation marksheet is required';
  }
  if (!documents.panCard.file) {
    errors.panCard = 'PAN Card is required';
  }
  if (!documents.aadhaarCard.file) {
    errors.aadhaarCard = 'Aadhaar Card is required';
  }
  if (!documents.passportPhoto.file) {
    errors.passportPhoto = 'Passport size photo is required';
  }

  return {
    success: Object.keys(errors).length === 0,
    errors,
  };
};

// Get validation errors as flat object for form display
export const getFieldErrors = (result: z.SafeParseReturnType<any, any>): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!result.success) {
    result.error.errors.forEach((err) => {
      const path = err.path.join('.');
      errors[path] = err.message;
    });
  }
  return errors;
};
