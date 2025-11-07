export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  features: string[];
  image: string;
  color: string;
  formFields: FormField[];
  resolver?: any;

}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea';
  required: boolean;
  options?: string[];
  placeholder?: string;
}

export interface ApplicationFormData {
  service: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  level: string;
  location: string;
  message: string;
  preferredContact: 'email' | 'phone';
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}