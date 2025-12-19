/**
 * LEGALMON BATTLE SYSTEM
 * Turn-based legal argument combat
 *
 * Instead of "HP" we have "Standing" (legal standing to continue the case)
 * Instead of "attacks" we have "Legal Actions"
 * Instead of "catching" we "File Motions" to recruit
 */

class BattleSystem {
    constructor() {
        this.playerLegalmon = null;
        this.opponentLegalmon = null;
        this.isPlayerTurn = true;
        this.battleLog = [];
        this.battleState = 'inactive'; // inactive, active, victory, defeat
        this.turnNumber = 0;
        this.statusEffects = {
            player: [],
            opponent: []
        };
    }

    /**
     * Initialize a battle
     */
    startBattle(playerMon, opponentMon, isWild = true) {
        this.playerLegalmon = { ...playerMon };
        this.opponentLegalmon = { ...opponentMon };
        this.isWild = isWild;
        this.battleState = 'active';
        this.turnNumber = 0;
        this.battleLog = [];
        this.statusEffects = { player: [], opponent: [] };

        // Determine first turn by speed
        this.isPlayerTurn = this.playerLegalmon.stats.speed >= this.opponentLegalmon.stats.speed;

        this.addLog(`A wild ${opponentMon.name} appeared!`, 'system');
        this.addLog(`Go, ${playerMon.name}!`, 'system');

        return {
            player: this.playerLegalmon,
            opponent: this.opponentLegalmon,
            firstTurn: this.isPlayerTurn ? 'player' : 'opponent'
        };
    }

    /**
     * Add message to battle log
     */
    addLog(message, type = 'normal') {
        this.battleLog.push({ message, type, turn: this.turnNumber });
        return { message, type };
    }

    /**
     * Execute a legal action (move)
     */
    executeMove(moveId, attacker, defender, isPlayer) {
        const move = LEGAL_MOVES[moveId];
        if (!move) {
            return this.addLog('Invalid legal action!', 'error');
        }

        const results = [];
        const attackerName = attacker.name;
        const defenderName = defender.name;

        results.push(this.addLog(`${attackerName} uses ${move.name}!`));

        // Accuracy check
        const accuracyRoll = Math.random() * 100;
        if (accuracyRoll > move.accuracy) {
            results.push(this.addLog(`${move.name} was overruled!`, 'ineffective'));
            return results;
        }

        // Calculate damage
        if (move.power > 0) {
            let damage = this.calculateDamage(move, attacker, defender);

            // Type effectiveness
            const effectiveness = getTypeEffectiveness(move.type, defender.type);

            if (effectiveness === 0) {
                results.push(this.addLog(`It has no legal standing against ${defenderName}!`, 'ineffective'));
                return results;
            } else if (effectiveness > 1) {
                damage = Math.floor(damage * effectiveness);
                results.push(this.addLog(`It's a precedent-setting argument!`, 'effective'));
            } else if (effectiveness < 1) {
                damage = Math.floor(damage * effectiveness);
                results.push(this.addLog(`The argument lacks merit...`, 'ineffective'));
            }

            // STAB (Same Type Attack Bonus) - "Specialty Expertise"
            if (move.type === attacker.type) {
                damage = Math.floor(damage * 1.5);
            }

            // Critical hit (5% chance) - "Landmark Decision"
            if (Math.random() < 0.05) {
                damage = Math.floor(damage * 1.5);
                results.push(this.addLog(`A LANDMARK DECISION!`, 'critical'));
            }

            // Apply damage
            defender.currentStanding = Math.max(0, defender.currentStanding - damage);
            results.push(this.addLog(`${defenderName} loses ${damage} standing!`));

            // Check for KO
            if (defender.currentStanding <= 0) {
                results.push(this.addLog(`${defenderName} has lost all standing!`, 'critical'));
                this.battleState = isPlayer ? 'victory' : 'defeat';
            }
        }

        // Apply move effects
        if (move.effect) {
            const effectResults = this.applyEffect(move.effect, attacker, defender, isPlayer);
            results.push(...effectResults);
        }

        return results;
    }

    /**
     * Calculate damage for a move
     */
    calculateDamage(move, attacker, defender) {
        // Damage formula inspired by classic RPG systems
        // Damage = ((2 * Level / 5 + 2) * Power * Atk/Def) / 50 + 2
        const level = attacker.level;
        const power = move.power;
        const attack = attacker.stats.argument;
        const defense = defender.stats.defense;

        let damage = ((2 * level / 5 + 2) * power * attack / defense) / 50 + 2;

        // Add some randomness (85-100%)
        const randomMod = 0.85 + (Math.random() * 0.15);
        damage = Math.floor(damage * randomMod);

        return Math.max(1, damage); // Minimum 1 damage
    }

    /**
     * Apply move effects
     */
    applyEffect(effect, attacker, defender, isPlayer) {
        const results = [];

        switch (effect.type) {
            case 'heal':
                const healAmount = effect.value;
                attacker.currentStanding = Math.min(
                    attacker.maxStanding,
                    attacker.currentStanding + healAmount
                );
                results.push(this.addLog(`${attacker.name} recovered ${healAmount} standing!`, 'effective'));
                break;

            case 'defense_up':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    attacker.stats.defense = Math.floor(attacker.stats.defense * 1.3);
                    results.push(this.addLog(`${attacker.name}'s defense strengthened!`, 'effective'));
                }
                break;

            case 'attack_up':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    attacker.stats.argument = Math.floor(attacker.stats.argument * 1.3);
                    results.push(this.addLog(`${attacker.name}'s argument power increased!`, 'effective'));
                }
                break;

            case 'defense_down':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    defender.stats.defense = Math.floor(defender.stats.defense * 0.7);
                    results.push(this.addLog(`${defender.name}'s defense weakened!`));
                }
                break;

            case 'attack_down':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    defender.stats.argument = Math.floor(defender.stats.argument * 0.7);
                    results.push(this.addLog(`${defender.name}'s argument power decreased!`));
                }
                break;

            case 'accuracy_down':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    this.statusEffects[isPlayer ? 'opponent' : 'player'].push({
                        type: 'accuracy_down',
                        turns: 3
                    });
                    results.push(this.addLog(`${defender.name}'s evidence was suppressed!`));
                }
                break;

            case 'silence':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    this.statusEffects[isPlayer ? 'opponent' : 'player'].push({
                        type: 'silenced',
                        turns: 1
                    });
                    results.push(this.addLog(`${defender.name} is silenced!`));
                }
                break;

            case 'skip_turn':
                this.statusEffects[isPlayer ? 'opponent' : 'player'].push({
                    type: 'injunction',
                    turns: 1
                });
                results.push(this.addLog(`${defender.name} is enjoined from acting!`));
                break;

            case 'poison':
                this.statusEffects[isPlayer ? 'opponent' : 'player'].push({
                    type: 'contaminated',
                    turns: effect.turns || 3,
                    damage: 10
                });
                results.push(this.addLog(`${defender.name} is contaminated!`));
                break;

            case 'drain':
                const drainAmount = Math.floor(defender.currentStanding * (effect.percent / 100));
                defender.currentStanding -= drainAmount;
                attacker.currentStanding = Math.min(
                    attacker.maxStanding,
                    attacker.currentStanding + drainAmount
                );
                results.push(this.addLog(`${attacker.name} drained ${drainAmount} standing!`, 'effective'));
                break;

            case 'confuse':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    this.statusEffects[isPlayer ? 'opponent' : 'player'].push({
                        type: 'confused',
                        turns: 3
                    });
                    results.push(this.addLog(`${defender.name} is confused by the proceedings!`));
                }
                break;

            case 'speed_down':
                if (Math.random() * 100 < (effect.chance || 100)) {
                    defender.stats.speed = Math.floor(defender.stats.speed * 0.7);
                    results.push(this.addLog(`${defender.name}'s speed decreased!`));
                }
                break;

            case 'protect':
                this.statusEffects[isPlayer ? 'player' : 'opponent'].push({
                    type: 'protected',
                    turns: effect.turns || 1
                });
                results.push(this.addLog(`${attacker.name} is protected!`, 'effective'));
                break;
        }

        return results;
    }

    /**
     * Process status effects at end of turn
     */
    processStatusEffects(target, isPlayer) {
        const results = [];
        const effects = this.statusEffects[isPlayer ? 'player' : 'opponent'];
        const mon = isPlayer ? this.playerLegalmon : this.opponentLegalmon;

        for (let i = effects.length - 1; i >= 0; i--) {
            const effect = effects[i];

            switch (effect.type) {
                case 'contaminated':
                    mon.currentStanding -= effect.damage;
                    results.push(this.addLog(`${mon.name} takes contamination damage!`));
                    if (mon.currentStanding <= 0) {
                        mon.currentStanding = 0;
                        this.battleState = isPlayer ? 'defeat' : 'victory';
                    }
                    break;
            }

            // Decrement turns
            effect.turns--;
            if (effect.turns <= 0) {
                effects.splice(i, 1);
            }
        }

        return results;
    }

    /**
     * Check if target has a specific status effect
     */
    hasStatus(isPlayer, statusType) {
        const effects = this.statusEffects[isPlayer ? 'player' : 'opponent'];
        return effects.some(e => e.type === statusType);
    }

    /**
     * Execute opponent's turn (AI)
     */
    executeOpponentTurn() {
        if (this.battleState !== 'active') return [];

        // Check for injunction
        if (this.hasStatus(false, 'injunction')) {
            return [this.addLog(`${this.opponentLegalmon.name} is enjoined and cannot act!`)];
        }

        // Simple AI: Choose random move, weighted toward effective ones
        const moves = this.opponentLegalmon.moves;
        let bestMove = moves[0];
        let bestScore = 0;

        for (const moveId of moves) {
            const move = LEGAL_MOVES[moveId];
            if (!move) continue;

            let score = move.power * (move.accuracy / 100);
            const effectiveness = getTypeEffectiveness(move.type, this.playerLegalmon.type);
            score *= effectiveness;

            // Add randomness
            score *= (0.8 + Math.random() * 0.4);

            if (score > bestScore) {
                bestScore = score;
                bestMove = moveId;
            }
        }

        const results = this.executeMove(
            bestMove,
            this.opponentLegalmon,
            this.playerLegalmon,
            false
        );

        // Process status effects
        const statusResults = this.processStatusEffects(this.opponentLegalmon, false);
        results.push(...statusResults);

        return results;
    }

    /**
     * Player executes a move
     */
    executePlayerMove(moveId) {
        if (this.battleState !== 'active') return [];

        // Check for injunction
        if (this.hasStatus(true, 'injunction')) {
            return [this.addLog(`${this.playerLegalmon.name} is enjoined and cannot act!`)];
        }

        // Check for confusion
        if (this.hasStatus(true, 'confused')) {
            if (Math.random() < 0.33) {
                const selfDamage = Math.floor(this.playerLegalmon.maxStanding * 0.1);
                this.playerLegalmon.currentStanding -= selfDamage;
                return [this.addLog(`${this.playerLegalmon.name} argued against itself in confusion!`)];
            }
        }

        const results = this.executeMove(
            moveId,
            this.playerLegalmon,
            this.opponentLegalmon,
            true
        );

        // Process status effects
        const statusResults = this.processStatusEffects(this.playerLegalmon, true);
        results.push(...statusResults);

        this.turnNumber++;

        return results;
    }

    /**
     * Attempt to file a motion (capture mechanic)
     * Uses legal document types instead of balls
     */
    fileMotion(motionType) {
        if (!this.isWild) {
            return {
                success: false,
                message: 'You cannot file a motion against a represented party!'
            };
        }

        const results = [];
        results.push(this.addLog(`You file a ${motionType.toUpperCase()}!`));

        // Calculate capture rate based on:
        // - Motion type (summons < subpoena < writ)
        // - Target's remaining standing
        // - Target's level

        const motionPower = {
            'summons': 1.0,
            'subpoena': 1.5,
            'writ': 2.5
        };

        const power = motionPower[motionType] || 1.0;
        const standingRatio = 1 - (this.opponentLegalmon.currentStanding / this.opponentLegalmon.maxStanding);
        const levelPenalty = this.opponentLegalmon.level / 50;

        // Base capture rate calculation
        let captureRate = (0.3 + standingRatio * 0.5) * power * (1 - levelPenalty * 0.5);
        captureRate = Math.min(0.95, Math.max(0.05, captureRate));

        // Shake animation simulation
        const shakes = Math.floor(Math.random() * 3) + 1;

        if (Math.random() < captureRate) {
            results.push(this.addLog(`The ${motionType} was granted!`, 'effective'));
            results.push(this.addLog(`${this.opponentLegalmon.name} joins your legal team!`, 'critical'));

            this.battleState = 'captured';

            return {
                success: true,
                results: results,
                captured: { ...this.opponentLegalmon }
            };
        } else {
            results.push(this.addLog(`The ${motionType} was denied!`, 'ineffective'));
            results.push(this.addLog(`${this.opponentLegalmon.name} continues to resist!`));

            return {
                success: false,
                results: results
            };
        }
    }

    /**
     * Attempt to settle (flee)
     */
    attemptSettle() {
        const playerSpeed = this.playerLegalmon.stats.speed;
        const opponentSpeed = this.opponentLegalmon.stats.speed;

        const escapeChance = (playerSpeed / opponentSpeed) * 0.5 + 0.3;

        if (Math.random() < escapeChance) {
            this.battleState = 'fled';
            return {
                success: true,
                message: 'You successfully negotiated a settlement and withdrew!'
            };
        } else {
            return {
                success: false,
                message: `${this.opponentLegalmon.name} won't let you settle!`
            };
        }
    }

    /**
     * Calculate experience gained from battle
     */
    calculateExperience() {
        if (this.battleState !== 'victory') return 0;

        const baseExp = this.opponentLegalmon.level * 10;
        const levelDiff = this.opponentLegalmon.level - this.playerLegalmon.level;
        const modifier = Math.max(0.5, 1 + levelDiff * 0.1);

        return Math.floor(baseExp * modifier);
    }

    /**
     * Get the standing bar percentage
     */
    getStandingPercent(isPlayer) {
        const mon = isPlayer ? this.playerLegalmon : this.opponentLegalmon;
        return (mon.currentStanding / mon.maxStanding) * 100;
    }

    /**
     * Get the standing bar color class
     */
    getStandingClass(isPlayer) {
        const percent = this.getStandingPercent(isPlayer);
        if (percent <= 20) return 'low';
        if (percent <= 50) return 'medium';
        return '';
    }

    /**
     * Get battle summary
     */
    getBattleSummary() {
        return {
            state: this.battleState,
            turns: this.turnNumber,
            playerStanding: this.playerLegalmon?.currentStanding || 0,
            opponentStanding: this.opponentLegalmon?.currentStanding || 0,
            experience: this.calculateExperience(),
            log: this.battleLog
        };
    }
}

// Create global battle instance
const battleSystem = new BattleSystem();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BattleSystem, battleSystem };
}
