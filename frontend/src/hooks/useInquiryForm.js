import { useState, useCallback } from 'react';
import { submitInquiry } from '../api/inquiryApi';

const INITIAL_VALUES = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  industry: '',
  companySize: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

// Field-by-field validation rules, kept separate from submit handling so
// individual fields can be validated on blur as well as on submit.
function validateField(name, value) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Full name is required';
      if (value.trim().length < 2) return 'Enter your full name';
      return '';
    case 'companyName':
      if (!value.trim()) return 'Company name is required';
      return '';
    case 'email':
      if (!value.trim()) return 'Email address is required';
      if (!EMAIL_REGEX.test(value)) return 'Enter a valid email address';
      return '';
    case 'phone':
      if (!value.trim()) return 'Phone number is required';
      if (!PHONE_REGEX.test(value)) return 'Enter a valid phone number';
      return '';
    case 'country':
      if (!value) return 'Select your country';
      return '';
    case 'industry':
      if (!value) return 'Select your industry';
      return '';
    case 'companySize':
      if (!value) return 'Select your company size';
      return '';
    case 'message':
      if (!value.trim()) return 'Tell us a little about what you need';
      if (value.trim().length < 10) return 'Message must be at least 10 characters';
      return '';
    default:
      return '';
  }
}

export function useInquiryForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  }, [touched]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }, []);

  const validateAll = useCallback(() => {
    const nextErrors = {};
    Object.keys(INITIAL_VALUES).forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) nextErrors[key] = err;
    });
    setErrors(nextErrors);
    setTouched(
      Object.keys(INITIAL_VALUES).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );
    return Object.keys(nextErrors).length === 0;
  }, [values]);

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setServerMessage('');

      if (!validateAll()) {
        setStatus('error');
        setServerMessage('Please fix the highlighted fields and try again.');
        return;
      }

      setStatus('submitting');
      try {
        await submitInquiry(values);
        setStatus('success');
        setServerMessage("Thanks — we've got your request and will be in touch within one business day.");
        resetForm();
      } catch (err) {
        setStatus('error');
        if (err.errors) {
          setErrors((prev) => ({ ...prev, ...err.errors }));
        }
        setServerMessage(err.message || 'Something went wrong. Please try again.');
      }
    },
    [values, validateAll, resetForm]
  );

  return { values, errors, touched, status, serverMessage, handleChange, handleBlur, handleSubmit };
}
