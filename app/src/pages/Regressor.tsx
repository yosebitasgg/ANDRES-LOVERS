/**
 * Regressor page
 * Interface for configuring, training, and using a linear regression model
 */

import React, { useState } from 'react';
import { AppShell } from '../layouts/AppShell';
import { Card } from '../components/common/Card';
import { SEO } from '../components/common/SEO';
import { RegressionConfigForm } from '../components/regressor/RegressionConfigForm';
import { RegressionMetrics } from '../components/regressor/RegressionMetrics';
import { RegressionCharts } from '../components/regressor/RegressionCharts';
import { PredictionForm } from '../components/regressor/PredictionForm';
import { trainRegressionModel, makePrediction } from '../services/regressionService';
import type { RegressionConfig, RegressionResults, PredictionInput, PredictionOutput } from '../types/regression';
import { SEO_DATA } from '../constants/seo';

export const Regressor: React.FC = () => {
  const [results, setResults] = useState<RegressionResults | null>(null);
  const [isTraining, setIsTraining] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [prediction, setPrediction] = useState<PredictionOutput | null>(null);

  const handleTrain = async (config: RegressionConfig) => {
    setIsTraining(true);
    setPrediction(null);
    try {
      const trainedResults = await trainRegressionModel(config);
      setResults(trainedResults);
    } catch (error) {
      console.error('Error training model:', error);
    } finally {
      setIsTraining(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setPrediction(null);
  };

  const handlePredict = async (input: PredictionInput) => {
    if (!results) return;

    setIsPredicting(true);
    try {
      const predictionResult = await makePrediction(input, results.config.targetVariable);
      setPrediction(predictionResult);
    } catch (error) {
      console.error('Error making prediction:', error);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <>
      <SEO
        title={SEO_DATA.regressor.title}
        description={SEO_DATA.regressor.description}
        keywords={SEO_DATA.regressor.keywords}
      />
      <AppShell
      sidebar={
        <>
          {/* Model Results Card */}
          {results && (
            <Card
              title="Model Results"
              subtitle={`Predicting: ${results.config.targetVariable}`}
            >
              <RegressionMetrics metrics={results.metrics} />
              <div className="mt-6">
                <RegressionCharts
                  actualVsPredicted={results.actualVsPredicted}
                  residuals={results.residuals}
                />
              </div>
            </Card>
          )}

          {/* Help Card when no model */}
          {!results && (
            <Card title="About Regression">
              <div className="text-sm text-gray-600 space-y-2">
                <p>
                  <strong>Linear Regression</strong> predicts a continuous numeric value based on input features.
                </p>
                <p className="mt-3">
                  <strong>Steps:</strong>
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Select a target variable to predict</li>
                  <li>Choose predictor features</li>
                  <li>Set test/train split percentage</li>
                  <li>Train the model and review metrics</li>
                  <li>Make predictions on custom samples</li>
                </ol>
              </div>
            </Card>
          )}
        </>
      }
    >
      {/* Main Content: Configuration Form */}
      <Card
        title="Model Configuration"
        subtitle="Configure and train a linear regression model"
      >
        <RegressionConfigForm
          onTrain={handleTrain}
          onReset={handleReset}
          isTraining={isTraining}
        />
      </Card>

      {/* Prediction Form (only shown after training) */}
      {results && (
        <Card
          title="Try a Custom Sample"
          subtitle="Enter values to get a prediction from the trained model"
        >
          <PredictionForm
            features={results.config.predictorFeatures}
            onPredict={handlePredict}
            prediction={prediction}
            isPredicting={isPredicting}
          />
        </Card>
      )}
      </AppShell>
    </>
  );
};
