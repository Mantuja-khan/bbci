import FormInput from './FormInput';
import FormSelect from './FormSelect';
import { RegistrationFormData } from '@/types/registration';

interface Step2AcademicInfoProps {
  formData: RegistrationFormData;
  errors: Record<string, string>;
  onChange: (
    section: 'graduation' | 'class12' | 'class10',
    field: string,
    value: string
  ) => void;
}

// Generate year options from current year to 50 years back
const currentYear = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 50 }, (_, i) => ({
  value: String(currentYear - i),
  label: String(currentYear - i),
}));

const BOARD_OPTIONS = [
  { value: 'cbse', label: 'CBSE' },
  { value: 'icse', label: 'ICSE' },
  { value: 'state-board', label: 'State Board' },
  { value: 'nios', label: 'NIOS' },
  { value: 'ib', label: 'International Baccalaureate (IB)' },
  { value: 'cambridge', label: 'Cambridge (IGCSE)' },
  { value: 'other', label: 'Other' },
];

const STREAM_OPTIONS_12 = [
  { value: 'science-pcm', label: 'Science (PCM)' },
  { value: 'science-pcb', label: 'Science (PCB)' },
  { value: 'commerce', label: 'Commerce' },
  { value: 'arts', label: 'Arts/Humanities' },
  { value: 'vocational', label: 'Vocational' },
  { value: 'other', label: 'Other' },
];

const STREAM_OPTIONS_GRADUATION = [
  { value: 'engineering', label: 'Engineering' },
  { value: 'medicine', label: 'Medicine' },
  { value: 'commerce', label: 'Commerce/Business' },
  { value: 'science', label: 'Science' },
  { value: 'arts', label: 'Arts/Humanities' },
  { value: 'law', label: 'Law' },
  { value: 'management', label: 'Management' },
  { value: 'computer-science', label: 'Computer Science/IT' },
  { value: 'other', label: 'Other' },
];

const Step2AcademicInfo = ({
  formData,
  errors,
  onChange,
}: Step2AcademicInfoProps) => {
  return (
    <div className="space-y-8 fade-in">
      {/* Graduation Details Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Graduation Details
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Your undergraduate degree information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="University Name"
            placeholder="Enter university name"
            value={formData.academic.graduation.universityName}
            onChange={(e) => onChange('graduation', 'universityName', e.target.value)}
            error={errors['graduation.universityName']}
            required
          />

          <FormInput
            label="College Name"
            placeholder="Enter college name"
            value={formData.academic.graduation.collegeName}
            onChange={(e) => onChange('graduation', 'collegeName', e.target.value)}
            error={errors['graduation.collegeName']}
            required
          />

          <FormSelect
            label="Stream/Course"
            value={formData.academic.graduation.stream}
            onValueChange={(value) => onChange('graduation', 'stream', value)}
            options={STREAM_OPTIONS_GRADUATION}
            placeholder="Select stream"
            error={errors['graduation.stream']}
            required
          />

          <FormSelect
            label="Year of Passing"
            value={formData.academic.graduation.yearOfPassing}
            onValueChange={(value) => onChange('graduation', 'yearOfPassing', value)}
            options={YEAR_OPTIONS}
            placeholder="Select year"
            error={errors['graduation.yearOfPassing']}
            required
          />

          <FormInput
            label="Percentage / CGPA"
            placeholder="e.g., 75.5 or 8.5"
            value={formData.academic.graduation.percentage}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d.]/g, '');
              onChange('graduation', 'percentage', value);
            }}
            error={errors['graduation.percentage']}
            required
          />
        </div>
      </div>

      {/* 12th Class Details Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            12th Class Details
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Your higher secondary education information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormSelect
            label="Board"
            value={formData.academic.class12.board}
            onValueChange={(value) => onChange('class12', 'board', value)}
            options={BOARD_OPTIONS}
            placeholder="Select board"
            error={errors['class12.board']}
            required
          />

          <FormInput
            label="School Name"
            placeholder="Enter school name"
            value={formData.academic.class12.schoolName}
            onChange={(e) => onChange('class12', 'schoolName', e.target.value)}
            error={errors['class12.schoolName']}
            required
          />

          <FormSelect
            label="Stream"
            value={formData.academic.class12.stream}
            onValueChange={(value) => onChange('class12', 'stream', value)}
            options={STREAM_OPTIONS_12}
            placeholder="Select stream"
            error={errors['class12.stream']}
            required
          />

          <FormSelect
            label="Year of Passing"
            value={formData.academic.class12.yearOfPassing}
            onValueChange={(value) => onChange('class12', 'yearOfPassing', value)}
            options={YEAR_OPTIONS}
            placeholder="Select year"
            error={errors['class12.yearOfPassing']}
            required
          />

          <FormInput
            label="Percentage"
            placeholder="e.g., 85.5"
            value={formData.academic.class12.percentage}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d.]/g, '');
              onChange('class12', 'percentage', value);
            }}
            error={errors['class12.percentage']}
            required
          />
        </div>
      </div>

      {/* 10th Class Details Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            10th Class Details
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Your secondary education information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormSelect
            label="Board"
            value={formData.academic.class10.board}
            onValueChange={(value) => onChange('class10', 'board', value)}
            options={BOARD_OPTIONS}
            placeholder="Select board"
            error={errors['class10.board']}
            required
          />

          <FormInput
            label="School Name"
            placeholder="Enter school name"
            value={formData.academic.class10.schoolName}
            onChange={(e) => onChange('class10', 'schoolName', e.target.value)}
            error={errors['class10.schoolName']}
            required
          />

          <FormInput
            label="Stream"
            placeholder="e.g., General"
            value={formData.academic.class10.stream}
            onChange={(e) => onChange('class10', 'stream', e.target.value)}
            error={errors['class10.stream']}
            required
          />

          <FormSelect
            label="Year of Passing"
            value={formData.academic.class10.yearOfPassing}
            onValueChange={(value) => onChange('class10', 'yearOfPassing', value)}
            options={YEAR_OPTIONS}
            placeholder="Select year"
            error={errors['class10.yearOfPassing']}
            required
          />

          <FormInput
            label="Percentage"
            placeholder="e.g., 90.0"
            value={formData.academic.class10.percentage}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d.]/g, '');
              onChange('class10', 'percentage', value);
            }}
            error={errors['class10.percentage']}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default Step2AcademicInfo;
