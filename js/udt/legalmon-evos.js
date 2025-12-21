/**
 * UDT: LegalmonEvolutions
 * ISA-95 Material Definition
 * Mid and final evolutions
 */
Object.assign(LEGALMON, {
    'agreemoth': {
        id: 17, name: 'Agreemoth', type: 'CONTRACT', sprite: '🤝',
        baseStats: { standing: 75, argument: 70, defense: 70, speed: 60 },
        evolution: { to: 'bindosaurus', level: 46 },
        moves: ['breach', 'consideration', 'liquidated-damages', 'specific-performance'],
        learnset: {}, uscTitle: 41, uscChapter: 1,
        description: 'Mutual assent is its power.',
        legalLesson: 'Contracts can be void or voidable.'
    },
    'bindosaurus': {
        id: 18, name: 'Bindosaurus', type: 'CONTRACT', sprite: '🦕',
        baseStats: { standing: 95, argument: 90, defense: 85, speed: 70 },
        evolution: null,
        moves: ['specific-performance', 'breach', 'liquidated-damages', 'consideration'],
        learnset: {}, uscTitle: 41, uscChapter: 1,
        description: 'Promises are absolute.',
        legalLesson: 'Specific performance when money inadequate.'
    },
    'regulatron': {
        id: 20, name: 'Regulatron', type: 'ADMINISTRATIVE', sprite: '🤖',
        baseStats: { standing: 70, argument: 55, defense: 85, speed: 45 },
        evolution: { to: 'federalith', level: 48 },
        moves: ['regulatory-action', 'foia-request', 'rulemaking', 'chevron-deference'],
        learnset: {}, uscTitle: 5, uscChapter: 5,
        description: 'Processes with precision.',
        legalLesson: 'APA governs federal rulemaking.'
    },
    'federalith': {
        id: 21, name: 'Federalith', type: 'ADMINISTRATIVE', sprite: '🏰',
        baseStats: { standing: 90, argument: 70, defense: 110, speed: 55 },
        evolution: null,
        moves: ['chevron-deference', 'regulatory-action', 'rulemaking', 'foia-request'],
        learnset: {}, uscTitle: 5, uscChapter: 5,
        description: 'IS the bureaucracy.',
        legalLesson: 'Chevron deference to agency interpretation.'
    }
});
