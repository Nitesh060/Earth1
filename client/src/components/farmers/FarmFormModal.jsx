import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle } from 'lucide-react';
import Modal from '@/components/common/Modal';
import FormField from '@/components/common/FormField';

const farmSchema = z.object({
  label: z.string().trim().min(1, 'Give this farm a label, e.g. "North plot"').max(100),
  area: z.coerce.number().positive('Area must be greater than 0'),
  areaUnit: z.enum(['ACRE', 'HECTARE', 'BIGHA']),
  village: z.string().trim().max(100).optional(),
  primaryCrop: z.string().trim().max(100).optional(),
  irrigationType: z.string().trim().max(100).optional(),
  soilType: z.string().trim().max(100).optional(),
  latitude: z.union([z.coerce.number().min(-90).max(90), z.literal('')]).optional(),
  longitude: z.union([z.coerce.number().min(-180).max(180), z.literal('')]).optional(),
});

export default function FarmFormModal({ farm, onClose, onSubmit }) {
  const isEdit = Boolean(farm);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(farmSchema),
    defaultValues: {
      label: farm?.label || '',
      area: farm?.area ?? '',
      areaUnit: farm?.areaUnit || 'ACRE',
      village: farm?.village || '',
      primaryCrop: farm?.primaryCrop || '',
      irrigationType: farm?.irrigationType || '',
      soilType: farm?.soilType || '',
      latitude: farm?.latitude ?? '',
      longitude: farm?.longitude ?? '',
    },
  });

  const submit = async (values) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      if (payload.latitude === '') delete payload.latitude;
      if (payload.longitude === '') delete payload.longitude;
      ['village', 'primaryCrop', 'irrigationType', 'soilType'].forEach((key) => {
        if (!payload[key]) delete payload[key];
      });
      await onSubmit(payload);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong — please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title={isEdit ? 'Edit farm' : 'Add a farm'} onClose={onClose}>
      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
        {serverError ? (
          <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        ) : null}

        <FormField label="Label" error={errors.label?.message}>
          <input className="input" placeholder="e.g. North plot, Near canal" {...register('label')} />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Area" error={errors.area?.message}>
            <input className="input" type="number" step="0.01" placeholder="2.5" {...register('area')} />
          </FormField>

          <FormField label="Unit" error={errors.areaUnit?.message}>
            <select className="input" {...register('areaUnit')}>
              <option value="ACRE">Acre</option>
              <option value="HECTARE">Hectare</option>
              <option value="BIGHA">Bigha</option>
            </select>
          </FormField>

          <FormField label="Village" error={errors.village?.message}>
            <input className="input" placeholder="Optional" {...register('village')} />
          </FormField>

          <FormField label="Primary crop" error={errors.primaryCrop?.message}>
            <input className="input" placeholder="e.g. Arhar" {...register('primaryCrop')} />
          </FormField>

          <FormField label="Irrigation" error={errors.irrigationType?.message}>
            <input className="input" placeholder="e.g. Borewell" {...register('irrigationType')} />
          </FormField>

          <FormField label="Soil type" error={errors.soilType?.message}>
            <input className="input" placeholder="e.g. Alluvial" {...register('soilType')} />
          </FormField>

          <FormField label="Latitude" error={errors.latitude?.message}>
            <input className="input" placeholder="Optional" {...register('latitude')} />
          </FormField>

          <FormField label="Longitude" error={errors.longitude?.message}>
            <input className="input" placeholder="Optional" {...register('longitude')} />
          </FormField>
        </div>

        <p className="text-xs text-neutral-400">
          A single reference point is enough for now — satellite-verified acreage (Sentinel-2
          polygons) arrives with the Rural Data Lake module.
        </p>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEdit ? 'Save changes' : 'Add farm'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
