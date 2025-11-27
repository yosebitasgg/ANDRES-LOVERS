/**
 * Type definitions for regression model functionality
 */

export interface RegressionConfig {
  targetVariable: string;
  predictorFeatures: string[];
  testSizePercent: number;
}

export interface RegressionMetrics {
  r2Train: number;
  r2Test: number;
  mae: number;
  rmse: number;
}

export interface RegressionResults {
  config: RegressionConfig;
  metrics: RegressionMetrics;
  actualVsPredicted: ActualVsPredicted[];
  residuals: number[];
  trained: boolean;
}

export interface ActualVsPredicted {
  actual: number;
  predicted: number;
}

export interface PredictionInput {
  [feature: string]: number | string;
}

export interface PredictionOutput {
  predictedValue: number;
  confidence?: number;
  unit?: string;
}

export interface FeatureOption {
  name: string;
  type: 'numeric' | 'categorical';
  description?: string;
}
