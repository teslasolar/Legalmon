/**
 * UDT: LegalMovesCorporate
 * ISA-88 Phase Module
 * Corporate/Property/Contract moves
 */
Object.assign(LEGAL_MOVES, {
    'hostile-takeover': {
        name: 'Hostile Takeover', type: 'CORPORATE', power: 85, accuracy: 75,
        description: 'Acquire control against target wishes.',
        legalCitation: 'Williams Act', effect: null
    },
    'merger': {
        name: 'Merger', type: 'CORPORATE', power: 50, accuracy: 100,
        description: 'Combine forces.',
        legalCitation: '15 USC § 18',
        effect: { type: 'attack_up', target: 'self', chance: 100 }
    },
    'copyright-strike': {
        name: 'Copyright Strike', type: 'PROPERTY', power: 65, accuracy: 90,
        description: 'DMCA takedown!',
        legalCitation: '17 USC § 512', effect: null
    },
    'breach': {
        name: 'Breach of Contract', type: 'CONTRACT', power: 70, accuracy: 90,
        description: 'Material breach!',
        legalCitation: 'Restatement (Second) of Contracts', effect: null
    },
    'specific-performance': {
        name: 'Specific Performance', type: 'CONTRACT', power: 80, accuracy: 75,
        description: 'Compel exact performance.',
        legalCitation: 'UCC § 2-716',
        effect: { type: 'cannot_switch', turns: 2 }
    }
});
