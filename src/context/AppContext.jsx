import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_CONFIG } from '../config/defaults';
import {
  sliderValueToMonthly,
  monthlyToPerSale,
  calculateProjection,
  calculateCurrentState,
  calculateValueProposition,
} from '../utils/calculations';

const AppContext = createContext(null);

const STORAGE_KEY = 'allied-installer-pricing-state';

/**
 * Load state from localStorage
 */
function loadStateFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate that parsed data has the expected structure
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
  }
  return null;
}

/**
 * Save state to localStorage
 */
function saveStateToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
}

/**
 * Get initial state (from storage or defaults)
 */
function getInitialState() {
  const saved = loadStateFromStorage();

  return {
    // Pricing slider
    sliderVal: saved?.sliderVal ?? DEFAULT_CONFIG.pricing.sliderVal,
    alpha: saved?.alpha ?? DEFAULT_CONFIG.pricing.alpha,
    basePerSale: saved?.basePerSale ?? DEFAULT_CONFIG.pricing.basePerSale,
    monthlyOffset: saved?.monthlyOffset ?? DEFAULT_CONFIG.pricing.monthlyOffset,
    minMonthly: saved?.minMonthly ?? DEFAULT_CONFIG.pricing.minMonthly,
    maxMonthly: saved?.maxMonthly ?? DEFAULT_CONFIG.pricing.maxMonthly,
    minCostPerSale: saved?.minCostPerSale ?? DEFAULT_CONFIG.pricing.minCostPerSale,

    // Value Proposition
    traditionalCAC: saved?.traditionalCAC ?? DEFAULT_CONFIG.valueProposition.traditionalCAC,
    leadConversionRate: saved?.leadConversionRate ?? DEFAULT_CONFIG.valueProposition.leadConversionRate,
    valuePropositionSales: saved?.valuePropositionSales ?? DEFAULT_CONFIG.valueProposition.salesPerMonth,

    // Cash Flow Simulator
    initialSubscriptions: saved?.initialSubscriptions ?? DEFAULT_CONFIG.cashFlow.initialSubscriptions,
    salesPerSubscription: saved?.salesPerSubscription ?? DEFAULT_CONFIG.cashFlow.salesPerSubscription,
    growthRate: saved?.growthRate ?? DEFAULT_CONFIG.cashFlow.growthRate,
    churnRate: saved?.churnRate ?? DEFAULT_CONFIG.cashFlow.churnRate,
    customerLifetime: saved?.customerLifetime ?? DEFAULT_CONFIG.cashFlow.customerLifetime,
    operatingCosts: saved?.operatingCosts ?? DEFAULT_CONFIG.cashFlow.operatingCosts,
    acquisitionCost: saved?.acquisitionCost ?? DEFAULT_CONFIG.cashFlow.acquisitionCost,
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(getInitialState);
  const [projectionData, setProjectionData] = useState([]);

  // Calculate pricing values
  const monthly = sliderValueToMonthly(state.sliderVal, state.minMonthly, state.maxMonthly);
  const perSale = monthlyToPerSale(
    monthly,
    state.alpha,
    state.basePerSale,
    state.monthlyOffset,
    state.minCostPerSale,
    state.minMonthly,
    state.maxMonthly
  );

  const monthlyDisplay = Math.round(monthly);
  const perSaleDisplay = Math.round(perSale);

  // Calculate current state metrics
  const currentMetrics = calculateCurrentState(
    state.initialSubscriptions,
    state.salesPerSubscription,
    monthlyDisplay,
    perSaleDisplay,
    state.growthRate,
    state.operatingCosts,
    state.acquisitionCost
  );

  // Calculate value proposition metrics
  const valueMetrics = calculateValueProposition(
    state.valuePropositionSales,
    state.traditionalCAC,
    state.leadConversionRate,
    monthlyDisplay,
    perSaleDisplay
  );

  // Update projection data when inputs change
  useEffect(() => {
    const newProjectionData = calculateProjection(
      state.initialSubscriptions,
      state.salesPerSubscription,
      monthlyDisplay,
      perSaleDisplay,
      state.growthRate,
      state.churnRate,
      state.customerLifetime,
      state.operatingCosts,
      state.acquisitionCost
    );
    setProjectionData(newProjectionData);
  }, [
    state.initialSubscriptions,
    state.salesPerSubscription,
    monthlyDisplay,
    perSaleDisplay,
    state.growthRate,
    state.churnRate,
    state.customerLifetime,
    state.operatingCosts,
    state.acquisitionCost,
  ]);

  // Calculate projection totals
  const totalSumRevenue = projectionData.reduce((acc, m) => acc + m.totalRevenue, 0);
  const totalSumCosts = projectionData.reduce((acc, m) => acc + m.totalCosts, 0);
  const totalSumProfit = totalSumRevenue - totalSumCosts;
  const finalSubs = projectionData.length > 0
    ? projectionData[projectionData.length - 1].subscriptions
    : 0;

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveStateToStorage(state);
  }, [state]);

  /**
   * Update a single state value
   */
  const updateState = (key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  /**
   * Update multiple state values at once
   */
  const updateMultipleState = (updates) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  /**
   * Reset all state to defaults
   */
  const resetToDefaults = () => {
    setState({
      sliderVal: DEFAULT_CONFIG.pricing.sliderVal,
      alpha: DEFAULT_CONFIG.pricing.alpha,
      basePerSale: DEFAULT_CONFIG.pricing.basePerSale,
      monthlyOffset: DEFAULT_CONFIG.pricing.monthlyOffset,
      minMonthly: DEFAULT_CONFIG.pricing.minMonthly,
      maxMonthly: DEFAULT_CONFIG.pricing.maxMonthly,
      minCostPerSale: DEFAULT_CONFIG.pricing.minCostPerSale,
      traditionalCAC: DEFAULT_CONFIG.valueProposition.traditionalCAC,
      leadConversionRate: DEFAULT_CONFIG.valueProposition.leadConversionRate,
      valuePropositionSales: DEFAULT_CONFIG.valueProposition.salesPerMonth,
      initialSubscriptions: DEFAULT_CONFIG.cashFlow.initialSubscriptions,
      salesPerSubscription: DEFAULT_CONFIG.cashFlow.salesPerSubscription,
      growthRate: DEFAULT_CONFIG.cashFlow.growthRate,
      churnRate: DEFAULT_CONFIG.cashFlow.churnRate,
      customerLifetime: DEFAULT_CONFIG.cashFlow.customerLifetime,
      operatingCosts: DEFAULT_CONFIG.cashFlow.operatingCosts,
      acquisitionCost: DEFAULT_CONFIG.cashFlow.acquisitionCost,
    });
    // Clear localStorage
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = {
    // Raw state
    ...state,

    // Calculated pricing
    monthly,
    perSale,
    monthlyDisplay,
    perSaleDisplay,

    // Current metrics
    ...currentMetrics,

    // Value proposition metrics
    ...valueMetrics,

    // Projection data
    projectionData,
    totalSumRevenue,
    totalSumCosts,
    totalSumProfit,
    finalSubs,

    // State updaters
    updateState,
    updateMultipleState,
    resetToDefaults,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Hook to use app context
 */
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
