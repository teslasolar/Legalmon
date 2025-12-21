/**
 * UDT: CaseLeadersExt
 * ISA-95 Personnel Definition
 * Advanced boss battles
 */
CASE_LEADERS.push(
    {
        id: 'district-court', name: 'Judge Thompson',
        title: 'District Court Judge', type: 'CIVIL',
        team: [
            { id: 'litigator', level: 24 },
            { id: 'prosecutaur', level: 26 },
            { id: 'bureaugoblin', level: 25 },
            { id: 'agreemoth', level: 28 }
        ],
        badge: 'Federal Jurisdiction Badge',
        dialogue: {
            intro: 'This is federal court.',
            win: 'Motion granted.',
            lose: 'Motion denied.'
        }
    },
    {
        id: 'corporate-board', name: 'CEO Sterling',
        title: 'Corporate Raider', type: 'CORPORATE',
        team: [
            { id: 'mergiant', level: 32 },
            { id: 'auditor', level: 34 },
            { id: 'patentoise', level: 33 },
            { id: 'regulatron', level: 35 }
        ],
        badge: 'Market Power Badge',
        dialogue: {
            intro: 'Business is war.',
            win: 'Impressive portfolio.',
            lose: 'Your stock is plummeting!'
        }
    },
    {
        id: 'appeals-court', name: 'Chief Justice Okonkwo',
        title: 'Appellate Judge', type: 'CONSTITUTIONAL',
        team: [
            { id: 'amendmander', level: 40 },
            { id: 'greenforce', level: 42 },
            { id: 'unionaire', level: 41 },
            { id: 'federalith', level: 44 },
            { id: 'constitudragon', level: 46 }
        ],
        badge: 'Appellate Review Badge',
        dialogue: {
            intro: 'We review for errors of law.',
            win: 'Reversed and remanded.',
            lose: 'Affirmed.'
        }
    }
);
