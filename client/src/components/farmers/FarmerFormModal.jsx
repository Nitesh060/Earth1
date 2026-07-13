import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle } from 'lucide-react';
import Modal from '@/components/common/Modal';
import FormField from '@/components/common/FormField';

const farmerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{10,15}$/, 'Enter a valid phone number'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER', '']).optional(),
  village: z.string().trim().min(1, 'Village is required').max(100),
  block: z.string().trim().max(100).optional(),
  district: z.string().trim().min(1, 'District is required').max(100),
  state: z.string().trim().min(1, 'State is required').max(100),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Pincode must be 6 digits')
    .optional()
    .or(z.literal('')),
  aadhaarNumber: z
    .string()
    .trim()
    .regex(/^\d{12}$/, 'Aadhaar must be 12 digits')
    .optional()
    .or(z.literal('')),
});

/**
 * FarmerFormModal
 * ----------------
 * Shared create/edit form. `farmer` prop present => edit mode. Aadhaar is
 * never pre-filled — the API only ever returns a masked value — so on
 * edit the field is left blank with a "leave blank to keep unchanged"
 * hint, and omitted from the payload if the user doesn't type a new one.
 */
export default function FarmerFormModal({ farmer, onClose, onSubmit }) {
  const isEdit = Boolean(farmer);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(farmerSchema),
    defaultValues: {
      name: farmer?.name || '',
      phone: farmer?.phone || '',
      gender: farmer?.gender || '',
      village: farmer?.village || '',
      block: farmer?.block || '',
      district: farmer?.district || '',
      state: farmer?.state || '',
      pincode: farmer?.pincode || '',
      aadhaarNumber: '',
    },
  });

  const submit = async (values) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      if (!payload.aadhaarNumber) delete payload.aadhaarNumber;
      if (!payload.gender) delete payload.gender;
      await onSubmit(payload);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong — please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title={isEdit ? 'Edit farmer' : 'Register a new farmer'} onClose={onClose}>
      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
        {serverError ? (
          <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <FormField label="Full name" error={errors.name?.message}>
              <input className="input" placeholder="Ramesh Kumar" {...register('name')} />
            </FormField>
          </div>

          <FormField label="Phone" error={errors.phone?.message}>
            <input className="input" placeholder="9876543210" {...register('phone')} />
          </FormField>

          <FormField label="Gender" error={errors.gender?.message}>
            <select className="input" {...register('gender')}>
              <option value="">Not specified</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </FormField>

          <FormField label="Village" error={errors.village?.message}>
            <input className="input" placeholder="Village name" {...register('village')} />
          </FormField>

          <FormField label="Block / Tehsil" error={errors.block?.message}>
            <input className="input" placeholder="Optional" {...register('block')} />
          </FormField>

          <FormField label="District" error={errors.district?.message}>
            <input className="input" placeholder="District name" {...register('district')} />
          </FormField>

          <FormField label="State" error={errors.state?.message}>
            <input className="input" placeholder="Odisha" {...register('state')} />
          </FormField>

          <FormField label="Pincode" error={errors.pincode?.message}>
            <input className="input" placeholder="Optional, 6 digits" {...register('pincode')} />
          </FormField>

          <FormField
            label="Aadhaar number"
            error={errors.aadhaarNumber?.message}
          >
            <input
              className="input"
              placeholder={isEdit ? `On file: ${farmer.aadhaarNumber || 'not provided'}` : 'Optional, 12 digits'}
              {...register('aadhaarNumber')}
            />
          </FormField>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEdit ? 'Save changes' : 'Register farmer'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
