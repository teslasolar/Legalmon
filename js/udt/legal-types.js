/**
 * UDT: LegalTypes
 * ISA-88 Equipment Module
 * Type definitions and effectiveness
 */
const LEGAL_TYPES = {
    CONSTITUTIONAL: {
        name: 'Constitutional', color: '#FFD700', icon: '🏛️',
        description: 'Rights, liberties, and constitutional principles',
        uscTitles: [42], strongAgainst: ['CRIMINAL', 'ADMINISTRATIVE'],
        weakAgainst: ['CORPORATE', 'TAX'], immune: []
    },
    CRIMINAL: {
        name: 'Criminal', color: '#8B0000', icon: '⚔️',
        description: 'Criminal law, prosecution, and defense',
        uscTitles: [18], strongAgainst: ['CIVIL', 'CONTRACT'],
        weakAgainst: ['CONSTITUTIONAL', 'PROPERTY'], immune: []
    },
    CIVIL: {
        name: 'Civil', color: '#4169E1', icon: '📋',
        description: 'Torts, disputes, and civil procedure',
        uscTitles: [28], strongAgainst: ['CORPORATE', 'LABOR'],
        weakAgainst: ['CRIMINAL', 'ADMINISTRATIVE'], immune: []
    },
    CORPORATE: {
        name: 'Corporate', color: '#2F4F4F', icon: '🏢',
        description: 'Business law, corporations, and commerce',
        uscTitles: [15], strongAgainst: ['CONTRACT', 'TAX'],
        weakAgainst: ['CIVIL', 'ENVIRONMENTAL'], immune: []
    },
    PROPERTY: {
        name: 'Property', color: '#228B22', icon: '🏠',
        description: 'Real property, intellectual property',
        uscTitles: [17, 35], strongAgainst: ['CRIMINAL', 'CONTRACT'],
        weakAgainst: ['ADMINISTRATIVE', 'ENVIRONMENTAL'], immune: []
    }
};
