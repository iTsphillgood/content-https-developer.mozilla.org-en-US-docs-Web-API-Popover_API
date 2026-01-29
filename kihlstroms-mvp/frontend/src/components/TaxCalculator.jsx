import React, { useState } from 'react';

const TaxCalculator = () => {
  const [years, setYears] = useState(3);

  // Constants from report
  const dieselTaxPerYear = 24000; // Average Malus for Diesel Pickup
  const cngTaxPerYear = 1428;     // Standard CNG tax

  const totalDieselCost = dieselTaxPerYear * years;
  const totalCngCost = cngTaxPerYear * years;
  const savings = totalDieselCost - totalCngCost;

  return (
    <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg shadow-md max-w-md">
      <h3 className="text-xl font-bold mb-2 text-green-800">Spara pengar med CNG</h3>
      <p className="text-sm text-green-700 mb-4">
        Jämför skattekostnaden för en vanlig diesel-pickup mot en Isuzu D-Max CNG under Malus-perioden (3 år).
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-white rounded shadow-sm">
          <span className="block text-xs text-gray-500">Diesel Skatt/år</span>
          <span className="block text-lg font-semibold text-red-600">{dieselTaxPerYear.toLocaleString()} kr</span>
        </div>
        <div className="p-3 bg-white rounded shadow-sm">
          <span className="block text-xs text-gray-500">CNG Skatt/år</span>
          <span className="block text-lg font-semibold text-green-600">{cngTaxPerYear.toLocaleString()} kr</span>
        </div>
      </div>

      <div className="pt-4 border-t border-green-200 text-center">
        <span className="block text-sm text-gray-600">Din besparing på {years} år:</span>
        <span className="block text-4xl font-extrabold text-green-700">{savings.toLocaleString()} kr</span>
      </div>

      <p className="text-xs text-center text-gray-500 mt-2">
        *Baserat på genomsnittlig Malus-skatt för konkurrerande dieselpickuper.
      </p>
    </div>
  );
};

export default TaxCalculator;
