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

    // Apply damage
    if (turn.damage && turn.damage > 0) {
        if (turn.target === 'marbury-petitioner') {
            ReplayState.petitionerStanding -= turn.damage;
        } else if (turn.actor !== 'marshall-court') {
            // Damage to opposing side
            if (turn.actor.includes('petitioner')) {
                ReplayState.respondentStanding -= turn.damage;
            } else {
                ReplayState.petitionerStanding -= turn.damage;
            }
        }
        updateStandingBars();
    }

    // Highlight active side
    highlightActor(turn.actor);
}

function updateStandingBars() {
    const petBar = document.getElementById('replay-pet-standing');
    const respBar = document.getElementById('replay-resp-standing');

    petBar.style.width = Math.max(0, ReplayState.petitionerStanding) + '%';
    respBar.style.width = Math.max(0, ReplayState.respondentStanding) + '%';
}
