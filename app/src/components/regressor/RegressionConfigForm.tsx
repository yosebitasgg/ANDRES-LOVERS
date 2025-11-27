/**
 * Regression configuration form component
 * Allows users to configure model parameters and train the regression model
 */

import React, { useState } from 'react';
import { Dropdown } from '../common/Dropdown';
import { Button } from '../common/Button';
import { mockRegressionFeatures, mockTargetVariables } from '../../services/mockData';
import type { RegressionConfig } from '../../types/regression';

interface RegressionConfigFormProps {
  onTrain: (config: RegressionConfig) => void;
  onReset: () => void;
  isTraining: boolean;
}

export const RegressionConfigForm: React.FC<RegressionConfigFormProps> = ({
  onTrain,
  onReset,
  isTraining,
}) => {
  const [targetVariable, setTargetVariable] = useState<string>('dropPoint');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'viscosity40C',
    'nlgiGrade',
    'minServiceTemp',
    'maxServiceTemp',
  ]);
  const [testSizePercent, setTestSizePercent] = useState<number>(20);

  const handleTrain = () => {
    const config: RegressionConfig = {
      targetVariable,
      predictorFeatures: selectedFeatures,
      testSizePercent,
    };
    onTrain(config);
  };

  const handleFeatureToggle = (feature: string) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const targetOptions = mockTargetVariables.map(v => ({
    value: v,
    label: v.charAt(0).toUpperCase() + v.slice(1).replace(/([A-Z])/g, ' $1'),
  }));

  const testSizeOptions = [
    { value: 10, label: '10%' },
    { value: 20, label: '20%' },
    { value: 30, label: '30%' },
  ];

  return (
    <div className="space-y-6">
      {/* Target Variable Selection */}
      <div>
        <Dropdown
          label="Target Variable (Predict)"
          value={targetVariable}
          onChange={setTargetVariable}
          options={targetOptions}
          helperText="The variable you want to predict"
        />
      </div>

      {/* Predictor Features Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Predictor Features
        </label>
        <p className="text-xs text-gray-500 mb-3">
          Select the features to use for prediction (must exclude target variable)
        </p>
        <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar p-2 bg-gray-50 rounded-lg">
          {mockRegressionFeatures
            .filter(f => f.name !== targetVariable)
            .map((feature) => (
              <label
                key={feature.name}
                className="flex items-start p-2 hover:bg-white rounded transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedFeatures.includes(feature.name)}
                  onChange={() => handleFeatureToggle(feature.name)}
                  className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  disabled={isTraining}
                />
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-900">
                    {feature.name}
                    <span className="ml-2 text-xs text-gray-500">
                      ({feature.type})
                    </span>
                  </div>
                  {feature.description && (
                    <div className="text-xs text-gray-600 mt-0.5">
                      {feature.description}
                    </div>
                  )}
                </div>
              </label>
            ))}
        </div>
        <div className="text-xs text-gray-600 mt-2">
          Selected: {selectedFeatures.length} feature(s)
        </div>
      </div>

      {/* Test Size */}
      <div>
        <Dropdown
          label="Test Size"
          value={testSizePercent}
          onChange={(val) => setTestSizePercent(Number(val))}
          options={testSizeOptions}
          helperText="Percentage of data used for testing"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3 pt-4">
        <Button
          variant="primary"
          onClick={handleTrain}
          disabled={isTraining || selectedFeatures.length === 0}
          className="flex-1"
        >
          {isTraining ? 'Training Model...' : 'Train Regression Model'}
        </Button>
        <Button
          variant="secondary"
          onClick={onReset}
          disabled={isTraining}
        >
          Reset
        </Button>
      </div>

      {selectedFeatures.length === 0 && (
        <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
          Please select at least one predictor feature to train the model.
        </div>
      )}
    </div>
  );
};
