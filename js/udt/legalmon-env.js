/**
 * UDT: LegalmonEnvironmental
 * ISA-95 Material Definition
 * Tax evos, Environmental, Labor lines
 */
Object.assign(LEGALMON, {
    'auditor': {
        id: 23, name: 'Auditor', type: 'TAX', sprite: '🔍',
        baseStats: { standing: 75, argument: 80, defense: 60, speed: 55 },
        evolution: { to: 'irserpent', level: 50 },
        moves: ['deduction', 'audit', 'tax-lien', 'offshore-shelter'],
        learnset: {}, uscTitle: 26, uscChapter: 1,
        description: 'Magnifying eye misses nothing.',
        legalLesson: 'Tax evasion illegal; avoidance legal.'
    },
    'irserpent': {
        id: 24, name: 'IRSerpent', type: 'TAX', sprite: '🐉',
        baseStats: { standing: 95, argument: 100, defense: 75, speed: 70 },
        evolution: null,
        moves: ['audit', 'tax-lien', 'offshore-shelter', 'deduction'],
        learnset: {}, uscTitle: 26, uscChapter: 1,
        description: 'April 15th is its favorite day.',
        legalLesson: 'Tax Court for IRS disputes.'
    },
    'ecoling': {
        id: 25, name: 'Ecoling', type: 'ENVIRONMENTAL', sprite: '🌱',
        baseStats: { standing: 50, argument: 40, defense: 50, speed: 50 },
        evolution: { to: 'greenforce', level: 32 },
        moves: ['endangered-species', 'impact-statement'],
        learnset: { 20: 'clean-air-act', 28: 'superfund' },
        uscTitle: 42, uscChapter: 85,
        description: 'Glows green near pollution.',
        legalLesson: 'NEPA requires impact statements.'
    },
    'workling': {
        id: 28, name: 'Workling', type: 'LABOR', sprite: '👷',
        baseStats: { standing: 55, argument: 45, defense: 50, speed: 45 },
        evolution: { to: 'unionaire', level: 34 },
        moves: ['wage-claim', 'osha-violation'],
        learnset: { 22: 'collective-bargaining', 30: 'strike' },
        uscTitle: 29, uscChapter: 7,
        description: 'Demands fair compensation.',
        legalLesson: 'FLSA establishes minimum wage.'
    }
});
