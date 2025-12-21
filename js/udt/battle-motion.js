/**
 * UDT: BattleMotion
 * ISA-88 Phase
 * Motion filing (capture)
 */
BattleSystem.prototype.fileMotion = function(motionType) {
    if (!this.isWild) return { success: false, message: 'Cannot file against represented party!' };
    const results = [];
    results.push(this.addLog(`You file a ${motionType.toUpperCase()}!`));

    const motionPower = { 'summons': 1.0, 'subpoena': 1.5, 'writ': 2.5 };
    const power = motionPower[motionType] || 1.0;
    const standingRatio = 1 - (this.opponentLegalmon.currentStanding / this.opponentLegalmon.maxStanding);
    const levelPenalty = this.opponentLegalmon.level / 50;
    let captureRate = (0.3 + standingRatio * 0.5) * power * (1 - levelPenalty * 0.5);
    captureRate = Math.min(0.95, Math.max(0.05, captureRate));

    if (Math.random() < captureRate) {
        results.push(this.addLog(`The ${motionType} was granted!`, 'effective'));
        results.push(this.addLog(`${this.opponentLegalmon.name} joins your team!`, 'critical'));
        this.battleState = 'captured';
        return { success: true, results, captured: { ...this.opponentLegalmon } };
    }
    results.push(this.addLog(`The ${motionType} was denied!`, 'ineffective'));
    return { success: false, results };
};
