/**
 * Regression metrics component
 * Displays model performance metrics in tiles
 */

import React from 'react';
import { TrendingUp, Target, AlertCircle, Activity } from 'lucide-react';
import type { RegressionMetrics as Metrics } from '../../types/regression';

interface RegressionMetricsProps {
  metrics: Metrics;
}

export const RegressionMetrics: React.FC<RegressionMetricsProps> = ({
  metrics,
}) => {
  const metricsData = [
    {
      label: 'R² (Training)',
      value: metrics.r2Train.toFixed(3),
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      description: 'Variance explained on training set',
    },
    {
      label: 'R² (Test)',
      value: metrics.r2Test.toFixed(3),
      icon: Target,
      color: 'bg-green-50 text-green-700 border-green-200',
      description: 'Variance explained on test set',
    },
    {
      label: 'MAE',
      value: metrics.mae.toFixed(2),
      icon: AlertCircle,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      description: 'Mean Absolute Error',
    },
    {
      label: 'RMSE',
      value: metrics.rmse.toFixed(2),
      icon: Activity,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      description: 'Root Mean Squared Error',
    },
  ];

  // Determine overall quality
  const getQualityMessage = () => {
    const r2Test = metrics.r2Test;
    if (r2Test >= 0.9) return { text: 'Excellent fit', color: 'text-green-700' };
    if (r2Test >= 0.7) return { text: 'Good fit', color: 'text-blue-700' };
    if (r2Test >= 0.5) return { text: 'Moderate fit', color: 'text-amber-700' };
    return { text: 'Poor fit - consider feature engineering', color: 'text-red-700' };
  };

  const quality = getQualityMessage();

  return (
    <div className="space-y-4">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metricsData.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className={`border rounded-lg p-4 ${metric.color}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-medium opacity-80">
                    {metric.label}
                  </div>
                  <div className="text-2xl font-bold mt-1">
                    {metric.value}
                  </div>
                  <div className="text-xs opacity-70 mt-1">
                    {metric.description}
                  </div>
                </div>
                <Icon className="w-8 h-8 opacity-50" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quality Assessment */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <div className="text-sm font-medium text-gray-700">
            Model Quality:
          </div>
          <div className={`text-sm font-semibold ${quality.color}`}>
            {quality.text}
          </div>
        </div>
        <div className="text-xs text-gray-600 mt-2">
          <p>
            <strong>R² Score:</strong> Proportion of variance in the target variable explained by predictors (0-1, higher is better).
          </p>
          <p className="mt-1">
            <strong>MAE:</strong> Average absolute difference between predicted and actual values.
          </p>
          <p className="mt-1">
            <strong>RMSE:</strong> Square root of average squared differences (penalizes large errors more).
          </p>
        </div>
      </div>
    </div>
  );
};
