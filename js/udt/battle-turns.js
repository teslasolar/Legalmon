/**
 * UDT: BattleTurns
 * ISA-88 Phase
 * Turn execution
 */
BattleSystem.prototype.executePlayerMove = function(moveId) {
    if (this.battleState !== 'active') return [];
    if (this.hasStatus(true, 'injunction'))
        return [this.addLog(`${this.playerLegalmon.name} is enjoined!`)];
    const results = this.executeMove(moveId, this.playerLegalmon, this.opponentLegalmon, true);
    this.turnNumber++;
    return results;
};

BattleSystem.prototype.executeOpponentTurn = function() {
    if (this.battleState !== 'active') return [];
    if (this.hasStatus(false, 'injunction'))
        return [this.addLog(`${this.opponentLegalmon.name} is enjoined!`)];
    const moves = this.opponentLegalmon.moves;
    let bestMove = moves[0], bestScore = 0;
    for (const moveId of moves) {
        const move = LEGAL_MOVES[moveId];
        if (!move) continue;
        let score = move.power * (move.accuracy / 100);
        score *= getTypeEffectiveness(move.type, this.playerLegalmon.type);
        score *= (0.8 + Math.random() * 0.4);
        if (score > bestScore) { bestScore = score; bestMove = moveId; }
    }
    return this.executeMove(bestMove, this.opponentLegalmon, this.playerLegalmon, false);
};

BattleSystem.prototype.attemptSettle = function() {
    const escape = (this.playerLegalmon.stats.speed / this.opponentLegalmon.stats.speed) * 0.5 + 0.3;
    if (Math.random() < escape) {
        this.battleState = 'fled';
        return { success: true, message: 'You settled and withdrew!' };
    }
    return { success: false, message: `${this.opponentLegalmon.name} won't settle!` };
};

BattleSystem.prototype.getBattleSummary = function() {
    return {
        state: this.battleState, turns: this.turnNumber,
        playerStanding: this.playerLegalmon?.currentStanding || 0,
        experience: this.battleState === 'victory' ? this.opponentLegalmon.level * 10 : 0
    };
};
