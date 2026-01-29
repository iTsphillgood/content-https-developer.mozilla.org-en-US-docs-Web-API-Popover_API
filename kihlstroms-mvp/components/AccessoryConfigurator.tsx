'use client';

import { useState, useEffect } from 'react';
import { Accessory } from '@/types';
import { getAccessoriesForModel } from '@/lib/vehicleService';
import { Check, Plus } from 'lucide-react';

interface AccessoryConfiguratorProps {
  vehicleModel: string;
  onSelectionChange: (selected: Accessory[]) => void;
}

export const AccessoryConfigurator = ({ vehicleModel, onSelectionChange }: AccessoryConfiguratorProps) => {
  const [accessories, setAccessories] = useState<Accessory[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    getAccessoriesForModel(vehicleModel).then(setAccessories);
  }, [vehicleModel]);

  const toggleAccessory = (accessory: Accessory) => {
    const newSelectedIds = selectedIds.includes(accessory.id)
      ? selectedIds.filter(id => id !== accessory.id)
      : [...selectedIds, accessory.id];

    setSelectedIds(newSelectedIds);

    const selectedAccessories = accessories.filter(a => newSelectedIds.includes(a.id));
    onSelectionChange(selectedAccessories);
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4">Anpassa din bil</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {accessories.map((acc) => {
          const isSelected = selectedIds.includes(acc.id);
          return (
            <div
              key={acc.id}
              className={`border p-4 rounded-lg cursor-pointer transition-all flex justify-between items-start
                ${isSelected ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}
              `}
              onClick={() => toggleAccessory(acc)}
            >
              <div>
                <h4 className="font-bold">{acc.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{acc.description}</p>
                <p className="font-semibold">{acc.price.toLocaleString()} kr</p>
              </div>
              <div className={`
                w-6 h-6 rounded-full flex items-center justify-center border
                ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'}
              `}>
                {isSelected ? <Check className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-gray-400" />}
              </div>
            </div>
          );
        })}
      </div>
      {accessories.length === 0 && (
        <p className="text-gray-500 italic">Inga tillbehör hittades för denna modell.</p>
      )}
    </div>
  );
};
