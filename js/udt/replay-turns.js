/**
 * Replay Turns - ISA-88 UDT
 * Handles turn-by-turn replay execution
 */

function executeTurn(turnIndex) {
    const turns = ReplayState.turnsData.replay.turns;
    if (turnIndex < 0 || turnIndex >= turns.length) return;

    const turn = turns[turnIndex];
    ReplayState.currentTurn = turnIndex;

    // Update phase display
    document.getElementById('replay-phase').textContent = turn.phase;
    document.getElementById('replay-turn-num').textContent = turnIndex + 1;

    // Add narration to log
    addReplayMessage(turn.narration, turn.landmark ? 'landmark' :
        turn.ruling ? 'ruling' : 'normal');

    // Show statute
    if (turn.statute_display) {
        document.getElementById('statute-text').textContent =
            turn.statute_display;
    }

    // Determine attacker and target
    const isPetitionerAttack = turn.actor.includes('petitioner');
    const isRespondentAttack = turn.actor.includes('respondent');

    // Play attack animation
    if (turn.damage && turn.damage > 0) {
        if (isPetitionerAttack) {
            playAttackAnimation('player', 'opponent', turn.move_icon || '⚡');
            ReplayState.respondentStanding -= turn.damage;
        } else if (isRespondentAttack) {
            playAttackAnimation('opponent', 'player', turn.move_icon || '⚡');
            ReplayState.petitionerStanding -= turn.damage;
        } else if (turn.target === 'marbury-petitioner') {
            playAttackAnimation('opponent', 'player', turn.move_icon || '⚖️');
            ReplayState.petitionerStanding -= turn.damage;
        }
        updateStandingBars();
    }

    // Highlight active side
    highlightActor(turn.actor);
}

function playAttackAnimation(attacker, target, icon) {
    const overlay = document.getElementById('attack-overlay');
    const attackerSprite = document.querySelector(`.${attacker}-sprite`);
    const targetSprite = document.querySelector(`.${target}-sprite`);

    // Create attack effect
    const effect = document.createElement('div');
    effect.className = 'attack-effect';
    effect.textContent = icon;

    // Position based on attacker
    if (attacker === 'player') {
        effect.style.left = '30%';
        effect.style.top = '60%';
    } else {
        effect.style.right = '30%';
        effect.style.top = '40%';
    }

    overlay.appendChild(effect);

    // Add hit effect to target after delay
    setTimeout(() => {
        if (targetSprite) {
            targetSprite.classList.add('hit');
            setTimeout(() => targetSprite.classList.remove('hit'), 300);
        }
    }, 250);

    // Remove effect
    setTimeout(() => effect.remove(), 500);
}

function updateStandingBars() {
    const petBar = document.getElementById('replay-pet-standing');
    const respBar = document.getElementById('replay-resp-standing');

    if (petBar) petBar.style.width = Math.max(0, ReplayState.petitionerStanding) + '%';
    if (respBar) respBar.style.width = Math.max(0, ReplayState.respondentStanding) + '%';

    // Change color when low
    if (ReplayState.petitionerStanding < 30 && petBar) {
        petBar.style.background = 'linear-gradient(180deg, #f55 0%, #a22 100%)';
    }
    if (ReplayState.respondentStanding < 30 && respBar) {
        respBar.style.background = 'linear-gradient(180deg, #f55 0%, #a22 100%)';
    }
}
