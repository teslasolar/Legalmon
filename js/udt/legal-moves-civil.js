/**
 * UDT: LegalMovesCivil
 * ISA-88 Phase Module
 * Civil type moves
 */
Object.assign(LEGAL_MOVES, {
    'tort-claim': {
        name: 'Tort Claim', type: 'CIVIL', power: 55, accuracy: 95,
        description: 'Civil wrong causing harm.',
        legalCitation: 'Restatement of Torts', effect: null
    },
    'negligence': {
        name: 'Negligence', type: 'CIVIL', power: 65, accuracy: 90,
        description: 'Breach of duty of care.',
        legalCitation: 'Palsgraf v. Long Island Railroad',
        effect: { type: 'defense_down', chance: 25 }
    },
    'class-action': {
        name: 'Class Action', type: 'CIVIL', power: 100, accuracy: 60,
        description: 'Powerful group lawsuit.',
        legalCitation: 'Fed. R. Civ. P. 23', effect: null
    },
    'injunction': {
        name: 'Injunction', type: 'CIVIL', power: 0, accuracy: 80,
        description: 'Court order to stop action.',
        legalCitation: 'Fed. R. Civ. P. 65',
        effect: { type: 'skip_turn', target: 'opponent' }
    },
    'summary-judgment': {
        name: 'Summary Judgment', type: 'CIVIL', power: 85, accuracy: 70,
        description: 'No genuine dispute of material fact!',
        legalCitation: 'Fed. R. Civ. P. 56', effect: null
    }
});
