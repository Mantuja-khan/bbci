import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import FileUpload from './FileUpload';
import { RegistrationFormData, DocumentFile } from '@/types/registration';

interface Step3DocumentsProps {
  formData: RegistrationFormData;
  errors: Record<string, string>;
  onChange: (field: keyof RegistrationFormData['documents'], value: DocumentFile) => void;
}

const Step3Documents = ({
  formData,
  errors,
  onChange,
}: Step3DocumentsProps) => {
  return (
    <div className="space-y-8 fade-in">
      {/* Document Upload Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Document Upload
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Please upload the required documents for verification
          </p>
        </div>

        <Alert className="mb-6 bg-secondary/50 border-primary/20">
          <AlertCircle className="h-4 w-4 text-primary" />
          <AlertDescription className="text-sm text-foreground">
            Accepted file formats: JPG, PNG, PDF. Maximum file size: 5MB per document.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FileUpload
            label="Graduation Marksheet"
            value={formData.documents.graduationMarksheet}
            onChange={(file) => onChange('graduationMarksheet', file)}
            error={errors.graduationMarksheet}
            required
          />

          <FileUpload
            label="PAN Card"
            value={formData.documents.panCard}
            onChange={(file) => onChange('panCard', file)}
            error={errors.panCard}
            required
          />

          <FileUpload
            label="Aadhaar Card"
            value={formData.documents.aadhaarCard}
            onChange={(file) => onChange('aadhaarCard', file)}
            error={errors.aadhaarCard}
            required
          />

          <FileUpload
            label="Passport Size Photo"
            value={formData.documents.passportPhoto}
            onChange={(file) => onChange('passportPhoto', file)}
            accept=".jpg,.jpeg,.png"
            error={errors.passportPhoto}
            required
          />
        </div>
      </div>

      {/* Upload Guidelines */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Document Guidelines
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-semibold text-sm">1</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Clear & Legible</h4>
              <p className="text-sm text-muted-foreground">
                Ensure all documents are clearly visible and readable
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-semibold text-sm">2</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Valid Documents</h4>
              <p className="text-sm text-muted-foreground">
                All ID proofs should be valid and not expired
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-semibold text-sm">3</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Photo Requirements</h4>
              <p className="text-sm text-muted-foreground">
                Passport photo should have white background, taken within last 6 months
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-semibold text-sm">4</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">File Size</h4>
              <p className="text-sm text-muted-foreground">
                Each file should not exceed 5MB in size
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3Documents;
