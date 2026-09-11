import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { z } from 'zod';
import useAuthStore from '../../store/authStore';
import { toast } from '../../utils/toast';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { getErrorMessage } from '../../utils/errors';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
    .regex(/(?=.*[0-9])/, 'Password must contain at least one number')
    .regex(/(?=.*[^A-Za-z0-9])/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  role: z.enum(['attendee', 'organizer'])
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'attendee'
  });
  const [errors, setErrors] = useState({});
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      registerSchema.parse(formData);
      setErrors({});
      const submitData = { ...formData, role: formData.role.toUpperCase() };
      await register(submitData);
      toast.success('Your organizer account is ready.');
      navigate(location.state?.from || (formData.role === 'organizer' ? '/dashboard/create' : '/'));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors = {};
        error.errors.forEach(err => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      } else {
        toast.error(getErrorMessage(error, 'We could not create your account.'));
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
      />
      <Input
        label="Email address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
      />
      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        required
      />
      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        required
      />
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">I want to...</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="role"
              value="attendee"
              checked={formData.role === 'attendee'}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300"
            />
            <span className="ml-2 text-sm text-slate-700">Attend Events</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="role"
              value="organizer"
              checked={formData.role === 'organizer'}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300"
            />
            <span className="ml-2 text-sm text-slate-700">Organize Events</span>
          </label>
        </div>
      </div>

      <Button type="submit" className="w-full mt-6" isLoading={isLoading}>
        Create Account
      </Button>
    </form>
  );
};

export default RegisterForm;
