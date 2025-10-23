/**
 * Default configuration values for the pricing calculator
 *
 * This file centralizes all magic numbers and default values,
 * making them easier to maintain and understand.
 */

export const DEFAULT_CONFIG = {
  // Pricing Slider Configuration
  pricing: {
    sliderVal: 0,
    alpha: 0.66, // Controls the curve steepness of per-sale cost vs monthly subscription
    basePerSale: 3500, // Maximum per-sale cost (at $0/month subscription)
    monthlyOffset: 0, // Shifts the pricing curve left/right
    minMonthly: 25, // Minimum monthly subscription price
    maxMonthly: 50000, // Maximum monthly subscription price
    minCostPerSale: 0, // Minimum per-sale cost (at max subscription)
  },

  // Value Proposition Configuration
  valueProposition: {
    traditionalCAC: 5000, // Traditional customer acquisition cost
    leadConversionRate: 15, // Lead to customer conversion rate (%)
    salesPerMonth: 10, // Average number of sales per month for ROI calculation
  },

  // Cash Flow Simulator Configuration
  cashFlow: {
    initialSubscriptions: 3, // Starting number of subscribers
    salesPerSubscription: 10, // Average sales per subscriber per month
    growthRate: 40, // Monthly subscriber growth rate (%)
    churnRate: 15, // Monthly subscriber churn rate (%)
    customerLifetime: 12, // Average customer lifetime (months)
    operatingCosts: 1620.79, // Fixed monthly operating costs
    acquisitionCost: 500, // Cost to acquire one new subscriber
    projectionMonths: 12, // Number of months to project forward
  },

  // UI Theme Colors
  theme: {
    background: '#FAFAF7',
    border: '#BFBFBA',
    textPrimary: '#191919',
    textSecondary: '#262625',
    textMuted: '#666663',
    accent: '#D4A27F',
    success: '#228B22',
    cta: '#CC785C',
    tabBackground: '#E5E4DF',
  },

  // Validation Constraints
  validation: {
    pricing: {
      alpha: { min: 0.1, max: 10 },
      basePerSale: { min: 0, max: 100000 },
      monthlyOffset: { min: -1000, max: 1000 },
      minMonthly: { min: 0, max: 10000 },
      maxMonthly: { min: 100, max: 1000000 },
      minCostPerSale: { min: 0, max: 50000 },
    },
    valueProposition: {
      traditionalCAC: { min: 0, max: 100000 },
      leadConversionRate: { min: 0.01, max: 100 },
      salesPerMonth: { min: 0, max: 10000 },
    },
    cashFlow: {
      initialSubscriptions: { min: 0, max: 100000 },
      salesPerSubscription: { min: 0, max: 1000 },
      growthRate: { min: 0, max: 1000 },
      churnRate: { min: 0, max: 100 },
      customerLifetime: { min: 1, max: 120 },
      operatingCosts: { min: 0, max: 10000000 },
      acquisitionCost: { min: 0, max: 100000 },
    },
  },
};

/**
 * Get a nested config value by path
 * @param {string} path - Dot-notation path (e.g., 'pricing.alpha')
 * @returns {*} The config value
 */
export function getConfig(path) {
  return path.split('.').reduce((obj, key) => obj?.[key], DEFAULT_CONFIG);
}

/**
 * Get validation constraints for a field
 * @param {string} category - Category (pricing, valueProposition, cashFlow)
 * @param {string} field - Field name
 * @returns {{min: number, max: number}} Validation constraints
 */
export function getValidation(category, field) {
  return DEFAULT_CONFIG.validation[category]?.[field] || { min: -Infinity, max: Infinity };
}
