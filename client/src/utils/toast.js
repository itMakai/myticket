import { toast as hotToast } from 'react-hot-toast';

export const toast = {
  success: (message) => hotToast.success(message, {
    style: {
      border: '1px solid #3abf99',
      padding: '16px',
      color: '#16826a',
    },
    iconTheme: {
      primary: '#3abf99',
      secondary: '#f7f4ee',
    },
    duration: 2500,
  }),
  error: (message) => hotToast.error(message, {
    style: {
      border: '1px solid #ed6049',
      padding: '16px',
      color: '#b33b2a',
    },
    iconTheme: {
      primary: '#ed6049',
      secondary: '#f7f4ee',
    },
    duration: 3500,
  }),
  loading: (message) => hotToast.loading(message),
  dismiss: (id) => hotToast.dismiss(id),
};
