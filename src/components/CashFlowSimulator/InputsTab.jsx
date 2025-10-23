import React from 'react';
import { Input } from "@/components/ui/input";
import { useAppContext } from '../../context/AppContext';
import { componentStyles, colors } from '../../config/theme';
import { validateNumericInput } from '../../utils/validation';

export default function InputsTab() {
  const {
    initialSubscriptions,
    salesPerSubscription,
    growthRate,
    churnRate,
    customerLifetime,
    operatingCosts,
    acquisitionCost,
    updateState,
  } = useAppContext();

  const handleNumericChange = (field, category, value) => {
    const validation = validateNumericInput(value, category, field);
    updateState(field, validation.value);

    if (!validation.isValid && validation.error) {
      console.warn(`Validation error for ${field}:`, validation.error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Initial Subscriptions
          </label>
          <Input
            type="number"
            value={initialSubscriptions}
            onChange={(e) => handleNumericChange('initialSubscriptions', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Sales Per Subscription
          </label>
          <Input
            type="number"
            value={salesPerSubscription}
            onChange={(e) => handleNumericChange('salesPerSubscription', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Monthly Growth Rate (%)
          </label>
          <Input
            type="number"
            step="0.1"
            value={growthRate}
            onChange={(e) => handleNumericChange('growthRate', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Monthly Churn Rate (%)
          </label>
          <Input
            type="number"
            step="0.1"
            value={churnRate}
            onChange={(e) => handleNumericChange('churnRate', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Avg. Customer Lifetime (months)
          </label>
          <Input
            type="number"
            value={customerLifetime}
            onChange={(e) => handleNumericChange('customerLifetime', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Monthly Operating Costs ($)
          </label>
          <Input
            type="number"
            value={operatingCosts}
            onChange={(e) => handleNumericChange('operatingCosts', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
        <div>
          <label
            className="block mb-1 text-sm font-medium"
            style={componentStyles.text}
          >
            Cost Per Acquisition ($)
          </label>
          <Input
            type="number"
            value={acquisitionCost}
            onChange={(e) => handleNumericChange('acquisitionCost', 'cashFlow', e.target.value)}
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          />
        </div>
      </div>
      <div
        className="mt-4 p-3 rounded-md"
        style={componentStyles.tabBackground}
      >
        <p className="text-sm" style={componentStyles.mutedText}>
          These inputs, combined with your pricing settings above, will be used to calculate your cash flow metrics.
        </p>
      </div>
    </div>
  );
}
