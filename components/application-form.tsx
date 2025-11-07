'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applicationFormSchema } from '@/lib/validations';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Service } from '@/types';

interface ApplicationFormProps {
  service: Service;
}

// Use a more flexible type
type FormData = {
  service: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  level: string;
  preferredContact: 'email' | 'phone';
  [key: string]: any;
};

export default function ApplicationForm({ service }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(applicationFormSchema as any), // Use 'as any' to bypass strict typing
    defaultValues: {
      service: service.title,
      preferredContact: 'email',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitMessage(result.message);
        reset();
      } else {
        setSubmitMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to safely get error messages
  const getFieldError = (fieldName: string): string | undefined => {
    return errors[fieldName]?.message as string;
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">{service.icon}</div>
          <h2 className="text-2xl font-bold text-gray-900">
            Apply for {service.title}
          </h2>
          <p className="text-gray-600 mt-2">
            Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Common Fields */}
          <Input
            label="Full Name"
            {...register('fullName')}
            error={getFieldError('fullName')}
            placeholder="Enter your full name"
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Email Address"
              type="email"
              {...register('email')}
              error={getFieldError('email')}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              {...register('phone')}
              error={getFieldError('phone')}
              placeholder="Enter your phone number"
              required
            />
          </div>

          {/* Service-specific Fields */}
          {service.formFields.map((field) => {
            if (field.type === 'textarea') {
              return (
                <Textarea
                  key={field.name}
                  label={field.label}
                  {...register(field.name)}
                  error={getFieldError(field.name)}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              );
            } else if (field.type === 'select' && field.options) {
              return (
                <Select
                  key={field.name}
                  label={field.label}
                  options={field.options}
                  {...register(field.name)}
                  error={getFieldError(field.name)}
                  required={field.required}
                />
              );
            } else {
              return (
                <Input
                  key={field.name}
                  label={field.label}
                  type={field.type}
                  {...register(field.name)}
                  error={getFieldError(field.name)}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              );
            }
          })}

          {/* Preferred Contact Method */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Preferred Contact Method
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="email"
                  {...register('preferredContact')}
                  className="mr-2"
                  defaultChecked
                />
                Email
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="phone"
                  {...register('preferredContact')}
                  className="mr-2"
                />
                Phone
              </label>
            </div>
            {errors.preferredContact && (
              <p className="text-sm text-red-600">{errors.preferredContact.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>

          {/* Success/Error Message */}
          {submitMessage && (
            <div
              className={`p-4 rounded-lg ${
                submitMessage.includes('successfully')
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {submitMessage}
            </div>
          )}
        </form>

        <p className="text-sm text-gray-500 mt-6 text-center">
          By submitting this form, you agree to our terms of service and privacy policy.
        </p>
      </div>
    </div>
  );
}