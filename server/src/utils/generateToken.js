import jwt from 'jsonwebtoken';
import env from '../config/env.js';

/**
 * Generates an access token
 * @param {Object} payload 
 * @returns {string} token
 */
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN
  });
};

/**
 * Generates a refresh token
 * @param {Object} payload 
 * @returns {string} token
 */
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN
  });
};
