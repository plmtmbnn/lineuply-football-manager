import type { RoleStyle } from "../engine/fmm-roles";
import type {
  MatchState,
  OpponentStrength,
  OpponentStyle,
  PlayerTrait,
  TacticalStyle,
  TacticReasonKey,
  TacticWarningKey,
  WeatherCondition,
} from "../engine/fmm-tactics";
import type { AppLanguage } from "../types/models";

export interface RoleGuideEntry {
  name: string;
  whenToUse: string;
  avoidWhen: string;
}

export interface TacticalStyleEntry {
  name: string;
  dna: string;
}

export interface TranslationDictionary {
  app: {
    brand: string;
    tagline: string;
    demoBadge: string;
    fmm2027: string;
    scopeNote: string;
    switchSetup: string;
    duplicateSetup: string;
    dismiss: string;
    loading: string;
  };
  nav: {
    assistant: string;
    roles: string;
    summary: string;
    settings: string;
  };
  navShort: {
    assistant: string;
    roles: string;
    summary: string;
    settings: string;
  };
  assistant: {
    title: string;
    styleTitle: string;
    styleHint: string;
    formationTitle: string;
    fitScore: string;
    noFitYet: string;
    noKeyPlayersFit: string;
    topMatchesLabel: string;
    keptPick: string;
    betterFitSuggested: string;
    switchFormation: string;
    keyPlayersTitle: string;
    keyPlayersHint: string;
    addKeyPlayer: string;
    editKeyPlayer: string;
    removeKeyPlayer: string;
    positionLabel: string;
    preferredRoleLabel: string;
    autoRole: string;
    traitsLabel: string;
    savePlayer: string;
    cancel: string;
    scoutWeatherTitle: string;
    useMatchContext: string;
    matchContextOff: string;
    matchStateLabel: string;
    opponentStyle: string;
    opponentStrength: string;
    weatherLabel: string;
    pitchTitle: string;
    dutyBalanceLabel: string;
    synergyCountLabel: string;
    rolePickerLabel: string;
    recommendedTag: string;
    fallbackTag: string;
    synergyTag: string;
    customTag: string;
    fallbackRoleLabel: string;
    resetRoleBtn: string;
    closeInspector: string;
    closeEditor: string;
    warningsTitle: string;
    instructionsTitle: string;
    instructionsHint: string;
    resetOverrides: string;
    overriddenTag: string;
    finalThirdHint: string;
    shapeGroup: string;
    defenceGroup: string;
    attackGroup: string;
    gkGroup: string;
    whyTitle: string;
    emptyTitle: string;
    emptyDesc: string;
    loadDemo: string;
  };
  tacticalStyles: Record<TacticalStyle, TacticalStyleEntry>;
  roleStyles: Record<RoleStyle, string>;
  instructions: {
    mentality: string;
    width: string;
    tempo: string;
    creativeFreedom: string;
    defensiveLine: string;
    closingDown: string;
    tackling: string;
    offsideTrap: string;
    timeWasting: string;
    finalThird: string;
    passingStyle: string;
    passingFocus: string;
    gkDistribution: string;
  };
  instructionValues: Record<string, string>;
  traits: Record<PlayerTrait, string>;
  opponentStyles: Record<OpponentStyle, string>;
  opponentStrengths: Record<OpponentStrength, string>;
  weatherConditions: Record<WeatherCondition, string>;
  matchStates: Record<MatchState, string>;
  reasons: Record<TacticReasonKey, string>;
  warnings: Record<TacticWarningKey, string>;
  rolesPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    filterAll: string;
    whenToUse: string;
    avoidWhen: string;
    pairsWith: string;
  };
  roleGuides: Record<string, RoleGuideEntry>;
  summaryPage: {
    title: string;
    copyButton: string;
    copied: string;
    copyError: string;
    rolesHeader: string;
    instructionsHeader: string;
    styleLabel: string;
    contextOffLabel: string;
    warningsHeader: string;
  };
  settings: {
    title: string;
    languageLabel: string;
    savedSetups: string;
    createSetup: string;
    renameSetup: string;
    saveName: string;
    duplicateSetup: string;
    deleteSetup: string;
    setupNamePlaceholder: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    restoreDemo: string;
    resetAll: string;
    resetConfirm: string;
    dataTitle: string;
    aboutTitle: string;
    aboutDesc: string;
  };
}

const en: TranslationDictionary = {
  app: {
    brand: "LINEUPLY",
    tagline: "In-Game Tactical Assistant",
    demoBadge: "DEMO",
    fmm2027: "Football Manager Mobile 2027",
    scopeNote: "FMM 2027 · 13 Formations · 25 Roles",
    switchSetup: "Active setup",
    duplicateSetup: "Clone setup",
    dismiss: "Dismiss",
    loading: "Loading LINEUPLY...",
  },
  nav: {
    assistant: "Assistant",
    roles: "Role Guide",
    summary: "Summary",
    settings: "Settings",
  },
  navShort: {
    assistant: "Tactics",
    roles: "Roles",
    summary: "Summary",
    settings: "Settings",
  },
  assistant: {
    title: "TACTICAL ASSISTANT",
    styleTitle: "Preferred Football Style",
    styleHint:
      "Pick your football identity first. Match-day context nudges your style instead of overwriting it.",
    formationTitle: "Formation",
    fitScore: "Key Player Fit",
    noFitYet: "No fit",
    noKeyPlayersFit:
      "Add key players (3-4 recommended) to calculate formation fit.",
    topMatchesLabel: "Top matches",
    keptPick: "Your pick fits your key players well.",
    betterFitSuggested: "Better fit available for your key players:",
    switchFormation: "Switch to",
    keyPlayersTitle: "Key Players (3-4+ Best)",
    keyPlayersHint:
      "Store your best players by position and traits. Attack and defence traits stay scoped to their lines.",
    addKeyPlayer: "Add Key Player",
    editKeyPlayer: "Edit Key Player",
    removeKeyPlayer: "Remove player",
    positionLabel: "Position",
    preferredRoleLabel: "Preferred Role",
    autoRole: "Auto (Recommended)",
    traitsLabel: "Standout Traits (max 3)",
    savePlayer: "Save Player",
    cancel: "Cancel",
    scoutWeatherTitle: "Match-Day Scout & Weather",
    useMatchContext: "Apply Nudge",
    matchContextOff:
      "Optional. Toggle on to nudge your preferred style for opponent tactic and weather.",
    matchStateLabel: "Match State",
    opponentStyle: "Opponent Tactic",
    opponentStrength: "Opponent Strength",
    weatherLabel: "Weather Condition",
    pitchTitle: "Pitch Roles",
    dutyBalanceLabel: "XI Balance",
    synergyCountLabel: "Synergy links",
    rolePickerLabel: "Assigned slot role",
    recommendedTag: "Recommended",
    fallbackTag: "Safe fallback",
    synergyTag: "Synergy",
    customTag: "Custom",
    fallbackRoleLabel: "If player doesn't fit, use:",
    resetRoleBtn: "Reset to auto",
    closeInspector: "Close slot inspector",
    closeEditor: "Close instruction editor",
    warningsTitle: "Tactical Warnings",
    instructionsTitle: "FMM Team Instructions",
    instructionsHint:
      "Tap any instruction to change it and check clash warnings.",
    resetOverrides: "Reset overrides",
    overriddenTag: "Custom",
    finalThirdHint: "Select 1 to 3 options",
    shapeGroup: "Shape",
    defenceGroup: "Defence",
    attackGroup: "Attack",
    gkGroup: "Goalkeeper",
    whyTitle: "Tactical Reasoning",
    emptyTitle: "No Setup Selected",
    emptyDesc:
      "Create a tactical setup or load the demo FMM 2027 setup to begin.",
    loadDemo: "Load Demo Setup",
  },
  tacticalStyles: {
    auto: {
      name: "Auto (Balanced)",
      dna: "Adapts from formation & key players",
    },
    "high-press": {
      name: "Aggressive Press",
      dna: "High line · All Over · Fast",
    },
    possession: {
      name: "Control Possession",
      dna: "High line · Short · Slow",
    },
    "waiting-counter": {
      name: "Waiting Counter",
      dna: "Balanced · Own Half · Direct",
    },
    "full-defensive": {
      name: "Full Defensive",
      dna: "Deep · Own Area · Cautious",
    },
    "direct-physical": {
      name: "Direct Route-One",
      dna: "Wide · Long · Early Crosses",
    },
  },
  roleStyles: {
    defensive: "Def",
    support: "Sup",
    attacking: "Att",
    playmaker: "PM",
  },
  instructions: {
    mentality: "Team Mentality",
    width: "Width",
    tempo: "Passing Tempo",
    creativeFreedom: "Creative Freedom",
    defensiveLine: "Defensive Line",
    closingDown: "Closing Down",
    tackling: "Tackling",
    offsideTrap: "Offside Trap",
    timeWasting: "Time Wasting",
    finalThird: "Final Third",
    passingStyle: "Passing Style",
    passingFocus: "Passing Focus",
    gkDistribution: "GK Distribution",
  },
  instructionValues: {
    Overload: "Overload",
    Attacking: "Attacking",
    Control: "Control",
    Balanced: "Balanced",
    Counter: "Counter",
    Defensive: "Defensive",
    Contain: "Contain",
    Narrow: "Narrow",
    Wide: "Wide",
    Slow: "Slow",
    Normal: "Normal",
    Fast: "Fast",
    Disciplined: "Disciplined",
    Expressive: "Expressive",
    Deep: "Deep",
    High: "High",
    "Own Area": "Own Area",
    "Own Half": "Own Half",
    "All Over": "All Over",
    Cautious: "Cautious",
    Committed: "Committed",
    Yes: "Yes",
    No: "No",
    Short: "Short",
    Mixed: "Mixed",
    Direct: "Direct",
    Long: "Long",
    Left: "Left",
    Right: "Right",
    "Both Flanks": "Both Flanks",
    Central: "Central",
    "Work Into Box": "Work Into Box",
    "Through Balls": "Through Balls",
    "Look For Overlap": "Look For Overlap",
    "Early Crosses": "Early Crosses",
    "Run At Defence": "Run At Defence",
    "Shoot On Sight": "Shoot On Sight",
  },
  traits: {
    fast: "Fast / Pace",
    creative: "Creative / Vision",
    aerial: "Aerial / Tall",
    "ball-winner": "Ball-Winner",
    clinical: "Clinical Finisher",
    workhorse: "High Stamina",
    "solid-defender": "Solid Defender",
  },
  opponentStyles: {
    balanced: "Balanced",
    "deep-line": "Deep Line / Low Block",
    "high-press": "High Press",
    "counter-attack": "Counter-Attack",
    "wing-play": "Wing Play",
    "central-possession": "Central Possession",
    "long-ball": "Direct / Long Ball",
  },
  opponentStrengths: {
    weaker: "Weaker",
    equal: "Equal",
    stronger: "Stronger",
  },
  weatherConditions: {
    dry: "Dry / Clear",
    wet: "Wet / Rain",
    windy: "Windy",
    muddy: "Heavy / Muddy",
  },
  matchStates: {
    level: "Level / Kick-Off",
    chasing: "Chasing Goal",
    protecting: "Protecting Lead (70'+)",
  },
  reasons: {
    styleHighPress:
      "Aggressive Press baseline: High line, All Over closing down, Committed tackling, and Fast tempo hunt turnovers high up the pitch.",
    stylePossession:
      "Control Possession baseline: Short passing, Slow tempo, and Expressive freedom dominate the ball and pull opponents out of shape.",
    styleWaitingCounter:
      "Waiting Counter baseline: Balanced mid-block absorbs play in your own half before releasing Direct, Fast transitions.",
    styleFullDefensive:
      "Full Defensive baseline: Deep, Narrow block with Own Area pressing and Cautious tackling protects the box first.",
    styleDirectPhysical:
      "Direct Route-One baseline: Wide shape, Long passing, Committed duels, and Early Crosses bypass midfield congestion.",
    keepFormation:
      "Your chosen formation fits your key players naturally without forcing awkward roles.",
    altFormation:
      "One or more key players are out of position; consider switching to the better-fitting formation.",
    deepLineCounter:
      "Against a Deep Line: wider shape or Look For Overlap stretches crowded defences.",
    highPressCounter:
      "Against a High Press: faster, more direct passes bypass their front press.",
    counterAttackGuard:
      "Against Counter-Attack: safer defensive line with Offside Trap OFF limits balls in behind.",
    wingPlayGuard:
      "Against Wing Play: narrower shape or Central focus protects wide channels.",
    centralPossessionCounter:
      "Against Central Possession: wider shape or heavier pressing disrupts central passing lanes.",
    longBallGuard:
      "Against Long Ball: controlled defensive line protects second balls behind your back line.",
    strongerOpponent:
      "Stronger opponent: tighter mentality or deeper block absorbs pressure before countering.",
    weakerOpponent:
      "Weaker opponent: more assertive mentality or higher line pins them back.",
    wetWeather:
      "Wet pitch: less short passing or cautious tackling cuts slip turnovers.",
    windyWeather:
      "Windy conditions: Short GK distribution keeps the ball down out of the air.",
    muddyWeather:
      "Heavy/muddy pitch: Direct or Long passing avoids getting stuck in midfield mud.",
    chasingGoal:
      "Chasing goal: higher mentality commits more players forward late on.",
    protectingLead:
      "Protecting lead: Time Wasting ON helps close out the final minutes.",
    creativeCore:
      "Creative midfield/attack players support Expressive freedom and Short passing.",
    fastFrontline:
      "Fast midfield/attack players support Fast tempo and vertical breaks.",
    aerialThreat:
      "Aerial attacking player supports Long GK distribution as a reliable outlet.",
  },
  warnings: {
    ifIwbClash:
      "An inside-cutting wide attacker and Inverted Wing-Back on the same flank crowd the half-space.",
    exposedWingBacks:
      "Two attacking Wing-Backs in a back 4 without an Anchor, DM, or Ball-Winning Midfielder leave counter-attack gaps.",
    targetForwardShortPass:
      "Target Forward is paired with Short passing; consider Mixed or Direct passing to use aerial strength.",
    highLineTraditionalGk:
      "High defensive line with a traditional Goalkeeper risks balls in behind; consider Sweeper Keeper.",
    highLineCounterRisk:
      "High defensive line faces counter/long-ball danger or lacks recovery pace beside a No-Nonsense CB.",
    lowBlockAllOverPress:
      "Deep block or Defensive mentality paired with All Over closing down breaks your compact shape and drains stamina.",
    noMidfieldShield:
      "Attacking or Overload mentality has no Anchor, DM, or Ball-Winning Midfielder shielding transitions.",
    shortPassHeavyPitch:
      "Short passing on a wet or muddy pitch increases turnover risk in build-up.",
    overcrowdedPlaymakers:
      "Three or more Playmaker roles compete for the ball in the same zones; swap one to a runner or holder.",
  },
  rolesPage: {
    title: "FMM ROLE GUIDE",
    subtitle:
      "When to pick each Football Manager Mobile role and when to avoid it.",
    searchPlaceholder: "Search role or position (e.g. Anchor, MC)...",
    searchLabel: "Search FMM roles",
    filterAll: "All",
    whenToUse: "When to use",
    avoidWhen: "Avoid when",
    pairsWith: "Pairs well with",
  },
  roleGuides: {
    goalkeeper: {
      name: "Goalkeeper (GK)",
      whenToUse:
        "Standard shot-stopper with a Deep or Balanced defensive line.",
      avoidWhen:
        "Playing a High defensive line where balls in behind need sweeping.",
    },
    "sweeper-keeper": {
      name: "Sweeper Keeper (SK)",
      whenToUse:
        "Playing a High line + Offside Trap, or building out with Short GK distribution.",
      avoidWhen: "Keeper has poor rushing out, pace, or passing.",
    },
    "central-defender": {
      name: "Central Defender (CD)",
      whenToUse:
        "Reliable all-round centre-back pairing in any 4-back or 3-back system.",
      avoidWhen:
        "You need a primary ball-progressor from the back (pair with a BPD).",
    },
    "ball-playing-defender": {
      name: "Ball-Playing Defender (BPD)",
      whenToUse:
        "Defender has good Passing, Vision, and Technique for Short build-up.",
      avoidWhen: "Facing intense High Press with a low-composure defender.",
    },
    "no-nonsense-centre-back": {
      name: "No-Nonsense Centre-Back (NCB)",
      whenToUse:
        "Muddy pitch, Stronger opponent, or defender lacks technical passing.",
      avoidWhen: "Playing Short possession football from the back.",
    },
    "full-back": {
      name: "Full-Back (FB)",
      whenToUse:
        "Behind an attacking Winger/Inside Forward when you want defensive stability.",
      avoidWhen:
        "Playing a narrow formation (like 4-3-1-2) with no wide attackers ahead.",
    },
    "wing-back": {
      name: "Wing-Back (WB)",
      whenToUse:
        "In 3-back systems or overlapping an Inside Forward to provide width.",
      avoidWhen: "Opponent plays strong Wing Play and you lack DM cover.",
    },
    "inverted-wing-back": {
      name: "Inverted Wing-Back (IWB)",
      whenToUse:
        "Pair with a traditional touchline Winger so the IWB tucks into central midfield.",
      avoidWhen:
        "Your wide attacker is already cutting inside (Inside Forward).",
    },
    "defensive-midfielder": {
      name: "Defensive Midfielder (DM)",
      whenToUse: "Balanced holding shield in front of the back four.",
      avoidWhen:
        "You need pure static protection (use Anchor) or deep playmaking (use DLP).",
    },
    anchor: {
      name: "Anchor (A)",
      whenToUse:
        "You have attacking Wing-Backs or an Advanced Playmaker ahead who needs protection.",
      avoidWhen: "Chasing a goal late with Overload mentality.",
    },
    "deep-lying-playmaker": {
      name: "Deep-Lying Playmaker (DLP)",
      whenToUse:
        "Creative passer sitting deep to dictate tempo against a High Press.",
      avoidWhen:
        "No ball-winner is beside them to cover defensive transitions.",
    },
    "ball-winning-midfielder": {
      name: "Ball-Winning Midfielder (BWM)",
      whenToUse:
        "Aggressive presser who wins possession for an Advanced Playmaker or forwards.",
      avoidWhen:
        "Only holding midfielder in front of 2 centre-backs (they roam out of position).",
    },
    "box-to-box-midfielder": {
      name: "Box-to-Box Midfielder (BBM)",
      whenToUse:
        "High-stamina midfielder linking defence and attack in a 3-man midfield.",
      avoidWhen: "Midfielder lacks stamina or work rate.",
    },
    "central-midfielder": {
      name: "Central Midfielder (CM)",
      whenToUse:
        "Flexible link role when you want disciplined shape without roaming.",
      avoidWhen: "You need a dedicated creator (AP) or destroyer (BWM).",
    },
    mezzala: {
      name: "Mezzala (MEZ)",
      whenToUse:
        "Drifts into half-spaces; great in 4-3-3 or 3-5-2 behind a lone or split striker.",
      avoidWhen: "Playing with an AMC in the same half-space without DM cover.",
    },
    "advanced-playmaker": {
      name: "Advanced Playmaker (AP)",
      whenToUse:
        "You have a Creative key player in MC/AMC/AML/AMR to break through a Deep Line.",
      avoidWhen:
        "Midfield lacks a Ball-Winner or Anchor to protect behind them.",
    },
    winger: {
      name: "Winger (W)",
      whenToUse:
        "Fast touchline runner feeding a Target Forward, Poacher, or Early Crosses.",
      avoidWhen:
        "Playing Narrow central possession with no aerial box presence.",
    },
    "inverted-winger": {
      name: "Inverted Winger (IW)",
      whenToUse:
        "Wide player cuts inside on stronger foot to pass or shoot; pair with Full-Back/WB.",
      avoidWhen: "Same-side full-back is an Inverted Wing-Back.",
    },
    "inside-forward": {
      name: "Inside Forward (IF)",
      whenToUse:
        "Clinical wide forward attacking the box diagonally; pair with overlapping Wing-Back.",
      avoidWhen: "Player has poor finishing/off-the-ball and prefers crossing.",
    },
    "shadow-striker": {
      name: "Shadow Striker (SS)",
      whenToUse:
        "Aggressive AMC surging past a Deep-Lying Forward or Target Forward.",
      avoidWhen:
        "You already have two Poachers/Advanced Forwards crowding the box.",
    },
    "advanced-forward": {
      name: "Advanced Forward (AF)",
      whenToUse:
        "Fast, clinical striker leading the line and running channels.",
      avoidWhen: "Striker lacks pace and plays best with back to goal.",
    },
    "deep-lying-forward": {
      name: "Deep-Lying Forward (DLF)",
      whenToUse:
        "Links midfield to Inside Forwards or a Shadow Striker in 4-2-3-1 / 4-4-2.",
      avoidWhen: "Lone striker with no runners around them.",
    },
    "pressing-forward": {
      name: "Pressing Forward (PF)",
      whenToUse:
        "High-press / All Over closing down with a high-stamina striker.",
      avoidWhen: "Playing Counter / Contain with a low-work-rate forward.",
    },
    poacher: {
      name: "Poacher (P)",
      whenToUse:
        "Pure box finisher paired with a creative DLF or Wingers delivering crosses.",
      avoidWhen: "Lone striker expected to link play and press.",
    },
    "target-forward": {
      name: "Target Forward (TF)",
      whenToUse: "Tall, aerial striker + Long GK distribution + Early Crosses.",
      avoidWhen:
        "Playing Short, low-cross possession football with a small striker.",
    },
  },
  summaryPage: {
    title: "STRATEGY SUMMARY",
    copyButton: "Copy Match Plan",
    copied: "Copied to clipboard",
    copyError: "Clipboard blocked. Copy manually from browser settings.",
    rolesHeader: "11-Slot Role Sheet",
    instructionsHeader: "FMM 2027 Team Instructions",
    styleLabel: "Style",
    contextOffLabel: "Base style mode (Match-day nudge off)",
    warningsHeader: "Active Warnings",
  },
  settings: {
    title: "SETTINGS & SAVED SETUPS",
    languageLabel: "Display Language",
    savedSetups: "Saved Tactical Setups",
    createSetup: "New Setup",
    renameSetup: "Rename setup",
    saveName: "Save name",
    duplicateSetup: "Duplicate setup",
    deleteSetup: "Delete setup",
    setupNamePlaceholder: "Setup name (e.g. Away vs Big Club)",
    exportJson: "Export Setup JSON",
    importJson: "Import Setup JSON",
    importSuccess: "Setup imported successfully.",
    importError: "Invalid JSON file or schema.",
    restoreDemo: "Restore Demo Setup",
    resetAll: "Reset All Local Data",
    resetConfirm: "Delete all saved tactical setups from this browser?",
    dataTitle: "Backup & Data",
    aboutTitle: "About LINEUPLY",
    aboutDesc:
      "In-game tactical assistant for Football Manager Mobile 2027. Runs 100% offline in your browser.",
  },
};

const id: TranslationDictionary = {
  app: {
    brand: "LINEUPLY",
    tagline: "Asisten Taktik In-Game",
    demoBadge: "DEMO",
    fmm2027: "Football Manager Mobile 2027",
    scopeNote: "FMM 2027 · 13 Formasi · 25 Peran",
    switchSetup: "Setup aktif",
    duplicateSetup: "Gandakan setup",
    dismiss: "Tutup",
    loading: "Memuat LINEUPLY...",
  },
  nav: {
    assistant: "Asisten",
    roles: "Panduan Peran",
    summary: "Ringkasan",
    settings: "Pengaturan",
  },
  navShort: {
    assistant: "Taktik",
    roles: "Peran",
    summary: "Ringkas",
    settings: "Atur",
  },
  assistant: {
    title: "ASISTEN TAKTIK",
    styleTitle: "Gaya Main Pilihan",
    styleHint:
      "Pilih identitas permainanmu dulu. Konteks lawan dan cuaca hanya menggeser ringan, tidak menimpa penuh.",
    formationTitle: "Formasi",
    fitScore: "Kecocokan Pemain Kunci",
    noFitYet: "Belum ada",
    noKeyPlayersFit:
      "Tambahkan pemain kunci (disarankan 3-4) untuk menghitung kecocokan formasi.",
    topMatchesLabel: "Cocok teratas",
    keptPick: "Formasi pilihanmu sudah cocok untuk pemain kuncimu.",
    betterFitSuggested: "Ada formasi lebih cocok untuk pemain kuncimu:",
    switchFormation: "Ganti ke",
    keyPlayersTitle: "Pemain Kunci (3-4+ Terbaik)",
    keyPlayersHint:
      "Simpan pemain terbaik berdasarkan posisi dan ciri. Ciri serangan dan pertahanan dihitung sesuai lininya.",
    addKeyPlayer: "Tambah Pemain Kunci",
    editKeyPlayer: "Edit Pemain Kunci",
    removeKeyPlayer: "Hapus pemain",
    positionLabel: "Posisi",
    preferredRoleLabel: "Peran Favorit",
    autoRole: "Otomatis (Disarankan)",
    traitsLabel: "Ciri Menonjol (maks 3)",
    savePlayer: "Simpan Pemain",
    cancel: "Batal",
    scoutWeatherTitle: "Scout Lawan & Cuaca",
    useMatchContext: "Terapkan Geseran",
    matchContextOff:
      "Opsional. Aktifkan untuk menyesuaikan ringan gaya pilihanmu terhadap lawan dan cuaca.",
    matchStateLabel: "Situasi Laga",
    opponentStyle: "Taktik Lawan",
    opponentStrength: "Kekuatan Lawan",
    weatherLabel: "Kondisi Cuaca",
    pitchTitle: "Peran di Lapangan",
    dutyBalanceLabel: "Keseimbangan XI",
    synergyCountLabel: "Link sinergi",
    rolePickerLabel: "Peran slot",
    recommendedTag: "Rekomendasi",
    fallbackTag: "Alternatif aman",
    synergyTag: "Sinergi",
    customTag: "Kustom",
    fallbackRoleLabel: "Alternatif jika pemain tidak cocok:",
    resetRoleBtn: "Kembalikan otomatis",
    closeInspector: "Tutup panel peran",
    closeEditor: "Tutup editor instruksi",
    warningsTitle: "Peringatan Taktik",
    instructionsTitle: "Instruksi Tim FMM",
    instructionsHint:
      "Ketuk instruksi mana saja untuk mengubah manual dan mengecek benturan taktik langsung.",
    resetOverrides: "Reset kustom",
    overriddenTag: "Kustom",
    finalThirdHint: "Pilih 1 sampai 3 opsi",
    shapeGroup: "Bentuk (Shape)",
    defenceGroup: "Bertahan (Defence)",
    attackGroup: "Menyerang (Attack)",
    gkGroup: "Kiper (Goalkeeper)",
    whyTitle: "Alasan Taktis",
    emptyTitle: "Belum Ada Setup",
    emptyDesc:
      "Buat setup taktik baru atau muat setup demo FMM 2027 untuk mulai.",
    loadDemo: "Muat Setup Demo",
  },
  tacticalStyles: {
    auto: {
      name: "Otomatis (Seimbang)",
      dna: "Menyesuaikan formasi & pemain kunci",
    },
    "high-press": {
      name: "Pressing Agresif",
      dna: "Garis tinggi · All Over · Cepat",
    },
    possession: {
      name: "Kontrol Penguasaan",
      dna: "Garis tinggi · Pendek · Lambat",
    },
    "waiting-counter": {
      name: "Menunggu & Serangan Balik",
      dna: "Seimbang · Own Half · Direct",
    },
    "full-defensive": {
      name: "Bertahan Total",
      dna: "Dalam · Own Area · Hati-hati",
    },
    "direct-physical": {
      name: "Umpan Jauh Langsung",
      dna: "Lebar · Long · Early Crosses",
    },
  },
  roleStyles: {
    defensive: "Def",
    support: "Sup",
    attacking: "Att",
    playmaker: "PM",
  },
  instructions: {
    mentality: "Mentalitas Tim",
    width: "Lebar (Width)",
    tempo: "Tempo Umpan",
    creativeFreedom: "Kebebasan Kreatif",
    defensiveLine: "Garis Pertahanan",
    closingDown: "Pressing (Closing Down)",
    tackling: "Tekel (Tackling)",
    offsideTrap: "Jebakan Offside",
    timeWasting: "Buang Waktu",
    finalThird: "Sepertiga Akhir",
    passingStyle: "Gaya Umpan",
    passingFocus: "Fokus Umpan",
    gkDistribution: "Distribusi Kiper",
  },
  instructionValues: {
    Overload: "Overload (All-Out)",
    Attacking: "Menyerang (Attacking)",
    Control: "Kontrol (Control)",
    Balanced: "Seimbang (Balanced)",
    Counter: "Serangan Balik (Counter)",
    Defensive: "Bertahan (Defensive)",
    Contain: "Bertahan Total (Contain)",
    Narrow: "Sempit (Narrow)",
    Wide: "Lebar (Wide)",
    Slow: "Lambat (Slow)",
    Normal: "Normal",
    Fast: "Cepat (Fast)",
    Disciplined: "Disiplin (Disciplined)",
    Expressive: "Ekspresif (Expressive)",
    Deep: "Dalam (Deep)",
    High: "Tinggi (High)",
    "Own Area": "Area Sendiri (Own Area)",
    "Own Half": "Setengah Lapangan (Own Half)",
    "All Over": "Seluruh Lapangan (All Over)",
    Cautious: "Hati-hati (Cautious)",
    Committed: "Keras (Committed)",
    Yes: "Ya (Yes)",
    No: "Tidak (No)",
    Short: "Pendek (Short)",
    Mixed: "Campuran (Mixed)",
    Direct: "Langsung (Direct)",
    Long: "Jauh (Long)",
    Left: "Kiri (Left)",
    Right: "Kanan (Right)",
    "Both Flanks": "Kedua Sayap",
    Central: "Tengah (Central)",
    "Work Into Box": "Work Into Box",
    "Through Balls": "Through Balls",
    "Look For Overlap": "Look For Overlap",
    "Early Crosses": "Early Crosses",
    "Run At Defence": "Run At Defence",
    "Shoot On Sight": "Shoot On Sight",
  },
  traits: {
    fast: "Cepat / Pace",
    creative: "Kreatif / Visi",
    aerial: "Duel Udara / Tinggi",
    "ball-winner": "Perebut Bola",
    clinical: "Penyelesaian Tajam",
    workhorse: "Stamina Tinggi",
    "solid-defender": "Bek Tangguh",
  },
  opponentStyles: {
    balanced: "Seimbang",
    "deep-line": "Garis Dalam / Parkir Bus",
    "high-press": "Pressing Tinggi",
    "counter-attack": "Serangan Balik",
    "wing-play": "Serangan Sayap",
    "central-possession": "Penguasaan Tengah",
    "long-ball": "Umpan Panjang",
  },
  opponentStrengths: {
    weaker: "Lebih Lemah",
    equal: "Seimbang",
    stronger: "Lebih Kuat",
  },
  weatherConditions: {
    dry: "Cerah / Kering",
    wet: "Hujan / Basah",
    windy: "Berangin",
    muddy: "Lapangan Berat / Berlumpur",
  },
  matchStates: {
    level: "Imbang / Kick-Off",
    chasing: "Mengejar Gol",
    protecting: "Jaga Keunggulan (70'+)",
  },
  reasons: {
    styleHighPress:
      "Dasar Pressing Agresif: garis High, pressing All Over, tekel Committed, dan tempo Fast untuk merebut bola di atas.",
    stylePossession:
      "Dasar Kontrol Penguasaan: umpan Short, tempo Slow, dan kebebasan Expressive menjaga penguasaan bola.",
    styleWaitingCounter:
      "Dasar Menunggu & Serangan Balik: blok tengah seimbang menahan di area sendiri lalu melepas serangan Direct dan Fast.",
    styleFullDefensive:
      "Dasar Bertahan Total: blok Deep dan Narrow dengan pressing Own Area dan tekel Cautious mengamankan kotak penalti.",
    styleDirectPhysical:
      "Dasar Umpan Jauh Langsung: bentuk Wide, umpan Long, tekel Committed, dan Early Crosses melewati kepadatan tengah.",
    keepFormation: "Formasi pilihanmu cocok alami dengan pemain kuncimu.",
    altFormation:
      "Ada pemain kunci di luar posisi alami; pertimbangkan pindah ke formasi yang lebih pas.",
    deepLineCounter:
      "Lawan Deep Line: bentuk lebar atau Look For Overlap meregangkan blok rapat.",
    highPressCounter:
      "Lawan High Press: progresi lebih cepat dan langsung melewati pressing lawan.",
    counterAttackGuard:
      "Lawan Counter-Attack: garis bertahan lebih aman dengan Offside Trap OFF membatasi bola terobosan.",
    wingPlayGuard:
      "Lawan Wing Play: bentuk lebih sempit atau fokus Central menutup ruang sayap.",
    centralPossessionCounter:
      "Lawan Central Possession: lebarkan bentuk atau naikkan pressing untuk memutus jalur tengah.",
    longBallGuard:
      "Lawan Long Ball: garis bertahan terkendali menjaga bola kedua di belakang.",
    strongerOpponent:
      "Lawan lebih kuat: mentalitas lebih hati-hati atau blok lebih dalam menyerap tekanan.",
    weakerOpponent:
      "Lawan lebih lemah: mentalitas lebih agresif atau garis lebih tinggi menekan lawan.",
    wetWeather:
      "Lapangan basah: kurangi umpan pendek atau tekel hati-hati untuk mencegah blunder.",
    windyWeather:
      "Berangin: distribusi kiper Short menjaga bola tetap rendah di tanah.",
    muddyWeather:
      "Lapangan berlumpur: umpan Direct atau Long menghindari bola tersangkut di tengah.",
    chasingGoal:
      "Mengejar gol: mentalitas lebih tinggi mendorong lebih banyak pemain ke depan di menit akhir.",
    protectingLead:
      "Jaga keunggulan: Buang Waktu ON membantu menutup sisa waktu pertandingan.",
    creativeCore:
      "Pemain kunci kreatif di tengah/depan mendukung kebebasan Expressive dan umpan Short.",
    fastFrontline:
      "Pemain kunci cepat di tengah/depan mendukung tempo Fast dan serangan vertikal.",
    aerialThreat:
      "Pemain unggul udara di lini depan memungkinkan distribusi kiper Long sebagai target pantulan.",
  },
  warnings: {
    ifIwbClash:
      "Penyerang sayap yang menusuk ke dalam dan Inverted Wing-Back di sisi sama menumpuk di half-space.",
    exposedWingBacks:
      "Dua Wing-Back menyerang di formasi 4 bek tanpa Anchor, DM, atau BWM rawan terkena serangan balik.",
    targetForwardShortPass:
      "Target Forward dipasangkan dengan umpan Short; pertimbangkan Mixed atau Direct untuk memaksimalkan duel udara.",
    highLineTraditionalGk:
      "Garis pertahanan High dengan kiper tradisional rawan bola terobosan; pertimbangkan Sweeper Keeper.",
    highLineCounterRisk:
      "Garis pertahanan High rawan serangan balik/umpan jauh atau kurang kecepatan pelapis di sebelah No-Nonsense CB.",
    lowBlockAllOverPress:
      "Blok Deep atau mentalitas Defensive dengan pressing All Over merusak kekompakan dan menguras stamina.",
    noMidfieldShield:
      "Mentalitas Attacking atau Overload tanpa Anchor, DM, atau BWM menyisakan celah transisi.",
    shortPassHeavyPitch:
      "Umpan Short di lapangan basah atau berlumpur meningkatkan risiko kehilangan bola di build-up.",
    overcrowdedPlaymakers:
      "Tiga atau lebih peran Playmaker berebut bola di area yang sama; ganti salah satu ke pelari atau penahan.",
  },
  rolesPage: {
    title: "PANDUAN PERAN FMM",
    subtitle:
      "Kapan memakai setiap peran di Football Manager Mobile dan kapan menghindarinya.",
    searchPlaceholder: "Cari peran atau posisi (mis. Anchor, MC)...",
    searchLabel: "Cari peran FMM",
    filterAll: "Semua",
    whenToUse: "Kapan dipakai",
    avoidWhen: "Hindari saat",
    pairsWith: "Cocok dipasangkan dengan",
  },
  roleGuides: {
    goalkeeper: {
      name: "Goalkeeper (GK)",
      whenToUse: "Kiper standar dengan garis pertahanan Deep atau Balanced.",
      avoidWhen: "Memakai garis pertahanan High yang butuh kiper penyapu.",
    },
    "sweeper-keeper": {
      name: "Sweeper Keeper (SK)",
      whenToUse:
        "Garis pertahanan High + Offside Trap, atau build-up pendek dari kiper.",
      avoidWhen: "Kiper lambat keluar sarang atau umpannya lemah.",
    },
    "central-defender": {
      name: "Central Defender (CD)",
      whenToUse: "Bek tengah serba bisa yang aman di skema 4 bek atau 3 bek.",
      avoidWhen:
        "Butuh bek pengumpan utama (pasangkan dengan Ball-Playing Defender).",
    },
    "ball-playing-defender": {
      name: "Ball-Playing Defender (BPD)",
      whenToUse:
        "Bek punya Passing dan Vision bagus untuk memulai serangan pendek.",
      avoidWhen: "Menghadapi High Press dengan bek yang ketenangannya rendah.",
    },
    "no-nonsense-centre-back": {
      name: "No-Nonsense Centre-Back (NCB)",
      whenToUse: "Lapangan berlumpur, lawan lebih kuat, atau bek minim teknik.",
      avoidWhen: "Bermain penguasaan bola pendek dari belakang.",
    },
    "full-back": {
      name: "Full-Back (FB)",
      whenToUse:
        "Di belakang Winger/Inside Forward saat butuh keseimbangan bertahan.",
      avoidWhen: "Formasi sempit (4-3-1-2) tanpa penyerang sayap di depannya.",
    },
    "wing-back": {
      name: "Wing-Back (WB)",
      whenToUse:
        "Skema 3 bek atau melakukan overlap di belakang Inside Forward.",
      avoidWhen: "Lawan kuat di Wing Play dan kamu tidak punya DM pelindung.",
    },
    "inverted-wing-back": {
      name: "Inverted Wing-Back (IWB)",
      whenToUse:
        "Dipasangkan dengan Winger murni agar bek masuk membantu tengah.",
      avoidWhen:
        "Penyerang sayap di sisi yang sama juga menusuk ke tengah (Inside Forward).",
    },
    "defensive-midfielder": {
      name: "Defensive Midfielder (DM)",
      whenToUse: "Penyeimbang di depan empat bek.",
      avoidWhen:
        "Butuh jangkar murni (Anchor) atau pengatur serangan dalam (DLP).",
    },
    anchor: {
      name: "Anchor (A)",
      whenToUse:
        "Punya Wing-Back agresif atau Advanced Playmaker yang butuh perlindungan.",
      avoidWhen: "Mengejar gol di menit akhir dengan mentalitas Overload.",
    },
    "deep-lying-playmaker": {
      name: "Deep-Lying Playmaker (DLP)",
      whenToUse:
        "Pengumpan kreatif dari dalam untuk mengatur tempo melawan High Press.",
      avoidWhen: "Tidak ada gelandang perebut bola di sampingnya.",
    },
    "ball-winning-midfielder": {
      name: "Ball-Winning Midfielder (BWM)",
      whenToUse:
        "Pengejar bola agresif untuk melayani Advanced Playmaker atau penyerang.",
      avoidWhen:
        "Menjadi satu-satunya gelandang bertahan (sering meninggalkan pos).",
    },
    "box-to-box-midfielder": {
      name: "Box-to-Box Midfielder (BBM)",
      whenToUse:
        "Gelandang berstamina tinggi penghubung bertahan dan menyerang.",
      avoidWhen: "Stamina dan etos kerja pemain rendah.",
    },
    "central-midfielder": {
      name: "Central Midfielder (CM)",
      whenToUse: "Peran fleksibel menjaga bentuk lini tengah tetap disiplin.",
      avoidWhen: "Butuh kreator khusus (AP) atau perusak serangan (BWM).",
    },
    mezzala: {
      name: "Mezzala (MEZ)",
      whenToUse: "Bergerak ke half-space; efektif di 4-3-3 atau 3-5-2.",
      avoidWhen: "Sudah ada AMC di area half-space yang sama tanpa DM.",
    },
    "advanced-playmaker": {
      name: "Advanced Playmaker (AP)",
      whenToUse:
        "Punya pemain kunci Kreatif di MC/AMC/sayap untuk membongkar Deep Line.",
      avoidWhen: "Lini tengah tidak punya Ball-Winner atau Anchor pelindung.",
    },
    winger: {
      name: "Winger (W)",
      whenToUse:
        "Pemain cepat menyisir garis tepi memberi umpan silang ke Target Forward/Poacher.",
      avoidWhen:
        "Bermain umpan pendek sempit tanpa target duel udara di kotak penalti.",
    },
    "inverted-winger": {
      name: "Inverted Winger (IW)",
      whenToUse:
        "Menusuk ke dalam dengan kaki terkuat untuk umpan atau tembakan.",
      avoidWhen: "Bek sayap di belakangnya memakai peran Inverted Wing-Back.",
    },
    "inside-forward": {
      name: "Inside Forward (IF)",
      whenToUse:
        "Penyerang sayap tajam menusuk kotak penalti; pasangkan dengan Wing-Back.",
      avoidWhen:
        "Pemain lebih suka melepas umpan silang daripada mencetak gol.",
    },
    "shadow-striker": {
      name: "Shadow Striker (SS)",
      whenToUse:
        "AMC agresif menusuk melewati Deep-Lying Forward atau Target Forward.",
      avoidWhen: "Sudah ada dua Poacher/Advanced Forward di kotak penalti.",
    },
    "advanced-forward": {
      name: "Advanced Forward (AF)",
      whenToUse: "Striker cepat dan tajam memimpin lini depan.",
      avoidWhen: "Striker lambat yang lebih cocok memantulkan bola.",
    },
    "deep-lying-forward": {
      name: "Deep-Lying Forward (DLF)",
      whenToUse:
        "Menghubungkan lini tengah dengan Inside Forward atau Shadow Striker.",
      avoidWhen: "Striker tunggal tanpa pelari di sekitarnya.",
    },
    "pressing-forward": {
      name: "Pressing Forward (PF)",
      whenToUse:
        "Taktik High Press / All Over dengan striker berstamina tinggi.",
      avoidWhen: "Bermain Counter / Contain dengan striker malas menekan.",
    },
    poacher: {
      name: "Poacher (P)",
      whenToUse: "Penyelesai peluang di kotak penalti bersama DLF atau Winger.",
      avoidWhen: "Striker tunggal yang dituntut ikut membangun serangan.",
    },
    "target-forward": {
      name: "Target Forward (TF)",
      whenToUse:
        "Striker tinggi kuat duel udara + distribusi kiper Long + Early Crosses.",
      avoidWhen: "Bermain umpan pendek menyusur tanah.",
    },
  },
  summaryPage: {
    title: "RINGKASAN STRATEGI",
    copyButton: "Salin Rencana Laga",
    copied: "Tersalin ke clipboard",
    copyError: "Clipboard diblokir. Salin manual dari pengaturan browser.",
    rolesHeader: "Daftar 11 Peran Pemain",
    instructionsHeader: "Instruksi Tim FMM 2027",
    styleLabel: "Gaya Main",
    contextOffLabel: "Mode gaya dasar (Geseran laga nonaktif)",
    warningsHeader: "Peringatan Aktif",
  },
  settings: {
    title: "PENGATURAN & SETUP",
    languageLabel: "Bahasa Tampilan",
    savedSetups: "Setup Taktik Tersimpan",
    createSetup: "Setup Baru",
    renameSetup: "Ubah nama setup",
    saveName: "Simpan nama",
    duplicateSetup: "Gandakan setup",
    deleteSetup: "Hapus setup",
    setupNamePlaceholder: "Nama setup (mis. Tandang vs Tim Besar)",
    exportJson: "Ekspor Setup JSON",
    importJson: "Impor Setup JSON",
    importSuccess: "Setup berhasil diimpor.",
    importError: "File JSON tidak valid.",
    restoreDemo: "Pulihkan Setup Demo",
    resetAll: "Reset Semua Data Lokal",
    resetConfirm: "Hapus seluruh setup taktik dari browser ini?",
    dataTitle: "Cadangan & Data",
    aboutTitle: "Tentang LINEUPLY",
    aboutDesc:
      "Asisten taktik in-game untuk Football Manager Mobile 2027. Berjalan 100% offline di browser.",
  },
};

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  en,
  id,
};

export function getTranslations(lang: AppLanguage): TranslationDictionary {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
