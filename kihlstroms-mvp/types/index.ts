export type FuelType = 'Diesel' | 'CNG' | 'Electric' | 'HVO100';
export type Transmission = 'Manual' | 'Automatic';
export type VehicleType = 'Van' | 'Chassis' | 'Pickup';

export interface VehicleSpecs {
  engineVolume: number; // in Liters
  horsepower: number;
  torque: number; // Nm
  transmission: Transmission;
  payload: number; // kg
  cargoVolume?: number; // m3
  towingCapacity: number; // kg
  co2?: number; // g/km
  fuelConsumption?: number; // l/100km
}

export interface Vehicle {
  id: string;
  make: 'Iveco' | 'Isuzu';
  model: string;
  variant: string; // e.g., "35S14A8" or "XRX Double Cab"
  year: number;
  price: number; // Exkl. moms
  type: VehicleType;
  fuel: FuelType;
  specs: VehicleSpecs;
  images: string[];
  stockStatus: 'In Stock' | 'Incoming' | 'Sold';
  description: string;
  isTaxExempt?: boolean; // For CNG/Electric
  annualTax?: number; // Estimated tax
}

export interface Accessory {
  id: string;
  name: string;
  category: 'Exterior' | 'Interior' | 'Cargo' | 'Lighting';
  price: number;
  description: string;
  compatibleModels: string[]; // e.g. ["Daily", "D-Max"]
  image?: string;
}

export interface LeasingCalculation {
  monthlyCost: number;
  downPayment: number;
  residualValue: number;
  totalCost: number; // Indicative
}
