import { useState, useCallback } from 'react';

/**
 * Validation rules for the prayer request form.
 */
const RULES = {
  name: (v) => (!v?.trim() ? 'Veuillez entrer votre nom.' : ''),
  email: (v) => {
    if (!v?.trim()) return 'Veuillez entrer votre email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Email invalide.';
    return '';
  },
  message: (v) => {
    if (!v?.trim()) return 'Veuillez écrire votre requête.';
    if (v.trim().length < 10) return 'Minimum 10 caractères.';
    return '';
  },
};

const INITIAL = { name: '', email: '', message: '' };

/**
 * Custom hook for prayer request form state, validation, and submission.
 * Separates business logic from the view layer (SOLID).
 * @returns {{ values, errors, isSubmitting, isSuccess, handleChange, handleSubmit }}
 */
export function useFormValidation() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }, []);

  const validate = useCallback(() => {
    const newErrors = {};
    let valid = true;
    for (const field of Object.keys(RULES)) {
      const error = RULES[field](values[field]);
      if (error) {
        newErrors[field] = error;
        valid = false;
      }
    }
    setErrors(newErrors);
    return valid;
  }, [values]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validate()) return;

      setIsSubmitting(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSubmitting(false);
      setIsSuccess(true);
      setValues(INITIAL);

      // Reset success message after 5s
      setTimeout(() => setIsSuccess(false), 5000);
    },
    [validate],
  );

  return { values, errors, isSubmitting, isSuccess, handleChange, handleSubmit };
}
