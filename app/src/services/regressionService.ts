/**
 * Regression service - handles linear regression model training and prediction
 * TODO: Replace with actual API calls to ML backend
 *
 * Current implementation: Mock regression calculations
 * Production: Will call POST /api/regression/train and POST /api/regression/predict
 */

import type {
  RegressionConfig,
  RegressionResults,
  PredictionInput,
  PredictionOutput,
  ActualVsPredicted
} from '../types/regression';

/**
 * Train a regression model (mock)
 * TODO: Replace with POST /api/regression/train
 * Request body: RegressionConfig
 * Response: RegressionResults
 */
export async function trainRegressionModel(
  config: RegressionConfig
): Promise<RegressionResults> {
  // Simulate training time
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Generate mock actual vs predicted data for visualization
  const numSamples = 100;
  const actualVsPredicted: ActualVsPredicted[] = [];
  const residuals: number[] = [];

  // Mock data generation with some realistic variance
  for (let i = 0; i < numSamples; i++) {
    const actual = 100 + Math.random() * 200; // Mock actual values
    const error = (Math.random() - 0.5) * 40; // Random error
    const predicted = actual + error;

    actualVsPredicted.push({ actual, predicted });
    residuals.push(error);
  }

  // Mock metrics (would be calculated from actual model performance)
  const metrics = {
    r2Train: 0.85 + Math.random() * 0.1,
    r2Test: 0.78 + Math.random() * 0.08,
    mae: 12.5 + Math.random() * 5,
    rmse: 18.3 + Math.random() * 7,
  };

  return {
    config,
    metrics,
    actualVsPredicted,
    residuals,
    trained: true,
  };
}

/**
 * Make a prediction using trained model (mock)
 * TODO: Replace with POST /api/regression/predict
 * Request body: PredictionInput
 * Response: PredictionOutput
 */
export async function makePrediction(
  input: PredictionInput,
  targetVariable: string
): Promise<PredictionOutput> {
  // Simulate prediction time
  await new Promise(resolve => setTimeout(resolve, 300));

  // Mock prediction logic - in reality would use trained model
  let predictedValue = 0;
  let unit = '';

  switch (targetVariable) {
    case 'dropPoint':
      // Mock prediction based on some inputs
      predictedValue = 180 + Math.random() * 80;
      unit = '°C';
      break;
    case 'viscosity40C':
      predictedValue = 100 + Math.random() * 150;
      unit = 'cSt';
      break;
    case 'maxServiceTemp':
      predictedValue = 120 + Math.random() * 60;
      unit = '°C';
      break;
    case 'conePenetration':
      predictedValue = 250 + Math.random() * 80;
      unit = '0.1 mm';
      break;
    default:
      predictedValue = 100 + Math.random() * 100;
  }

  // Mock confidence interval
  const confidence = 0.85 + Math.random() * 0.12;

  return {
    predictedValue: Math.round(predictedValue * 10) / 10,
    confidence: Math.round(confidence * 100) / 100,
    unit,
  };
}

/**
 * Get available features for regression
 * TODO: Replace with GET /api/regression/features
 */
export async function getAvailableFeatures() {
  await new Promise(resolve => setTimeout(resolve, 100));
  // Mock feature list - would come from backend
  return [
    'viscosity40C',
    'nlgiGrade',
    'conePenetration',
    'minServiceTemp',
    'maxServiceTemp',
    'baseOil',
    'thickener',
  ];
}
