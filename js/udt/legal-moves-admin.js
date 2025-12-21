/**
 * UDT: LegalMovesAdmin
 * ISA-88 Phase Module
 * Admin/Tax/Environmental/Labor moves
 */
Object.assign(LEGAL_MOVES, {
    'regulatory-action': {
        name: 'Regulatory Action', type: 'ADMINISTRATIVE', power: 60, accuracy: 90,
        description: 'Agency enforcement.',
        legalCitation: '5 USC § 551',
        effect: { type: 'attack_down', chance: 40 }
    },
    'chevron-deference': {
        name: 'Chevron Deference', type: 'ADMINISTRATIVE', power: 75, accuracy: 80,
        description: 'Court defers to agency.',
        legalCitation: 'Chevron v. NRDC (1984)',
        effect: { type: 'accuracy_up', target: 'self' }
    },
    'audit': {
        name: 'IRS Audit', type: 'TAX', power: 70, accuracy: 85,
        description: 'Examine returns.',
        legalCitation: '26 USC § 7602',
        effect: { type: 'reveal_stats' }
    },
    'deduction': {
        name: 'Tax Deduction', type: 'TAX', power: 0, accuracy: 100,
        description: 'Reduce taxable income.',
        legalCitation: '26 USC § 162',
        effect: { type: 'heal', value: 30 }
    },
    'clean-air-act': {
        name: 'Clean Air Act', type: 'ENVIRONMENTAL', power: 70, accuracy: 90,
        description: 'Regulate pollutants.',
        legalCitation: '42 USC § 7401',
        effect: { type: 'poison', turns: 3 }
    },
    'strike': {
        name: 'Worker Strike', type: 'LABOR', power: 75, accuracy: 85,
        description: 'Collective work stoppage.',
        legalCitation: '29 USC § 163', effect: null
    }
});
