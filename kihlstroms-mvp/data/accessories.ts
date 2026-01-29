import { Accessory } from '../types';

export const accessories: Accessory[] = [
  {
    id: 'alpha-type-e',
    name: 'Alpha Type E "Gullwing" Kåpa',
    category: 'Cargo',
    price: 30000,
    description: 'Premiumkåpa med sidoluckor och centrallås kopplat till bilen.',
    compatibleModels: ['D-Max']
  },
  {
    id: 'trucker-fat-bar',
    name: 'Trucker Fat Bar Frontbåge',
    category: 'Exterior',
    price: 6990,
    description: 'Rostfri frontbåge som ger attityd och fäste för extraljus.',
    compatibleModels: ['D-Max', 'Daily']
  },
  {
    id: 'almeco-lid',
    name: 'Almeco Aluminiumlock',
    category: 'Cargo',
    price: 28875,
    description: 'Säkrar lasten, populärt bland hantverkare. Tål last ovanpå.',
    compatibleModels: ['D-Max']
  },
  {
    id: 'system-edstrom-base',
    name: 'System Edström Grundpaket',
    category: 'Interior',
    price: 19287,
    description: 'Svensktillverkad verkstadsinredning. Hyllor och lådor.',
    compatibleModels: ['Daily']
  },
  {
    id: 'vision-x-led',
    name: 'Vision X LED-Ramp 20"',
    category: 'Lighting',
    price: 5500,
    description: 'Extremt ljusflöde för mörka nordiska vägar.',
    compatibleModels: ['D-Max', 'Daily']
  }
];
