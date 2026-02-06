import { Building2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BankType } from '@/types/registration';

interface BankSelectorProps {
  selectedBank: BankType;
  onSelectBank: (bank: 'axis' | 'hdfc') => void;
}

const banks = [
  {
    id: 'axis' as const,
    name: 'Axis Bank',
    description: 'Virtual Relationship Manager Programme',
    color: '#97144D',
  },
  {
    id: 'hdfc' as const,
    name: 'HDFC Bank',
    description: 'Virtual Relationship Manager Programme',
    color: '#004C8F',
  },
];

const BankSelector = ({ selectedBank, onSelectBank }: BankSelectorProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <Building2 className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground font-heading mb-4">
            Registration Portal
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Select your preferred bank to begin your Virtual Relationship Manager application
          </p>
        </div>

        {/* Bank Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {banks.map((bank) => (
            <button
              key={bank.id}
              onClick={() => onSelectBank(bank.id)}
              className={cn(
                'relative p-8 rounded-2xl border-2 transition-all duration-300',
                'hover:shadow-xl hover:-translate-y-1',
                'focus:outline-none focus:ring-4 focus:ring-offset-2',
                selectedBank === bank.id
                  ? 'border-primary bg-primary/5 shadow-lg'
                  : 'border-border bg-card hover:border-primary/50'
              )}
              style={{
                '--bank-color': bank.color,
              } as React.CSSProperties}
            >
              {/* Selected Indicator */}
              {selectedBank === bank.id && (
                <div className="absolute top-4 right-4">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
              )}

              {/* Bank Logo Circle */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6"
                style={{ backgroundColor: bank.color }}
              >
                {bank.id === 'axis' ? 'AB' : 'HB'}
              </div>

              {/* Bank Info */}
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {bank.name}
              </h2>
              <p className="text-muted-foreground">
                {bank.description}
              </p>

              {/* Bottom Accent */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl transition-opacity"
                style={{ 
                  backgroundColor: bank.color,
                  opacity: selectedBank === bank.id ? 1 : 0 
                }}
              />
            </button>
          ))}
        </div>

        {/* Continue Button */}
        {selectedBank && (
          <div className="text-center mt-8 animate-in fade-in slide-in-from-bottom-4">
            <p className="text-sm text-muted-foreground">
              Click on a bank card above to proceed with registration
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BankSelector;
