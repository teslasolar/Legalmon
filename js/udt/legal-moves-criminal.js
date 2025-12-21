/**
 * UDT: LegalMovesCriminal
 * ISA-88 Phase Module
 * Criminal type moves
 */
Object.assign(LEGAL_MOVES, {
    'felony-charge': {
        name: 'Felony Charge', type: 'CRIMINAL', power: 90, accuracy: 75,
        description: 'Serious criminal accusation.',
        legalCitation: '18 USC § 3559', effect: null
    },
    'misdemeanor': {
        name: 'Misdemeanor', type: 'CRIMINAL', power: 40, accuracy: 100,
        description: 'Lesser criminal offense.',
        legalCitation: '18 USC § 3559(a)', effect: null
    },
    'probable-cause': {
        name: 'Probable Cause', type: 'CRIMINAL', power: 50, accuracy: 95,
        description: 'Establish reasonable grounds.',
        legalCitation: '4th Amendment',
        effect: { type: 'accuracy_up', target: 'self', chance: 100 }
    },
    'indictment': {
        name: 'Grand Jury Indictment', type: 'CRIMINAL', power: 75, accuracy: 80,
        description: 'Formal accusation by grand jury.',
        legalCitation: '5th Amendment',
        effect: { type: 'cannot_flee', turns: 3 }
    },
    'plea-bargain': {
        name: 'Plea Bargain', type: 'CRIMINAL', power: 30, accuracy: 100,
        description: 'Negotiate lesser charges.',
        legalCitation: 'Fed. R. Crim. P. 11',
        effect: { type: 'heal', value: 20 }
    }
});
