import { Service } from '@/types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Home Tuition',
    slug: 'home-tuition',
    description: 'Personalized one-on-one tutoring at your home',
    longDescription: 'Get expert tutors who come to your home for personalized learning sessions tailored to your specific needs and learning style. Our home tuition service provides individual attention and customized lesson plans.',
    icon: '🏠',
    features: [
      'Personalized one-on-one attention',
      'Flexible scheduling',
      'Comfortable home environment',
      'Customized learning plans',
      'Regular progress reports',
      'Qualified and verified tutors'
    ],
    image: '/images/services/home-tuition.jpg',
    color: 'blue',
    formFields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone number' },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'e.g., Mathematics, Physics' },
      { name: 'level', label: 'Education Level', type: 'select', required: true, options: ['Primary School', 'Secondary School', 'High School', 'Undergraduate', 'Graduate'] },
      { name: 'location', label: 'Location', type: 'text', required: true, placeholder: 'Your area/neighborhood' },
      { name: 'message', label: 'Additional Requirements', type: 'textarea', required: false, placeholder: 'Any specific requirements or preferences' },
    ]
  },
  {
    id: '2',
    title: 'Online Tuition',
    slug: 'online-tuition',
    description: 'Virtual learning from the comfort of your home',
    longDescription: 'Access quality education from anywhere with our interactive online tutoring platform and experienced instructors. Learn through live sessions, recorded classes, and digital resources.',
    icon: '💻',
    features: [
      'Learn from anywhere',
      'Interactive digital classroom',
      'Recorded sessions available',
      'Global expert tutors',
      'Affordable pricing',
      'Flexible timing options'
    ],
    image: '/images/services/online-tuition.jpg',
    color: 'green',
    formFields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone number' },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'e.g., Programming, English' },
      { name: 'level', label: 'Education Level', type: 'select', required: true, options: ['Beginner', 'Intermediate', 'Advanced', 'Professional'] },
      { name: 'preferredPlatform', label: 'Preferred Platform', type: 'select', required: false, options: ['Zoom', 'Google Meet', 'Microsoft Teams', 'Skype'] },
      { name: 'timezone', label: 'Your Timezone', type: 'text', required: true, placeholder: 'e.g., GMT+5:30' },
      { name: 'message', label: 'Learning Goals', type: 'textarea', required: false, placeholder: 'What do you want to achieve?' },
    ]
  },
  {
    id: '3',
    title: 'Onsite Tuition',
    slug: 'onsite-tuition',
    description: 'Group learning at our dedicated centers',
    longDescription: 'Join small group sessions at our well-equipped learning centers with modern facilities and collaborative environment. Benefit from peer learning and structured curriculum.',
    icon: '🏢',
    features: [
      'Small group sessions',
      'Modern learning facilities',
      'Peer collaboration',
      'Structured curriculum',
      'Regular assessments',
      'Study materials provided'
    ],
    image: '/images/services/onsite-tuition.jpg',
    color: 'purple',
    formFields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone number' },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'e.g., Science, Languages' },
      { name: 'level', label: 'Education Level', type: 'select', required: true, options: ['Primary', 'Secondary', 'High School', 'Test Preparation'] },
      { name: 'preferredCenter', label: 'Preferred Center', type: 'select', required: true, options: ['Main Center - Downtown', 'North Branch', 'South Branch', 'East Branch'] },
      { name: 'groupSize', label: 'Preferred Group Size', type: 'select', required: false, options: ['2-4 students', '5-8 students', '9-12 students'] },
      { name: 'message', label: 'Additional Notes', type: 'textarea', required: false, placeholder: 'Any specific requirements' },
    ]
  },
  {
    id: '4',
    title: 'Graduate Assist',
    slug: 'graduate-assist',
    description: 'Support for university and college students',
    longDescription: 'Get comprehensive assistance for your graduate studies including research help, thesis guidance, and academic counseling from experienced academic professionals.',
    icon: '🎓',
    features: [
      'Thesis and dissertation help',
      'Research methodology guidance',
      'Academic writing support',
      'Subject matter experts',
      'Publication assistance',
      'Statistical analysis support'
    ],
    image: '/images/services/graduate-assist.jpg',
    color: 'orange',
    formFields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone number' },
      { name: 'university', label: 'University/College', type: 'text', required: true, placeholder: 'Your educational institution' },
      { name: 'program', label: 'Program/Degree', type: 'text', required: true, placeholder: 'e.g., MBA, MSc Computer Science' },
      { name: 'assistanceType', label: 'Type of Assistance', type: 'select', required: true, options: ['Thesis Writing', 'Research Proposal', 'Data Analysis', 'Literature Review', 'Paper Publication'] },
      { name: 'deadline', label: 'Expected Deadline', type: 'text', required: false, placeholder: 'e.g., 3 months' },
      { name: 'message', label: 'Project Details', type: 'textarea', required: true, placeholder: 'Describe your project/research topic' },
    ]
  },
  {
    id: '5',
    title: 'Study Abroad Consult',
    slug: 'study-abroad',
    description: 'Guidance for international education opportunities',
    longDescription: 'Complete support for studying abroad including university selection, application process, visa guidance, and pre-departure preparation from experienced education consultants.',
    icon: '✈️',
    features: [
      'University selection guidance',
      'Application process support',
      'Visa assistance',
      'Scholarship guidance',
      'Pre-departure orientation',
      'Accommodation assistance'
    ],
    image: '/images/services/study-abroad.jpg',
    color: 'red',
    formFields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
      { name: 'phone', label: 'Phone Number', type: 'tel', required: true, placeholder: 'Enter your phone number' },
      { name: 'currentEducation', label: 'Current Education', type: 'text', required: true, placeholder: 'e.g., High School, Bachelor Degree' },
      { name: 'destination', label: 'Preferred Destination', type: 'select', required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Other'] },
      { name: 'program', label: 'Desired Program', type: 'text', required: true, placeholder: 'e.g., Computer Science, Business Administration' },
      { name: 'intake', label: 'Preferred Intake', type: 'select', required: true, options: ['Fall 2024', 'Spring 2025', 'Fall 2025', 'Not Sure'] },
      { name: 'message', label: 'Additional Information', type: 'textarea', required: false, placeholder: 'Any specific universities or requirements' },
    ]
  }
];

export const SERVICE_SLUGS = SERVICES.map(service => service.slug);