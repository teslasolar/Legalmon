/**
 * UDT: BattleDamage
 * ISA-88 Operation
 * Damage calculation
 */
BattleSystem.prototype.calculateDamage = function(move, attacker, defender) {
    const level = attacker.level;
    const power = move.power;
    const attack = attacker.stats.argument;
    const defense = defender.stats.defense;
    let damage = ((2 * level / 5 + 2) * power * attack / defense) / 50 + 2;
    const randomMod = 0.85 + (Math.random() * 0.15);
    damage = Math.floor(damage * randomMod);
    return Math.max(1, damage);
};

BattleSystem.prototype.executeMove = function(moveId, attacker, defender, isPlayer) {
    const move = LEGAL_MOVES[moveId];
    if (!move) return [this.addLog('Invalid legal action!', 'error')];
    const results = [];
    results.push(this.addLog(`${attacker.name} uses ${move.name}!`));

    if (Math.random() * 100 > move.accuracy) {
        results.push(this.addLog(`${move.name} was overruled!`, 'ineffective'));
        return results;
    }

    if (move.power > 0) {
        let damage = this.calculateDamage(move, attacker, defender);
        const eff = getTypeEffectiveness(move.type, defender.type);
        if (eff === 0) {
            results.push(this.addLog('No legal standing!', 'ineffective'));
            return results;
        }
        if (eff > 1) { damage = Math.floor(damage * eff); results.push(this.addLog('Precedent-setting!', 'effective')); }
        if (eff < 1) { damage = Math.floor(damage * eff); results.push(this.addLog('Lacks merit...', 'ineffective')); }
        if (move.type === attacker.type) damage = Math.floor(damage * 1.5);
        if (Math.random() < 0.05) { damage = Math.floor(damage * 1.5); results.push(this.addLog('LANDMARK DECISION!', 'critical')); }
        defender.currentStanding = Math.max(0, defender.currentStanding - damage);
        results.push(this.addLog(`${defender.name} loses ${damage} standing!`));
        if (defender.currentStanding <= 0) {
            results.push(this.addLog(`${defender.name} lost all standing!`, 'critical'));
            this.battleState = isPlayer ? 'victory' : 'defeat';
        }
    }
    if (move.effect) results.push(...this.applyEffect(move.effect, attacker, defender, isPlayer));
    return results;
};
