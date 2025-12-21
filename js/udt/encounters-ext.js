/**
 * UDT: EncounterTablesExt
 * ISA-95 Production Schedule
 * Advanced area encounters
 */
Object.assign(ENCOUNTER_TABLES, {
    'capitol-hill': {
        name: 'Capitol Hill',
        encounters: [
            { id: 'amendmander', chance: 20, minLevel: 18, maxLevel: 25 },
            { id: 'regulatron', chance: 25, minLevel: 20, maxLevel: 28 },
            { id: 'auditor', chance: 20, minLevel: 22, maxLevel: 28 },
            { id: 'greenforce', chance: 20, minLevel: 20, maxLevel: 26 },
            { id: 'unionaire', chance: 15, minLevel: 22, maxLevel: 28 }
        ]
    },
    'supreme-court': {
        name: 'Supreme Court Plaza',
        encounters: [
            { id: 'constitudragon', chance: 15, minLevel: 40, maxLevel: 50 },
            { id: 'judgementor', chance: 15, minLevel: 42, maxLevel: 50 },
            { id: 'supremacourt', chance: 15, minLevel: 45, maxLevel: 55 },
            { id: 'intellectus', chance: 15, minLevel: 44, maxLevel: 52 },
            { id: 'federalith', chance: 20, minLevel: 48, maxLevel: 55 },
            { id: 'irserpent', chance: 20, minLevel: 50, maxLevel: 55 }
        ]
    }
});
