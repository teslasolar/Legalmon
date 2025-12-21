/**
 * UDT: BattleEffects
 * ISA-88 Operation
 * Status effects handling
 */
BattleSystem.prototype.applyEffect = function(effect, attacker, defender, isPlayer) {
    const results = [];
    switch (effect.type) {
        case 'heal':
            attacker.currentStanding = Math.min(attacker.maxStanding,
                attacker.currentStanding + effect.value);
            results.push(this.addLog(`${attacker.name} recovered ${effect.value}!`, 'effective'));
            break;
        case 'defense_up':
            if (Math.random() * 100 < (effect.chance || 100)) {
                attacker.stats.defense = Math.floor(attacker.stats.defense * 1.3);
                results.push(this.addLog(`${attacker.name}'s defense up!`, 'effective'));
            }
            break;
        case 'attack_up':
            if (Math.random() * 100 < (effect.chance || 100)) {
                attacker.stats.argument = Math.floor(attacker.stats.argument * 1.3);
                results.push(this.addLog(`${attacker.name}'s argument up!`, 'effective'));
            }
            break;
        case 'skip_turn':
            this.statusEffects[isPlayer ? 'opponent' : 'player'].push({ type: 'injunction', turns: 1 });
            results.push(this.addLog(`${defender.name} is enjoined!`));
            break;
        case 'poison':
            this.statusEffects[isPlayer ? 'opponent' : 'player'].push({ type: 'contaminated', turns: effect.turns || 3, damage: 10 });
            results.push(this.addLog(`${defender.name} is contaminated!`));
            break;
    }
    return results;
};

BattleSystem.prototype.hasStatus = function(isPlayer, statusType) {
    return this.statusEffects[isPlayer ? 'player' : 'opponent'].some(e => e.type === statusType);
};
