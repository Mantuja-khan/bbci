import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Option {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

const FormSelect = ({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  error,
  required,
  disabled,
}: FormSelectProps) => {
  const selectId = label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="coolinput-wrapper">
      <div className="coolinput">
        <label htmlFor={selectId} className="text">
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
        <Select value={value} onValueChange={onValueChange} disabled={disabled}>
          <SelectTrigger
            id={selectId}
            className={cn(
              'select-trigger',
              error && 'border-destructive focus:border-destructive'
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error && (
        <p className="text-xs text-destructive mt-1 ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormSelect;
