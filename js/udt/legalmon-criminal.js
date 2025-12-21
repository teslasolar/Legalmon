/**
 * UDT: LegalmonCriminal
 * ISA-95 Material Definition
 * Criminal line (18 USC)
 */
Object.assign(LEGALMON, {
    'felonite': {
        id: 4, name: 'Felonite', type: 'CRIMINAL', sprite: '🔴',
        baseStats: { standing: 50, argument: 55, defense: 30, speed: 45 },
        evolution: { to: 'prosecutaur', level: 18 },
        moves: ['misdemeanor', 'probable-cause'],
        learnset: { 10: 'plea-bargain', 14: 'felony-charge' },
        uscTitle: 18, uscChapter: 1,
        description: 'Fierce creature that charges into battle.',
        legalLesson: 'Crimes are felonies (serious) or misdemeanors.'
    },
    'prosecutaur': {
        id: 5, name: 'Prosecutaur', type: 'CRIMINAL', sprite: '⚡',
        baseStats: { standing: 75, argument: 85, defense: 50, speed: 65 },
        evolution: { to: 'judgementor', level: 38 },
        moves: ['misdemeanor', 'probable-cause', 'felony-charge', 'indictment'],
        learnset: { 24: 'plea-bargain', 32: 'indictment' },
        uscTitle: 18, uscChapter: 1,
        description: 'Horn shaped like a gavel.',
        legalLesson: 'Prosecutors have charging discretion.'
    },
    'judgementor': {
        id: 6, name: 'Judgementor', type: 'CRIMINAL', sprite: '👨‍⚖️',
        baseStats: { standing: 90, argument: 100, defense: 70, speed: 75 },
        evolution: null,
        moves: ['felony-charge', 'indictment', 'probable-cause', 'habeas-corpus'],
        learnset: {}, uscTitle: 18, uscChapter: 1,
        description: 'Final arbiter of criminal matters.',
        legalLesson: '6th Amendment guarantees speedy trial by jury.'
    }
});
