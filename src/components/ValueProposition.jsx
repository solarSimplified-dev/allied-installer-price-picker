import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useAppContext } from '../context/AppContext';
import { componentStyles, colors, chartColors } from '../config/theme';
import { validateNumericInput } from '../utils/validation';

export default function ValueProposition() {
  const {
    traditionalCAC,
    leadConversionRate,
    valuePropositionSales,
    statusQuoCost,
    yourSolutionCost,
    monthlySavings,
    savingsPercentage,
    valuePropositionROI,
    effectiveCAC,
    annualSavings,
    leadsNeeded,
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
    <Card
      className="w-full p-4 shadow-lg rounded-2xl"
      style={componentStyles.card}
    >
      <CardContent>
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold mb-4"
          style={componentStyles.heading}
        >
          Value Proposition Evaluator
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="mb-4 text-sm" style={componentStyles.text}>
            Compare the traditional customer acquisition cost vs. our costs.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mb-4">
            <div>
              <label className="block mb-1 text-sm font-medium" style={componentStyles.text}>
                Monthly Sales
              </label>
              <Input
                type="number"
                min="1"
                value={valuePropositionSales}
                onChange={(e) => handleNumericChange('valuePropositionSales', 'valueProposition', e.target.value)}
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.textPrimary,
                }}
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium" style={componentStyles.text}>
                Traditional CAC ($)
              </label>
              <Input
                type="number"
                value={traditionalCAC}
                onChange={(e) => handleNumericChange('traditionalCAC', 'valueProposition', e.target.value)}
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.textPrimary,
                }}
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium" style={componentStyles.text}>
                Conversion Rate (%)
              </label>
              <Input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={leadConversionRate}
                onChange={(e) => handleNumericChange('leadConversionRate', 'valueProposition', e.target.value)}
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.textPrimary,
                }}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 mb-4" style={componentStyles.tabBackground}>
            <div className="p-4 rounded-md">
              <h3 className="font-medium mb-2" style={componentStyles.heading}>Them</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm mb-1" style={componentStyles.mutedText}>
                    Leads Required for {valuePropositionSales.toLocaleString()} Sales
                  </p>
                  <p className="text-lg font-semibold" style={componentStyles.heading}>
                    {leadsNeeded.toLocaleString()} leads
                  </p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={componentStyles.mutedText}>
                    Total Cost
                  </p>
                  <p className="text-xl font-bold" style={componentStyles.heading}>
                    ${statusQuoCost.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-md">
              <h3 className="font-medium mb-2" style={componentStyles.heading}>
                Us
              </h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm mb-1" style={componentStyles.mutedText}>
                    RFP's Accepted
                  </p>
                  <p className="text-lg font-semibold" style={componentStyles.heading}>
                    {leadsNeeded.toLocaleString()} free leads
                  </p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={componentStyles.mutedText}>
                    Total Cost
                  </p>
                  <p className="text-xl font-bold" style={componentStyles.heading}>
                    ${yourSolutionCost.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div
              className="p-4 rounded-md"
              style={componentStyles.tabBackground}
            >
              <h3 className="font-medium mb-2" style={componentStyles.heading}>
                Savings & ROI
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={componentStyles.mutedText}>Monthly Savings:</span>
                  <span
                    className="font-medium"
                    style={{ color: monthlySavings >= 0 ? colors.success : "#BF4043" }}
                  >
                    ${monthlySavings.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={componentStyles.mutedText}>Savings %:</span>
                  <span
                    className="font-medium"
                    style={{ color: savingsPercentage >= 0 ? colors.success : "#BF4043" }}
                  >
                    {savingsPercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={componentStyles.mutedText}>Value Prop ROI:</span>
                  <span
                    className="font-medium"
                    style={{ color: valuePropositionROI >= 0 ? colors.success : "#BF4043" }}
                  >
                    {valuePropositionROI.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t" style={{ borderColor: colors.border }}>
                  <span className="text-sm font-medium" style={componentStyles.heading}>
                    Effective CAC:
                  </span>
                  <span className="font-bold" style={componentStyles.heading}>
                    ${effectiveCAC.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={componentStyles.mutedText}>Annual Savings:</span>
                  <span
                    className="font-medium"
                    style={{ color: annualSavings >= 0 ? colors.success : "#BF4043" }}
                  >
                    ${annualSavings.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Chart comparing Status Quo vs Our Platform */}
            <div className="p-4 rounded-md" style={componentStyles.tabBackground}>
              <h3 className="font-medium mb-2" style={componentStyles.heading}>Cost Comparison</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={[
                    { name: "Them", cost: statusQuoCost, leads: leadsNeeded },
                    { name: "Us", cost: yourSolutionCost, leads: leadsNeeded },
                  ]}
                >
                  <XAxis dataKey="name" stroke={colors.textMuted} tick={{ fill: colors.textMuted }} />
                  <YAxis stroke={colors.textMuted} tick={{ fill: colors.textMuted }} />
                  <RechartTooltip
                    formatter={(value, name, props) => {
                      if (name === 'cost') return `$${Number(value).toLocaleString()}`;
                      if (name === 'leads') return `${Number(value).toLocaleString()} leads`;
                      return value;
                    }}
                    contentStyle={{ backgroundColor: colors.background, borderColor: colors.border }}
                    labelStyle={{ color: colors.textPrimary }}
                  />
                  <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                    <Cell fill={statusQuoCost >= yourSolutionCost ? "#BF4043" : colors.success} />
                    <Cell fill={yourSolutionCost >= statusQuoCost ? "#BF4043" : colors.success} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </CardContent>
    </Card>
  );
}
