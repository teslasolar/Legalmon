/**
 * Replay Helpers - ISA-88 UDT
 * Utility functions for replay
 */

function addReplayMessage(text, type = 'normal') {
    const container = document.getElementById('replay-messages');
    const msg = document.createElement('div');
    msg.className = `replay-msg ${type}`;
    msg.textContent = text;
    container.appendChild(msg);

    // Auto-scroll
    const log = document.getElementById('replay-log');
    requestAnimationFrame(() => {
        log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
    });
}

function highlightActor(actorId) {
    const petSide = document.querySelector('.replay-side.petitioner');
    const respSide = document.querySelector('.replay-side.respondent');
    const arbiter = document.getElementById('replay-arbiter');

    petSide.classList.remove('active');
    respSide.classList.remove('active');
    arbiter.classList.remove('active');

    if (actorId.includes('petitioner')) {
        petSide.classList.add('active');
    } else if (actorId.includes('respondent')) {
        respSide.classList.add('active');
    } else {
        arbiter.classList.add('active');
    }
}

