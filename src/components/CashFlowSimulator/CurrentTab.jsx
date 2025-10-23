import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { componentStyles, colors } from '../../config/theme';

export default function CurrentTab() {
  const {
    subscriptionRevenue,
    salesRevenue,
    totalRevenue,
    operatingCosts,
    acquisitionCosts,
    totalCosts,
    profit,
    profitMargin,
    roi,
  } = useAppContext();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div
        className="p-4 rounded-md"
        style={componentStyles.tabBackground}
      >
        <h3 className="font-medium mb-2" style={componentStyles.heading}>
          Revenue
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm" style={componentStyles.mutedText}>
              Subscription Revenue:
            </span>
            <span className="font-medium" style={componentStyles.heading}>
              ${subscriptionRevenue.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm" style={componentStyles.mutedText}>
              Sales Revenue:
            </span>
            <span className="font-medium" style={componentStyles.heading}>
              ${salesRevenue.toLocaleString()}
            </span>
          </div>
          <div
            className="flex justify-between pt-2 border-t"
            style={{ borderColor: colors.border }}
          >
            <span
              className="text-sm font-medium"
              style={componentStyles.heading}
            >
              Total Revenue:
            </span>
            <span className="font-bold" style={componentStyles.heading}>
              ${totalRevenue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div
        className="p-4 rounded-md"
        style={componentStyles.tabBackground}
      >
        <h3 className="font-medium mb-2" style={componentStyles.heading}>
          Costs
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm" style={componentStyles.mutedText}>
              Operating Costs:
            </span>
            <span className="font-medium" style={componentStyles.heading}>
              ${operatingCosts.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm" style={componentStyles.mutedText}>
              Acquisition Costs:
            </span>
            <span className="font-medium" style={componentStyles.heading}>
              ${acquisitionCosts.toLocaleString()}
            </span>
          </div>
          <div
            className="flex justify-between pt-2 border-t"
            style={{ borderColor: colors.border }}
          >
            <span
              className="text-sm font-medium"
              style={componentStyles.heading}
            >
              Total Costs:
            </span>
            <span className="font-bold" style={componentStyles.heading}>
              ${totalCosts.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div
        className="p-4 rounded-md sm:col-span-2"
        style={componentStyles.tabBackground}
      >
        <h3 className="font-medium mb-2" style={componentStyles.heading}>
          Key Metrics
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div
            className="text-center p-3 rounded-md shadow-sm"
            style={componentStyles.card}
          >
            <p className="text-sm" style={componentStyles.mutedText}>
              Monthly Profit
            </p>
            <p
              className="text-xl font-bold"
              style={{ color: profit >= 0 ? colors.success : "#BF4043" }}
            >
              ${profit.toLocaleString()}
            </p>
          </div>
          <div
            className="text-center p-3 rounded-md shadow-sm"
            style={componentStyles.card}
          >
            <p className="text-sm" style={componentStyles.mutedText}>
              Profit Margin
            </p>
            <p
              className="text-xl font-bold"
              style={{ color: profitMargin >= 0 ? colors.success : "#BF4043" }}
            >
              {profitMargin.toFixed(1)}%
            </p>
          </div>
          <div
            className="text-center p-3 rounded-md shadow-sm"
            style={componentStyles.card}
          >
            <p className="text-sm" style={componentStyles.mutedText}>
              ROI
            </p>
            <p
              className="text-xl font-bold"
              style={{ color: roi >= 0 ? colors.success : "#BF4043" }}
            >
              {roi.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
