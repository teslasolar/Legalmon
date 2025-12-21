/**
 * Replay Loader - ISA-88 UDT
 * High-level replay functions (loads last)
 */

function showReplayOutcome() {
    const outcome = ReplayState.turnsData.replay.outcome;
    addReplayMessage('═══ CASE DECIDED ═══', 'ruling');
    addReplayMessage(outcome.explanation, 'landmark');

    outcome.legacy.forEach(item => {
        addReplayMessage('• ' + item, 'ruling');
    });

    // Stop playback
    if (ReplayState.isPlaying) {
        toggleReplayPlay();
    }
}

async function startReplay(caseId) {
    const loaded = await loadCourtCase(caseId);
    if (!loaded) {
        console.error('Failed to load case:', caseId);
        return;
    }

    showScreen('replay');
    renderReplayHeader();
    renderReplayCombatants();
    document.getElementById('replay-messages').innerHTML = '';
    document.getElementById('replay-turn-num').textContent = '0';
    updateStandingBars();

    // Show opening
    const opening = ReplayState.turnsData.replay.opening;
    addReplayMessage(`[${opening.scene}]`, 'ruling');
    addReplayMessage(opening.text, 'normal');
}

async function loadCourtCaseList(container) {
    try {
        const resp = await fetch('cases/tags/provider.json');
        const provider = await resp.json();

        container.innerHTML = '';

        for (const caseInfo of provider.cases) {
            const entry = document.createElement('div');
            entry.className = 'codex-entry';
            entry.innerHTML = `
                <div class="codex-sprite">⚖️</div>
                <div class="codex-info">
                    <h4>${caseInfo.name} (${caseInfo.year})</h4>
                    <p>${caseInfo.court} • ${caseInfo.significance}</p>
                </div>
            `;
            entry.addEventListener('click', () => startReplay(caseInfo.id));
            container.appendChild(entry);
        }

        // Show upcoming cases
        if (provider.upcoming && provider.upcoming.length > 0) {
            const upcomingEl = document.createElement('div');
            upcomingEl.className = 'codex-upcoming';
            upcomingEl.innerHTML = '<p><em>Coming soon: ' +
                provider.upcoming.join(', ') + '</em></p>';
            container.appendChild(upcomingEl);
        }
    } catch (e) {
        console.error('Failed to load case list:', e);
        container.innerHTML = '<p>No court cases available yet.</p>';
    }
}
