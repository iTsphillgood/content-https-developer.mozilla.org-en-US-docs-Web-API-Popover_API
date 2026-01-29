'use client';

import { useState } from 'react';
import { Vehicle, Accessory } from '@/types';
import { AccessoryConfigurator } from './AccessoryConfigurator';
import { LeasingCalculator } from './LeasingCalculator';
import { TaxSavingsBadge } from './TaxSavingsBadge';
import { CheckCircle, AlertTriangle } from 'lucide-react';

interface VehicleDetailViewProps {
  vehicle: Vehicle;
}

export const VehicleDetailView = ({ vehicle }: VehicleDetailViewProps) => {
  const [selectedAccessories, setSelectedAccessories] = useState<Accessory[]>([]);

  const accessoriesPrice = selectedAccessories.reduce((sum, acc) => sum + acc.price, 0);
  const totalPrice = vehicle.price + accessoriesPrice;

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Left Column: Info & Config */}
      <div className="lg:col-span-2 space-y-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            {vehicle.make} {vehicle.model}
          </h1>
          <p className="text-xl text-gray-600 mb-4">{vehicle.variant}</p>
          <div className="flex gap-4 mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {vehicle.year}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
              {vehicle.fuel}
            </span>
            {vehicle.stockStatus === 'In Stock' ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 gap-1">
                <CheckCircle className="w-4 h-4" /> I Lager
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 gap-1">
                <AlertTriangle className="w-4 h-4" /> Beställningsvara
              </span>
            )}
          </div>

          <p className="text-lg leading-relaxed text-gray-700">
            {vehicle.description}
          </p>
        </div>

        {/* Technical Specs Table */}
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b">
            <h3 className="font-bold text-lg">Teknisk Specifikation</h3>
          </div>
          <dl className="divide-y divide-gray-200">
            <div className="grid grid-cols-2 px-6 py-4">
              <dt className="text-gray-600">Motor</dt>
              <dd className="font-medium">{vehicle.specs.engineVolume}L, {vehicle.specs.horsepower}hk</dd>
            </div>
            <div className="grid grid-cols-2 px-6 py-4">
              <dt className="text-gray-600">Vridmoment</dt>
              <dd className="font-medium">{vehicle.specs.torque} Nm</dd>
            </div>
            <div className="grid grid-cols-2 px-6 py-4">
              <dt className="text-gray-600">Växellåda</dt>
              <dd className="font-medium">{vehicle.specs.transmission}</dd>
            </div>
            <div className="grid grid-cols-2 px-6 py-4">
              <dt className="text-gray-600">Lastvikt</dt>
              <dd className="font-medium">{vehicle.specs.payload} kg</dd>
            </div>
            <div className="grid grid-cols-2 px-6 py-4">
              <dt className="text-gray-600">Dragvikt</dt>
              <dd className="font-medium">{vehicle.specs.towingCapacity} kg</dd>
            </div>
             {vehicle.specs.cargoVolume && (
              <div className="grid grid-cols-2 px-6 py-4">
                <dt className="text-gray-600">Lastvolym</dt>
                <dd className="font-medium">{vehicle.specs.cargoVolume} m³</dd>
              </div>
            )}
          </dl>
        </div>

        {/* CNG Savings Logic */}
        {vehicle.annualTax && (
            <TaxSavingsBadge annualTax={vehicle.annualTax} />
        )}

        {/* Accessory Selector */}
        <AccessoryConfigurator
          vehicleModel={vehicle.model}
          onSelectionChange={setSelectedAccessories}
        />
      </div>

      {/* Right Column: Sticky Offer */}
      <div className="lg:col-span-1">
        <div className="sticky top-6 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Din Offert</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Grundpris</span>
                <span className="font-medium">{vehicle.price.toLocaleString()} kr</span>
              </div>
              {selectedAccessories.length > 0 && (
                <div className="border-t border-dashed pt-2 space-y-2">
                  <p className="text-sm text-gray-500 font-medium">Tillval:</p>
                  {selectedAccessories.map(acc => (
                    <div key={acc.id} className="flex justify-between text-sm">
                      <span>{acc.name}</span>
                      <span>{acc.price.toLocaleString()} kr</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="border-t pt-3 flex justify-between items-center">
                <span className="font-bold text-lg">Totalt (exkl. moms)</span>
                <span className="font-bold text-xl text-blue-900">{totalPrice.toLocaleString()} kr</span>
              </div>
            </div>

            <LeasingCalculator vehiclePrice={totalPrice} />

            <button className="w-full mt-6 bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 shadow-md transition-all">
              Begär Offert
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
              Vi återkommer inom 2 timmar (under kontorstid).
            </p>
          </div>

          <div className="bg-slate-800 text-white p-6 rounded-lg">
            <h4 className="font-bold mb-2">Behöver du hjälp?</h4>
            <p className="text-sm text-slate-300 mb-4">
              Våra säljare är experter på påbyggnationer och regler.
            </p>
            <button className="w-full border border-white/30 hover:bg-white/10 py-2 rounded text-sm font-medium">
              Kontakta Säljare
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
