/**
 * Replay UI - ISA-88 UDT
 * Handles replay screen rendering
 */

function initReplayScreen() {
    const backBtn = document.getElementById('replay-back');
    const prevBtn = document.getElementById('replay-prev');
    const playBtn = document.getElementById('replay-play');
    const nextBtn = document.getElementById('replay-next');
    const speedBtn = document.getElementById('replay-speed');

    if (backBtn) backBtn.onclick = () => {
        // Stop playback when exiting
        if (ReplayState.isPlaying) toggleReplayPlay();
        showScreen('codex');
        updateCodexScreen('cases');
    };
    if (prevBtn) prevBtn.onclick = replayPrevTurn;
    if (playBtn) playBtn.onclick = toggleReplayPlay;
    if (nextBtn) nextBtn.onclick = replayNextTurn;
    if (speedBtn) speedBtn.onclick = cycleReplaySpeed;
}

function renderReplayHeader() {
    const { caseData, turnsData } = ReplayState;
    const replay = turnsData.replay;

    document.getElementById('replay-case-title').textContent = caseData.name;

    const yearEl = document.getElementById('replay-year');
    if (yearEl) yearEl.textContent = caseData.year;

    document.getElementById('replay-turn-total').textContent = replay.turns.length;
}

function renderReplayCombatants() {
    const { legalmonData, turnsData } = ReplayState;
    const combatants = turnsData.replay.combatants;

    // Access nested case_legalmon
    const legalmon = legalmonData.case_legalmon || legalmonData;
    const pet = legalmon[combatants.petitioner];
    const resp = legalmon[combatants.respondent];

    if (pet) {
        document.getElementById('replay-pet-name').textContent = pet.name;
        document.getElementById('replay-pet-sprite').textContent = pet.sprite;
    }
    if (resp) {
        document.getElementById('replay-resp-name').textContent = resp.name;
        document.getElementById('replay-resp-sprite').textContent = resp.sprite;
    }
}
