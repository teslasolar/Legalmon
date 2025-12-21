/**
 * UDT: LegalTypesExtended
 * ISA-88 Equipment Module
 * Additional type definitions
 */
Object.assign(LEGAL_TYPES, {
    CONTRACT: {
        name: 'Contract', color: '#FF8C00', icon: '📝',
        description: 'Agreements, obligations, and commercial law',
        uscTitles: [41], strongAgainst: ['LABOR', 'ADMINISTRATIVE'],
        weakAgainst: ['PROPERTY', 'CORPORATE'], immune: []
    },
    ADMINISTRATIVE: {
        name: 'Administrative', color: '#9370DB', icon: '📊',
        description: 'Regulatory agencies and administrative procedure',
        uscTitles: [5], strongAgainst: ['PROPERTY', 'ENVIRONMENTAL'],
        weakAgainst: ['CONSTITUTIONAL', 'CONTRACT'], immune: []
    },
    TAX: {
        name: 'Tax', color: '#006400', icon: '💰',
        description: 'Internal Revenue and taxation',
        uscTitles: [26], strongAgainst: ['CONSTITUTIONAL', 'CIVIL'],
        weakAgainst: ['CORPORATE', 'LABOR'], immune: []
    },
    ENVIRONMENTAL: {
        name: 'Environmental', color: '#20B2AA', icon: '🌿',
        description: 'Environmental protection and natural resources',
        uscTitles: [42], strongAgainst: ['CORPORATE', 'PROPERTY'],
        weakAgainst: ['ADMINISTRATIVE', 'TAX'], immune: []
    },
    LABOR: {
        name: 'Labor', color: '#CD853F', icon: '👷',
        description: 'Employment, unions, and worker rights',
        uscTitles: [29], strongAgainst: ['TAX', 'CORPORATE'],
        weakAgainst: ['CIVIL', 'CONTRACT'], immune: []
    }
});

function getTypeEffectiveness(attackType, defenseType) {
    const attacker = LEGAL_TYPES[attackType];
    if (!attacker) return 1.0;
    if (attacker.strongAgainst.includes(defenseType)) return 2.0;
    if (attacker.weakAgainst.includes(defenseType)) return 0.5;
    return 1.0;
}
