import { calculateCNGSavings } from '@/lib/calculators';
import { PiggyBank } from 'lucide-react';

interface TaxSavingsBadgeProps {
  annualTax: number;
  years?: number;
}

export const TaxSavingsBadge = ({ annualTax, years = 3 }: TaxSavingsBadgeProps) => {
  // Assuming comparison against a standard Diesel Pickup tax ~25,000 SEK
  const REFERENCE_DIESEL_TAX = 25000;

  if (annualTax > 5000) return null; // Only show for low tax vehicles

  const savings = calculateCNGSavings(REFERENCE_DIESEL_TAX, annualTax, years);

  return (
    <div className="bg-green-100 border border-green-200 p-4 rounded-lg flex items-center gap-4 my-4">
      <div className="bg-green-200 p-2 rounded-full">
        <PiggyBank className="w-6 h-6 text-green-800" />
      </div>
      <div>
        <p className="font-bold text-green-900 text-lg">
          Spara {savings.toLocaleString()} kr på {years} år!
        </p>
        <p className="text-sm text-green-700">
          Med en årsskatt på endast {annualTax} kr sparar du stort jämfört med en vanlig diesel-pickup.
        </p>
      </div>
    </div>
  );
};
