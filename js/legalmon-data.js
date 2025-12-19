/**
 * LEGALMON DATA - All creatures based on U.S. Code Titles
 * Each evolution lineage corresponds to a USC Title/Chapter
 *
 * USC Structure → Legalmon Lineage Mapping:
 * - Title 1: General Provisions → Foundational types
 * - Title 4: Flag and Seal → National/Symbolic
 * - Title 11: Bankruptcy → Corporate/Financial
 * - Title 17: Copyright → Property/IP
 * - Title 18: Crimes → Criminal
 * - Title 26: Tax Code → Tax
 * - Title 42: Civil Rights → Constitutional/Civil
 */

// ═══════════════════════════════════════════════════════════════
// LEGAL TYPES & EFFECTIVENESS CHART
// ═══════════════════════════════════════════════════════════════

const LEGAL_TYPES = {
    CONSTITUTIONAL: {
        name: 'Constitutional',
        color: '#FFD700',
        icon: '🏛️',
        description: 'Rights, liberties, and constitutional principles',
        uscTitles: [42], // Civil Rights Act, etc.
        strongAgainst: ['CRIMINAL', 'ADMINISTRATIVE'],
        weakAgainst: ['CORPORATE', 'TAX'],
        immune: []
    },
    CRIMINAL: {
        name: 'Criminal',
        color: '#8B0000',
        icon: '⚔️',
        description: 'Criminal law, prosecution, and defense',
        uscTitles: [18], // Crimes and Criminal Procedure
        strongAgainst: ['CIVIL', 'CONTRACT'],
        weakAgainst: ['CONSTITUTIONAL', 'PROPERTY'],
        immune: []
    },
    CIVIL: {
        name: 'Civil',
        color: '#4169E1',
        icon: '📋',
        description: 'Torts, disputes, and civil procedure',
        uscTitles: [28], // Judiciary and Judicial Procedure
        strongAgainst: ['CORPORATE', 'LABOR'],
        weakAgainst: ['CRIMINAL', 'ADMINISTRATIVE'],
        immune: []
    },
    CORPORATE: {
        name: 'Corporate',
        color: '#2F4F4F',
        icon: '🏢',
        description: 'Business law, corporations, and commerce',
        uscTitles: [15], // Commerce and Trade
        strongAgainst: ['CONTRACT', 'TAX'],
        weakAgainst: ['CIVIL', 'ENVIRONMENTAL'],
        immune: []
    },
    PROPERTY: {
        name: 'Property',
        color: '#228B22',
        icon: '🏠',
        description: 'Real property, intellectual property, and ownership',
        uscTitles: [17, 35], // Copyright, Patents
        strongAgainst: ['CRIMINAL', 'CONTRACT'],
        weakAgainst: ['ADMINISTRATIVE', 'ENVIRONMENTAL'],
        immune: []
    },
    CONTRACT: {
        name: 'Contract',
        color: '#FF8C00',
        icon: '📝',
        description: 'Agreements, obligations, and commercial law',
        uscTitles: [41], // Public Contracts
        strongAgainst: ['LABOR', 'ADMINISTRATIVE'],
        weakAgainst: ['PROPERTY', 'CORPORATE'],
        immune: []
    },
    ADMINISTRATIVE: {
        name: 'Administrative',
        color: '#9370DB',
        icon: '📊',
        description: 'Regulatory agencies and administrative procedure',
        uscTitles: [5], // Government Organization
        strongAgainst: ['PROPERTY', 'ENVIRONMENTAL'],
        weakAgainst: ['CONSTITUTIONAL', 'CONTRACT'],
        immune: []
    },
    TAX: {
        name: 'Tax',
        color: '#006400',
        icon: '💰',
        description: 'Internal Revenue and taxation',
        uscTitles: [26], // Internal Revenue Code
        strongAgainst: ['CONSTITUTIONAL', 'CIVIL'],
        weakAgainst: ['CORPORATE', 'LABOR'],
        immune: []
    },
    ENVIRONMENTAL: {
        name: 'Environmental',
        color: '#20B2AA',
        icon: '🌿',
        description: 'Environmental protection and natural resources',
        uscTitles: [42], // Clean Air/Water Acts
        strongAgainst: ['CORPORATE', 'PROPERTY'],
        weakAgainst: ['ADMINISTRATIVE', 'TAX'],
        immune: []
    },
    LABOR: {
        name: 'Labor',
        color: '#CD853F',
        icon: '👷',
        description: 'Employment, unions, and worker rights',
        uscTitles: [29], // Labor
        strongAgainst: ['TAX', 'CORPORATE'],
        weakAgainst: ['CIVIL', 'CONTRACT'],
        immune: []
    }
};

// Type effectiveness multipliers
function getTypeEffectiveness(attackType, defenseType) {
    const attacker = LEGAL_TYPES[attackType];
    if (!attacker) return 1.0;

    if (attacker.strongAgainst.includes(defenseType)) return 2.0;
    if (attacker.weakAgainst.includes(defenseType)) return 0.5;
    if (attacker.immune.includes(defenseType)) return 0;
    return 1.0;
}

// ═══════════════════════════════════════════════════════════════
// LEGAL MOVES (Attacks based on legal actions)
// ═══════════════════════════════════════════════════════════════

const LEGAL_MOVES = {
    // CONSTITUTIONAL MOVES
    'due-process': {
        name: 'Due Process',
        type: 'CONSTITUTIONAL',
        power: 60,
        accuracy: 100,
        description: '5th & 14th Amendment protection. Ensures fair procedure.',
        legalCitation: '14th Amendment',
        effect: null
    },
    'equal-protection': {
        name: 'Equal Protection',
        type: 'CONSTITUTIONAL',
        power: 70,
        accuracy: 95,
        description: 'Invoke equal protection clause for powerful defense.',
        legalCitation: '14th Amendment § 1',
        effect: { type: 'defense_up', chance: 30 }
    },
    'free-speech': {
        name: 'Free Speech',
        type: 'CONSTITUTIONAL',
        power: 55,
        accuracy: 100,
        description: 'First Amendment expression. Cannot be silenced.',
        legalCitation: '1st Amendment',
        effect: { type: 'priority', value: 1 }
    },
    'habeas-corpus': {
        name: 'Habeas Corpus',
        type: 'CONSTITUTIONAL',
        power: 80,
        accuracy: 85,
        description: 'The Great Writ. Demand the body be produced.',
        legalCitation: 'Art. I § 9',
        effect: { type: 'remove_status', target: 'self' }
    },
    'miranda-warning': {
        name: 'Miranda Warning',
        type: 'CONSTITUTIONAL',
        power: 45,
        accuracy: 100,
        description: 'You have the right to remain silent...',
        legalCitation: 'Miranda v. Arizona (1966)',
        effect: { type: 'silence', chance: 50 }
    },
    'search-seizure': {
        name: 'Unreasonable Search',
        type: 'CONSTITUTIONAL',
        power: 65,
        accuracy: 90,
        description: 'Invoke 4th Amendment. Evidence suppressed!',
        legalCitation: '4th Amendment',
        effect: { type: 'accuracy_down', chance: 40 }
    },

    // CRIMINAL MOVES
    'felony-charge': {
        name: 'Felony Charge',
        type: 'CRIMINAL',
        power: 90,
        accuracy: 75,
        description: 'Serious criminal accusation. High risk, high reward.',
        legalCitation: '18 USC § 3559',
        effect: null
    },
    'misdemeanor': {
        name: 'Misdemeanor',
        type: 'CRIMINAL',
        power: 40,
        accuracy: 100,
        description: 'Lesser criminal offense. Quick and reliable.',
        legalCitation: '18 USC § 3559(a)',
        effect: null
    },
    'probable-cause': {
        name: 'Probable Cause',
        type: 'CRIMINAL',
        power: 50,
        accuracy: 95,
        description: 'Establish reasonable grounds for action.',
        legalCitation: '4th Amendment',
        effect: { type: 'accuracy_up', target: 'self', chance: 100 }
    },
    'indictment': {
        name: 'Grand Jury Indictment',
        type: 'CRIMINAL',
        power: 75,
        accuracy: 80,
        description: 'Formal accusation by grand jury.',
        legalCitation: '5th Amendment',
        effect: { type: 'cannot_flee', turns: 3 }
    },
    'plea-bargain': {
        name: 'Plea Bargain',
        type: 'CRIMINAL',
        power: 30,
        accuracy: 100,
        description: 'Negotiate lesser charges. Heals user slightly.',
        legalCitation: 'Fed. R. Crim. P. 11',
        effect: { type: 'heal', value: 20 }
    },

    // CIVIL MOVES
    'tort-claim': {
        name: 'Tort Claim',
        type: 'CIVIL',
        power: 55,
        accuracy: 95,
        description: 'Civil wrong causing harm. Seek damages!',
        legalCitation: 'Restatement of Torts',
        effect: null
    },
    'negligence': {
        name: 'Negligence',
        type: 'CIVIL',
        power: 65,
        accuracy: 90,
        description: 'Breach of duty of care. Proximate cause!',
        legalCitation: 'Palsgraf v. Long Island Railroad',
        effect: { type: 'defense_down', chance: 25 }
    },
    'class-action': {
        name: 'Class Action',
        type: 'CIVIL',
        power: 100,
        accuracy: 60,
        description: 'Powerful group lawsuit. Hard to certify.',
        legalCitation: 'Fed. R. Civ. P. 23',
        effect: null
    },
    'injunction': {
        name: 'Injunction',
        type: 'CIVIL',
        power: 0,
        accuracy: 80,
        description: 'Court order to stop action. Prevents next move.',
        legalCitation: 'Fed. R. Civ. P. 65',
        effect: { type: 'skip_turn', target: 'opponent' }
    },
    'summary-judgment': {
        name: 'Summary Judgment',
        type: 'CIVIL',
        power: 85,
        accuracy: 70,
        description: 'No genuine dispute of material fact!',
        legalCitation: 'Fed. R. Civ. P. 56',
        effect: null
    },

    // CORPORATE MOVES
    'hostile-takeover': {
        name: 'Hostile Takeover',
        type: 'CORPORATE',
        power: 85,
        accuracy: 75,
        description: 'Acquire control against target wishes.',
        legalCitation: 'Williams Act',
        effect: null
    },
    'shareholder-suit': {
        name: 'Shareholder Suit',
        type: 'CORPORATE',
        power: 60,
        accuracy: 90,
        description: 'Derivative action on behalf of corporation.',
        legalCitation: 'Del. Code § 327',
        effect: { type: 'attack_down', chance: 30 }
    },
    'corporate-veil': {
        name: 'Pierce Corporate Veil',
        type: 'CORPORATE',
        power: 70,
        accuracy: 80,
        description: 'Hold individuals liable for corporate acts.',
        legalCitation: 'Alter ego doctrine',
        effect: { type: 'ignore_defense' }
    },
    'merger': {
        name: 'Merger',
        type: 'CORPORATE',
        power: 50,
        accuracy: 100,
        description: 'Combine forces. Boosts stats.',
        legalCitation: '15 USC § 18',
        effect: { type: 'attack_up', target: 'self', chance: 100 }
    },

    // PROPERTY MOVES
    'copyright-strike': {
        name: 'Copyright Strike',
        type: 'PROPERTY',
        power: 65,
        accuracy: 90,
        description: 'DMCA takedown! Protect creative works.',
        legalCitation: '17 USC § 512',
        effect: null
    },
    'patent-troll': {
        name: 'Patent Assertion',
        type: 'PROPERTY',
        power: 75,
        accuracy: 85,
        description: 'Assert patent rights aggressively.',
        legalCitation: '35 USC § 271',
        effect: { type: 'drain', percent: 10 }
    },
    'eminent-domain': {
        name: 'Eminent Domain',
        type: 'PROPERTY',
        power: 90,
        accuracy: 70,
        description: 'Government takes property for public use.',
        legalCitation: '5th Amendment',
        effect: null
    },
    'trademark': {
        name: 'Trademark Claim',
        type: 'PROPERTY',
        power: 55,
        accuracy: 95,
        description: 'Protect brand identity.',
        legalCitation: '15 USC § 1051',
        effect: { type: 'confuse', chance: 20 }
    },

    // CONTRACT MOVES
    'breach': {
        name: 'Breach of Contract',
        type: 'CONTRACT',
        power: 70,
        accuracy: 90,
        description: 'Material breach! Seek expectation damages.',
        legalCitation: 'Restatement (Second) of Contracts',
        effect: null
    },
    'specific-performance': {
        name: 'Specific Performance',
        type: 'CONTRACT',
        power: 80,
        accuracy: 75,
        description: 'Compel exact performance of contract.',
        legalCitation: 'UCC § 2-716',
        effect: { type: 'cannot_switch', turns: 2 }
    },
    'consideration': {
        name: 'Lack of Consideration',
        type: 'CONTRACT',
        power: 45,
        accuracy: 100,
        description: 'Contract void without bargained exchange.',
        legalCitation: 'Restatement § 71',
        effect: { type: 'nullify_buff' }
    },
    'liquidated-damages': {
        name: 'Liquidated Damages',
        type: 'CONTRACT',
        power: 60,
        accuracy: 95,
        description: 'Pre-agreed damage amount.',
        legalCitation: 'Restatement § 356',
        effect: null
    },

    // ADMINISTRATIVE MOVES
    'regulatory-action': {
        name: 'Regulatory Action',
        type: 'ADMINISTRATIVE',
        power: 60,
        accuracy: 90,
        description: 'Agency enforcement action.',
        legalCitation: '5 USC § 551',
        effect: { type: 'attack_down', chance: 40 }
    },
    'rulemaking': {
        name: 'Notice & Comment',
        type: 'ADMINISTRATIVE',
        power: 50,
        accuracy: 100,
        description: 'Propose new rule. Builds power over time.',
        legalCitation: '5 USC § 553',
        effect: { type: 'charge', turns: 2 }
    },
    'chevron-deference': {
        name: 'Chevron Deference',
        type: 'ADMINISTRATIVE',
        power: 75,
        accuracy: 80,
        description: 'Court defers to agency interpretation.',
        legalCitation: 'Chevron v. NRDC (1984)',
        effect: { type: 'accuracy_up', target: 'self' }
    },
    'foia-request': {
        name: 'FOIA Request',
        type: 'ADMINISTRATIVE',
        power: 40,
        accuracy: 100,
        description: 'Demand government transparency.',
        legalCitation: '5 USC § 552',
        effect: { type: 'reveal_moves' }
    },

    // TAX MOVES
    'audit': {
        name: 'IRS Audit',
        type: 'TAX',
        power: 70,
        accuracy: 85,
        description: 'Examine returns. Find discrepancies!',
        legalCitation: '26 USC § 7602',
        effect: { type: 'reveal_stats' }
    },
    'tax-lien': {
        name: 'Tax Lien',
        type: 'TAX',
        power: 65,
        accuracy: 90,
        description: 'Secure government claim to property.',
        legalCitation: '26 USC § 6321',
        effect: { type: 'cannot_switch', turns: 3 }
    },
    'deduction': {
        name: 'Tax Deduction',
        type: 'TAX',
        power: 0,
        accuracy: 100,
        description: 'Reduce taxable income. Heal yourself.',
        legalCitation: '26 USC § 162',
        effect: { type: 'heal', value: 30 }
    },
    'offshore-shelter': {
        name: 'Offshore Shelter',
        type: 'TAX',
        power: 55,
        accuracy: 95,
        description: 'Questionable tax strategy...',
        legalCitation: '26 USC § 7201',
        effect: { type: 'evasion_up', chance: 50 }
    },

    // ENVIRONMENTAL MOVES
    'clean-air-act': {
        name: 'Clean Air Act',
        type: 'ENVIRONMENTAL',
        power: 70,
        accuracy: 90,
        description: 'Regulate air pollutants.',
        legalCitation: '42 USC § 7401',
        effect: { type: 'poison', turns: 3 }
    },
    'superfund': {
        name: 'CERCLA Cleanup',
        type: 'ENVIRONMENTAL',
        power: 85,
        accuracy: 75,
        description: 'Comprehensive environmental response.',
        legalCitation: '42 USC § 9601',
        effect: null
    },
    'endangered-species': {
        name: 'Endangered Species',
        type: 'ENVIRONMENTAL',
        power: 60,
        accuracy: 95,
        description: 'Protect threatened species habitat.',
        legalCitation: '16 USC § 1531',
        effect: { type: 'protect', turns: 1 }
    },
    'impact-statement': {
        name: 'Environmental Impact',
        type: 'ENVIRONMENTAL',
        power: 45,
        accuracy: 100,
        description: 'NEPA review delays opponent.',
        legalCitation: '42 USC § 4321',
        effect: { type: 'speed_down', chance: 60 }
    },

    // LABOR MOVES
    'strike': {
        name: 'Worker Strike',
        type: 'LABOR',
        power: 75,
        accuracy: 85,
        description: 'Collective work stoppage.',
        legalCitation: '29 USC § 163',
        effect: null
    },
    'collective-bargaining': {
        name: 'Collective Bargaining',
        type: 'LABOR',
        power: 55,
        accuracy: 100,
        description: 'Negotiate as a group. Boost defense.',
        legalCitation: '29 USC § 158',
        effect: { type: 'defense_up', target: 'self', chance: 100 }
    },
    'osha-violation': {
        name: 'OSHA Violation',
        type: 'LABOR',
        power: 65,
        accuracy: 90,
        description: 'Workplace safety violation!',
        legalCitation: '29 USC § 654',
        effect: { type: 'recoil', percent: 10 }
    },
    'wage-claim': {
        name: 'FLSA Claim',
        type: 'LABOR',
        power: 60,
        accuracy: 95,
        description: 'Fair Labor Standards Act violation.',
        legalCitation: '29 USC § 201',
        effect: { type: 'drain', percent: 15 }
    }
};

// ═══════════════════════════════════════════════════════════════
// LEGALMON DEFINITIONS - Organized by USC Title Lineages
// ═══════════════════════════════════════════════════════════════

const LEGALMON = {
    // ─────────────────────────────────────────────────────────────
    // CONSTITUTIONAL LINE (42 USC - Civil Rights)
    // ─────────────────────────────────────────────────────────────
    'rightling': {
        id: 1,
        name: 'Rightling',
        type: 'CONSTITUTIONAL',
        sprite: '⚖️',
        baseStats: { standing: 45, argument: 40, defense: 35, speed: 50 },
        evolution: { to: 'amendmander', level: 16 },
        moves: ['free-speech', 'due-process'],
        learnset: { 8: 'miranda-warning', 12: 'equal-protection' },
        uscTitle: 42,
        uscChapter: 21,
        description: 'A small creature embodying fundamental rights. It squeaks "I plead the fifth!" when startled.',
        legalLesson: 'The Bill of Rights protects individual liberties from government infringement.'
    },
    'amendmander': {
        id: 2,
        name: 'Amendmander',
        type: 'CONSTITUTIONAL',
        sprite: '🗽',
        baseStats: { standing: 70, argument: 65, defense: 55, speed: 60 },
        evolution: { to: 'constitudragon', level: 36 },
        moves: ['free-speech', 'due-process', 'equal-protection', 'miranda-warning'],
        learnset: { 20: 'search-seizure', 28: 'habeas-corpus' },
        uscTitle: 42,
        uscChapter: 21,
        description: 'Evolved through constitutional interpretation. Each of its scales represents an amendment.',
        legalLesson: 'Amendments can be added to the Constitution through Article V procedures.'
    },
    'constitudragon': {
        id: 3,
        name: 'Constitudragon',
        type: 'CONSTITUTIONAL',
        sprite: '🦅',
        baseStats: { standing: 95, argument: 90, defense: 85, speed: 80 },
        evolution: null,
        moves: ['free-speech', 'due-process', 'equal-protection', 'habeas-corpus'],
        learnset: {},
        uscTitle: 42,
        uscChapter: 21,
        description: 'The ultimate defender of constitutional rights. Its roar can be heard in all three branches.',
        legalLesson: 'Judicial review (Marbury v. Madison) allows courts to strike down unconstitutional laws.'
    },

    // ─────────────────────────────────────────────────────────────
    // CRIMINAL LINE (18 USC - Crimes)
    // ─────────────────────────────────────────────────────────────
    'felonite': {
        id: 4,
        name: 'Felonite',
        type: 'CRIMINAL',
        sprite: '🔴',
        baseStats: { standing: 50, argument: 55, defense: 30, speed: 45 },
        evolution: { to: 'prosecutaur', level: 18 },
        moves: ['misdemeanor', 'probable-cause'],
        learnset: { 10: 'plea-bargain', 14: 'felony-charge' },
        uscTitle: 18,
        uscChapter: 1,
        description: 'A fierce creature that loves to charge into battle. Sometimes its accusations miss the mark.',
        legalLesson: 'Crimes are categorized as felonies (serious) or misdemeanors (less serious).'
    },
    'prosecutaur': {
        id: 5,
        name: 'Prosecutaur',
        type: 'CRIMINAL',
        sprite: '⚡',
        baseStats: { standing: 75, argument: 85, defense: 50, speed: 65 },
        evolution: { to: 'judgementor', level: 38 },
        moves: ['misdemeanor', 'probable-cause', 'felony-charge', 'indictment'],
        learnset: { 24: 'plea-bargain', 32: 'indictment' },
        uscTitle: 18,
        uscChapter: 1,
        description: 'Charges forward with evidence. Its horn is shaped like a gavel.',
        legalLesson: 'Prosecutors have discretion in charging decisions and plea negotiations.'
    },
    'judgementor': {
        id: 6,
        name: 'Judgementor',
        type: 'CRIMINAL',
        sprite: '👨‍⚖️',
        baseStats: { standing: 90, argument: 100, defense: 70, speed: 75 },
        evolution: null,
        moves: ['felony-charge', 'indictment', 'probable-cause', 'habeas-corpus'],
        learnset: {},
        uscTitle: 18,
        uscChapter: 1,
        description: 'The final arbiter of criminal matters. Its gaze alone can determine guilt or innocence.',
        legalLesson: 'The Sixth Amendment guarantees the right to a speedy and public trial by jury.'
    },

    // ─────────────────────────────────────────────────────────────
    // CIVIL LINE (28 USC - Judiciary)
    // ─────────────────────────────────────────────────────────────
    'tortoise': {
        id: 7,
        name: 'Tort-oise',
        type: 'CIVIL',
        sprite: '🐢',
        baseStats: { standing: 55, argument: 35, defense: 60, speed: 25 },
        evolution: { to: 'litigator', level: 20 },
        moves: ['tort-claim', 'negligence'],
        learnset: { 12: 'injunction', 18: 'summary-judgment' },
        uscTitle: 28,
        uscChapter: 85,
        description: 'Slow but steady in its pursuit of compensation. Its shell is covered in case citations.',
        legalLesson: 'A tort is a civil wrong that causes harm, allowing the victim to sue for damages.'
    },
    'litigator': {
        id: 8,
        name: 'Litigator',
        type: 'CIVIL',
        sprite: '📜',
        baseStats: { standing: 80, argument: 60, defense: 85, speed: 40 },
        evolution: { to: 'supremacourt', level: 40 },
        moves: ['tort-claim', 'negligence', 'injunction', 'summary-judgment'],
        learnset: { 28: 'class-action' },
        uscTitle: 28,
        uscChapter: 85,
        description: 'Files motions with lightning speed despite its lumbering appearance.',
        legalLesson: 'Federal courts have jurisdiction over cases involving federal questions or diversity.'
    },
    'supremacourt': {
        id: 9,
        name: 'SupremaCourt',
        type: 'CIVIL',
        sprite: '🏛️',
        baseStats: { standing: 100, argument: 80, defense: 110, speed: 50 },
        evolution: null,
        moves: ['class-action', 'injunction', 'summary-judgment', 'habeas-corpus'],
        learnset: {},
        uscTitle: 28,
        uscChapter: 85,
        description: 'The highest authority. When it speaks, all other courts must listen.',
        legalLesson: 'The Supreme Court has original jurisdiction in cases involving states and ambassadors.'
    },

    // ─────────────────────────────────────────────────────────────
    // CORPORATE LINE (15 USC - Commerce)
    // ─────────────────────────────────────────────────────────────
    'corplet': {
        id: 10,
        name: 'Corplet',
        type: 'CORPORATE',
        sprite: '📊',
        baseStats: { standing: 50, argument: 45, defense: 50, speed: 35 },
        evolution: { to: 'mergiant', level: 22 },
        moves: ['merger', 'shareholder-suit'],
        learnset: { 14: 'corporate-veil', 18: 'hostile-takeover' },
        uscTitle: 15,
        uscChapter: 1,
        description: 'A small entity seeking to grow. Dreams of becoming a Fortune 500.',
        legalLesson: 'Corporations are legal persons with rights and liabilities separate from their owners.'
    },
    'mergiant': {
        id: 11,
        name: 'Mergiant',
        type: 'CORPORATE',
        sprite: '🏢',
        baseStats: { standing: 85, argument: 70, defense: 80, speed: 45 },
        evolution: { to: 'conglomerath', level: 42 },
        moves: ['merger', 'shareholder-suit', 'corporate-veil', 'hostile-takeover'],
        learnset: {},
        uscTitle: 15,
        uscChapter: 1,
        description: 'Formed from multiple smaller entities. Its size gives it market power.',
        legalLesson: 'Antitrust laws (Sherman Act, Clayton Act) prevent anti-competitive mergers.'
    },
    'conglomerath': {
        id: 12,
        name: 'Conglomerath',
        type: 'CORPORATE',
        sprite: '🌆',
        baseStats: { standing: 110, argument: 85, defense: 95, speed: 55 },
        evolution: null,
        moves: ['hostile-takeover', 'corporate-veil', 'merger', 'class-action'],
        learnset: {},
        uscTitle: 15,
        uscChapter: 1,
        description: 'A massive entity controlling entire industries. Too big to fail?',
        legalLesson: 'The FTC and DOJ enforce antitrust laws to maintain market competition.'
    },

    // ─────────────────────────────────────────────────────────────
    // PROPERTY/IP LINE (17 USC - Copyright)
    // ─────────────────────────────────────────────────────────────
    'copywight': {
        id: 13,
        name: 'Copywight',
        type: 'PROPERTY',
        sprite: '©️',
        baseStats: { standing: 45, argument: 50, defense: 40, speed: 55 },
        evolution: { to: 'patentoise', level: 24 },
        moves: ['copyright-strike', 'trademark'],
        learnset: { 16: 'patent-troll', 20: 'eminent-domain' },
        uscTitle: 17,
        uscChapter: 1,
        description: 'Guards creative works fiercely. Will DMCA anything that looks too similar.',
        legalLesson: 'Copyright protects original works of authorship fixed in tangible form.'
    },
    'patentoise': {
        id: 14,
        name: 'Patentoise',
        type: 'PROPERTY',
        sprite: '💡',
        baseStats: { standing: 70, argument: 75, defense: 65, speed: 60 },
        evolution: { to: 'intellectus', level: 44 },
        moves: ['copyright-strike', 'trademark', 'patent-troll', 'eminent-domain'],
        learnset: {},
        uscTitle: 17,
        uscChapter: 1,
        description: 'Its ideas are protected for 20 years. Evolves through innovation.',
        legalLesson: 'Patents grant exclusive rights to inventions for a limited time in exchange for disclosure.'
    },
    'intellectus': {
        id: 15,
        name: 'Intellectus',
        type: 'PROPERTY',
        sprite: '🧠',
        baseStats: { standing: 85, argument: 95, defense: 80, speed: 75 },
        evolution: null,
        moves: ['patent-troll', 'copyright-strike', 'eminent-domain', 'trademark'],
        learnset: {},
        uscTitle: 17,
        uscChapter: 1,
        description: 'Master of all intellectual property. Its thoughts themselves are valuable.',
        legalLesson: 'IP law balances rewarding creators with promoting innovation and public access.'
    },

    // ─────────────────────────────────────────────────────────────
    // CONTRACT LINE (41 USC - Public Contracts)
    // ─────────────────────────────────────────────────────────────
    'contraktor': {
        id: 16,
        name: 'Contraktor',
        type: 'CONTRACT',
        sprite: '📝',
        baseStats: { standing: 50, argument: 45, defense: 45, speed: 45 },
        evolution: { to: 'agreemoth', level: 26 },
        moves: ['breach', 'consideration'],
        learnset: { 18: 'liquidated-damages', 22: 'specific-performance' },
        uscTitle: 41,
        uscChapter: 1,
        description: 'Always reads the fine print. Gets upset when terms are breached.',
        legalLesson: 'A valid contract requires offer, acceptance, consideration, and capacity.'
    },
    'agreemoth': {
        id: 17,
        name: 'Agreemoth',
        type: 'CONTRACT',
        sprite: '🤝',
        baseStats: { standing: 75, argument: 70, defense: 70, speed: 60 },
        evolution: { to: 'bindosaurus', level: 46 },
        moves: ['breach', 'consideration', 'liquidated-damages', 'specific-performance'],
        learnset: {},
        uscTitle: 41,
        uscChapter: 1,
        description: 'Binds parties together with its wings. Mutual assent is its power.',
        legalLesson: 'Contracts can be void, voidable, or unenforceable depending on circumstances.'
    },
    'bindosaurus': {
        id: 18,
        name: 'Bindosaurus',
        type: 'CONTRACT',
        sprite: '🦕',
        baseStats: { standing: 95, argument: 90, defense: 85, speed: 70 },
        evolution: null,
        moves: ['specific-performance', 'breach', 'liquidated-damages', 'consideration'],
        learnset: {},
        uscTitle: 41,
        uscChapter: 1,
        description: 'Ancient and binding. Its promises are absolute and enforceable.',
        legalLesson: 'Specific performance is an equitable remedy when money damages are inadequate.'
    },

    // ─────────────────────────────────────────────────────────────
    // ADMINISTRATIVE LINE (5 USC - Government)
    // ─────────────────────────────────────────────────────────────
    'bureaugoblin': {
        id: 19,
        name: 'Bureaugoblin',
        type: 'ADMINISTRATIVE',
        sprite: '📋',
        baseStats: { standing: 40, argument: 35, defense: 55, speed: 30 },
        evolution: { to: 'regulatron', level: 28 },
        moves: ['regulatory-action', 'foia-request'],
        learnset: { 16: 'rulemaking', 24: 'chevron-deference' },
        uscTitle: 5,
        uscChapter: 5,
        description: 'Loves paperwork. Can generate red tape at will.',
        legalLesson: 'Administrative agencies are created by Congress to implement and enforce laws.'
    },
    'regulatron': {
        id: 20,
        name: 'Regulatron',
        type: 'ADMINISTRATIVE',
        sprite: '🤖',
        baseStats: { standing: 70, argument: 55, defense: 85, speed: 45 },
        evolution: { to: 'federalith', level: 48 },
        moves: ['regulatory-action', 'foia-request', 'rulemaking', 'chevron-deference'],
        learnset: {},
        uscTitle: 5,
        uscChapter: 5,
        description: 'Processes regulations with mechanical precision. Appeals are futile.',
        legalLesson: 'The APA governs how federal agencies propose and establish regulations.'
    },
    'federalith': {
        id: 21,
        name: 'Federalith',
        type: 'ADMINISTRATIVE',
        sprite: '🏰',
        baseStats: { standing: 90, argument: 70, defense: 110, speed: 55 },
        evolution: null,
        moves: ['chevron-deference', 'regulatory-action', 'rulemaking', 'foia-request'],
        learnset: {},
        uscTitle: 5,
        uscChapter: 5,
        description: 'A monolithic entity that IS the bureaucracy. Resistance is procedurally complex.',
        legalLesson: 'Chevron deference requires courts to defer to reasonable agency interpretations.'
    },

    // ─────────────────────────────────────────────────────────────
    // TAX LINE (26 USC - Internal Revenue)
    // ─────────────────────────────────────────────────────────────
    'taxling': {
        id: 22,
        name: 'Taxling',
        type: 'TAX',
        sprite: '💵',
        baseStats: { standing: 45, argument: 50, defense: 40, speed: 40 },
        evolution: { to: 'auditor', level: 30 },
        moves: ['deduction', 'audit'],
        learnset: { 18: 'tax-lien', 26: 'offshore-shelter' },
        uscTitle: 26,
        uscChapter: 1,
        description: 'Collects everything it can. Nothing is certain except this creature.',
        legalLesson: 'The 16th Amendment allows Congress to levy income taxes.'
    },
    'auditor': {
        id: 23,
        name: 'Auditor',
        type: 'TAX',
        sprite: '🔍',
        baseStats: { standing: 75, argument: 80, defense: 60, speed: 55 },
        evolution: { to: 'irserpent', level: 50 },
        moves: ['deduction', 'audit', 'tax-lien', 'offshore-shelter'],
        learnset: {},
        uscTitle: 26,
        uscChapter: 1,
        description: 'Examines every transaction. Its magnifying eye misses nothing.',
        legalLesson: 'Tax evasion is illegal; tax avoidance through legal means is permitted.'
    },
    'irserpent': {
        id: 24,
        name: 'IRSerpent',
        type: 'TAX',
        sprite: '🐉',
        baseStats: { standing: 95, argument: 100, defense: 75, speed: 70 },
        evolution: null,
        moves: ['audit', 'tax-lien', 'offshore-shelter', 'deduction'],
        learnset: {},
        uscTitle: 26,
        uscChapter: 1,
        description: 'The ultimate tax collector. April 15th is its favorite day.',
        legalLesson: 'Tax Court is a specialized federal court for disputes with the IRS.'
    },

    // ─────────────────────────────────────────────────────────────
    // ENVIRONMENTAL LINE (42 USC - Environment)
    // ─────────────────────────────────────────────────────────────
    'ecoling': {
        id: 25,
        name: 'Ecoling',
        type: 'ENVIRONMENTAL',
        sprite: '🌱',
        baseStats: { standing: 50, argument: 40, defense: 50, speed: 50 },
        evolution: { to: 'greenforce', level: 32 },
        moves: ['endangered-species', 'impact-statement'],
        learnset: { 20: 'clean-air-act', 28: 'superfund' },
        uscTitle: 42,
        uscChapter: 85,
        description: 'Small but determined to protect nature. Glows green when pollution is near.',
        legalLesson: 'NEPA requires environmental impact statements for major federal actions.'
    },
    'greenforce': {
        id: 26,
        name: 'Greenforce',
        type: 'ENVIRONMENTAL',
        sprite: '🌳',
        baseStats: { standing: 80, argument: 65, defense: 80, speed: 60 },
        evolution: { to: 'gaiaguard', level: 52 },
        moves: ['endangered-species', 'impact-statement', 'clean-air-act', 'superfund'],
        learnset: {},
        uscTitle: 42,
        uscChapter: 85,
        description: 'Regulates emissions with its branches. Polluters beware.',
        legalLesson: 'The Clean Air Act empowers the EPA to regulate air pollutants.'
    },
    'gaiaguard': {
        id: 27,
        name: 'Gaiaguard',
        type: 'ENVIRONMENTAL',
        sprite: '🌍',
        baseStats: { standing: 100, argument: 85, defense: 95, speed: 70 },
        evolution: null,
        moves: ['superfund', 'clean-air-act', 'endangered-species', 'impact-statement'],
        learnset: {},
        uscTitle: 42,
        uscChapter: 85,
        description: 'Guardian of the entire planet. Its presence cleanses pollution.',
        legalLesson: 'CERCLA (Superfund) makes polluters liable for cleanup costs.'
    },

    // ─────────────────────────────────────────────────────────────
    // LABOR LINE (29 USC - Labor)
    // ─────────────────────────────────────────────────────────────
    'workling': {
        id: 28,
        name: 'Workling',
        type: 'LABOR',
        sprite: '👷',
        baseStats: { standing: 55, argument: 45, defense: 50, speed: 45 },
        evolution: { to: 'unionaire', level: 34 },
        moves: ['wage-claim', 'osha-violation'],
        learnset: { 22: 'collective-bargaining', 30: 'strike' },
        uscTitle: 29,
        uscChapter: 7,
        description: 'Hardworking and proud. Demands fair compensation for its labor.',
        legalLesson: 'The FLSA establishes minimum wage, overtime, and child labor standards.'
    },
    'unionaire': {
        id: 29,
        name: 'Unionaire',
        type: 'LABOR',
        sprite: '✊',
        baseStats: { standing: 85, argument: 70, defense: 75, speed: 55 },
        evolution: { to: 'solidaritank', level: 54 },
        moves: ['wage-claim', 'osha-violation', 'collective-bargaining', 'strike'],
        learnset: {},
        uscTitle: 29,
        uscChapter: 7,
        description: 'Organizes others. Stronger together than alone.',
        legalLesson: 'The NLRA protects the right to organize, bargain collectively, and strike.'
    },
    'solidaritank': {
        id: 30,
        name: 'Solidaritank',
        type: 'LABOR',
        sprite: '🛡️',
        baseStats: { standing: 105, argument: 85, defense: 90, speed: 65 },
        evolution: null,
        moves: ['strike', 'collective-bargaining', 'osha-violation', 'wage-claim'],
        learnset: {},
        uscTitle: 29,
        uscChapter: 7,
        description: 'An unstoppable force when workers unite. Management trembles.',
        legalLesson: 'Unfair labor practices by employers or unions are prohibited under the NLRA.'
    }
};

// ═══════════════════════════════════════════════════════════════
// STARTER LEGALMON BY SPECIALTY
// ═══════════════════════════════════════════════════════════════

const STARTERS = {
    constitutional: {
        legalmon: 'rightling',
        description: 'Begin your journey protecting fundamental rights!'
    },
    criminal: {
        legalmon: 'felonite',
        description: 'Start strong with prosecution power!'
    },
    civil: {
        legalmon: 'tortoise',
        description: 'Slow and steady wins the case!'
    }
};

// ═══════════════════════════════════════════════════════════════
// WILD ENCOUNTER TABLES BY LOCATION
// ═══════════════════════════════════════════════════════════════

const ENCOUNTER_TABLES = {
    'law-school': {
        name: 'Law School Campus',
        encounters: [
            { id: 'rightling', chance: 30, minLevel: 3, maxLevel: 6 },
            { id: 'tortoise', chance: 30, minLevel: 3, maxLevel: 6 },
            { id: 'contraktor', chance: 25, minLevel: 3, maxLevel: 5 },
            { id: 'felonite', chance: 15, minLevel: 4, maxLevel: 6 }
        ]
    },
    'courthouse': {
        name: 'County Courthouse',
        encounters: [
            { id: 'felonite', chance: 25, minLevel: 8, maxLevel: 12 },
            { id: 'tortoise', chance: 25, minLevel: 8, maxLevel: 12 },
            { id: 'litigator', chance: 20, minLevel: 10, maxLevel: 14 },
            { id: 'prosecutaur', chance: 20, minLevel: 10, maxLevel: 14 },
            { id: 'bureaugoblin', chance: 10, minLevel: 8, maxLevel: 11 }
        ]
    },
    'corporate-tower': {
        name: 'Corporate Tower',
        encounters: [
            { id: 'corplet', chance: 35, minLevel: 12, maxLevel: 18 },
            { id: 'contraktor', chance: 25, minLevel: 12, maxLevel: 16 },
            { id: 'mergiant', chance: 20, minLevel: 16, maxLevel: 22 },
            { id: 'taxling', chance: 20, minLevel: 14, maxLevel: 18 }
        ]
    },
    'capitol-hill': {
        name: 'Capitol Hill',
        encounters: [
            { id: 'amendmander', chance: 20, minLevel: 18, maxLevel: 25 },
            { id: 'regulatron', chance: 25, minLevel: 20, maxLevel: 28 },
            { id: 'auditor', chance: 20, minLevel: 22, maxLevel: 28 },
            { id: 'greenforce', chance: 20, minLevel: 20, maxLevel: 26 },
            { id: 'unionaire', chance: 15, minLevel: 22, maxLevel: 28 }
        ]
    },
    'supreme-court': {
        name: 'Supreme Court Plaza',
        encounters: [
            { id: 'constitudragon', chance: 15, minLevel: 40, maxLevel: 50 },
            { id: 'judgementor', chance: 15, minLevel: 42, maxLevel: 50 },
            { id: 'supremacourt', chance: 15, minLevel: 45, maxLevel: 55 },
            { id: 'intellectus', chance: 15, minLevel: 44, maxLevel: 52 },
            { id: 'federalith', chance: 20, minLevel: 48, maxLevel: 55 },
            { id: 'irserpent', chance: 20, minLevel: 50, maxLevel: 55 }
        ]
    }
};

// ═══════════════════════════════════════════════════════════════
// CASE LEADERS (Gym Leaders equivalent)
// ═══════════════════════════════════════════════════════════════

const CASE_LEADERS = [
    {
        id: 'traffic-court',
        name: 'Judge Minor',
        title: 'Traffic Court Judge',
        type: 'CRIMINAL',
        team: [
            { id: 'felonite', level: 8 },
            { id: 'felonite', level: 10 }
        ],
        badge: 'Moving Violation Badge',
        reward: 'TM Misdemeanor',
        dialogue: {
            intro: 'Welcome to traffic court! Let\'s see if you know the rules of the road!',
            win: 'Case dismissed! You clearly know your traffic law.',
            lose: 'Order in the court! Study your vehicle codes!'
        }
    },
    {
        id: 'small-claims',
        name: 'Arbitrator Chen',
        title: 'Small Claims Mediator',
        type: 'CIVIL',
        team: [
            { id: 'tortoise', level: 14 },
            { id: 'contraktor', level: 16 },
            { id: 'tortoise', level: 18 }
        ],
        badge: 'Small Claims Badge',
        reward: 'TM Tort Claim',
        dialogue: {
            intro: 'No lawyers needed here! Just you, me, and the facts.',
            win: 'Judgment for the plaintiff! Well argued.',
            lose: 'Judgment for the defendant. Back to the basics!'
        }
    },
    {
        id: 'district-court',
        name: 'Judge Thompson',
        title: 'District Court Judge',
        type: 'CIVIL',
        team: [
            { id: 'litigator', level: 24 },
            { id: 'prosecutaur', level: 26 },
            { id: 'bureaugoblin', level: 25 },
            { id: 'agreemoth', level: 28 }
        ],
        badge: 'Federal Jurisdiction Badge',
        reward: 'TM Summary Judgment',
        dialogue: {
            intro: 'This is federal court. I expect proper procedure.',
            win: 'Motion granted. You\'ve earned your standing here.',
            lose: 'Motion denied. Review your civil procedure!'
        }
    },
    {
        id: 'corporate-board',
        name: 'CEO Sterling',
        title: 'Corporate Raider',
        type: 'CORPORATE',
        team: [
            { id: 'mergiant', level: 32 },
            { id: 'auditor', level: 34 },
            { id: 'patentoise', level: 33 },
            { id: 'regulatron', level: 35 }
        ],
        badge: 'Market Power Badge',
        reward: 'TM Hostile Takeover',
        dialogue: {
            intro: 'Business is war. Let\'s see your quarterly returns!',
            win: 'Impressive portfolio. You\'re ready for the big leagues.',
            lose: 'Your stock is plummeting! Time to restructure.'
        }
    },
    {
        id: 'appeals-court',
        name: 'Chief Justice Okonkwo',
        title: 'Appellate Judge',
        type: 'CONSTITUTIONAL',
        team: [
            { id: 'amendmander', level: 40 },
            { id: 'greenforce', level: 42 },
            { id: 'unionaire', level: 41 },
            { id: 'federalith', level: 44 },
            { id: 'constitudragon', level: 46 }
        ],
        badge: 'Appellate Review Badge',
        reward: 'TM Habeas Corpus',
        dialogue: {
            intro: 'We review for errors of law, not fact. Make your argument.',
            win: 'Reversed and remanded. A landmark decision.',
            lose: 'Affirmed. The lower court was correct.'
        }
    }
];

// ═══════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════

function getLegalmonById(id) {
    return LEGALMON[id] || null;
}

function getRandomEncounter(locationId) {
    const table = ENCOUNTER_TABLES[locationId];
    if (!table) return null;

    const roll = Math.random() * 100;
    let cumulative = 0;

    for (const encounter of table.encounters) {
        cumulative += encounter.chance;
        if (roll <= cumulative) {
            const level = Math.floor(
                Math.random() * (encounter.maxLevel - encounter.minLevel + 1)
            ) + encounter.minLevel;
            return {
                ...LEGALMON[encounter.id],
                level: level,
                currentStanding: calculateStanding(LEGALMON[encounter.id], level)
            };
        }
    }
    return null;
}

function calculateStanding(legalmon, level) {
    // Standing = base + (level * multiplier)
    return Math.floor(legalmon.baseStats.standing + (level * 2.5));
}

function calculateStat(baseStat, level) {
    return Math.floor(baseStat + (level * 1.5));
}

function createLegalmonInstance(id, level, nickname = null) {
    const base = LEGALMON[id];
    if (!base) return null;

    const maxStanding = calculateStanding(base, level);

    // Determine available moves based on level
    let moves = [...base.moves];
    for (const [learnLevel, move] of Object.entries(base.learnset)) {
        if (level >= parseInt(learnLevel) && !moves.includes(move)) {
            if (moves.length < 4) {
                moves.push(move);
            }
        }
    }
    // Limit to 4 moves
    moves = moves.slice(-4);

    return {
        id: base.id,
        speciesId: id,
        name: nickname || base.name,
        type: base.type,
        sprite: base.sprite,
        level: level,
        experience: 0,
        experienceToNext: level * 100,
        maxStanding: maxStanding,
        currentStanding: maxStanding,
        stats: {
            argument: calculateStat(base.baseStats.argument, level),
            defense: calculateStat(base.baseStats.defense, level),
            speed: calculateStat(base.baseStats.speed, level)
        },
        moves: moves,
        evolution: base.evolution,
        uscTitle: base.uscTitle,
        description: base.description,
        legalLesson: base.legalLesson
    };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        LEGAL_TYPES,
        LEGAL_MOVES,
        LEGALMON,
        STARTERS,
        ENCOUNTER_TABLES,
        CASE_LEADERS,
        getTypeEffectiveness,
        getLegalmonById,
        getRandomEncounter,
        calculateStanding,
        calculateStat,
        createLegalmonInstance
    };
}
