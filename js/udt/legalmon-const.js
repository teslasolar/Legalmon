/**
 * UDT: LegalmonConstitutional
 * ISA-95 Material Definition
 * Constitutional line (42 USC)
 */
const LEGALMON = {
    'rightling': {
        id: 1, name: 'Rightling', type: 'CONSTITUTIONAL', sprite: '⚖️',
        baseStats: { standing: 45, argument: 40, defense: 35, speed: 50 },
        evolution: { to: 'amendmander', level: 16 },
        moves: ['free-speech', 'due-process'],
        learnset: { 8: 'miranda-warning', 12: 'equal-protection' },
        uscTitle: 42, uscChapter: 21,
        description: 'Embodies fundamental rights.',
        legalLesson: 'Bill of Rights protects individual liberties.'
    },
    'amendmander': {
        id: 2, name: 'Amendmander', type: 'CONSTITUTIONAL', sprite: '🗽',
        baseStats: { standing: 70, argument: 65, defense: 55, speed: 60 },
        evolution: { to: 'constitudragon', level: 36 },
        moves: ['free-speech', 'due-process', 'equal-protection', 'miranda-warning'],
        learnset: { 20: 'search-seizure', 28: 'habeas-corpus' },
        uscTitle: 42, uscChapter: 21,
        description: 'Each scale represents an amendment.',
        legalLesson: 'Amendments added through Article V.'
    },
    'constitudragon': {
        id: 3, name: 'Constitudragon', type: 'CONSTITUTIONAL', sprite: '🦅',
        baseStats: { standing: 95, argument: 90, defense: 85, speed: 80 },
        evolution: null,
        moves: ['free-speech', 'due-process', 'equal-protection', 'habeas-corpus'],
        learnset: {}, uscTitle: 42, uscChapter: 21,
        description: 'Ultimate defender of rights.',
        legalLesson: 'Marbury v. Madison established judicial review.'
    }
};
