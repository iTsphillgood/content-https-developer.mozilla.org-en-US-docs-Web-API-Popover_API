import Link from 'next/link';
import { Vehicle } from '@/types';
import { calculateLeasing } from '@/lib/calculators';
import { Fuel, Gauge, Truck } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const leasingCost = calculateLeasing(vehicle.price, vehicle.price * 0.2, vehicle.price * 0.5, 6.95, 36);

  return (
    <div className="border rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden flex flex-col">
      <div className="h-48 bg-gray-200 relative">
        {/* Placeholder for Image */}
        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
          {vehicle.model} Image
        </div>
        {vehicle.stockStatus === 'Incoming' && (
          <span className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
            På väg
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-xl font-bold mb-1">{vehicle.make} {vehicle.model}</h3>
        <p className="text-sm text-gray-600 mb-4">{vehicle.variant}</p>

        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 mb-4">
          <div className="flex items-center gap-1">
            <Fuel className="w-4 h-4" /> {vehicle.fuel}
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="w-4 h-4" /> {vehicle.specs.horsepower} hk
          </div>
          <div className="flex items-center gap-1">
            <Truck className="w-4 h-4" /> {vehicle.specs.payload} kg
          </div>
        </div>

        <div className="mt-auto">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-xs text-gray-500">Pris exkl. moms</p>
              <p className="font-semibold">{vehicle.price.toLocaleString()} kr</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Leasing fr.</p>
              <p className="text-green-700 font-bold">{leasingCost.toLocaleString()} kr/mån</p>
            </div>
          </div>

          <Link
            href={`/vehicles/${vehicle.id}`}
            className="block w-full text-center bg-blue-900 text-white py-2 rounded hover:bg-blue-800 transition-colors"
          >
            Se Detaljer & Bygg
          </Link>
        </div>
      </div>
    </div>
  );
};
