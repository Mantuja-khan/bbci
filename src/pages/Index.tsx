import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import RegistrationForm from '@/components/registration/RegistrationForm';
import SuccessPage from '@/components/registration/SuccessPage';
import BankSelector from '@/components/registration/BankSelector';
import BankHeader from '@/components/registration/BankHeader';
import type { BankType } from '@/types/registration';

const Index = () => {
  const [selectedBank, setSelectedBank] = useState<BankType>('');
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const handleBankSelect = (bank: 'axis' | 'hdfc') => {
    setSelectedBank(bank);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuccess = (id: string) => {
    setApplicationId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setApplicationId(null);
    setSelectedBank('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToSelection = () => {
    setSelectedBank('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show bank selection if no bank is selected
  if (!selectedBank) {
    return <BankSelector selectedBank={selectedBank} onSelectBank={handleBankSelect} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Bank Header */}
      <BankHeader selectedBank={selectedBank} />

      {/* Back to bank selection */}
      {!applicationId && (
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToSelection}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Change Bank
          </Button>
        </div>
      )}

      {/* Main Content */}
      <main className="py-8">
        {applicationId ? (
          <SuccessPage applicationId={applicationId} onReset={handleReset} />
        ) : (
          <RegistrationForm onSuccess={handleSuccess} selectedBank={selectedBank} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 {selectedBank === 'axis' ? 'Axis Bank' : 'HDFC Bank'} Registration Portal. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
