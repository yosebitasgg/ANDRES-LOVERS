/**
 * Prediction form component
 * Allows users to input custom values and get predictions from trained model
 */

import React, { useState } from 'react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import type { PredictionInput, PredictionOutput } from '../../types/regression';

interface PredictionFormProps {
  features: string[];
  onPredict: (input: PredictionInput) => void;
  prediction: PredictionOutput | null;
  isPredicting: boolean;
}

export const PredictionForm: React.FC<PredictionFormProps> = ({
  features,
  onPredict,
  prediction,
  isPredicting,
}) => {
  const [inputs, setInputs] = useState<PredictionInput>({});

  const handleInputChange = (feature: string, value: string) => {
    setInputs({
      ...inputs,
      [feature]: value ? parseFloat(value) : '',
    });
  };

  const handlePredict = () => {
    onPredict(inputs);
  };

  const allFieldsFilled = features.every(f => inputs[f] !== undefined && inputs[f] !== '');

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Enter values for all predictor features to get a prediction.
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature) => (
          <Input
            key={feature}
            label={feature}
            type="number"
            value={inputs[feature] ?? ''}
            onChange={(e) => handleInputChange(feature, e.target.value)}
            placeholder={`Enter ${feature}`}
          />
        ))}
      </div>

      {/* Predict Button */}
      <Button
        variant="primary"
        onClick={handlePredict}
        disabled={!allFieldsFilled || isPredicting}
        fullWidth
      >
        {isPredicting ? 'Predicting...' : 'Predict Value'}
      </Button>

      {/* Prediction Result */}
      {prediction && (
        <div className="mt-6 bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-200 rounded-lg p-6">
          <div className="text-center">
            <div className="text-sm font-medium text-primary-700 mb-2">
              Predicted Value
            </div>
            <div className="text-4xl font-bold text-primary-900">
              {prediction.predictedValue}
              {prediction.unit && (
                <span className="text-2xl ml-2">{prediction.unit}</span>
              )}
            </div>
            {prediction.confidence && (
              <div className="text-sm text-primary-600 mt-2">
                Confidence: {(prediction.confidence * 100).toFixed(1)}%
              </div>
            )}
            <div className="text-xs text-gray-600 mt-4">
              <strong>Note:</strong> This is a mock prediction. In production, this would use the trained model with proper confidence intervals.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
