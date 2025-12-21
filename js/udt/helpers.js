/**
 * UDT: HelperFunctions
 * ISA-88 Control Module
 * Utility functions
 */
function getLegalmonById(id) {
    return LEGALMON[id] || null;
}

function calculateStanding(legalmon, level) {
    return Math.floor(legalmon.baseStats.standing + (level * 2.5));
}

function calculateStat(baseStat, level) {
    return Math.floor(baseStat + (level * 1.5));
}

function getRandomEncounter(locationId) {
    const table = ENCOUNTER_TABLES[locationId];
    if (!table) return null;
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (const enc of table.encounters) {
        cumulative += enc.chance;
        if (roll <= cumulative) {
            const level = Math.floor(
                Math.random() * (enc.maxLevel - enc.minLevel + 1)
            ) + enc.minLevel;
            return createLegalmonInstance(enc.id, level);
        }
    }
    return null;
}
