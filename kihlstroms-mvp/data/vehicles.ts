import { Vehicle } from '../types';

export const vehicles: Vehicle[] = [
  {
    id: 'iveco-daily-35s14',
    make: 'Iveco',
    model: 'Daily',
    variant: '35S14A8 12m³',
    year: 2025,
    price: 429000,
    type: 'Van',
    fuel: 'Diesel',
    specs: {
      engineVolume: 2.3,
      horsepower: 136,
      torque: 370, // Est
      transmission: 'Automatic', // Hi-Matic
      payload: 1100,
      cargoVolume: 12,
      towingCapacity: 3500
    },
    images: ['/images/daily-van.jpg'],
    stockStatus: 'In Stock',
    description: 'Den mångsidiga transportbilen med ramkonstruktion. Perfekt för distribution.',
    annualTax: 14500
  },
  {
    id: 'iveco-daily-35s16',
    make: 'Iveco',
    model: 'Daily',
    variant: '35S16HA8 Chassi',
    year: 2025,
    price: 539000,
    type: 'Chassis',
    fuel: 'Diesel',
    specs: {
      engineVolume: 3.0,
      horsepower: 160,
      torque: 430, // Est
      transmission: 'Automatic',
      payload: 900, // Depends on build
      towingCapacity: 3500
    },
    images: ['/images/daily-chassis.jpg'],
    stockStatus: 'In Stock',
    description: 'Kraftfullt chassi med 3.0 liters motor för tunga uppdrag.',
    annualTax: 16000
  },
  {
    id: 'isuzu-dmax-xrm',
    make: 'Isuzu',
    model: 'D-Max',
    variant: 'XRM Extended Cab',
    year: 2025,
    price: 423900,
    type: 'Pickup',
    fuel: 'Diesel',
    specs: {
      engineVolume: 1.9,
      horsepower: 164,
      torque: 360,
      transmission: 'Automatic',
      payload: 1000,
      towingCapacity: 3500
    },
    images: ['/images/dmax-xrm.jpg'],
    stockStatus: 'In Stock',
    description: 'Robust arbetsbil. "Truck DNA".',
    annualTax: 22000
  },
  {
    id: 'isuzu-dmax-xrx-cng',
    make: 'Isuzu',
    model: 'D-Max',
    variant: 'XRX Double Cab CNG',
    year: 2025,
    price: 488900 + 40000, // Base + approx CNG cost if not included, assuming base here + conversion
    type: 'Pickup',
    fuel: 'CNG',
    specs: {
      engineVolume: 1.9,
      horsepower: 164,
      torque: 360,
      transmission: 'Automatic',
      payload: 950,
      towingCapacity: 3500
    },
    images: ['/images/dmax-xrx.jpg'],
    stockStatus: 'Incoming',
    description: 'Fullutrustad pickup med läderklädsel och ADAS. CNG-konverterad för 1428 kr i skatt.',
    isTaxExempt: true,
    annualTax: 1428
  }
];
