/**
 * UDT: LegalmonCorporate
 * ISA-95 Material Definition
 * Corporate line (15 USC)
 */
Object.assign(LEGALMON, {
    'corplet': {
        id: 10, name: 'Corplet', type: 'CORPORATE', sprite: '📊',
        baseStats: { standing: 50, argument: 45, defense: 50, speed: 35 },
        evolution: { to: 'mergiant', level: 22 },
        moves: ['merger', 'shareholder-suit'],
        learnset: { 14: 'corporate-veil', 18: 'hostile-takeover' },
        uscTitle: 15, uscChapter: 1,
        description: 'Dreams of becoming Fortune 500.',
        legalLesson: 'Corporations are separate legal persons.'
    },
    'mergiant': {
        id: 11, name: 'Mergiant', type: 'CORPORATE', sprite: '🏢',
        baseStats: { standing: 85, argument: 70, defense: 80, speed: 45 },
        evolution: { to: 'conglomerath', level: 42 },
        moves: ['merger', 'shareholder-suit', 'corporate-veil', 'hostile-takeover'],
        learnset: {}, uscTitle: 15, uscChapter: 1,
        description: 'Size gives it market power.',
        legalLesson: 'Antitrust laws prevent anti-competitive mergers.'
    },
    'conglomerath': {
        id: 12, name: 'Conglomerath', type: 'CORPORATE', sprite: '🌆',
        baseStats: { standing: 110, argument: 85, defense: 95, speed: 55 },
        evolution: null,
        moves: ['hostile-takeover', 'corporate-veil', 'merger', 'class-action'],
        learnset: {}, uscTitle: 15, uscChapter: 1,
        description: 'Controls entire industries.',
        legalLesson: 'FTC and DOJ enforce antitrust laws.'
    }
});
