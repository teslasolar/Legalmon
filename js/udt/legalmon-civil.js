/**
 * UDT: LegalmonCivil
 * ISA-95 Material Definition
 * Civil line (28 USC)
 */
Object.assign(LEGALMON, {
    'tortoise': {
        id: 7, name: 'Tort-oise', type: 'CIVIL', sprite: '🐢',
        baseStats: { standing: 55, argument: 35, defense: 60, speed: 25 },
        evolution: { to: 'litigator', level: 20 },
        moves: ['tort-claim', 'negligence'],
        learnset: { 12: 'injunction', 18: 'summary-judgment' },
        uscTitle: 28, uscChapter: 85,
        description: 'Shell covered in case citations.',
        legalLesson: 'Tort is a civil wrong causing harm.'
    },
    'litigator': {
        id: 8, name: 'Litigator', type: 'CIVIL', sprite: '📜',
        baseStats: { standing: 80, argument: 60, defense: 85, speed: 40 },
        evolution: { to: 'supremacourt', level: 40 },
        moves: ['tort-claim', 'negligence', 'injunction', 'summary-judgment'],
        learnset: { 28: 'class-action' },
        uscTitle: 28, uscChapter: 85,
        description: 'Files motions with lightning speed.',
        legalLesson: 'Federal courts have federal question jurisdiction.'
    },
    'supremacourt': {
        id: 9, name: 'SupremaCourt', type: 'CIVIL', sprite: '🏛️',
        baseStats: { standing: 100, argument: 80, defense: 110, speed: 50 },
        evolution: null,
        moves: ['class-action', 'injunction', 'summary-judgment', 'habeas-corpus'],
        learnset: {}, uscTitle: 28, uscChapter: 85,
        description: 'Highest authority. All courts must listen.',
        legalLesson: 'Supreme Court has original jurisdiction for states.'
    }
});
