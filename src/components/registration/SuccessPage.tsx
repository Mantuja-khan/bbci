import { CheckCircle, Copy, Home, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface SuccessPageProps {
  applicationId: string;
  onReset: () => void;
}

const SuccessPage = ({ applicationId, onReset }: SuccessPageProps) => {
  const handleCopyId = () => {
    navigator.clipboard.writeText(applicationId);
    toast.success('Application ID copied to clipboard!');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-success/20 rounded-full animate-ping" />
          <div className="relative w-24 h-24 bg-success rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-success-foreground" />
          </div>
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-foreground font-heading mb-4">
          Application Submitted!
        </h1>
        <p className="text-muted-foreground mb-8">
          Your registration has been successfully submitted. Please save your
          application ID for future reference.
        </p>

        {/* Application ID Card */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-lg">
          <p className="text-sm text-muted-foreground mb-2">Application ID</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-xl font-mono font-bold text-primary">
              {applicationId}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopyId}
              className="h-8 w-8"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-secondary/50 rounded-lg p-4 text-left">
            <FileText className="w-6 h-6 text-primary mb-2" />
            <h3 className="font-semibold text-foreground text-sm mb-1">
              What's Next?
            </h3>
            <p className="text-xs text-muted-foreground">
              Our team will review your application and contact you within 3-5
              business days.
            </p>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 text-left">
            <FileText className="w-6 h-6 text-primary mb-2" />
            <h3 className="font-semibold text-foreground text-sm mb-1">
              Track Status
            </h3>
            <p className="text-xs text-muted-foreground">
              Use your Application ID to track the status of your application
              anytime.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={onReset}>
            <Home className="w-4 h-4 mr-2" />
            Start New Application
          </Button>
          <Button
            onClick={() => window.print()}
            className="btn-primary"
          >
            <FileText className="w-4 h-4 mr-2" />
            Print Confirmation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
