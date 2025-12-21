/**
 * UDT: LegalmonAdmin
 * ISA-95 Material Definition
 * Contract/Admin/Tax lines
 */
Object.assign(LEGALMON, {
    'contraktor': {
        id: 16, name: 'Contraktor', type: 'CONTRACT', sprite: '📝',
        baseStats: { standing: 50, argument: 45, defense: 45, speed: 45 },
        evolution: { to: 'agreemoth', level: 26 },
        moves: ['breach', 'consideration'],
        learnset: { 18: 'liquidated-damages', 22: 'specific-performance' },
        uscTitle: 41, uscChapter: 1,
        description: 'Always reads the fine print.',
        legalLesson: 'Contract requires offer, acceptance, consideration.'
    },
    'bureaugoblin': {
        id: 19, name: 'Bureaugoblin', type: 'ADMINISTRATIVE', sprite: '📋',
        baseStats: { standing: 40, argument: 35, defense: 55, speed: 30 },
        evolution: { to: 'regulatron', level: 28 },
        moves: ['regulatory-action', 'foia-request'],
        learnset: { 16: 'rulemaking', 24: 'chevron-deference' },
        uscTitle: 5, uscChapter: 5,
        description: 'Loves paperwork.',
        legalLesson: 'Agencies implement and enforce laws.'
    },
    'taxling': {
        id: 22, name: 'Taxling', type: 'TAX', sprite: '💵',
        baseStats: { standing: 45, argument: 50, defense: 40, speed: 40 },
        evolution: { to: 'auditor', level: 30 },
        moves: ['deduction', 'audit'],
        learnset: { 18: 'tax-lien', 26: 'offshore-shelter' },
        uscTitle: 26, uscChapter: 1,
        description: 'Collects everything.',
        legalLesson: '16th Amendment allows income taxes.'
    }
});
