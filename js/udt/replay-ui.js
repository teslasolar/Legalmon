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

    if (backBtn) backBtn.onclick = () => showScreen('codex');
    if (prevBtn) prevBtn.onclick = replayPrevTurn;
    if (playBtn) playBtn.onclick = toggleReplayPlay;
    if (nextBtn) nextBtn.onclick = replayNextTurn;
    if (speedBtn) speedBtn.onclick = cycleReplaySpeed;
}

function renderReplayHeader() {
    const { caseData, turnsData } = ReplayState;
    const replay = turnsData.replay;

    document.getElementById('replay-case-title').textContent = replay.title;
    document.getElementById('replay-narrator').textContent =
        `Narrated by ${replay.narrator}`;
    document.getElementById('replay-turn-total').textContent =
        replay.turns.length;
}

function renderReplayCombatants() {
    const { legalmonData, turnsData } = ReplayState;
    const combatants = turnsData.replay.combatants;

    const pet = legalmonData[combatants.petitioner];
    const resp = legalmonData[combatants.respondent];

    document.getElementById('replay-pet-name').textContent = pet.name;
    document.getElementById('replay-pet-sprite').textContent = pet.sprite;
    document.getElementById('replay-resp-name').textContent = resp.name;
    document.getElementById('replay-resp-sprite').textContent = resp.sprite;
}
