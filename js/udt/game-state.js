/**
 * UDT: GameState
 * ISA-95 Level 3 - MES/MOM Layer
 * Global game state singleton
 */
const GameState = {
    player: {
        name: '',
        specialty: '',
        party: [],
        briefcase: [],
        badges: [],
        money: 500,
        currentLocation: 'law-school'
    },
    discovered: new Set(),
    currentScreen: 'title',
    battleState: null,
    currentLeader: null,
    leaderTeamIndex: 0,
    saveSlot: 'legalmon_save_1'
};
