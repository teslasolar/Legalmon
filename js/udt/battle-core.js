/**
 * UDT: BattleCore
 * ISA-88 Unit Procedure
 * Core battle system class
 */
class BattleSystem {
    constructor() {
        this.playerLegalmon = null;
        this.opponentLegalmon = null;
        this.isPlayerTurn = true;
        this.battleLog = [];
        this.battleState = 'inactive';
        this.turnNumber = 0;
        this.isWild = true;
        this.isLeaderBattle = false;
        this.statusEffects = { player: [], opponent: [] };
    }

    startBattle(playerMon, opponentMon, isWild = true) {
        this.playerLegalmon = { ...playerMon };
        this.opponentLegalmon = { ...opponentMon };
        this.isWild = isWild;
        this.battleState = 'active';
        this.turnNumber = 0;
        this.battleLog = [];
        this.isLeaderBattle = false;
        this.statusEffects = { player: [], opponent: [] };
        this.isPlayerTurn = this.playerLegalmon.stats.speed >=
            this.opponentLegalmon.stats.speed;
        return { player: this.playerLegalmon, opponent: this.opponentLegalmon };
    }

    addLog(message, type = 'normal') {
        this.battleLog.push({ message, type, turn: this.turnNumber });
        return { message, type };
    }

    getStandingPercent(isPlayer) {
        const mon = isPlayer ? this.playerLegalmon : this.opponentLegalmon;
        return (mon.currentStanding / mon.maxStanding) * 100;
    }

    getStandingClass(isPlayer) {
        const pct = this.getStandingPercent(isPlayer);
        if (pct <= 20) return 'low';
        if (pct <= 50) return 'medium';
        return '';
    }
}
const battleSystem = new BattleSystem();
