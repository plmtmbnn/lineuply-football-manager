import type {
  MatchState,
  OpponentStrength,
  OpponentStyle,
  PlayerTrait,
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

export interface TranslationDictionary {
  app: {
    brand: string;
    tagline: string;
    demoBadge: string;
    comingSoon: string;
    fmm2027: string;
    fm2027: string;
  };
  nav: {
    assistant: string;
    roles: string;
    summary: string;
    settings: string;
  };
  assistant: {
    title: string;
    gameSelect: string;
    formationTitle: string;
    fitScore: string;
    noKeyPlayersFit: string;
    topMatchesLabel: string;
    keptPick: string;
    betterFitSuggested: string;
    switchFormation: string;
    keyPlayersTitle: string;
    keyPlayersHint: string;
    addKeyPlayer: string;
    editKeyPlayer: string;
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
    fallbackRoleLabel: string;
    useFallbackBtn: string;
    resetRoleBtn: string;
    warningsTitle: string;
    instructionsTitle: string;
    shapeGroup: string;
    defenceGroup: string;
    attackGroup: string;
    gkGroup: string;
    whyTitle: string;
    emptyTitle: string;
    emptyDesc: string;
    loadDemo: string;
  };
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
    filterAll: string;
    whenToUse: string;
    avoidWhen: string;
  };
  roleGuides: Record<string, RoleGuideEntry>;
  summaryPage: {
    title: string;
    copyButton: string;
    copied: string;
    formationHeader: string;
    rolesHeader: string;
    instructionsHeader: string;
    contextHeader: string;
  };
  settings: {
    title: string;
    languageLabel: string;
    savedSetups: string;
    createSetup: string;
    setupNamePlaceholder: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    restoreDemo: string;
    resetAll: string;
    resetConfirm: string;
    aboutTitle: string;
    aboutDesc: string;
  };
}

const en: TranslationDictionary = {
  app: {
    brand: "LINEUPLY",
    tagline: "In-Game Tactical Assistant",
    demoBadge: "DEMO",
    comingSoon: "Coming Soon",
    fmm2027: "Football Manager Mobile 2027",
    fm2027: "Football Manager 2027",
  },
  nav: {
    assistant: "Assistant",
    roles: "Role Guide",
    summary: "Summary",
    settings: "Settings",
  },
  assistant: {
    title: "TACTICAL ASSISTANT",
    gameSelect: "Game Edition",
    formationTitle: "Formation",
    fitScore: "Key Player Fit",
    noKeyPlayersFit: "Add 3–4 key players to calculate formation fit.",
    topMatchesLabel: "Top matches",
    keptPick: "Your pick fits your key players well.",
    betterFitSuggested: "Better fit available for your key players:",
    switchFormation: "Switch to",
    keyPlayersTitle: "Key Players (3–4+ Best)",
    keyPlayersHint:
      "Store your best 3–4 players so roles & instructions adapt around them.",
    addKeyPlayer: "Add Key Player",
    editKeyPlayer: "Edit Key Player",
    positionLabel: "Position",
    preferredRoleLabel: "Preferred Role",
    autoRole: "Auto (Recommended)",
    traitsLabel: "Standout Traits (max 3)",
    savePlayer: "Save Player",
    cancel: "Cancel",
    scoutWeatherTitle: "Match-Day Scout & Weather",
    useMatchContext: "Apply to Recommendation",
    matchContextOff:
      "Optional — toggle on to adjust recommendations for opponent tactic & weather.",
    matchStateLabel: "Match State",
    opponentStyle: "Opponent Tactic",
    opponentStrength: "Opponent Strength",
    weatherLabel: "Weather Condition",
    pitchTitle: "Recommended Roles on Pitch",
    fallbackRoleLabel: "If player doesn't fit, use:",
    useFallbackBtn: "Use fallback role",
    resetRoleBtn: "Reset to recommended",
    warningsTitle: "Tactical Warnings",
    instructionsTitle: "FMM Team Instructions",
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
    keepFormation:
      "Your chosen formation fits your key players naturally without forcing awkward roles.",
    altFormation:
      "One or more key players are out of position; consider switching to the better-fitting formation.",
    deepLineCounter:
      "Against a Deep Line: widened shape, slower tempo, and Work Into Box + Overlap unlock crowded defences.",
    highPressCounter:
      "Against a High Press: Direct passing, Fast tempo, and Long GK distribution bypass their press.",
    counterAttackGuard:
      "Against Counter-Attack: Deep defensive line and Offside Trap OFF prevent balls in behind.",
    wingPlayGuard:
      "Against Wing Play: Narrower shape and Central passing focus deny flank space.",
    centralPossessionCounter:
      "Against Central Possession: Wide shape, All Over press, and Both Flanks focus stretch their midfield.",
    longBallGuard:
      "Against Long Ball: Deep line and Own Area closing down protect second balls behind your defence.",
    strongerOpponent:
      "Stronger opponent: Counter mentality with compact Deep block absorbs pressure before breaking fast.",
    weakerOpponent:
      "Weaker opponent: Attacking mentality, High line, and All Over press pin them in their half.",
    wetWeather:
      "Wet pitch: Direct passing and Cautious tackling reduce slip mistakes and wet-ball turnovers; Shoot On Sight tests the keeper.",
    windyWeather:
      "Windy conditions: Short passing and Short GK distribution keep the ball on the grass.",
    muddyWeather:
      "Heavy/muddy pitch: Disciplined creativity, Direct passes, and Early Crosses avoid getting stuck in midfield mud.",
    chasingGoal:
      "Chasing goal: Overload mentality, Fast tempo, High line, and All Over press maximize late attacking volume.",
    protectingLead:
      "Protecting lead: Deep block, Own Area press, Offside Trap OFF, and Time Wasting ON close out the game safely.",
    creativeCore:
      "Creative key players unlock Expressive freedom and Short passing combinations.",
    fastFrontline:
      "High-pace key players support Fast tempo and vertical breaks.",
    aerialThreat:
      "Aerial target player enables Long GK distribution as a reliable outlet.",
  },
  warnings: {
    ifIwbClash:
      "Inside Forward and Inverted Wing-Back on the same flank both cut inside, crowding the half-space.",
    exposedWingBacks:
      "Two attacking Wing-Backs in a back 4 without an Anchor, DM, or Ball-Winning Midfielder leaves counter-attack gaps.",
    targetForwardShortPass:
      "Target Forward is paired with Short passing; consider Mixed or Direct passing to use aerial strength.",
    highLineTraditionalGk:
      "High defensive line with a traditional Goalkeeper risks balls in behind; consider Sweeper Keeper.",
  },
  rolesPage: {
    title: "FMM ROLE GUIDE",
    subtitle:
      "When to pick each Football Manager Mobile role and when to avoid it.",
    filterAll: "All",
    whenToUse: "When to use",
    avoidWhen: "Avoid when",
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
        "You have a Creative key player in MC/AMC/AML/AMR to unlock a Deep Line.",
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
    copied: "Copied to clipboard!",
    formationHeader: "Formation & Starting Roles",
    rolesHeader: "11-Slot Role Sheet",
    instructionsHeader: "FMM 2027 Team Instructions",
    contextHeader: "Match Context (Scout & Weather)",
  },
  settings: {
    title: "SETTINGS & SAVED SETUPS",
    languageLabel: "Display Language",
    savedSetups: "Saved Tactical Setups",
    createSetup: "New Setup",
    setupNamePlaceholder: "Setup name (e.g. Away vs Big Club)",
    exportJson: "Export Setup JSON",
    importJson: "Import Setup JSON",
    importSuccess: "Setup imported successfully.",
    importError: "Invalid JSON file or schema.",
    restoreDemo: "Restore Demo Setup",
    resetAll: "Reset All Local Data",
    resetConfirm: "Delete all saved tactical setups from this browser?",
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
    comingSoon: "Segera Hadir",
    fmm2027: "Football Manager Mobile 2027",
    fm2027: "Football Manager 2027",
  },
  nav: {
    assistant: "Asisten",
    roles: "Panduan Peran",
    summary: "Ringkasan",
    settings: "Pengaturan",
  },
  assistant: {
    title: "ASISTEN TAKTIK",
    gameSelect: "Edisi Game",
    formationTitle: "Formasi",
    fitScore: "Kecocokan Pemain Kunci",
    noKeyPlayersFit:
      "Tambahkan 3–4 pemain kunci untuk menghitung kecocokan formasi.",
    topMatchesLabel: "Cocok teratas",
    keptPick: "Formasi pilihanmu sudah cocok untuk pemain kuncimu.",
    betterFitSuggested: "Ada formasi lebih cocok untuk pemain kuncimu:",
    switchFormation: "Ganti ke",
    keyPlayersTitle: "Pemain Kunci (3–4+ Terbaik)",
    keyPlayersHint:
      "Simpan 3–4 pemain terbaikmu agar peran & instruksi tim menyesuaikan mereka.",
    addKeyPlayer: "Tambah Pemain Kunci",
    editKeyPlayer: "Edit Pemain Kunci",
    positionLabel: "Posisi",
    preferredRoleLabel: "Peran Favorit",
    autoRole: "Otomatis (Disarankan)",
    traitsLabel: "Ciri Menonjol (maks 3)",
    savePlayer: "Simpan Pemain",
    cancel: "Batal",
    scoutWeatherTitle: "Scout Lawan & Cuaca",
    useMatchContext: "Terapkan ke Rekomendasi",
    matchContextOff:
      "Opsional — aktifkan untuk menyesuaikan taktik berdasarkan lawan & cuaca.",
    matchStateLabel: "Situasi Laga",
    opponentStyle: "Taktik Lawan",
    opponentStrength: "Kekuatan Lawan",
    weatherLabel: "Kondisi Cuaca",
    pitchTitle: "Rekomendasi Peran di Lapangan",
    fallbackRoleLabel: "Alternatif jika pemain tidak cocok:",
    useFallbackBtn: "Pakai peran alternatif",
    resetRoleBtn: "Kembalikan rekomendasi",
    warningsTitle: "Peringatan Taktik",
    instructionsTitle: "Instruksi Tim FMM",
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
    keepFormation: "Formasi pilihanmu cocok alami dengan pemain kuncimu.",
    altFormation:
      "Ada pemain kunci di luar posisi alami; pertimbangkan pindah ke formasi yang lebih pas.",
    deepLineCounter:
      "Lawan Deep Line: lebarkan bentuk, tempo lebih sabar, dan Work Into Box + Overlap untuk membongkar blok rapat.",
    highPressCounter:
      "Lawan High Press: umpan Direct, tempo Fast, dan distribusi kiper Long untuk melewati pressing.",
    counterAttackGuard:
      "Lawan Counter-Attack: garis bertahan Deep dan Offside Trap OFF agar tidak kecolongan bola terobosan.",
    wingPlayGuard:
      "Lawan Wing Play: rapatkan Width ke Narrow dan fokus umpan Central.",
    centralPossessionCounter:
      "Lawan Central Possession: lebarkan sayap, pressing All Over, dan fokus Both Flanks.",
    longBallGuard:
      "Lawan Long Ball: garis Deep dan Own Area closing down menjaga bola kedua di belakang.",
    strongerOpponent:
      "Lawan lebih kuat: mentalitas Counter dan blok Deep untuk menyerap tekanan.",
    weakerOpponent:
      "Lawan lebih lemah: mentalitas Attacking, garis High, dan pressing All Over.",
    wetWeather:
      "Lapangan basah: umpan Direct dan tekel Cautious mengurangi blunder; Shoot On Sight menguji kiper.",
    windyWeather:
      "Berangin: umpan Short dan distribusi kiper Short agar bola tetap di tanah.",
    muddyWeather:
      "Lapangan berlumpur: kreativitas Disciplined, umpan Direct, dan Early Crosses menghindari bola tersangkut.",
    chasingGoal:
      "Mengejar gol: mentalitas Overload, tempo Fast, garis High, dan pressing All Over untuk menambah serangan.",
    protectingLead:
      "Jaga keunggulan: blok Deep, pressing Own Area, Offside Trap OFF, dan Buang Waktu ON untuk mengamankan skor.",
    creativeCore:
      "Pemain kunci kreatif mendukung kebebasan Expressive dan umpan Short.",
    fastFrontline:
      "Pemain kunci cepat mendukung tempo Fast dan serangan vertikal.",
    aerialThreat:
      "Pemain unggul udara memungkinkan distribusi kiper Long sebagai target pantulan.",
  },
  warnings: {
    ifIwbClash:
      "Inside Forward dan Inverted Wing-Back di sisi yang sama sama-sama menusuk ke tengah dan menumpuk ruang.",
    exposedWingBacks:
      "Dua Wing-Back menyerang di formasi 4 bek tanpa Anchor, DM, atau BWM rawan terkena serangan balik.",
    targetForwardShortPass:
      "Target Forward dipasangkan dengan umpan Short; pertimbangkan Mixed atau Direct untuk memaksimalkan duel udara.",
    highLineTraditionalGk:
      "Garis pertahanan High dengan kiper tradisional rawan bola terobosan; pertimbangkan Sweeper Keeper.",
  },
  rolesPage: {
    title: "PANDUAN PERAN FMM",
    subtitle:
      "Kapan memakai setiap peran di Football Manager Mobile dan kapan menghindarinya.",
    filterAll: "Semua",
    whenToUse: "Kapan dipakai",
    avoidWhen: "Hindari saat",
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
    copied: "Tersalin ke clipboard!",
    formationHeader: "Formasi & Peran Inti",
    rolesHeader: "Daftar 11 Peran Pemain",
    instructionsHeader: "Instruksi Tim FMM 2027",
    contextHeader: "Konteks Laga (Scout & Cuaca)",
  },
  settings: {
    title: "PENGATURAN & SETUP",
    languageLabel: "Bahasa Tampilan",
    savedSetups: "Setup Taktik Tersimpan",
    createSetup: "Setup Baru",
    setupNamePlaceholder: "Nama setup (mis. Tandang vs Tim Besar)",
    exportJson: "Ekspor Setup JSON",
    importJson: "Impor Setup JSON",
    importSuccess: "Setup berhasil diimpor.",
    importError: "File JSON tidak valid.",
    restoreDemo: "Pulihkan Setup Demo",
    resetAll: "Reset Semua Data Lokal",
    resetConfirm: "Hapus seluruh setup taktik dari browser ini?",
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
