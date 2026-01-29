import { Vehicle, Accessory } from '../types';
import { vehicles } from '../data/vehicles';
import { accessories } from '../data/accessories';

export const getVehicles = async (): Promise<Vehicle[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => resolve(vehicles), 500);
  });
};

export const getVehicleById = async (id: string): Promise<Vehicle | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(vehicles.find(v => v.id === id)), 300);
  });
};

export const getAccessoriesForModel = async (model: string): Promise<Accessory[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(accessories.filter(a => a.compatibleModels.some(m => model.includes(m))));
    }, 300);
  });
};
