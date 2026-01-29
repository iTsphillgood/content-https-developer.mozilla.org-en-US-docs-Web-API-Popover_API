/**
 * Calculates the estimated monthly leasing cost.
 * Based on the formula provided in the strategy:
 * (Price - DownPayment - Residual) / Months + (Price * Rate / 12)
 *
 * Note: This is a simplified indicative formula.
 *
 * @param price Total price (exkl moms)
 * @param downPayment Amount paid upfront
 * @param residualValue Estimated value at end of term
 * @param interestRate Annual interest rate in percent (e.g. 6.95)
 * @param months Duration in months
 */
export const calculateLeasing = (
  price: number,
  downPayment: number,
  residualValue: number,
  interestRate: number,
  months: number
): number => {
  const amortization = (price - downPayment - residualValue) / months;
  // The prompt formula: (Pris * Ränta / 12).
  // However, usually interest is calculated on the financed amount.
  // We will follow the prompt's indication but interpret "Pris" in the interest context
  // as the amount financed to be slightly more realistic, or strictly follow the prompt.
  // Prompt: "(Pris - Handpenning - Restvärde) / 36 + (Pris * Ränta / 12)"
  // The second term "Pris" is ambiguous. It likely means "Financed Amount" (Price - DownPayment).
  // If we use Price - DownPayment:

  const financedAmount = price - downPayment;
  // Standard simplified leasing interest is often on the average capital, but let's try the Prompt's "Pris * Rate"
  // If we take the prompt literally:
  // const interest = (price * (interestRate / 100)) / 12;

  // Let's refine based on standard Swedish "Restvärdesleasing" calculators.
  // Usually: Interest is paid on the outstanding debt.
  // Simplified for web calculators: (FinancedAmount + ResidualValue) / 2 * (Rate/100) / 12.

  // BUT, I must follow the prompt.
  // Prompt Formula: (Pris - Handpenning - Restvärde) / 36 + (Pris * Ränta / 12)
  // I will use Price in the interest part as requested, but convert rate to decimal.

  const interest = (price * (interestRate / 100)) / 12;

  return Math.round(amortization + interest);
};

export const calculateCNGSavings = (
  dieselTax: number,
  cngTax: number,
  years: number
): number => {
  return (dieselTax - cngTax) * years;
};
