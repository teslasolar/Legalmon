/**
 * UDT: LegalmonFinal
 * ISA-95 Material Definition
 * Final evolutions
 */
Object.assign(LEGALMON, {
    'greenforce': {
        id: 26, name: 'Greenforce', type: 'ENVIRONMENTAL', sprite: '🌳',
        baseStats: { standing: 80, argument: 65, defense: 80, speed: 60 },
        evolution: { to: 'gaiaguard', level: 52 },
        moves: ['endangered-species', 'impact-statement', 'clean-air-act', 'superfund'],
        learnset: {}, uscTitle: 42, uscChapter: 85,
        description: 'Regulates emissions.',
        legalLesson: 'Clean Air Act empowers EPA.'
    },
    'gaiaguard': {
        id: 27, name: 'Gaiaguard', type: 'ENVIRONMENTAL', sprite: '🌍',
        baseStats: { standing: 100, argument: 85, defense: 95, speed: 70 },
        evolution: null,
        moves: ['superfund', 'clean-air-act', 'endangered-species', 'impact-statement'],
        learnset: {}, uscTitle: 42, uscChapter: 85,
        description: 'Guardian of the planet.',
        legalLesson: 'CERCLA makes polluters pay cleanup.'
    },
    'unionaire': {
        id: 29, name: 'Unionaire', type: 'LABOR', sprite: '✊',
        baseStats: { standing: 85, argument: 70, defense: 75, speed: 55 },
        evolution: { to: 'solidaritank', level: 54 },
        moves: ['wage-claim', 'osha-violation', 'collective-bargaining', 'strike'],
        learnset: {}, uscTitle: 29, uscChapter: 7,
        description: 'Stronger together.',
        legalLesson: 'NLRA protects right to organize.'
    },
    'solidaritank': {
        id: 30, name: 'Solidaritank', type: 'LABOR', sprite: '🛡️',
        baseStats: { standing: 105, argument: 85, defense: 90, speed: 65 },
        evolution: null,
        moves: ['strike', 'collective-bargaining', 'osha-violation', 'wage-claim'],
        learnset: {}, uscTitle: 29, uscChapter: 7,
        description: 'Unstoppable force.',
        legalLesson: 'Unfair labor practices prohibited.'
    }
});
