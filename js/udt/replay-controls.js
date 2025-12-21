/**
 * Replay Controls - ISA-88 UDT
 * Playback control functions
 */

function replayNextTurn() {
    const turns = ReplayState.turnsData.replay.turns;
    if (ReplayState.currentTurn < turns.length - 1) {
        executeTurn(ReplayState.currentTurn + 1);
    } else {
        showReplayOutcome();
    }
}

function replayPrevTurn() {
    if (ReplayState.currentTurn > 0) {
        // Reset and replay to previous turn
        ReplayState.petitionerStanding = 100;
        ReplayState.respondentStanding = 100;
        document.getElementById('replay-messages').innerHTML = '';

        for (let i = 0; i < ReplayState.currentTurn; i++) {
            executeTurn(i);
        }
    }
}

function toggleReplayPlay() {
    const btn = document.getElementById('replay-play');
    ReplayState.isPlaying = !ReplayState.isPlaying;

    if (ReplayState.isPlaying) {
        btn.textContent = '⏸ PAUSE';
        const delay = 3000 / ReplayState.playSpeed;
        ReplayState.playInterval = setInterval(replayNextTurn, delay);
    } else {
        btn.textContent = '▶ PLAY';
        clearInterval(ReplayState.playInterval);
    }
}

function cycleReplaySpeed() {
    const speeds = [1, 2, 4];
    const idx = speeds.indexOf(ReplayState.playSpeed);
    ReplayState.playSpeed = speeds[(idx + 1) % speeds.length];
    document.getElementById('replay-speed').textContent =
        ReplayState.playSpeed + 'x';

    // Update interval if playing
    if (ReplayState.isPlaying) {
        clearInterval(ReplayState.playInterval);
        const delay = 3000 / ReplayState.playSpeed;
        ReplayState.playInterval = setInterval(replayNextTurn, delay);
    }
}
