/**
 * UDT: LegalmonProperty
 * ISA-95 Material Definition
 * Property/Contract lines
 */
Object.assign(LEGALMON, {
    'copywight': {
        id: 13, name: 'Copywight', type: 'PROPERTY', sprite: '©️',
        baseStats: { standing: 45, argument: 50, defense: 40, speed: 55 },
        evolution: { to: 'patentoise', level: 24 },
        moves: ['copyright-strike', 'trademark'],
        learnset: { 16: 'patent-troll', 20: 'eminent-domain' },
        uscTitle: 17, uscChapter: 1,
        description: 'Guards creative works fiercely.',
        legalLesson: 'Copyright protects original works.'
    },
    'patentoise': {
        id: 14, name: 'Patentoise', type: 'PROPERTY', sprite: '💡',
        baseStats: { standing: 70, argument: 75, defense: 65, speed: 60 },
        evolution: { to: 'intellectus', level: 44 },
        moves: ['copyright-strike', 'trademark', 'patent-troll', 'eminent-domain'],
        learnset: {}, uscTitle: 17, uscChapter: 1,
        description: 'Ideas protected for 20 years.',
        legalLesson: 'Patents grant exclusive rights for disclosure.'
    },
    'intellectus': {
        id: 15, name: 'Intellectus', type: 'PROPERTY', sprite: '🧠',
        baseStats: { standing: 85, argument: 95, defense: 80, speed: 75 },
        evolution: null,
        moves: ['patent-troll', 'copyright-strike', 'eminent-domain', 'trademark'],
        learnset: {}, uscTitle: 17, uscChapter: 1,
        description: 'Master of all IP.',
        legalLesson: 'IP balances rewarding creators with public access.'
    }
});
