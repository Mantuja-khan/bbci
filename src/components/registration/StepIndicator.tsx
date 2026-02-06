import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
}

const StepIndicator = ({ steps, currentStep, completedSteps }: StepIndicatorProps) => {
  return (
    <div className="w-full">
      {/* Desktop Step Indicator */}
      <div className="hidden md:flex items-center justify-between relative">
        {/* Progress Line Background */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-muted z-0">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{
              width: `${((Math.max(0, completedSteps.length - 1) + (currentStep > 1 ? 0.5 : 0)) / (steps.length - 1)) * 100}%`,
            }}
          />
        </div>

        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.number);
          const isActive = currentStep === step.number;
          const isPending = !isCompleted && !isActive;

          return (
            <div key={step.number} className="flex flex-col items-center relative z-10">
              {/* Step Circle */}
              <div
                className={cn(
                  'step-indicator mb-3 transition-all duration-300',
                  isCompleted && 'step-complete',
                  isActive && 'step-active',
                  isPending && 'step-pending'
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>

              {/* Step Label */}
              <div className="text-center">
                <p
                  className={cn(
                    'font-semibold text-sm transition-colors duration-300',
                    isActive && 'text-primary',
                    isCompleted && 'text-success',
                    isPending && 'text-muted-foreground'
                  )}
                >
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 max-w-[120px]">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Step Indicator */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step) => {
            const isCompleted = completedSteps.includes(step.number);
            const isActive = currentStep === step.number;
            const isPending = !isCompleted && !isActive;

            return (
              <div
                key={step.number}
                className={cn(
                  'flex-1 h-2 mx-1 rounded-full transition-all duration-300',
                  isCompleted && 'bg-success',
                  isActive && 'bg-primary',
                  isPending && 'bg-muted'
                )}
              />
            );
          })}
        </div>
        
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'step-indicator flex-shrink-0',
              completedSteps.includes(currentStep) ? 'step-complete' : 'step-active'
            )}
          >
            {completedSteps.includes(currentStep) ? (
              <Check className="w-5 h-5" />
            ) : (
              currentStep
            )}
          </div>
          <div>
            <p className="font-semibold text-foreground">
              Step {currentStep} of {steps.length}
            </p>
            <p className="text-sm text-muted-foreground">
              {steps[currentStep - 1]?.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepIndicator;
