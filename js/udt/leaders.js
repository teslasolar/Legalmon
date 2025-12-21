/**
 * UDT: CaseLeaders
 * ISA-95 Personnel Definition
 * Boss battle definitions
 */
const CASE_LEADERS = [
    {
        id: 'traffic-court', name: 'Judge Minor',
        title: 'Traffic Court Judge', type: 'CRIMINAL',
        team: [{ id: 'felonite', level: 8 }, { id: 'felonite', level: 10 }],
        badge: 'Moving Violation Badge', reward: 'TM Misdemeanor',
        dialogue: {
            intro: 'Welcome to traffic court!',
            win: 'Case dismissed!',
            lose: 'Order in the court!'
        }
    },
    {
        id: 'small-claims', name: 'Arbitrator Chen',
        title: 'Small Claims Mediator', type: 'CIVIL',
        team: [
            { id: 'tortoise', level: 14 },
            { id: 'contraktor', level: 16 },
            { id: 'tortoise', level: 18 }
        ],
        badge: 'Small Claims Badge', reward: 'TM Tort Claim',
        dialogue: {
            intro: 'No lawyers needed here!',
            win: 'Judgment for the plaintiff!',
            lose: 'Judgment for the defendant.'
        }
    }
];
