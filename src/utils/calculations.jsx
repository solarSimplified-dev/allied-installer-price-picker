import { safeDivide } from './validation';

/**
 * Convert slider value (0-100) to monthly subscription price using logarithmic scaling
 *
 * Uses logarithmic scaling to provide finer control at lower price points
 * while still covering a wide range of values.
 *
 * @param {number} sliderVal - Slider position (0-100)
 * @param {number} minMonthly - Minimum monthly price
 * @param {number} maxMonthly - Maximum monthly price
 * @returns {number} Calculated monthly price
 */
export function sliderValueToMonthly(sliderVal, minMonthly, maxMonthly) {
  // Ensure valid inputs
  if (minMonthly <= 0 || maxMonthly <= 0 || minMonthly >= maxMonthly) {
    console.warn('Invalid min/max monthly values, using defaults');
    return 25;
  }

  const t = Math.max(0, Math.min(100, sliderVal)) / 100;
  const monthly = Math.exp(
    Math.log(minMonthly) + (Math.log(maxMonthly) - Math.log(minMonthly)) * t
  );

  return isFinite(monthly) ? monthly : minMonthly;
}

/**
 * Calculate per-sale cost based on monthly subscription
 *
 * The relationship is inverse: higher monthly subscription = lower per-sale cost.
 * Alpha controls the curve steepness (higher alpha = steeper curve).
 *
 * @param {number} monthly - Monthly subscription price
 * @param {number} alpha - Curve steepness factor (typically 0.1-10)
 * @param {number} basePerSale - Maximum per-sale cost (at $0/month)
 * @param {number} monthlyOffset - Shifts the curve left/right
 * @param {number} minCostPerSale - Minimum per-sale cost (at max subscription)
 * @param {number} minMonthly - Minimum monthly price
 * @param {number} maxMonthly - Maximum monthly price
 * @returns {number} Calculated per-sale cost
 */
export function monthlyToPerSale(
  monthly,
  alpha,
  basePerSale,
  monthlyOffset,
  minCostPerSale,
  minMonthly,
  maxMonthly
) {
  // Validate inputs
  if (minMonthly <= 0 || maxMonthly <= 0 || minMonthly >= maxMonthly) {
    return basePerSale;
  }

  if (alpha <= 0) {
    console.warn('Alpha must be positive, using 1');
    alpha = 1;
  }

  // Normalize monthly to a value between 0 and 1
  // This ensures we're working with a relative position between min and max monthly
  const normalizedMonthly =
    (Math.log(Math.max(minMonthly, monthly)) - Math.log(minMonthly)) /
    (Math.log(maxMonthly) - Math.log(minMonthly));

  // Apply alpha and offset to shape the curve, but only to the normalized value
  let t = normalizedMonthly;

  // Convert offset to a normalized fraction
  const normalizedOffset = monthlyOffset / (maxMonthly - minMonthly);
  t = Math.max(0, Math.min(1, t + normalizedOffset));

  // Apply alpha (changes the curve steepness)
  t = Math.pow(t, alpha);

  // Interpolate between max and min per-sale costs
  const cost = basePerSale - t * (basePerSale - minCostPerSale);

  return isFinite(cost) ? Math.max(minCostPerSale, cost) : basePerSale;
}

/**
 * Calculate 12-month financial projection
 *
 * Simulates business growth over time accounting for:
 * - New customer acquisition
 * - Customer churn
 * - Revenue from subscriptions and per-sale fees
 * - Operating and acquisition costs
 *
 * @param {number} initialSubscriptions - Starting subscriber count
 * @param {number} salesPerSubscription - Average sales per subscriber per month
 * @param {number} monthlyPrice - Monthly subscription price
 * @param {number} perSaleCost - Cost per sale/transaction
 * @param {number} growthRate - Monthly growth rate (%)
 * @param {number} churnRate - Monthly churn rate (%)
 * @param {number} customerLifetime - Average customer lifetime (months, unused in current logic)
 * @param {number} operatingCosts - Fixed monthly operating costs
 * @param {number} acquisitionCost - Cost to acquire one new customer
 * @returns {Array<Object>} Array of monthly projections with financial metrics
 */
export function calculateProjection(
  initialSubscriptions,
  salesPerSubscription,
  monthlyPrice,
  perSaleCost,
  growthRate,
  churnRate,
  customerLifetime,
  operatingCosts,
  acquisitionCost
) {
  const months = 12;
  const projection = [];

  // Ensure all inputs are valid numbers
  let currentSubscriptions = Math.max(0, initialSubscriptions);
  const validSalesPerSub = Math.max(0, salesPerSubscription);
  const validMonthlyPrice = Math.max(0, monthlyPrice);
  const validPerSaleCost = Math.max(0, perSaleCost);
  const validGrowthRate = Math.max(0, growthRate);
  const validChurnRate = Math.max(0, Math.min(100, churnRate));
  const validOperatingCosts = Math.max(0, operatingCosts);
  const validAcquisitionCost = Math.max(0, acquisitionCost);

  for (let month = 0; month < months; month++) {
    // Use exact values for calculations
    const churnedCustomers = currentSubscriptions * (validChurnRate / 100);
    const newCustomers = currentSubscriptions * (validGrowthRate / 100);
    currentSubscriptions = currentSubscriptions - churnedCustomers + newCustomers;

    // Prevent negative or invalid subscription counts
    if (!isFinite(currentSubscriptions) || currentSubscriptions < 0) {
      currentSubscriptions = 0;
    }

    const exactMonthlySales = currentSubscriptions * validSalesPerSub;

    const subscriptionRevenue = currentSubscriptions * validMonthlyPrice;
    const salesRevenue = exactMonthlySales * validPerSaleCost;
    const totalRevenue = subscriptionRevenue + salesRevenue;

    const acquisitionCosts = newCustomers * validAcquisitionCost;
    const totalCosts = validOperatingCosts + acquisitionCosts;

    const profit = totalRevenue - totalCosts;

    const profitMargin = safeDivide(profit * 100, totalRevenue, 0);
    const roi = safeDivide(profit * 100, totalCosts, 0);

    // Round only for display in the returned object
    projection.push({
      month: month + 1,
      subscriptions: Math.round(currentSubscriptions),
      sales: Math.round(exactMonthlySales),
      subscriptionRevenue: Math.round(subscriptionRevenue),
      salesRevenue: Math.round(salesRevenue),
      totalRevenue: Math.round(totalRevenue),
      operatingCosts: Math.round(validOperatingCosts),
      acquisitionCosts: Math.round(acquisitionCosts),
      totalCosts: Math.round(totalCosts),
      profit: Math.round(profit),
      profitMargin: Math.round(profitMargin * 10) / 10, // Round to 1 decimal place
      roi: Math.round(roi * 10) / 10, // Round to 1 decimal place
    });
  }

  return projection;
}

/**
 * Calculate current state financial metrics
 *
 * @param {number} initialSubscriptions - Current subscriber count
 * @param {number} salesPerSubscription - Sales per subscriber
 * @param {number} monthlyDisplay - Monthly price
 * @param {number} perSaleDisplay - Per-sale cost
 * @param {number} growthRate - Growth rate (%)
 * @param {number} operatingCosts - Operating costs
 * @param {number} acquisitionCost - Acquisition cost per customer
 * @returns {Object} Current state metrics
 */
export function calculateCurrentState(
  initialSubscriptions,
  salesPerSubscription,
  monthlyDisplay,
  perSaleDisplay,
  growthRate,
  operatingCosts,
  acquisitionCost
) {
  const currentSales = initialSubscriptions * salesPerSubscription;
  const subscriptionRevenue = initialSubscriptions * monthlyDisplay;
  const salesRevenue = currentSales * perSaleDisplay;
  const totalRevenue = subscriptionRevenue + salesRevenue;

  const newCustomers = Math.round(initialSubscriptions * (growthRate / 100));
  const acquisitionCosts = newCustomers * acquisitionCost;
  const totalCosts = operatingCosts + acquisitionCosts;

  const profit = totalRevenue - totalCosts;
  const profitMargin = safeDivide(profit * 100, totalRevenue, 0);
  const roi = safeDivide(profit * 100, totalCosts, 0);

  return {
    currentSales,
    subscriptionRevenue,
    salesRevenue,
    totalRevenue,
    newCustomers,
    acquisitionCosts,
    totalCosts,
    profit,
    profitMargin,
    roi,
  };
}

/**
 * Calculate value proposition metrics
 *
 * Compares traditional customer acquisition cost vs platform costs
 *
 * @param {number} valuePropositionSales - Number of sales per month
 * @param {number} traditionalCAC - Traditional customer acquisition cost
 * @param {number} leadConversionRate - Lead to customer conversion rate (%)
 * @param {number} monthlyDisplay - Monthly subscription price
 * @param {number} perSaleDisplay - Per-sale cost
 * @returns {Object} Value proposition metrics
 */
export function calculateValueProposition(
  valuePropositionSales,
  traditionalCAC,
  leadConversionRate,
  monthlyDisplay,
  perSaleDisplay
) {
  const validSales = Math.max(0, valuePropositionSales);
  const validCAC = Math.max(0, traditionalCAC);
  const validConversion = Math.max(0.01, Math.min(100, leadConversionRate));

  const leadsNeeded = Math.ceil(safeDivide(validSales * 100, validConversion, 0));
  const statusQuoCost = validSales * validCAC;
  const yourSolutionCost = monthlyDisplay + validSales * perSaleDisplay;
  const monthlySavings = statusQuoCost - yourSolutionCost;
  const savingsPercentage = safeDivide(monthlySavings * 100, statusQuoCost, 0);
  const valuePropositionROI = safeDivide(monthlySavings * 100, yourSolutionCost, 0);
  const effectiveCAC = safeDivide(yourSolutionCost, validSales, 0);
  const annualSavings = monthlySavings * 12;

  return {
    leadsNeeded,
    statusQuoCost,
    yourSolutionCost,
    monthlySavings,
    savingsPercentage,
    valuePropositionROI,
    effectiveCAC,
    annualSavings,
  };
}
