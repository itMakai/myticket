/**
 * Generates timestamp in YYYYMMDDHHmmss format
 */
export const generateTimestamp = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}${month}${day}${hours}${minutes}${seconds}`;
};

/**
 * Generates base64 encoded password for Daraja API
 */
export const generatePassword = (shortcode, passkey, timestamp) => {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
};

/**
 * Formats phone number to 254XXXXXXXXX
 */
export const formatPhoneNumber = (phone) => {
  if (phone.startsWith('+')) {
    return phone.substring(1);
  }
  if (phone.startsWith('0')) {
    return '254' + phone.substring(1);
  }
  return phone;
};
