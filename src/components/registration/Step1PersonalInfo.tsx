import { Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormRadioGroup from './FormRadioGroup';
import { RegistrationFormData } from '@/types/registration';

interface Step1PersonalInfoProps {
  formData: RegistrationFormData;
  errors: Record<string, string>;
  onChange: (
    section: 'personal' | 'guardian' | 'address',
    field: string,
    value: string | boolean
  ) => void;
  onCopyAddress: () => void;
}

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'others', label: 'Others' },
];

const RELATIONSHIP_OPTIONS = [
  { value: 'father', label: 'Father' },
  { value: 'mother', label: 'Mother' },
  { value: 'brother', label: 'Brother' },
  { value: 'sister', label: 'Sister' },
  { value: 'other', label: 'Other' },
];

const INCOME_OPTIONS = [
  { value: 'below-100000', label: 'Below ₹1,00,000' },
  { value: '100000-300000', label: '₹1,00,000 - ₹3,00,000' },
  { value: '300000-500000', label: '₹3,00,000 - ₹5,00,000' },
  { value: '500000-1000000', label: '₹5,00,000 - ₹10,00,000' },
  { value: '1000000-2000000', label: '₹10,00,000 - ₹20,00,000' },
  { value: 'above-2000000', label: 'Above ₹20,00,000' },
];

const STATE_OPTIONS = [
  { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
  { value: 'arunachal-pradesh', label: 'Arunachal Pradesh' },
  { value: 'assam', label: 'Assam' },
  { value: 'bihar', label: 'Bihar' },
  { value: 'chhattisgarh', label: 'Chhattisgarh' },
  { value: 'delhi', label: 'Delhi' },
  { value: 'goa', label: 'Goa' },
  { value: 'gujarat', label: 'Gujarat' },
  { value: 'haryana', label: 'Haryana' },
  { value: 'himachal-pradesh', label: 'Himachal Pradesh' },
  { value: 'jharkhand', label: 'Jharkhand' },
  { value: 'karnataka', label: 'Karnataka' },
  { value: 'kerala', label: 'Kerala' },
  { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'manipur', label: 'Manipur' },
  { value: 'meghalaya', label: 'Meghalaya' },
  { value: 'mizoram', label: 'Mizoram' },
  { value: 'nagaland', label: 'Nagaland' },
  { value: 'odisha', label: 'Odisha' },
  { value: 'punjab', label: 'Punjab' },
  { value: 'rajasthan', label: 'Rajasthan' },
  { value: 'sikkim', label: 'Sikkim' },
  { value: 'tamil-nadu', label: 'Tamil Nadu' },
  { value: 'telangana', label: 'Telangana' },
  { value: 'tripura', label: 'Tripura' },
  { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
  { value: 'uttarakhand', label: 'Uttarakhand' },
  { value: 'west-bengal', label: 'West Bengal' },
];

const Step1PersonalInfo = ({
  formData,
  errors,
  onChange,
  onCopyAddress,
}: Step1PersonalInfoProps) => {
  return (
    <div className="space-y-8 fade-in">
      {/* Personal Details Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Personal Details
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Please provide your personal information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <FormInput
              label="Full Name"
              placeholder="Enter your full name"
              value={formData.personal.fullName}
              onChange={(e) => onChange('personal', 'fullName', e.target.value)}
              error={errors['personal.fullName']}
              required
            />
          </div>

          <FormInput
            label="Email ID"
            type="email"
            placeholder="your.email@example.com"
            value={formData.personal.email}
            onChange={(e) => onChange('personal', 'email', e.target.value)}
            error={errors['personal.email']}
            required
          />

          <FormInput
            label="Phone Number"
            type="tel"
            placeholder="10-digit mobile number"
            maxLength={10}
            value={formData.personal.phone}
            onChange={(e) => onChange('personal', 'phone', e.target.value.replace(/\D/g, ''))}
            error={errors['personal.phone']}
            required
          />

          <FormInput
            label="Date of Birth"
            type="date"
            value={formData.personal.dateOfBirth}
            onChange={(e) => onChange('personal', 'dateOfBirth', e.target.value)}
            error={errors['personal.dateOfBirth']}
            required
          />

          <FormRadioGroup
            label="Gender"
            value={formData.personal.gender}
            onValueChange={(value) => onChange('personal', 'gender', value)}
            options={GENDER_OPTIONS}
            error={errors['personal.gender']}
            required
          />
        </div>
      </div>

      {/* Guardian Details Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Guardian Details
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Information about your guardian
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="Guardian Name"
            placeholder="Enter guardian's full name"
            value={formData.guardian.guardianName}
            onChange={(e) => onChange('guardian', 'guardianName', e.target.value)}
            error={errors['guardian.guardianName']}
            required
          />

          <FormInput
            label="Guardian Phone Number"
            type="tel"
            placeholder="10-digit mobile number"
            maxLength={10}
            value={formData.guardian.guardianPhone}
            onChange={(e) => onChange('guardian', 'guardianPhone', e.target.value.replace(/\D/g, ''))}
            error={errors['guardian.guardianPhone']}
            required
          />

          <FormInput
            label="Guardian Occupation"
            placeholder="e.g., Business, Doctor, Teacher"
            value={formData.guardian.guardianOccupation}
            onChange={(e) => onChange('guardian', 'guardianOccupation', e.target.value)}
            error={errors['guardian.guardianOccupation']}
            required
          />

          <FormSelect
            label="Relationship with Guardian"
            value={formData.guardian.relationship}
            onValueChange={(value) => onChange('guardian', 'relationship', value)}
            options={RELATIONSHIP_OPTIONS}
            placeholder="Select relationship"
            error={errors['guardian.relationship']}
            required
          />

          <div className="md:col-span-2">
            <FormSelect
              label="Annual Family Income"
              value={formData.guardian.annualFamilyIncome}
              onValueChange={(value) => onChange('guardian', 'annualFamilyIncome', value)}
              options={INCOME_OPTIONS}
              placeholder="Select income range"
              error={errors['guardian.annualFamilyIncome']}
              required
            />
          </div>
        </div>
      </div>

      {/* Correspondence Address Section */}
      <div className="form-section">
        <div className="form-section-header">
          <h3 className="text-lg font-semibold text-foreground font-heading">
            Correspondence Address
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Your current address for communication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <FormInput
              label="Address"
              placeholder="House No., Street, Area"
              value={formData.address.correspondence.address}
              onChange={(e) => onChange('address', 'correspondence.address', e.target.value)}
              error={errors['address.correspondence.address']}
              required
            />
          </div>

          <FormSelect
            label="State"
            value={formData.address.correspondence.state}
            onValueChange={(value) => onChange('address', 'correspondence.state', value)}
            options={STATE_OPTIONS}
            placeholder="Select state"
            error={errors['address.correspondence.state']}
            required
          />

          <FormInput
            label="District"
            placeholder="Enter district"
            value={formData.address.correspondence.district}
            onChange={(e) => onChange('address', 'correspondence.district', e.target.value)}
            error={errors['address.correspondence.district']}
            required
          />

          <FormInput
            label="City"
            placeholder="Enter city"
            value={formData.address.correspondence.city}
            onChange={(e) => onChange('address', 'correspondence.city', e.target.value)}
            error={errors['address.correspondence.city']}
            required
          />

          <FormInput
            label="Pincode"
            placeholder="6-digit pincode"
            maxLength={6}
            value={formData.address.correspondence.pincode}
            onChange={(e) => onChange('address', 'correspondence.pincode', e.target.value.replace(/\D/g, ''))}
            error={errors['address.correspondence.pincode']}
            required
          />
        </div>
      </div>

      {/* Permanent Address Section */}
      <div className="form-section">
        <div className="form-section-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground font-heading">
              Permanent Address
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your permanent residential address
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCopyAddress}
            className="flex items-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Same as Correspondence
          </Button>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <Checkbox
            id="sameAddress"
            checked={formData.address.sameAsCorrespondence}
            onCheckedChange={(checked) => {
              onChange('address', 'sameAsCorrespondence', !!checked);
              if (checked) {
                onCopyAddress();
              }
            }}
          />
          <Label htmlFor="sameAddress" className="text-sm cursor-pointer">
            Permanent address is same as correspondence address
          </Label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <FormInput
              label="Address"
              placeholder="House No., Street, Area"
              value={formData.address.permanent.address}
              onChange={(e) => onChange('address', 'permanent.address', e.target.value)}
              error={errors['address.permanent.address']}
              disabled={formData.address.sameAsCorrespondence}
              required
            />
          </div>

          <FormSelect
            label="State"
            value={formData.address.permanent.state}
            onValueChange={(value) => onChange('address', 'permanent.state', value)}
            options={STATE_OPTIONS}
            placeholder="Select state"
            error={errors['address.permanent.state']}
            disabled={formData.address.sameAsCorrespondence}
            required
          />

          <FormInput
            label="District"
            placeholder="Enter district"
            value={formData.address.permanent.district}
            onChange={(e) => onChange('address', 'permanent.district', e.target.value)}
            error={errors['address.permanent.district']}
            disabled={formData.address.sameAsCorrespondence}
            required
          />

          <FormInput
            label="City"
            placeholder="Enter city"
            value={formData.address.permanent.city}
            onChange={(e) => onChange('address', 'permanent.city', e.target.value)}
            error={errors['address.permanent.city']}
            disabled={formData.address.sameAsCorrespondence}
            required
          />

          <FormInput
            label="Pincode"
            placeholder="6-digit pincode"
            maxLength={6}
            value={formData.address.permanent.pincode}
            onChange={(e) => onChange('address', 'permanent.pincode', e.target.value.replace(/\D/g, ''))}
            error={errors['address.permanent.pincode']}
            disabled={formData.address.sameAsCorrespondence}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default Step1PersonalInfo;
