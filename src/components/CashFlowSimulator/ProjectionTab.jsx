import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { componentStyles, colors } from '../../config/theme';

export default function ProjectionTab() {
  const {
    projectionData,
    totalSumRevenue,
    totalSumCosts,
    totalSumProfit,
    finalSubs,
  } = useAppContext();
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table
          className="min-w-full divide-y"
          style={{ borderColor: colors.border }}
        >
          <thead style={componentStyles.tabBackground}>
            <tr>
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider"
                style={componentStyles.mutedText}
              >
                Month
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider"
                style={componentStyles.mutedText}
              >
                Subscribers
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider"
                style={componentStyles.mutedText}
              >
                Revenue
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider"
                style={componentStyles.mutedText}
              >
                Costs
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider"
                style={componentStyles.mutedText}
              >
                Profit
              </th>
            </tr>
          </thead>
          <tbody
            className="divide-y"
            style={{ backgroundColor: colors.background, borderColor: colors.border }}
          >
            {projectionData.map((month) => {
              return (
                <tr key={month.month}>
                  <td
                    className="px-3 py-2 whitespace-nowrap text-sm font-medium"
                    style={componentStyles.heading}
                  >
                    {month.month}
                  </td>
                  <td
                    className="px-3 py-2 whitespace-nowrap text-sm"
                    style={componentStyles.mutedText}
                  >
                    {month.subscriptions.toLocaleString()}
                  </td>
                  <td
                    className="px-3 py-2 whitespace-nowrap text-sm"
                    style={componentStyles.mutedText}
                  >
                    ${month.totalRevenue.toLocaleString()}
                  </td>
                  <td
                    className="px-3 py-2 whitespace-nowrap text-sm"
                    style={componentStyles.mutedText}
                  >
                    ${month.totalCosts.toLocaleString()}
                  </td>
                  <td
                    className="px-3 py-2 whitespace-nowrap text-sm font-medium"
                    style={{ color: month.profit >= 0 ? colors.success : "#BF4043" }}
                  >
                    ${month.profit.toLocaleString()}
                  </td>
                </tr>
              );
            })}
            {/* Totals row */}
            <tr>
              <td
                className="px-3 py-2 whitespace-nowrap text-sm font-medium"
                style={{ color: "#191919" }}
              >
                Totals
              </td>
              <td
                className="px-3 py-2 whitespace-nowrap text-sm"
                style={componentStyles.mutedText}
              >
                {finalSubs.toLocaleString()}
              </td>
              <td
                className="px-3 py-2 whitespace-nowrap text-sm"
                style={componentStyles.mutedText}
              >
                ${totalSumRevenue.toLocaleString()}
              </td>
              <td
                className="px-3 py-2 whitespace-nowrap text-sm"
                style={componentStyles.mutedText}
              >
                ${totalSumCosts.toLocaleString()}
              </td>
              <td
                className="px-3 py-2 whitespace-nowrap text-sm font-medium"
                style={{ color: totalSumProfit >= 0 ? colors.success : "#BF4043" }}
              >
                ${totalSumProfit.toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
