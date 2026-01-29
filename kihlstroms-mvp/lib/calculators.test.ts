import { expect, test, describe } from 'vitest';
import { calculateLeasing, calculateCNGSavings } from './calculators';

describe('Calculators', () => {
  test('calculateCNGSavings should return correct savings over 3 years', () => {
    // Diesel: 25000/yr, CNG: 1428/yr, 3 years
    // Savings = (25000 - 1428) * 3 = 23572 * 3 = 70716
    const savings = calculateCNGSavings(25000, 1428, 3);
    expect(savings).toBe(70716);
  });

  test('calculateLeasing should follows the prompt logic', () => {
    // Price: 500000
    // Down: 100000
    // Residual: 250000
    // Rate: 6%
    // Months: 36

    // Amort: (500000 - 100000 - 250000) / 36 = 150000 / 36 = 4166.666
    // Interest: 500000 * 0.06 / 12 = 2500
    // Total: 6666.666 -> 6667

    const leasing = calculateLeasing(500000, 100000, 250000, 6, 36);
    expect(leasing).toBe(6667);
  });
});
