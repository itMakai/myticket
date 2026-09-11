import { format, parseISO } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES'
  }).format(amount);
};

export const formatDate = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'MMM d, yyyy');
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'MMM d, yyyy h:mm a');
};

export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'confirmed':
    case 'published':
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'pending':
    case 'draft':
      return 'bg-yellow-100 text-yellow-800';
    case 'cancelled':
    case 'suspended':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
};

export const getRoleBadgeColor = (role) => {
  switch (role?.toLowerCase()) {
    case 'admin':
      return 'bg-purple-100 text-purple-800';
    case 'organizer':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
};
