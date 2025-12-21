/**
 * UDT: EncounterTables
 * ISA-95 Production Schedule
 * Wild encounter definitions
 */
const ENCOUNTER_TABLES = {
    'law-school': {
        name: 'Law School Campus',
        encounters: [
            { id: 'rightling', chance: 30, minLevel: 3, maxLevel: 6 },
            { id: 'tortoise', chance: 30, minLevel: 3, maxLevel: 6 },
            { id: 'contraktor', chance: 25, minLevel: 3, maxLevel: 5 },
            { id: 'felonite', chance: 15, minLevel: 4, maxLevel: 6 }
        ]
    },
    'courthouse': {
        name: 'County Courthouse',
        encounters: [
            { id: 'felonite', chance: 25, minLevel: 8, maxLevel: 12 },
            { id: 'tortoise', chance: 25, minLevel: 8, maxLevel: 12 },
            { id: 'litigator', chance: 20, minLevel: 10, maxLevel: 14 },
            { id: 'prosecutaur', chance: 20, minLevel: 10, maxLevel: 14 },
            { id: 'bureaugoblin', chance: 10, minLevel: 8, maxLevel: 11 }
        ]
    },
    'corporate-tower': {
        name: 'Corporate Tower',
        encounters: [
            { id: 'corplet', chance: 35, minLevel: 12, maxLevel: 18 },
            { id: 'contraktor', chance: 25, minLevel: 12, maxLevel: 16 },
            { id: 'mergiant', chance: 20, minLevel: 16, maxLevel: 22 },
            { id: 'taxling', chance: 20, minLevel: 14, maxLevel: 18 }
        ]
    }
};
