/**
 * UDT: LegalMovesConstitutional
 * ISA-88 Phase Module
 * Constitutional type moves
 */
const LEGAL_MOVES = {
    'due-process': {
        name: 'Due Process', type: 'CONSTITUTIONAL', power: 60, accuracy: 100,
        description: '5th & 14th Amendment protection.',
        legalCitation: '14th Amendment', effect: null
    },
    'equal-protection': {
        name: 'Equal Protection', type: 'CONSTITUTIONAL', power: 70, accuracy: 95,
        description: 'Invoke equal protection clause.',
        legalCitation: '14th Amendment § 1',
        effect: { type: 'defense_up', chance: 30 }
    },
    'free-speech': {
        name: 'Free Speech', type: 'CONSTITUTIONAL', power: 55, accuracy: 100,
        description: 'First Amendment expression.',
        legalCitation: '1st Amendment',
        effect: { type: 'priority', value: 1 }
    },
    'habeas-corpus': {
        name: 'Habeas Corpus', type: 'CONSTITUTIONAL', power: 80, accuracy: 85,
        description: 'The Great Writ.',
        legalCitation: 'Art. I § 9',
        effect: { type: 'remove_status', target: 'self' }
    },
    'miranda-warning': {
        name: 'Miranda Warning', type: 'CONSTITUTIONAL', power: 45, accuracy: 100,
        description: 'You have the right to remain silent...',
        legalCitation: 'Miranda v. Arizona (1966)',
        effect: { type: 'silence', chance: 50 }
    }
};
