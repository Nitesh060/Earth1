import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import FormField from '@/components/common/FormField';

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
});

export default function Signup() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (values) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      // No role field on this form — public signup always creates a
      // FARMER account (see server/validations/auth.validation.js).
      // Staff roles are provisioned via the seed script or a future
      // admin user-management module.
      await registerUser(values);
      navigate('/', { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Could not create your account — please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-lg font-bold">Create your account</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Join Bhumi AI to get started.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError ? (
          <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        ) : null}

        <FormField label="Full name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            className="input"
            placeholder="Ramesh Kumar"
            {...register('name')}
          />
        </FormField>

        <FormField label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            className="input"
            placeholder="you@annapurna.com"
            {...register('email')}
          />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <input
            type="password"
            autoComplete="new-password"
            className="input"
            placeholder="At least 8 characters"
            {...register('password')}
          />
        </FormField>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          <UserPlus className="h-4 w-4" />
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary-600 hover:underline dark:text-primary-400">
          Log in
        </Link>
      </p>
    </div>
  );
}
