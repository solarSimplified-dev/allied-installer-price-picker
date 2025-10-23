/**
 * Basic tests for calculation functions
 *
 * Run with: npm test (requires test setup with Vitest or Jest)
 */

import { describe, it, expect } from 'vitest';
import {
  sliderValueToMonthly,
  monthlyToPerSale,
  calculateProjection,
  calculateCurrentState,
  calculateValueProposition,
} from './calculations';

describe('sliderValueToMonthly', () => {
  it('should return minMonthly when slider is at 0', () => {
    const result = sliderValueToMonthly(0, 25, 50000);
    expect(result).toBe(25);
  });

  it('should return maxMonthly when slider is at 100', () => {
    const result = sliderValueToMonthly(100, 25, 50000);
    expect(result).toBe(50000);
  });

  it('should handle invalid min/max by returning default', () => {
    const result = sliderValueToMonthly(50, 0, 0);
    expect(result).toBe(25);
  });

  it('should handle invalid min > max', () => {
    const result = sliderValueToMonthly(50, 100, 10);
    expect(result).toBe(25);
  });
});

describe('monthlyToPerSale', () => {
  it('should return basePerSale when monthly is at min', () => {
    const result = monthlyToPerSale(25, 1, 3500, 0, 0, 25, 50000);
    expect(result).toBeCloseTo(3500, 0);
  });

  it('should return minCostPerSale when monthly is at max', () => {
    const result = monthlyToPerSale(50000, 1, 3500, 0, 0, 25, 50000);
    expect(result).toBeCloseTo(0, 0);
  });

  it('should handle invalid alpha by defaulting to 1', () => {
    const result = monthlyToPerSale(100, 0, 3500, 0, 0, 25, 50000);
    expect(result).toBeGreaterThan(0);
  });

  it('should handle invalid min/max by returning basePerSale', () => {
    const result = monthlyToPerSale(100, 1, 3500, 0, 0, 0, 0);
    expect(result).toBe(3500);
  });
});

describe('calculateProjection', () => {
  it('should return 12 months of projection data', () => {
    const result = calculateProjection(10, 5, 100, 50, 10, 5, 12, 1000, 200);
    expect(result).toHaveLength(12);
  });

  it('should calculate growth correctly', () => {
    const result = calculateProjection(10, 5, 100, 50, 10, 0, 12, 1000, 200);
    expect(result[0].subscriptions).toBe(11); // 10 + 10% growth
  });

  it('should handle zero initial subscriptions', () => {
    const result = calculateProjection(0, 5, 100, 50, 10, 5, 12, 1000, 200);
    expect(result).toHaveLength(12);
    expect(result[0].subscriptions).toBe(0);
  });

  it('should not produce NaN values', () => {
    const result = calculateProjection(10, 5, 100, 50, 10, 5, 12, 1000, 200);
    result.forEach(month => {
      expect(isFinite(month.totalRevenue)).toBe(true);
      expect(isFinite(month.profit)).toBe(true);
    });
  });
});

describe('calculateCurrentState', () => {
  it('should calculate metrics correctly', () => {
    const result = calculateCurrentState(10, 5, 100, 50, 10, 1000, 200);
    expect(result.subscriptionRevenue).toBe(1000); // 10 * 100
    expect(result.salesRevenue).toBe(2500); // 10 * 5 * 50
    expect(result.totalRevenue).toBe(3500);
  });

  it('should handle zero division safely', () => {
    const result = calculateCurrentState(0, 0, 0, 0, 0, 0, 0);
    expect(result.profitMargin).toBe(0);
    expect(result.roi).toBe(0);
  });
});

describe('calculateValueProposition', () => {
  it('should calculate savings correctly', () => {
    const result = calculateValueProposition(10, 5000, 50, 100, 500);
    expect(result.statusQuoCost).toBe(50000); // 10 * 5000
    expect(result.yourSolutionCost).toBe(5100); // 100 + 10 * 500
    expect(result.monthlySavings).toBe(44900);
  });

  it('should handle zero division safely', () => {
    const result = calculateValueProposition(0, 0, 50, 0, 0);
    expect(result.effectiveCAC).toBe(0);
    expect(result.valuePropositionROI).toBe(0);
  });

  it('should clamp conversion rate to valid range', () => {
    const result = calculateValueProposition(10, 5000, 0.001, 100, 500);
    expect(result.leadsNeeded).toBeGreaterThan(0);
  });
});
