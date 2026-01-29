import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AccessoryConfigurator } from '@/components/AccessoryConfigurator';
import { LeasingCalculator } from '@/components/LeasingCalculator';
import * as vehicleService from '@/lib/vehicleService';

// Mock the vehicle service
vi.mock('@/lib/vehicleService', () => ({
  getAccessoriesForModel: vi.fn().mockResolvedValue([
    {
      id: 'test-acc-1',
      name: 'Test Accessory',
      category: 'Exterior',
      price: 1000,
      description: 'Desc',
      compatibleModels: ['Test']
    }
  ])
}));

describe('AccessoryConfigurator', () => {
  it('loads accessories and allows selection', async () => {
    const mockChange = vi.fn();
    render(<AccessoryConfigurator vehicleModel="Test" onSelectionChange={mockChange} />);

    // Wait for accessory to appear (useEffect fetch)
    await waitFor(() => {
      expect(screen.getByText('Test Accessory')).toBeDefined();
    });

    // Click it
    fireEvent.click(screen.getByText('Test Accessory'));

    // Verify callback
    expect(mockChange).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ id: 'test-acc-1' })
    ]));
  });
});

describe('LeasingCalculator', () => {
  it('calculates initial leasing cost correctly', () => {
    // 100k price. 20% down (20k). 50% res (50k). 36 mo.
    // Financed: 80k.
    // Amort: (100 - 20 - 50)/36 = 30/36 = 0.833k = 833.
    // Interest: 100 * 0.0695 / 12 = 579.
    // Total: ~1412.

    render(<LeasingCalculator vehiclePrice={100000} />);

    // Check for the value in the DOM
    // Math: 1412.5 -> 1413
    const priceElement = screen.getByText(/1,413 kr/); // Depends on formatting
    expect(priceElement).toBeDefined();
  });
});
