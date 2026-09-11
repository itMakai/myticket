import qrcode from 'qrcode';

/**
 * Generates a QR Code as a Data URL
 * @param {Object|string} data 
 * @returns {Promise<string>} Data URL
 */
export const generateQR = async (data) => {
  try {
    const stringData = typeof data === 'string' ? data : JSON.stringify(data);
    return await qrcode.toDataURL(stringData);
  } catch (err) {
    console.error('Failed to generate QR code', err);
    throw err;
  }
};
