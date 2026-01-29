import React, { useState, useEffect } from 'react';

const LeasingCalculator = ({ vehiclePrice }) => {
  const [price, setPrice] = useState(vehiclePrice || 400000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [residualValuePercent, setResidualValuePercent] = useState(50);
  const [months, setMonths] = useState(36);
  const [interestRate, setInterestRate] = useState(6.95);
  const [monthlyCost, setMonthlyCost] = useState(0);

  useEffect(() => {
    calculateLeasing();
  }, [price, downPaymentPercent, residualValuePercent, months, interestRate]);

  const calculateLeasing = () => {
    const downPayment = price * (downPaymentPercent / 100);
    const residualValue = price * (residualValuePercent / 100);
    const financedAmount = price - downPayment;

    // Depreciation part per month
    const depreciation = (financedAmount - (residualValue - downPayment)) / months;
    // Wait, the standard formula is usually: (Price - DownPayment - Residual) / Months
    // But check the report formula: (Pris - Handpenning - Restvärde) / 36 + (Pris * Ränta / 12)
    // Actually, usually interest is calculated on the average debt or the remaining debt.
    // The report gives a simplified formula: "(Pris - Handpenning - Restvärde) / 36 + (Pris * Ränta / 12)"
    // Note: (Pris * Ränta) implies interest on the FULL amount? That seems high.
    // Usually it is (FinancedAmount + ResidualValue) / 2 * Interest/12 for approximate linear leasing.
    // However, I will implement the report's suggested formula but tweak it slightly to be more realistic if needed.
    // Report Formula: (Pris - Handpenning - Restvärde) / 36 + (Pris * Ränta / 12).
    // Let's interpret "Pris" in the interest part as the funded amount.

    const amortization = (price - downPayment - residualValue) / months;
    const interest = (price - downPayment) * (interestRate / 100) / 12; // Interest on the initial debt (simplified)

    // Let's use a standard annuity or linear calculation.
    // Linear: Amortization + (Remaining Debt * Rate / 12).
    // Since debt decreases, usually an average is used for a "flat" fee indication.
    // Let's stick to a clear approximation:

    const cost = amortization + interest;
    setMonthlyCost(Math.round(cost));
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md">
      <h3 className="text-xl font-bold mb-4">Företagsleasing (Indikativ)</h3>

      <div className="mb-3">
        <label className="block text-sm font-medium">Bilens Pris (exkl. moms)</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Första förhöjd hyra ({downPaymentPercent}%)</label>
        <input
          type="range"
          min="0"
          max="50"
          value={downPaymentPercent}
          onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
          className="w-full"
        />
        <span className="text-sm text-gray-600">{Math.round(price * (downPaymentPercent/100))} SEK</span>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Restvärde ({residualValuePercent}%)</label>
        <input
          type="range"
          min="0"
          max="70"
          value={residualValuePercent}
          onChange={(e) => setResidualValuePercent(Number(e.target.value))}
          className="w-full"
        />
        <span className="text-sm text-gray-600">{Math.round(price * (residualValuePercent/100))} SEK</span>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Avtalstid: {months} mån</label>
      </div>

      <div className="mt-6 p-4 bg-white rounded text-center">
        <span className="block text-gray-500 text-sm">Månadskostnad</span>
        <span className="block text-3xl font-bold text-blue-600">{monthlyCost} SEK</span>
        <span className="block text-xs text-gray-400 mt-1">Exkl. moms & uppläggningsavgifter</span>
      </div>
    </div>
  );
};

export default LeasingCalculator;
