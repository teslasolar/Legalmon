/**
 * Replay State - ISA-88 UDT
 * Manages court case replay state
 */
const ReplayState = {
    currentCase: null,
    caseData: null,
    legalmonData: null,
    turnsData: null,
    currentTurn: 0,
    isPlaying: false,
    playSpeed: 1,
    playInterval: null,

    petitionerStanding: 100,
    respondentStanding: 100
};

/**
 * Load a court case for replay
 */
async function loadCourtCase(caseId) {
    const basePath = `cases/${caseId}`;

    try {
        const [caseRes, legalmonRes, turnsRes] = await Promise.all([
            fetch(`${basePath}/case.json`),
            fetch(`${basePath}/legalmon.json`),
            fetch(`${basePath}/turns.json`)
        ]);

        ReplayState.caseData = await caseRes.json();
        ReplayState.legalmonData = await legalmonRes.json();
        ReplayState.turnsData = await turnsRes.json();
        ReplayState.currentCase = caseId;
        ReplayState.currentTurn = 0;
        ReplayState.petitionerStanding = 100;
        ReplayState.respondentStanding = 100;

        return true;
    } catch (e) {
        console.error('Failed to load case:', e);
        return false;
    }
}
