import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { HelpCircle, RotateCcw } from "lucide-react";
import { useAppContext } from '../context/AppContext';
import { componentStyles, colors } from '../config/theme';
import { validateNumericInput } from '../utils/validation';

export default function AdminPanel() {
  const {
    alpha,
    basePerSale,
    monthlyOffset,
    minMonthly,
    maxMonthly,
    minCostPerSale,
    updateState,
    resetToDefaults,
  } = useAppContext();

  const handleNumericChange = (field, category, value) => {
    const validation = validateNumericInput(value, category, field);
    updateState(field, validation.value);

    if (!validation.isValid && validation.error) {
      console.warn(`Validation error for ${field}:`, validation.error);
    }
  };

  return (
    <Card
      className="w-full p-4 shadow-lg rounded-2xl"
      style={componentStyles.card}
    >
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold" style={componentStyles.heading}>
            Admin Panel
          </h2>
          <Button
            onClick={resetToDefaults}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
            title="Reset all values to defaults"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Defaults
          </Button>
        </div>
        <div className="grid gap-4 mb-2 sm:grid-cols-2">
          <div>
            <label
              className="block mb-1 text-sm font-medium flex items-center"
              style={componentStyles.text}
            >
              Alpha
              <Popover>
                <PopoverTrigger>
                  <HelpCircle
                    className="inline-block w-4 h-4 ml-2 cursor-pointer"
                    style={componentStyles.mutedText}
                  />
                </PopoverTrigger>
                <PopoverContent
                  className="w-64 p-2"
                  style={componentStyles.card}
                >
                  <p className="text-sm" style={componentStyles.text}>
                    Controls the shape of the curve between Min and Max Acquisition Cost.
                    Values &lt; 1 make the curve more concave (drops quickly at first).
                    Values &gt; 1 make the curve more convex (drops slowly at first).
                    Alpha = 1 creates a linear relationship.
                  </p>
                </PopoverContent>
              </Popover>
            </label>
            <Input
              type="number"
              step="0.01"
              value={alpha}
              onChange={(e) => handleNumericChange('alpha', 'pricing', e.target.value)}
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
              Max Acquisition Cost
            </label>
            <Input
              type="number"
              value={basePerSale}
              onChange={(e) => handleNumericChange('basePerSale', 'pricing', e.target.value)}
              style={{
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.textPrimary,
              }}
            />
          </div>
          <div>
            <label
              className="block mb-1 text-sm font-medium flex items-center"
              style={componentStyles.text}
            >
              Offset
              <Popover>
                <PopoverTrigger>
                  <HelpCircle
                    className="inline-block w-4 h-4 ml-2 cursor-pointer"
                    style={componentStyles.mutedText}
                  />
                </PopoverTrigger>
                <PopoverContent
                  className="w-64 p-2"
                  style={componentStyles.card}
                >
                  <p className="text-sm" style={componentStyles.text}>
                    Shifts the curve left or right while maintaining the Min/Max boundaries.
                    Positive values shift the curve left (costs drop faster at lower subscription values).
                    Negative values shift the curve right (costs drop slower at lower subscription values).
                  </p>
                </PopoverContent>
              </Popover>
            </label>
            <Input
              type="number"
              step="0.01"
              value={monthlyOffset}
              onChange={(e) => handleNumericChange('monthlyOffset', 'pricing', e.target.value)}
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
              Min Subscription
            </label>
            <Input
              type="number"
              value={minMonthly}
              onChange={(e) => handleNumericChange('minMonthly', 'pricing', e.target.value)}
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
              Max Subscription
            </label>
            <Input
              type="number"
              value={maxMonthly}
              onChange={(e) => handleNumericChange('maxMonthly', 'pricing', e.target.value)}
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
              Min Acquisition Cost
            </label>
            <Input
              type="number"
              value={minCostPerSale}
              onChange={(e) => handleNumericChange('minCostPerSale', 'pricing', e.target.value)}
              style={{
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.textPrimary,
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
