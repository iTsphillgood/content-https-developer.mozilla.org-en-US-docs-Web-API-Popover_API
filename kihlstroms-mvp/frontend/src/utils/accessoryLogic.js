/**
 * Accessory Logic
 *
 * Defines the dependencies and priorities for accessory configuration based on use-case.
 */

export const getSuggestedAccessories = (vehicleModel, useCase) => {
    // Database of accessories (Mock)
    const accessories = [
        { id: 'alpha_cmx', name: 'Alpha CMX Flakkåpa', type: 'kapa', models: ['isuzu_dmax'], tags: ['skog', 'entreprenad'] },
        { id: 'almeco_lid', name: 'Almeco Aluminiumlock', type: 'lock', models: ['isuzu_dmax', 'vw_amarok'], tags: ['stad', 'hantverk'] },
        { id: 'trucker_bar', name: 'Trucker Fat Bar', type: 'frontbage', models: ['isuzu_dmax', 'iveco_daily'], tags: ['skog', 'winter'] },
        { id: 'vision_x', name: 'Vision X LED-Ramp', type: 'light', models: ['all'], tags: ['skog', 'winter', 'night'] },
        { id: 'edstrom_basic', name: 'System Edström Grundpaket', type: 'inredning', models: ['iveco_daily'], tags: ['hantverk', 'service'] },
        { id: 'zepro_lift', name: 'Zepro Bakgavellyft', type: 'lift', models: ['iveco_daily'], tags: ['distribution'] },
    ];

    let suggestions = [];

    // Filter by Model
    const modelAccessories = accessories.filter(acc => acc.models.includes(vehicleModel) || acc.models.includes('all'));

    // Prioritize by Use Case
    switch (useCase) {
        case 'skog': // Forest/Hunting
            // Prioritize: Flakkåpa, Skydd, Extraljus
            suggestions = modelAccessories.filter(acc =>
                ['kapa', 'frontbage', 'light'].includes(acc.type) || acc.tags.includes('skog')
            );
            break;

        case 'stad': // City/Urban
            // Prioritize: Flaklock (Security), Backkamera (not in list but logic applies)
            suggestions = modelAccessories.filter(acc =>
                ['lock'].includes(acc.type) || acc.tags.includes('stad')
            );
            break;

        case 'hantverk': // Craftsman
            // Prioritize: Inredning, Flaklock
            suggestions = modelAccessories.filter(acc =>
                ['inredning', 'lock'].includes(acc.type) || acc.tags.includes('hantverk')
            );
            break;

        case 'distribution': // Logistics
             suggestions = modelAccessories.filter(acc =>
                ['lift'].includes(acc.type) || acc.tags.includes('distribution')
            );
            break;

        default:
            suggestions = modelAccessories;
    }

    return suggestions;
};

export const validateConfiguration = (selectedAccessoryIds) => {
    // Example Conflict: Cannot have Flakkåpa AND Flaklock
    const conflicts = [];

    // Check if both kapa and lock are present (this logic requires fetching types from IDs, assuming passed objects or looking up)
    // Simplified for this file:
    const hasKapa = selectedAccessoryIds.includes('alpha_cmx');
    const hasLock = selectedAccessoryIds.includes('almeco_lid');

    if (hasKapa && hasLock) {
        conflicts.push('Du kan inte välja både Flakkåpa och Flaklock. Välj en av dem.');
    }

    return {
        isValid: conflicts.length === 0,
        errors: conflicts
    };
};
