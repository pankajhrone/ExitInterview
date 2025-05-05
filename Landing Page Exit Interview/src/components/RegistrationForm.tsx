import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import FormInput from './FormInput';
import { validateEmail } from '../utils/validation';
import InterviewRoom from './InterviewRoom';

const departments = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Customer Support',
  'Finance',
  'Human Resources',
  'Operations',
  'Research & Development',
  'Other'
];

interface FormData {
  fullName: string;
  department: string;
  position: string;
  email: string;
}

interface FormErrors {
  fullName?: string;
  department?: string;
  position?: string;
  email?: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    department: '',
    position: '',
    email: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showInterview, setShowInterview] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined
      });
    }
  };
  
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid company email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Send data to Make.com webhook
      await fetch('https://hook.eu2.make.com/t5vru3qmglztv08yqhvlrs25vjtir49r', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      setShowInterview(true);
    } catch (error) {
      console.error('Error sending data to webhook:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showInterview) {
    const [firstName, ...lastNameParts] = formData.fullName.trim().split(' ');
    const lastName = lastNameParts.join(' ');

    return (
      <InterviewRoom 
        employeeData={{
          firstName,
          lastName,
          department: formData.department,
          position: formData.position,
          email: formData.email
        }}
        onEnd={() => setShowInterview(false)}
      />
    );
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h3 className="text-xl font-medium text-gray-900 mb-4">Registration Details</h3>
      
      <FormInput
        label="Full Name"
        name="fullName"
        type="text"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        placeholder="John Doe"
        required
      />
      
      <div>
        <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
          Department
        </label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          className={`w-full px-4 py-2.5 rounded-lg border ${
            errors.department ? 'border-red-500' : 'border-gray-300'
          } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
          required
        >
          <option value="" disabled>Select your department</option>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        {errors.department && (
          <p className="mt-1 text-sm text-red-600">{errors.department}</p>
        )}
      </div>

      <FormInput
        label="Position"
        name="position"
        type="text"
        value={formData.position}
        onChange={handleChange}
        error={errors.position}
        placeholder="Senior Software Engineer"
        required
      />
      
      <FormInput
        label="Company Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="john.doe@company.com"
        required
      />
      
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium flex items-center justify-center
            ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'}
            transition-all duration-200 transform hover:translate-y-[-1px] active:translate-y-[1px]`}
        >
          {isSubmitting ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            <span className="flex items-center">
              Continue to Interview <ChevronRight className="ml-1 h-5 w-5" />
            </span>
          )}
        </button>
      </div>
      
      <p className="text-center text-sm text-gray-500 mt-4">
        By continuing, you agree to our privacy policy and terms of service.
      </p>
    </form>
  );
};

export default RegistrationForm;