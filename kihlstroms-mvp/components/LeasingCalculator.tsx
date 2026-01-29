'use client';

import { useState, useEffect } from 'react';
import { calculateLeasing } from '@/lib/calculators';

interface LeasingCalculatorProps {
  vehiclePrice: number;
  onCostChange?: (cost: number) => void;
}

export const LeasingCalculator = ({ vehiclePrice, onCostChange }: LeasingCalculatorProps) => {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [residualPercent, setResidualPercent] = useState(50);
  const [months, setMonths] = useState(36);
  const interestRate = 6.95;

  const downPaymentAmount = vehiclePrice * (downPaymentPercent / 100);
  const residualAmount = vehiclePrice * (residualPercent / 100);

  const monthlyCost = calculateLeasing(
    vehiclePrice,
    downPaymentAmount,
    residualAmount,
    interestRate,
    months
  );

  useEffect(() => {
    if (onCostChange) {
      onCostChange(monthlyCost);
    }
  }, [monthlyCost, onCostChange]);

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="font-bold text-lg mb-4">Leasingkalkylator</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Första förhöjd hyra ({downPaymentPercent}%)
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0%</span>
            <span className="font-semibold text-gray-900">{downPaymentAmount.toLocaleString()} kr</span>
            <span>50%</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Restvärde ({residualPercent}%)
          </label>
          <input
            type="range"
            min="0"
            max="70"
            step="5"
            value={residualPercent}
            onChange={(e) => setResidualPercent(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0%</span>
            <span className="font-semibold text-gray-900">{residualAmount.toLocaleString()} kr</span>
            <span>70%</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Avtalstid
          </label>
          <select
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="w-full border-gray-300 rounded shadow-sm p-2 bg-white border"
          >
            <option value={24}>24 Månader</option>
            <option value={36}>36 Månader</option>
            <option value={48}>48 Månader</option>
          </select>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="font-medium">Månadskostnad:</span>
            <span className="text-2xl font-bold text-blue-900">{monthlyCost.toLocaleString()} kr</span>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Indikativt pris exkl. moms. Ränta {interestRate}%.
          </p>
        </div>
      </div>
    </div>
  );
};
