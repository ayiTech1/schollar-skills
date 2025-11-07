import { z } from 'zod';

// Base schema with common fields
const baseApplicationSchema = {
  service: z.string().min(1, 'Service is required'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  subject: z.string().min(1, 'Subject is required'),
  level: z.string().min(1, 'Level is required'),
  location: z.string().optional(),
  message: z.string().optional(),
  preferredContact: z.enum(['email', 'phone']).default('email'),
  university: z.string().optional(),
  program: z.string().optional(),
  assistanceType: z.string().optional(),
  deadline: z.string().optional(),
  preferredPlatform: z.string().optional(),
  timezone: z.string().optional(),
  preferredCenter: z.string().optional(),
  groupSize: z.string().optional(),
  currentEducation: z.string().optional(),
  destination: z.string().optional(),
  intake: z.string().optional(),
};

// Create the schema with proper typing
export const applicationFormSchema = z.object(baseApplicationSchema);

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Export types with proper defaults
export type ApplicationFormData = z.infer<typeof applicationFormSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;


