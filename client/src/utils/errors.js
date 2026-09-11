export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (!error) return fallback;

  if (typeof error === 'string') return error;

  const responseMessage = error.response?.data?.message;
  const validationErrors = error.response?.data?.errors;
  if (Array.isArray(validationErrors) && validationErrors.length > 0) {
    return validationErrors.map((detail) => detail.message).join(' ');
  }
  if (responseMessage) return responseMessage;

  if (error.message && !error.message.includes('Network Error')) {
    return error.message;
  }

  return 'We could not reach MyTicket. Check your connection and try again.';
};
