import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface Option {
  value: string;
  label: string;
}

interface FormRadioGroupProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: Option[];
  error?: string;
  required?: boolean;
  horizontal?: boolean;
}

const FormRadioGroup = ({
  label,
  value,
  onValueChange,
  options,
  error,
  required,
  horizontal = true,
}: FormRadioGroupProps) => {
  return (
    <div className="coolradio-wrapper">
      <div className="coolradio">
        <label className="text">
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
        <div className={cn('radio-container', error && 'border-destructive')}>
          <RadioGroup
            value={value}
            onValueChange={onValueChange}
            className={cn(
              horizontal ? 'flex flex-wrap gap-4' : 'space-y-2'
            )}
          >
            {options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem
                  value={option.value}
                  id={`${label}-${option.value}`}
                  className="border-2 border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                />
                <Label
                  htmlFor={`${label}-${option.value}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
      {error && (
        <p className="text-xs text-destructive mt-1 ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormRadioGroup;
