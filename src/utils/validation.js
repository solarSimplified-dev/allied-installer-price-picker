/**
 * Input validation utilities for the pricing calculator
 *
 * Ensures all user inputs are valid and prevents edge cases
 * that could break calculations or produce misleading results.
 */

import { getValidation } from '../config/defaults';

/**
 * Validate a numeric input against constraints
 * @param {number} value - The value to validate
 * @param {string} category - Category (pricing, valueProposition, cashFlow)
 * @param {string} field - Field name
 * @returns {{isValid: boolean, value: number, error?: string}}
 */
export function validateNumericInput(value, category, field) {
  const constraints = getValidation(category, field);

  // Check if value is a valid number
  const numValue = parseFloat(value);
  if (isNaN(numValue)) {
    return {
      isValid: false,
      value: 0,
      error: 'Please enter a valid number',
    };
  }

  // Check if value is finite
  if (!isFinite(numValue)) {
    return {
      isValid: false,
      value: 0,
      error: 'Value must be finite',
    };
  }

  // Check minimum constraint
  if (numValue < constraints.min) {
    return {
      isValid: false,
      value: constraints.min,
      error: `Value must be at least ${constraints.min}`,
    };
  }

  // Check maximum constraint
  if (numValue > constraints.max) {
    return {
      isValid: false,
      value: constraints.max,
      error: `Value must be at most ${constraints.max}`,
    };
  }

  return {
    isValid: true,
    value: numValue,
  };
}

/**
 * Sanitize a numeric input (clamp to valid range)
 * @param {number} value - The value to sanitize
 * @param {string} category - Category
 * @param {string} field - Field name
 * @returns {number} Sanitized value
 */
export function sanitizeInput(value, category, field) {
  const validation = validateNumericInput(value, category, field);
  return validation.value;
}

/**
 * Validate that a value is positive
 * @param {number} value - The value to check
 * @param {string} fieldName - Field name for error message
 * @returns {{isValid: boolean, error?: string}}
 */
export function validatePositive(value, fieldName) {
  if (value < 0) {
    return {
      isValid: false,
      error: `${fieldName} cannot be negative`,
    };
  }
  return { isValid: true };
}

/**
 * Validate percentage (0-100)
 * @param {number} value - The value to check
 * @param {string} fieldName - Field name for error message
 * @returns {{isValid: boolean, error?: string}}
 */
export function validatePercentage(value, fieldName) {
  if (value < 0 || value > 100) {
    return {
      isValid: false,
      error: `${fieldName} must be between 0 and 100`,
    };
  }
  return { isValid: true };
}

/**
 * Validate that min < max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {string} fieldName - Field name for error message
 * @returns {{isValid: boolean, error?: string}}
 */
export function validateMinMax(min, max, fieldName) {
  if (min >= max) {
    return {
      isValid: false,
      error: `${fieldName} minimum must be less than maximum`,
    };
  }
  return { isValid: true };
}

/**
 * Safe division that prevents division by zero
 * @param {number} numerator
 * @param {number} denominator
 * @param {number} defaultValue - Value to return if denominator is 0
 * @returns {number}
 */
export function safeDivide(numerator, denominator, defaultValue = 0) {
  if (denominator === 0 || !isFinite(denominator)) {
    return defaultValue;
  }
  const result = numerator / denominator;
  return isFinite(result) ? result : defaultValue;
}

/**
 * Ensure a value is within bounds
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
