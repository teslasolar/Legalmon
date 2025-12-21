/**
 * UDT: InstanceFactory
 * ISA-95 Material Lot
 * Creates legalmon instances
 */
function createLegalmonInstance(id, level, nickname = null) {
    const base = LEGALMON[id];
    if (!base) return null;

    const maxStanding = calculateStanding(base, level);
    let moves = [...base.moves];

    for (const [learnLevel, move] of Object.entries(base.learnset)) {
        if (level >= parseInt(learnLevel) && !moves.includes(move)) {
            if (moves.length < 4) moves.push(move);
        }
    }
    moves = moves.slice(-4);

    return {
        id: base.id,
        speciesId: id,
        name: nickname || base.name,
        type: base.type,
        sprite: base.sprite,
        level: level,
        experience: 0,
        experienceToNext: level * 100,
        maxStanding: maxStanding,
        currentStanding: maxStanding,
        stats: {
            argument: calculateStat(base.baseStats.argument, level),
            defense: calculateStat(base.baseStats.defense, level),
            speed: calculateStat(base.baseStats.speed, level)
        },
        moves: moves,
        evolution: base.evolution,
        uscTitle: base.uscTitle,
        description: base.description,
        legalLesson: base.legalLesson
    };
}
