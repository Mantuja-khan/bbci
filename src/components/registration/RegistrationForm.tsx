import { useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StepIndicator from './StepIndicator';
import Step1PersonalInfo from './Step1PersonalInfo';
import Step2AcademicInfo from './Step2AcademicInfo';
import Step3Documents from './Step3Documents';
import {
  RegistrationFormData,
  initialFormData,
  DocumentFile,
} from '@/types/registration';
import {
  validateStep1,
  validateStep2,
  validateStep3,
  getFieldErrors,
} from '@/utils/validation';
import { registerUser } from '@/services/api';
import { toast } from 'sonner';

const STEPS = [
  { number: 1, title: 'Personal Information', description: 'Your personal & guardian details' },
  { number: 2, title: 'Academic Information', description: 'Education qualifications' },
  { number: 3, title: 'Documents & Screening', description: 'Upload required documents' },
];

interface RegistrationFormProps {
  onSuccess: (applicationId: string) => void;
  selectedBank: 'axis' | 'hdfc';
}

const RegistrationForm = ({ onSuccess, selectedBank }: RegistrationFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Step 1 field changes
  const handleStep1Change = useCallback(
    (section: 'personal' | 'guardian' | 'address', field: string, value: string | boolean) => {
      setFormData((prev) => {
        if (section === 'personal') {
          return {
            ...prev,
            personal: { ...prev.personal, [field]: value },
          };
        }
        if (section === 'guardian') {
          return {
            ...prev,
            guardian: { ...prev.guardian, [field]: value },
          };
        }
        if (section === 'address') {
          // Handle nested address fields
          if (field.startsWith('correspondence.')) {
            const addressField = field.replace('correspondence.', '');
            return {
              ...prev,
              address: {
                ...prev.address,
                correspondence: {
                  ...prev.address.correspondence,
                  [addressField]: value,
                },
              },
            };
          }
          if (field.startsWith('permanent.')) {
            const addressField = field.replace('permanent.', '');
            return {
              ...prev,
              address: {
                ...prev.address,
                permanent: {
                  ...prev.address.permanent,
                  [addressField]: value,
                },
              },
            };
          }
          return {
            ...prev,
            address: { ...prev.address, [field]: value },
          };
        }
        return prev;
      });
      // Clear error for this field
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    },
    []
  );

  // Handle copying correspondence address to permanent
  const handleCopyAddress = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        permanent: { ...prev.address.correspondence },
        sameAsCorrespondence: true,
      },
    }));
  }, []);

  // Handle Step 2 field changes
  const handleStep2Change = useCallback(
    (section: 'graduation' | 'class12' | 'class10', field: string, value: string) => {
      setFormData((prev) => ({
        ...prev,
        academic: {
          ...prev.academic,
          [section]: {
            ...prev.academic[section],
            [field]: value,
          },
        },
      }));
      // Clear error for this field
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    },
    []
  );

  // Handle Step 3 document changes
  const handleStep3Change = useCallback(
    (field: keyof RegistrationFormData['documents'], value: DocumentFile) => {
      setFormData((prev) => ({
        ...prev,
        documents: {
          ...prev.documents,
          [field]: value,
        },
      }));
      // Clear error for this field
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    },
    []
  );

  // Validate current step
  const validateCurrentStep = useCallback((): boolean => {
    if (currentStep === 1) {
      const result = validateStep1({
        personal: formData.personal,
        guardian: formData.guardian,
        address: formData.address,
      });
      if (!result.success) {
        setErrors(getFieldErrors(result));
        toast.error('Please fill all required fields correctly');
        return false;
      }
    } else if (currentStep === 2) {
      const result = validateStep2(formData.academic);
      if (!result.success) {
        setErrors(getFieldErrors(result));
        toast.error('Please fill all required fields correctly');
        return false;
      }
    } else if (currentStep === 3) {
      const result = validateStep3(formData.documents);
      if (!result.success) {
        setErrors(result.errors);
        toast.error('Please upload all required documents');
        return false;
      }
    }
    setErrors({});
    return true;
  }, [currentStep, formData]);

  // Handle Next button
  const handleNext = useCallback(() => {
    if (!validateCurrentStep()) return;

    setCompletedSteps((prev) => {
      if (!prev.includes(currentStep)) {
        return [...prev, currentStep];
      }
      return prev;
    });
    setCurrentStep((prev) => Math.min(prev + 1, 3));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep, validateCurrentStep]);

  // Handle Previous button
  const handlePrevious = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(async () => {
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    try {
      const response = await registerUser(formData);
      toast.success('Registration submitted successfully!');
      onSuccess(response.applicationId);
    } catch (error) {
      toast.error('Failed to submit registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateCurrentStep, onSuccess]);

  return (
    <div className="w-full">
      {/* Step Indicator */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border py-6 mb-8">
        <div className="container max-w-4xl mx-auto px-4">
          <StepIndicator
            steps={STEPS}
            currentStep={currentStep}
            completedSteps={completedSteps}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="container max-w-4xl mx-auto px-4 pb-8">
        {currentStep === 1 && (
          <Step1PersonalInfo
            formData={formData}
            errors={errors}
            onChange={handleStep1Change}
            onCopyAddress={handleCopyAddress}
          />
        )}

        {currentStep === 2 && (
          <Step2AcademicInfo
            formData={formData}
            errors={errors}
            onChange={handleStep2Change}
          />
        )}

        {currentStep === 3 && (
          <Step3Documents
            formData={formData}
            errors={errors}
            onChange={handleStep3Change}
          />
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="order-2 sm:order-1"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button
              type="button"
              onClick={handleNext}
              className="btn-primary order-1 sm:order-2"
            >
              Save & Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn-success order-1 sm:order-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit Application
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
