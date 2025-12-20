/**
 * LEGALMON - Main Game Controller
 * Educational legal creature battling game
 */

// ═══════════════════════════════════════════════════════════════
// GAME STATE
// ═══════════════════════════════════════════════════════════════

const GameState = {
    player: {
        name: '',
        specialty: '',
        party: [],
        briefcase: [], // Items
        badges: [],
        money: 500,
        currentLocation: 'law-school'
    },
    discovered: new Set(),
    currentScreen: 'title',
    battleState: null,
    saveSlot: 'legalmon_save_1'
};

// ═══════════════════════════════════════════════════════════════
// SCREEN MANAGEMENT
// ═══════════════════════════════════════════════════════════════

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(`${screenId}-screen`);
    if (screen) {
        screen.classList.add('active');
        GameState.currentScreen = screenId;
    }
}

function hideElement(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function showElement(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
}

// ═══════════════════════════════════════════════════════════════
// TITLE SCREEN
// ═══════════════════════════════════════════════════════════════

function initTitleScreen() {
    document.getElementById('new-game-btn').addEventListener('click', () => {
        showScreen('character');
    });

    document.getElementById('continue-btn').addEventListener('click', () => {
        if (loadGame()) {
            showScreen('game');
            updateGameScreen();
        } else {
            alert('No saved game found!');
        }
    });

    document.getElementById('codex-btn').addEventListener('click', () => {
        showScreen('codex');
        updateCodexScreen('discovered');
    });

    document.getElementById('about-btn').addEventListener('click', () => {
        showScreen('about');
    });
}

// ═══════════════════════════════════════════════════════════════
// CHARACTER CREATION
// ═══════════════════════════════════════════════════════════════

function initCharacterScreen() {
    const specialtyBtns = document.querySelectorAll('.specialty-btn');
    const startBtn = document.getElementById('start-journey-btn');
    const preview = document.getElementById('starter-preview');
    const nameInput = document.getElementById('player-name');

    specialtyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Clear previous selection
            specialtyBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            const specialty = btn.dataset.specialty;
            GameState.player.specialty = specialty;

            // Show starter preview
            const starter = STARTERS[specialty];
            const legalmon = LEGALMON[starter.legalmon];
            const typeInfo = LEGAL_TYPES[legalmon.type];

            preview.innerHTML = `
                <div class="starter-preview active">
                    <div class="starter-sprite">${legalmon.sprite}</div>
                    <h3>${legalmon.name}</h3>
                    <span class="type-badge type-${legalmon.type.toLowerCase()}">${typeInfo.icon} ${typeInfo.name}</span>
                    <p>${legalmon.description}</p>
                    <p><strong>Legal Lesson:</strong> ${legalmon.legalLesson}</p>
                </div>
            `;
            preview.classList.add('active');

            checkStartReady();
        });
    });

    nameInput.addEventListener('input', checkStartReady);

    startBtn.addEventListener('click', startNewGame);
}

function checkStartReady() {
    const nameInput = document.getElementById('player-name');
    const startBtn = document.getElementById('start-journey-btn');
    const hasName = nameInput.value.trim().length > 0;
    const hasSpecialty = GameState.player.specialty !== '';

    startBtn.disabled = !(hasName && hasSpecialty);
}

function startNewGame() {
    const nameInput = document.getElementById('player-name');
    GameState.player.name = nameInput.value.trim() || 'Esq.';

    // Create starter Legalmon
    const starter = STARTERS[GameState.player.specialty];
    const starterMon = createLegalmonInstance(starter.legalmon, 5);
    GameState.player.party.push(starterMon);
    GameState.discovered.add(starter.legalmon);

    // Start the game
    showScreen('game');
    updateGameScreen();

    // Show intro dialogue
    showDialogue(
        'Professor Blackstone',
        `Welcome to the world of LEGALMON, ${GameState.player.name}! I am Professor Blackstone, the leading expert on legal creatures.

These creatures, called Legalmon, embody the principles of law itself. Each one represents a different aspect of the U.S. Code.

I've given you ${starterMon.name}, a ${LEGAL_TYPES[starterMon.type].name}-type Legalmon. Take good care of it!

Your journey begins at the Law School. Study hard, battle other students, and work your way up through the courts!

Remember: Every battle is a chance to learn about law. Good luck, future attorney!`,
        [{ text: 'Begin my journey!', action: () => hideDialogue() }]
    );
}

// ═══════════════════════════════════════════════════════════════
// MAIN GAME SCREEN
// ═══════════════════════════════════════════════════════════════

function initGameScreen() {
    // Bottom menu navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            switch (action) {
                case 'party':
                    showScreen('party');
                    updatePartyScreen();
                    break;
                case 'briefcase':
                    showBriefcase();
                    break;
                case 'codex':
                    showScreen('codex');
                    updateCodexScreen('discovered');
                    break;
                case 'save':
                    saveGame();
                    showNotification('Game saved!');
                    break;
            }
        });
    });
}

function updateGameScreen() {
    const location = ENCOUNTER_TABLES[GameState.player.currentLocation];
    document.getElementById('location-name').textContent = location?.name || 'Unknown Location';
    document.getElementById('player-info').textContent =
        `${GameState.player.name} | $${GameState.player.money}`;

    updateExplorationArea();
}

function updateExplorationArea() {
    const sceneDesc = document.getElementById('scene-description');
    const actionBtns = document.getElementById('action-buttons');
    const location = GameState.player.currentLocation;

    // Location descriptions
    const descriptions = {
        'law-school': `📚 <strong>Law School Campus</strong>

You stand in the bustling courtyard of Blackstone Law School. Students hurry past with heavy casebooks, and you can hear professors lecturing through open windows.

Wild Legalmon roam the grounds - creatures born from the fundamental principles of law. They're drawn to those who seek to understand justice.

The campus library houses ancient legal texts, and the moot court building echoes with practice arguments.`,

        'courthouse': `🏛️ <strong>County Courthouse</strong>

The grand marble steps lead up to the imposing courthouse. Inside, the halls buzz with activity as lawyers file motions and litigants await their hearings.

More experienced Legalmon can be found here - creatures that have evolved through countless legal battles. The judges here are known to test aspiring attorneys.`,

        'corporate-tower': `🏢 <strong>Corporate Tower</strong>

A gleaming skyscraper of glass and steel. The lobby features a directory of powerful law firms and business entities.

Corporate and Tax-type Legalmon thrive here, dealing in mergers, acquisitions, and complex financial instruments.`,

        'capitol-hill': `🏛️ <strong>Capitol Hill</strong>

The seat of legislative power. Here, laws are written and debated. The air crackles with political energy.

Evolved Legalmon of all types can be found here, as legislation touches every aspect of legal practice.`,

        'supreme-court': `⚖️ <strong>Supreme Court Plaza</strong>

The highest court in the land. Its marble columns inspire awe and reverence. Only the most powerful Legalmon dwell here.

This is where constitutional questions are decided and legal precedent is set for generations.`
    };

    sceneDesc.innerHTML = descriptions[location] || 'You find yourself in an unfamiliar place...';

    // Generate action buttons based on location
    actionBtns.innerHTML = '';

    // Always available actions
    const actions = [
        { icon: '🔍', text: 'Search for Wild Legalmon', action: 'search' },
        { icon: '📖', text: 'Study (Heal Party)', action: 'heal' }
    ];

    // Location-specific actions
    if (location === 'law-school') {
        actions.push({ icon: '🎓', text: 'Talk to Professor', action: 'professor' });
    }

    // Case Leader if available at this location
    const leaderMap = {
        'law-school': 0,      // Judge Minor
        'courthouse': 1,       // Arbitrator Chen
        'corporate-tower': 3,  // CEO Sterling
        'capitol-hill': 4      // Chief Justice Okonkwo
    };
    const leaderIdx = leaderMap[location];
    if (leaderIdx !== undefined) {
        const caseLeader = CASE_LEADERS[leaderIdx];
        const defeated = GameState.player.badges.includes(caseLeader.badge);
        actions.push({
            icon: defeated ? '✅' : '⚔️',
            text: defeated ? `${caseLeader.name} (Defeated)` : `Challenge ${caseLeader.name}`,
            action: 'leader'
        });
    }

    // Travel options
    actions.push({ icon: '🗺️', text: 'Travel', action: 'travel' });

    // Konomi AI
    actions.push({ icon: '🧠', text: 'Konomi Advisor', action: 'konomi' });

    actions.forEach(act => {
        const btn = document.createElement('button');
        btn.className = 'action-btn';
        btn.innerHTML = `${act.icon} ${act.text}`;
        btn.addEventListener('click', () => handleAction(act.action));
        actionBtns.appendChild(btn);
    });
}

function handleAction(action) {
    switch (action) {
        case 'search':
            searchForWildLegalmon();
            break;
        case 'heal':
            healParty();
            break;
        case 'professor':
            talkToProfessor();
            break;
        case 'travel':
            showTravelOptions();
            break;
        case 'konomi':
            showKonomiAdvisor();
            break;
        case 'leader':
            challengeCaseLeader();
            break;
    }
}

function searchForWildLegalmon() {
    const encounter = getRandomEncounter(GameState.player.currentLocation);

    if (encounter && Math.random() < 0.7) {
        // Wild encounter!
        startWildBattle(encounter);
    } else {
        showDialogue(
            'Search',
            'You searched the area but didn\'t find any wild Legalmon. Try again!',
            [{ text: 'OK', action: hideDialogue }]
        );
    }
}

function healParty() {
    GameState.player.party.forEach(mon => {
        mon.currentStanding = mon.maxStanding;
    });
    showDialogue(
        '📚 Study Session',
        'You reviewed your legal texts and your Legalmon are fully restored!',
        [{ text: 'Great!', action: hideDialogue }]
    );
}

function talkToProfessor() {
    const tips = [
        'Remember, type matchups are crucial! Constitutional-types are strong against Criminal-types because rights limit prosecution power.',
        'Each Legalmon learns new moves as it levels up. Check the Codex to see what moves are available!',
        'Filing a WRIT has the highest success rate for recruiting wild Legalmon, but you\'ll need to earn them.',
        'STAB - Same Type Attack Bonus - gives a 50% damage boost when using moves that match your Legalmon\'s type.',
        'Lower a wild Legalmon\'s Standing before trying to file a motion. It makes recruitment much easier!',
        'Some moves have special effects beyond damage. Read their descriptions carefully!'
    ];

    showDialogue(
        'Professor Blackstone',
        tips[Math.floor(Math.random() * tips.length)],
        [{ text: 'Thanks, Professor!', action: hideDialogue }]
    );
}

function showTravelOptions() {
    const locations = Object.entries(ENCOUNTER_TABLES);
    const current = GameState.player.currentLocation;
    const currentIdx = locations.findIndex(([id]) => id === current);

    // Can only access adjacent locations (simplified progression)
    const accessible = locations.filter(([id], idx) => {
        return Math.abs(idx - currentIdx) <= 1 || id === 'law-school';
    });

    const choices = accessible.map(([id, loc]) => ({
        text: id === current ? `📍 ${loc.name} (Current)` : `🚶 ${loc.name}`,
        action: () => {
            if (id !== current) {
                GameState.player.currentLocation = id;
                updateGameScreen();
            }
            hideDialogue();
        }
    }));

    showDialogue('🗺️ Travel', 'Where would you like to go?', choices);
}

function showKonomiAdvisor() {
    document.getElementById('konomi-overlay').classList.remove('hidden');
    document.getElementById('konomi-output').innerHTML =
        '🧠 <strong>KONOMI LEGAL ADVISOR</strong><br><br>' +
        'Ask me about Legalmon, legal concepts, type matchups, or battle strategies!<br><br>' +
        '<em>Powered by FemtoLLM • 16-dimensional legal reasoning</em>';
}

// ═══════════════════════════════════════════════════════════════
// BATTLE SYSTEM UI
// ═══════════════════════════════════════════════════════════════

function startWildBattle(wildMon) {
    if (GameState.player.party.length === 0 || GameState.player.party[0].currentStanding <= 0) {
        showDialogue('⚠️ Warning', 'Your Legalmon need healing before you can battle!',
            [{ text: 'OK', action: hideDialogue }]);
        return;
    }

    const playerMon = GameState.player.party[0];
    battleSystem.startBattle(playerMon, wildMon, true);

    showScreen('battle');
    updateBattleUI();

    // Add to discovered
    GameState.discovered.add(wildMon.speciesId);

    // Start battle log
    addBattleMessage(`A wild ${wildMon.name} appeared!`, 'system');
    addBattleMessage(`Go, ${playerMon.name}!`, 'system');
}

function updateBattleUI() {
    const player = battleSystem.playerLegalmon;
    const opponent = battleSystem.opponentLegalmon;

    // Player info
    document.getElementById('player-legalmon-name').textContent = player.name;
    document.getElementById('player-type').textContent = LEGAL_TYPES[player.type].name;
    document.getElementById('player-type').className = `type-badge type-${player.type.toLowerCase()}`;
    document.getElementById('player-sprite').textContent = player.sprite;
    document.getElementById('player-standing-text').textContent =
        `Standing: ${player.currentStanding}/${player.maxStanding}`;

    const playerPercent = battleSystem.getStandingPercent(true);
    const playerFill = document.getElementById('player-standing-fill');
    playerFill.style.width = `${playerPercent}%`;
    playerFill.className = `standing-fill ${battleSystem.getStandingClass(true)}`;

    // Opponent info
    document.getElementById('opponent-name').textContent = opponent.name;
    document.getElementById('opponent-type').textContent = LEGAL_TYPES[opponent.type].name;
    document.getElementById('opponent-type').className = `type-badge type-${opponent.type.toLowerCase()}`;
    document.getElementById('opponent-sprite').textContent = opponent.sprite;
    document.getElementById('opponent-standing-text').textContent =
        `Standing: ${opponent.currentStanding}/${opponent.maxStanding}`;

    const oppPercent = battleSystem.getStandingPercent(false);
    const oppFill = document.getElementById('opponent-standing-fill');
    oppFill.style.width = `${oppPercent}%`;
    oppFill.className = `standing-fill ${battleSystem.getStandingClass(false)}`;
}

function initBattleScreen() {
    // Main battle options
    document.querySelector('[data-action="argue"]').addEventListener('click', showMoveOptions);
    document.querySelector('[data-action="motion"]').addEventListener('click', showMotionScreen);
    document.querySelector('[data-action="switch"]').addEventListener('click', showSwitchOptions);
    document.querySelector('[data-action="settle"]').addEventListener('click', attemptSettle);
}

function showMoveOptions() {
    const moves = battleSystem.playerLegalmon.moves;
    const moveOptions = document.getElementById('move-options');
    const mainOptions = document.getElementById('main-battle-options');

    moveOptions.innerHTML = '';

    moves.forEach(moveId => {
        const move = LEGAL_MOVES[moveId];
        if (!move) return;

        const typeInfo = LEGAL_TYPES[move.type];
        const btn = document.createElement('button');
        btn.className = 'move-btn';
        btn.style.borderColor = typeInfo.color;
        btn.innerHTML = `
            <span class="move-name">${move.name}</span>
            <span class="move-info">${typeInfo.icon} PWR:${move.power} ACC:${move.accuracy}%</span>
        `;
        btn.addEventListener('click', () => executePlayerMove(moveId));
        moveOptions.appendChild(btn);
    });

    // Add back button
    const backBtn = document.createElement('button');
    backBtn.className = 'move-btn';
    backBtn.innerHTML = '← Back';
    backBtn.addEventListener('click', hideMoveOptions);
    moveOptions.appendChild(backBtn);

    mainOptions.classList.add('hidden');
    moveOptions.classList.remove('hidden');
}

function hideMoveOptions() {
    document.getElementById('main-battle-options').classList.remove('hidden');
    document.getElementById('move-options').classList.add('hidden');
}

function executePlayerMove(moveId) {
    hideMoveOptions();

    // Player move
    const playerResults = battleSystem.executePlayerMove(moveId);
    playerResults.forEach(r => addBattleMessage(r.message, r.type));

    updateBattleUI();

    // Check for battle end
    if (battleSystem.battleState !== 'active') {
        setTimeout(() => endBattle(), 1500);
        return;
    }

    // Opponent turn after delay
    setTimeout(() => {
        const oppResults = battleSystem.executeOpponentTurn();
        oppResults.forEach(r => addBattleMessage(r.message, r.type));

        updateBattleUI();

        if (battleSystem.battleState !== 'active') {
            setTimeout(() => endBattle(), 1500);
        }
    }, 1000);
}

function showMotionScreen() {
    if (!battleSystem.isWild) {
        addBattleMessage('Cannot file motions against represented parties!', 'ineffective');
        return;
    }

    showScreen('motion');

    const target = battleSystem.opponentLegalmon;
    document.getElementById('motion-target').innerHTML = `
        <div style="font-size: 40px">${target.sprite}</div>
        <strong>${target.name}</strong>
        <div>Standing: ${target.currentStanding}/${target.maxStanding}</div>
    `;
    document.getElementById('motion-result').innerHTML = '';

    // Setup motion buttons
    document.querySelectorAll('.motion-btn').forEach(btn => {
        btn.onclick = () => fileMotion(btn.dataset.motion);
    });
}

function fileMotion(motionType) {
    const result = battleSystem.fileMotion(motionType);
    const resultDiv = document.getElementById('motion-result');

    result.results.forEach(r => addBattleMessage(r.message, r.type));

    if (result.success) {
        resultDiv.innerHTML = `✅ SUCCESS! ${result.captured.name} joined your team!`;
        resultDiv.className = 'success';

        // Add to party (max 6)
        if (GameState.player.party.length < 6) {
            GameState.player.party.push(result.captured);
        } else {
            // Send to storage (simplified: just notify)
            showNotification(`${result.captured.name} was sent to storage (party full)`);
        }

        setTimeout(() => {
            showScreen('game');
            updateGameScreen();
        }, 2000);
    } else {
        resultDiv.innerHTML = `❌ Motion denied! ${battleSystem.opponentLegalmon.name} resists!`;
        resultDiv.className = 'fail';

        setTimeout(() => {
            showScreen('battle');
            // Opponent gets a turn
            const oppResults = battleSystem.executeOpponentTurn();
            oppResults.forEach(r => addBattleMessage(r.message, r.type));
            updateBattleUI();

            if (battleSystem.battleState !== 'active') {
                setTimeout(() => endBattle(), 1500);
            }
        }, 1500);
    }
}

function showSwitchOptions() {
    const availableMons = GameState.player.party.filter(mon =>
        mon.currentStanding > 0 && mon !== battleSystem.playerLegalmon
    );

    if (availableMons.length === 0) {
        addBattleMessage('No other Legalmon available!', 'ineffective');
        return;
    }

    const choices = availableMons.map(mon => ({
        text: `${mon.sprite} ${mon.name} (${mon.currentStanding}/${mon.maxStanding})`,
        action: () => {
            switchLegalmon(mon);
            hideDialogue();
        }
    }));
    choices.push({ text: 'Cancel', action: hideDialogue });

    showDialogue('🔄 Switch Legalmon', 'Choose a Legalmon to switch in:', choices);
}

function switchLegalmon(newMon) {
    const oldMon = battleSystem.playerLegalmon;

    // Update battle system
    battleSystem.playerLegalmon = newMon;

    // Update party order
    const oldIdx = GameState.player.party.indexOf(oldMon);
    const newIdx = GameState.player.party.indexOf(newMon);
    GameState.player.party[oldIdx] = newMon;
    GameState.player.party[newIdx] = oldMon;

    addBattleMessage(`${oldMon.name}, return!`, 'system');
    addBattleMessage(`Go, ${newMon.name}!`, 'system');

    updateBattleUI();

    // Opponent gets a free attack
    setTimeout(() => {
        const oppResults = battleSystem.executeOpponentTurn();
        oppResults.forEach(r => addBattleMessage(r.message, r.type));
        updateBattleUI();

        if (battleSystem.battleState !== 'active') {
            setTimeout(() => endBattle(), 1500);
        }
    }, 1000);
}

function attemptSettle() {
    const result = battleSystem.attemptSettle();

    if (result.success) {
        addBattleMessage(result.message, 'effective');
        setTimeout(() => {
            showScreen('game');
            updateGameScreen();
        }, 1000);
    } else {
        addBattleMessage(result.message, 'ineffective');
        // Opponent gets a turn
        setTimeout(() => {
            const oppResults = battleSystem.executeOpponentTurn();
            oppResults.forEach(r => addBattleMessage(r.message, r.type));
            updateBattleUI();

            if (battleSystem.battleState !== 'active') {
                setTimeout(() => endBattle(), 1500);
            }
        }, 1000);
    }
}

function endBattle() {
    // Sync battle state back to party immediately
    const partyMon = GameState.player.party.find(m =>
        m.speciesId === battleSystem.playerLegalmon.speciesId);
    if (partyMon) {
        partyMon.currentStanding = battleSystem.playerLegalmon.currentStanding;
    }

    // Check if this is a Case Leader battle
    if (battleSystem.isLeaderBattle && GameState.currentLeader) {
        handleLeaderBattleEnd();
        return;
    }

    // Regular wild battle
    const summary = battleSystem.getBattleSummary();

    if (summary.state === 'victory') {
        const exp = summary.experience;
        addBattleMessage(`Victory! Gained ${exp} experience!`, 'critical');

        // Apply experience to player's active Legalmon
        const activeMon = GameState.player.party.find(m =>
            m.speciesId === battleSystem.playerLegalmon.speciesId);
        if (activeMon) {
            activeMon.experience += exp;

            // Check for level up
            while (activeMon.experience >= activeMon.experienceToNext) {
                activeMon.experience -= activeMon.experienceToNext;
                levelUp(activeMon);
            }
        }

        // Money reward
        const moneyGained = battleSystem.opponentLegalmon.level * 10;
        GameState.player.money += moneyGained;
        addBattleMessage(`Earned $${moneyGained}!`, 'effective');
    } else if (summary.state === 'defeat') {
        addBattleMessage('Your Legalmon lost all standing...', 'ineffective');
        GameState.player.money = Math.floor(GameState.player.money * 0.9);
        addBattleMessage('Lost 10% of your money in court fees.', 'ineffective');
    }

    setTimeout(() => {
        showScreen('game');
        updateGameScreen();
    }, 2000);
}

function levelUp(legalmon) {
    legalmon.level++;
    legalmon.experienceToNext = legalmon.level * 100;

    // Recalculate stats
    const base = LEGALMON[legalmon.speciesId];
    legalmon.maxStanding = calculateStanding(base, legalmon.level);
    legalmon.stats.argument = calculateStat(base.baseStats.argument, legalmon.level);
    legalmon.stats.defense = calculateStat(base.baseStats.defense, legalmon.level);
    legalmon.stats.speed = calculateStat(base.baseStats.speed, legalmon.level);

    // Heal on level up
    legalmon.currentStanding = legalmon.maxStanding;

    addBattleMessage(`${legalmon.name} reached level ${legalmon.level}!`, 'critical');

    // Check for new moves
    const learnset = base.learnset;
    if (learnset[legalmon.level]) {
        const newMove = learnset[legalmon.level];
        if (legalmon.moves.length < 4) {
            legalmon.moves.push(newMove);
            addBattleMessage(`${legalmon.name} learned ${LEGAL_MOVES[newMove].name}!`, 'effective');
        } else {
            // Would need move replacement UI - simplified for now
            addBattleMessage(`${legalmon.name} can learn ${LEGAL_MOVES[newMove].name}!`, 'effective');
        }
    }

    // Check for evolution
    if (legalmon.evolution && legalmon.level >= legalmon.evolution.level) {
        evolveLegalmon(legalmon);
    }
}

function evolveLegalmon(legalmon) {
    const newSpecies = LEGALMON[legalmon.evolution.to];
    const oldName = legalmon.name;

    legalmon.speciesId = legalmon.evolution.to;
    legalmon.name = newSpecies.name;
    legalmon.sprite = newSpecies.sprite;
    legalmon.evolution = newSpecies.evolution;
    legalmon.description = newSpecies.description;
    legalmon.legalLesson = newSpecies.legalLesson;

    // Recalculate with new base stats
    legalmon.maxStanding = calculateStanding(newSpecies, legalmon.level);
    legalmon.stats.argument = calculateStat(newSpecies.baseStats.argument, legalmon.level);
    legalmon.stats.defense = calculateStat(newSpecies.baseStats.defense, legalmon.level);
    legalmon.stats.speed = calculateStat(newSpecies.baseStats.speed, legalmon.level);
    legalmon.currentStanding = legalmon.maxStanding;

    // Learn evolution moves
    newSpecies.moves.forEach(move => {
        if (!legalmon.moves.includes(move) && legalmon.moves.length < 4) {
            legalmon.moves.push(move);
        }
    });

    GameState.discovered.add(legalmon.speciesId);

    addBattleMessage(`🎉 ${oldName} evolved into ${newSpecies.name}!`, 'critical');
}

function addBattleMessage(message, type = 'normal') {
    const messagesDiv = document.getElementById('battle-messages');
    const msgEl = document.createElement('div');
    msgEl.className = `battle-message ${type}`;
    msgEl.textContent = message;
    messagesDiv.appendChild(msgEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// ═══════════════════════════════════════════════════════════════
// PARTY SCREEN
// ═══════════════════════════════════════════════════════════════

function updatePartyScreen() {
    const partyList = document.getElementById('party-list');
    partyList.innerHTML = '';

    GameState.player.party.forEach((mon, idx) => {
        const typeInfo = LEGAL_TYPES[mon.type];
        const standingPercent = (mon.currentStanding / mon.maxStanding) * 100;

        const partyEl = document.createElement('div');
        partyEl.className = `party-member ${idx === 0 ? 'active' : ''}`;
        partyEl.innerHTML = `
            <div class="party-sprite">${mon.sprite}</div>
            <div class="party-info">
                <div class="party-name">${mon.name}</div>
                <div class="party-level">Lv.${mon.level} ${typeInfo.icon} ${typeInfo.name}</div>
                <div class="party-standing-bar">
                    <div class="party-standing-fill" style="width: ${standingPercent}%"></div>
                </div>
            </div>
        `;
        partyEl.addEventListener('click', () => showLegalmonDetails(mon));
        partyList.appendChild(partyEl);
    });

    if (GameState.player.party.length === 0) {
        partyList.innerHTML = '<p>No Legalmon in your party!</p>';
    }
}

function showLegalmonDetails(mon) {
    const typeInfo = LEGAL_TYPES[mon.type];
    const movesHtml = mon.moves.map(moveId => {
        const move = LEGAL_MOVES[moveId];
        return `<li>${move.name} (${LEGAL_TYPES[move.type].icon} PWR:${move.power})</li>`;
    }).join('');

    showDialogue(
        `${mon.sprite} ${mon.name}`,
        `<strong>Type:</strong> ${typeInfo.icon} ${typeInfo.name}
<strong>Level:</strong> ${mon.level}
<strong>Standing:</strong> ${mon.currentStanding}/${mon.maxStanding}
<strong>Stats:</strong> ARG:${mon.stats.argument} DEF:${mon.stats.defense} SPD:${mon.stats.speed}

<strong>Moves:</strong>
<ul>${movesHtml}</ul>

<strong>Legal Lesson:</strong>
${mon.legalLesson}`,
        [{ text: 'Close', action: hideDialogue }]
    );
}

function initPartyScreen() {
    document.querySelector('#party-screen .back-btn').addEventListener('click', () => {
        showScreen('game');
    });
}

// ═══════════════════════════════════════════════════════════════
// CODEX SCREEN
// ═══════════════════════════════════════════════════════════════

function updateCodexScreen(tab) {
    const content = document.getElementById('codex-content');

    // Update tab states
    document.querySelectorAll('.codex-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

    switch (tab) {
        case 'discovered':
            content.innerHTML = '';
            GameState.discovered.forEach(id => {
                const mon = LEGALMON[id];
                if (!mon) return;
                const typeInfo = LEGAL_TYPES[mon.type];

                const entry = document.createElement('div');
                entry.className = 'codex-entry';
                entry.innerHTML = `
                    <div class="codex-sprite">${mon.sprite}</div>
                    <div class="codex-info">
                        <h4>#${mon.id} ${mon.name}</h4>
                        <p>${typeInfo.icon} ${typeInfo.name} • USC Title ${mon.uscTitle}</p>
                    </div>
                `;
                entry.addEventListener('click', () => showCodexDetails(mon));
                content.appendChild(entry);
            });
            if (GameState.discovered.size === 0) {
                content.innerHTML = '<p>No Legalmon discovered yet!</p>';
            }
            break;

        case 'types':
            content.innerHTML = '';
            Object.entries(LEGAL_TYPES).forEach(([id, type]) => {
                const entry = document.createElement('div');
                entry.className = 'codex-entry';
                entry.innerHTML = `
                    <div class="codex-sprite">${type.icon}</div>
                    <div class="codex-info">
                        <h4>${type.name}</h4>
                        <p>Strong: ${type.strongAgainst.join(', ')}</p>
                        <p>Weak: ${type.weakAgainst.join(', ')}</p>
                    </div>
                `;
                content.appendChild(entry);
            });
            break;

        case 'moves':
            content.innerHTML = '';
            Object.entries(LEGAL_MOVES).slice(0, 20).forEach(([id, move]) => {
                const typeInfo = LEGAL_TYPES[move.type];
                const entry = document.createElement('div');
                entry.className = 'codex-entry';
                entry.innerHTML = `
                    <div class="codex-sprite">${typeInfo.icon}</div>
                    <div class="codex-info">
                        <h4>${move.name}</h4>
                        <p>PWR:${move.power} ACC:${move.accuracy}% • ${move.legalCitation}</p>
                    </div>
                `;
                entry.addEventListener('click', () => showMoveDetails(move));
                content.appendChild(entry);
            });
            break;
    }
}

function showCodexDetails(mon) {
    const typeInfo = LEGAL_TYPES[mon.type];
    showDialogue(
        `${mon.sprite} ${mon.name}`,
        `<strong>Type:</strong> ${typeInfo.icon} ${typeInfo.name}
<strong>USC Title:</strong> ${mon.uscTitle}
<strong>Base Stats:</strong> STD:${mon.baseStats.standing} ARG:${mon.baseStats.argument} DEF:${mon.baseStats.defense} SPD:${mon.baseStats.speed}

${mon.description}

<strong>Legal Lesson:</strong>
${mon.legalLesson}`,
        [{ text: 'Close', action: hideDialogue }]
    );
}

function showMoveDetails(move) {
    const typeInfo = LEGAL_TYPES[move.type];
    showDialogue(
        `${typeInfo.icon} ${move.name}`,
        `<strong>Type:</strong> ${typeInfo.name}
<strong>Power:</strong> ${move.power}
<strong>Accuracy:</strong> ${move.accuracy}%
<strong>Citation:</strong> ${move.legalCitation}

${move.description}`,
        [{ text: 'Close', action: hideDialogue }]
    );
}

function initCodexScreen() {
    document.querySelectorAll('.codex-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            updateCodexScreen(tab.dataset.tab);
        });
    });

    document.querySelector('#codex-screen .back-btn').addEventListener('click', () => {
        showScreen(GameState.player.name ? 'game' : 'title');
    });
}

// ═══════════════════════════════════════════════════════════════
// DIALOGUE SYSTEM
// ═══════════════════════════════════════════════════════════════

function showDialogue(speaker, text, choices = []) {
    const box = document.getElementById('dialogue-box');
    const speakerEl = document.getElementById('dialogue-speaker');
    const textEl = document.getElementById('dialogue-text');
    const choicesEl = document.getElementById('dialogue-choices');

    speakerEl.textContent = speaker;
    textEl.innerHTML = text;

    choicesEl.innerHTML = '';
    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'dialogue-choice';
        btn.textContent = choice.text;
        btn.addEventListener('click', choice.action);
        choicesEl.appendChild(btn);
    });

    box.classList.remove('hidden');
    hideElement('exploration-area');
}

function hideDialogue() {
    document.getElementById('dialogue-box').classList.add('hidden');
    showElement('exploration-area');
}

// ═══════════════════════════════════════════════════════════════
// KONOMI ADVISOR
// ═══════════════════════════════════════════════════════════════

function initKonomiAdvisor() {
    document.getElementById('konomi-submit').addEventListener('click', async () => {
        const input = document.getElementById('konomi-input');
        const output = document.getElementById('konomi-output');
        const query = input.value.trim();

        if (!query) return;

        output.innerHTML = '🔄 Processing query through FemtoLLM...';

        try {
            const result = await konomiSystem.query(query);
            output.innerHTML = result.response.replace(/\n/g, '<br>');
        } catch (error) {
            output.innerHTML = '❌ Error processing query. Please try again.';
        }

        input.value = '';
    });

    document.getElementById('konomi-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('konomi-submit').click();
        }
    });

    document.getElementById('konomi-close').addEventListener('click', () => {
        document.getElementById('konomi-overlay').classList.add('hidden');
    });
}

// ═══════════════════════════════════════════════════════════════
// SAVE/LOAD SYSTEM
// ═══════════════════════════════════════════════════════════════

function saveGame() {
    const saveData = {
        player: GameState.player,
        discovered: Array.from(GameState.discovered),
        timestamp: Date.now()
    };
    localStorage.setItem(GameState.saveSlot, JSON.stringify(saveData));
}

function loadGame() {
    try {
        const saveData = localStorage.getItem(GameState.saveSlot);
        if (!saveData) return false;

        const data = JSON.parse(saveData);
        GameState.player = data.player;
        GameState.discovered = new Set(data.discovered);
        return true;
    } catch (e) {
        console.error('Failed to load save:', e);
        return false;
    }
}

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function showNotification(message) {
    // Simple notification (could be enhanced with a toast system)
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #d4af37;
        color: #1a1a2e;
        padding: 15px 30px;
        border-radius: 8px;
        font-family: 'VT323', monospace;
        font-size: 18px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 3000);
}

function showBriefcase() {
    showDialogue(
        '💼 Briefcase',
        `<strong>Items:</strong>
${GameState.player.briefcase.length > 0
            ? GameState.player.briefcase.map(item => `• ${item.name}`).join('\n')
            : 'Your briefcase is empty.'}

<strong>Money:</strong> $${GameState.player.money}

<strong>Badges:</strong>
${GameState.player.badges.length > 0
            ? GameState.player.badges.join(', ')
            : 'No badges yet.'}`,
        [{ text: 'Close', action: hideDialogue }]
    );
}

function challengeCaseLeader() {
    const location = GameState.player.currentLocation;

    // Map locations to case leaders
    const leaderMap = {
        'law-school': 0,      // Judge Minor - Traffic Court
        'courthouse': 1,       // Arbitrator Chen - Small Claims
        'corporate-tower': 3,  // CEO Sterling - Corporate Board
        'capitol-hill': 4      // Chief Justice Okonkwo - Appeals
    };

    const leaderIdx = leaderMap[location];
    if (leaderIdx === undefined) {
        showDialogue('⚔️ Challenge', 'No Case Leader here. Keep exploring!',
            [{ text: 'OK', action: hideDialogue }]);
        return;
    }

    const leader = CASE_LEADERS[leaderIdx];

    // Check if already defeated
    if (GameState.player.badges.includes(leader.badge)) {
        showDialogue(leader.name, `You've already won the ${leader.badge}! Keep progressing.`,
            [{ text: 'OK', action: hideDialogue }]);
        return;
    }

    // Check if player has healthy Legalmon
    const healthyMon = GameState.player.party.find(m => m.currentStanding > 0);
    if (!healthyMon) {
        showDialogue('⚠️ Warning', 'Your Legalmon need healing before challenging a Case Leader!',
            [{ text: 'OK', action: hideDialogue }]);
        return;
    }

    // Start case leader battle
    showDialogue(
        `⚖️ ${leader.title}`,
        `<strong>${leader.name}</strong>\n\n"${leader.dialogue.intro}"\n\nTeam: ${leader.team.length} Legalmon`,
        [
            { text: '⚔️ Accept Challenge!', action: () => startCaseLeaderBattle(leader) },
            { text: 'Not yet...', action: hideDialogue }
        ]
    );
}

function startCaseLeaderBattle(leader) {
    hideDialogue();

    // Store leader info for multi-battle
    GameState.currentLeader = leader;
    GameState.leaderTeamIndex = 0;

    // Get first opponent
    const firstOpp = leader.team[0];
    const oppMon = createLegalmonInstance(firstOpp.id, firstOpp.level);

    // Get player's first healthy Legalmon
    const playerMon = GameState.player.party.find(m => m.currentStanding > 0);

    // Start battle (not wild)
    battleSystem.startBattle(playerMon, oppMon, false);
    battleSystem.isLeaderBattle = true;

    showScreen('battle');
    updateBattleUI();

    document.getElementById('battle-messages').innerHTML = '';
    addBattleMessage(`${leader.name} sent out ${oppMon.name}!`, 'system');
    addBattleMessage(`Go, ${playerMon.name}!`, 'system');
}

function handleLeaderBattleEnd() {
    const leader = GameState.currentLeader;
    const summary = battleSystem.getBattleSummary();

    if (summary.state === 'victory') {
        // Check if more team members
        GameState.leaderTeamIndex++;

        if (GameState.leaderTeamIndex < leader.team.length) {
            // Send out next Legalmon
            const nextOpp = leader.team[GameState.leaderTeamIndex];
            const oppMon = createLegalmonInstance(nextOpp.id, nextOpp.level);

            // Find player's current active (or next healthy)
            let playerMon = battleSystem.playerLegalmon;
            if (playerMon.currentStanding <= 0) {
                playerMon = GameState.player.party.find(m => m.currentStanding > 0);
                if (!playerMon) {
                    // Player lost
                    leaderBattleLost(leader);
                    return;
                }
            }

            // Continue battle
            battleSystem.opponentLegalmon = oppMon;
            battleSystem.battleState = 'active';

            addBattleMessage(`${leader.name} sent out ${oppMon.name}!`, 'system');
            updateBattleUI();

            // Award exp for defeated opponent
            const exp = leader.team[GameState.leaderTeamIndex - 1].level * 15;
            awardExperience(exp);

        } else {
            // Defeated all - victory!
            leaderBattleWon(leader);
        }
    } else if (summary.state === 'defeat') {
        // Check if player has more Legalmon
        const nextMon = GameState.player.party.find(m =>
            m.currentStanding > 0 && m !== battleSystem.playerLegalmon
        );

        if (nextMon) {
            // Force switch
            showSwitchOptions();
        } else {
            leaderBattleLost(leader);
        }
    }
}

function awardExperience(exp) {
    const playerMon = battleSystem.playerLegalmon;
    const partyMon = GameState.player.party.find(m => m.speciesId === playerMon.speciesId);

    if (partyMon) {
        partyMon.experience += exp;
        addBattleMessage(`Gained ${exp} experience!`, 'effective');

        // Check level up
        while (partyMon.experience >= partyMon.experienceToNext) {
            partyMon.experience -= partyMon.experienceToNext;
            levelUp(partyMon);

            // Sync back to battle
            battleSystem.playerLegalmon.level = partyMon.level;
            battleSystem.playerLegalmon.maxStanding = partyMon.maxStanding;
            battleSystem.playerLegalmon.stats = { ...partyMon.stats };
        }
    }
}

function leaderBattleWon(leader) {
    addBattleMessage(`You defeated ${leader.name}!`, 'critical');

    // Award badge
    GameState.player.badges.push(leader.badge);

    // Award money
    const prize = leader.team.reduce((sum, m) => sum + m.level * 20, 0);
    GameState.player.money += prize;

    setTimeout(() => {
        showDialogue(
            `🏆 VICTORY!`,
            `${leader.name}: "${leader.dialogue.win}"\n\n` +
            `You received the <strong>${leader.badge}</strong>!\n` +
            `Prize money: $${prize}`,
            [{
                text: 'Amazing!',
                action: () => {
                    hideDialogue();
                    GameState.currentLeader = null;
                    showScreen('game');
                    updateGameScreen();
                }
            }]
        );
    }, 1500);
}

function leaderBattleLost(leader) {
    addBattleMessage(`You lost to ${leader.name}...`, 'ineffective');

    // Lose some money
    const loss = Math.floor(GameState.player.money * 0.1);
    GameState.player.money -= loss;

    setTimeout(() => {
        showDialogue(
            '❌ DEFEAT',
            `${leader.name}: "${leader.dialogue.lose}"\n\n` +
            `Lost $${loss} in court fees.\n` +
            `Train harder and try again!`,
            [{
                text: 'I\'ll be back!',
                action: () => {
                    hideDialogue();
                    GameState.currentLeader = null;
                    showScreen('game');
                    updateGameScreen();
                }
            }]
        );
    }, 1500);
}

// ═══════════════════════════════════════════════════════════════
// ABOUT SCREEN
// ═══════════════════════════════════════════════════════════════

function initAboutScreen() {
    document.querySelector('#about-screen .back-btn').addEventListener('click', () => {
        showScreen('title');
    });
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all screens
    initTitleScreen();
    initCharacterScreen();
    initGameScreen();
    initBattleScreen();
    initPartyScreen();
    initCodexScreen();
    initAboutScreen();
    initKonomiAdvisor();

    // Initialize Konomi system
    konomiSystem.initialize().then(() => {
        console.log('🎮 LEGALMON initialized!');
    });
});
