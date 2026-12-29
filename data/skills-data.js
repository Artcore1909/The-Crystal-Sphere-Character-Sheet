    const availableBackgroundSkillsList = [
        "Level Headed", "Appraise", "Butcher & Grow Crops", "Common Weapons", "Craft",
        "Drive Cart", "Fish", "Handle Domestic Animal", "Handle Wild Animal", "Hunt & Forage",
        "Research", "Sail Boat", "Sleuthing", "Street Smarts", "Survival", "Tracking",
        "Trade", "Use & Make Rope", "Vim, Vigor, & Vitality"
    ];

    // Master list of available Conjuration elements
    const availableConjurationDisciplines = ["Acid", "Air", "Earth", "Ice", "Umbra", "Water"];
  
    // Complete sub-skill elements index for all 6 core Conjuration branches
    const availableConjurationSubSkills = {
        "Acid": ["Acid Splash", "Acid Spray", "Acid Rain", "Commodity: Acid"],
        "Air": ["Bubble", "Down Draft", "Gust of Wind", "Wall of Wind", "Living Air"],
        "Earth": ["Stone Fist", "Rend Earth", "Stone Wall", "Living Stone", "Commodity: Earth"],
        "Ice": ["Icicle", "Ice Armor", "Ice Wall", "Commodity: Ice"],
        "Umbra": ["Umbral Blade", "Malignant Shade", "Umbral Passage", "Living Shadow", "Commodity: Shade"],
        "Water": ["Jetstream", "Water Shield", "Commodity: Water", "Living Water"]
    };
  
      // Master list of available Knowledge fields for the Guild: Sages dropdown selectors
    const availableSagesLoresList = [
        "Arcana", "Architecture", "Biology", "Botany", "Cosmology",
        "Chthnology", "Engineering", "Ethnology", "Geography", "History",
        "Mathematics", "Medicine", "Physics", "Pneumonology", "Theology",
        "New Language"
    ];
  
  // Master registry of Clairvoyance methodologies across the Crystal Sphere
const availableClairvoyanceMethodsList = [
    "Augury", "Anthropomancy [Occult]", "Astromancy", "Bibliomancy", 
    "Cartomancy", "Chiromancy", "Crystallomancy", "Osteomancy", "Oneiromancy"
];

  // Master registry of Interlocution sub-disciplines available to pick from
const availableInterlocutionSkillsList = [
    "Coerce & Intimidate", "Etiquette", "Goad", "Haggle", "Improvise",
    "Interrogate & Torture", "Intimate", "Lie", "Orate", "Persuade"
];

   const availableLanguagesPool = [
    "Aquoi", "Dwarven", "Euskal", "Elven", "Ilioniki", "Imperial", 
    "Meso-daar", "al-Lazha", "Ringi", "Sylvan", "Vriit", "Screech and Song", 
    "Darktounge", "Draconic", "Old Dwarven", "Entish", "Fey", "Fire Giant", 
    "Frost Giant", "Hill Giant", "Island Giant", "Orcish", "Trollish", 
    "Antaeonic", "Caniviric", "Feliviric", 
    "Piscean", "Crocutan", "Pithecan", 
    "Saurian", "Tauric", "Nagian", 
    "Scorpionic", "Weftic"
 ];

const nonCastSkillsData = [
  { name: "Appraise", aspects: ["ACT", "INT"] },
  { name: "Arcana", aspect: "INT" },
  { name: "Arc-bows", aspect: "Var." },
  { name: "Architecture", aspect: "INT" },
  { name: "Avoidance", aspect: "DEX" },
  { name: "Balance", aspect: "STR" },
  { name: "Bardic Knowledge", aspect: "INT" },
  { name: "Biology", aspect: "INT" },
  { name: "Botany", aspect: "INT" },
  { name: "Brutal Weapons", aspect: "Var." },
  { name: "Butcher", aspect: "INT" },
  { name: "Charge", aspect: "STR" },
  { name: "Climb", aspect: "STR" },
  { name: "Coerce", aspects: ["STR", "VER"] },
  { name: "Common Weapons", aspect: "Var." },
  { name: "Cosmology", aspect: "INT" },
  { name: "Craft", aspects: ["DEX", "INT"] },
  { name: "Chthnology", aspect: "INT" },
  { name: "Direction Sense", aspect: "ACT" },
  { name: "Disarm Traps", aspect: "DEX" },
  { name: "Disbelieve Illusion", aspect: "ACT" },
  { name: "Discern Lie", aspect: "ACT" },
  { name: "Disguise", aspect: "VER" },
  { name: "Drive Cart", aspects: ["ACT", "DEX"] },
  { name: "Empathy", aspect: "ACT" },
  { name: "Engineering", aspect: "INT" },
  { name: "Escape", aspect: "DEX" },
  { name: "Ethnology", aspect: "INT" },
  { name: "Etiquette", aspects: ["ACT", "INT"] },
  { name: "Equestrianism", aspect: "VER" },
  { name: "Feel", aspect: "ACT" },
  { name: "Fish", aspects: ["DEX", "INT"] },
  { name: "Forage", aspects: ["ACT", "INT"] },
  { name: "Forgery", aspects: ["INT", "VER"] },
  { name: "Geography", aspect: "INT" },
  { name: "Goad", aspects: ["ACT", "VER"] },
  { name: "Grapple", aspects: ["DEX", "STR"] },
  { name: "Grow Crops", aspect: "INT" },
  { name: "Haggle", aspect: "VER" },
  { name: "Handle Domestic Animal", aspect: "ACT" },
  { name: "Handle Wild Animal", aspect: "ACT" },
  { name: "Hide", aspect: "DEX" },
  { name: "History", aspect: "INT" },
  { name: "Hunt", aspects: ["ACT", "DEX"] },
  { name: "Improvise", aspect: "VER" },
  { name: "Interrogate", aspects: ["ACT", "VER"] },
  { name: "Intimate", aspects: ["INT", "VER"] },
  { name: "Intimidate", aspects: ["STR", "VER"] },
  { name: "Jump", aspect: "STR" },
  { name: "Lie", aspect: "VER" },
  { name: "Listen", aspect: "ACT" },
  { name: "Make Rope", aspects: ["DEX", "INT"] },
  { name: "Mathematics", aspect: "INT" },
  { name: "Medicine", aspect: "INT" },
  { name: "Orate", aspects: ["ACT", "VER"] },
  { name: "Performance", aspect: "VER" },
  { name: "Persuade", aspect: "VER" },
  { name: "Physics", aspect: "INT" },
  { name: "Pick Locks", aspect: "DEX" },
  { name: "Pneumonology", aspect: "INT" },
  { name: "Positioning", aspect: "ACT" },
  { name: "Pugil Weapons", aspect: "Var." },
  { name: "Research", aspect: "INT" },
  { name: "Run", aspect: "STR" },
  { name: "Sail Boat", aspects: ["ACT", "DEX"] },
  { name: "Search", aspects: ["ACT", "INT"] },
  { name: "Set Traps", aspect: "DEX" },
  { name: "Shield Bash", aspect: "STR" },
  { name: "Shrewd Weapons", aspect: "Var." },
  { name: "Sleight of Hand", aspect: "DEX" },
  { name: "Sleuthing", aspects: ["ACT", "INT"] },
  { name: "Smell", aspect: "ACT" },
  { name: "Smuggling", aspect: "ACT" },
  { name: "Sneak", aspect: "DEX" },
  { name: "Spot", aspect: "ACT" },
  { name: "Street Smarts", aspect: "INT" },
  { name: "Survival", aspect: "ACT" },
  { name: "Swim", aspect: "STR" },
  { name: "Taste", aspect: "ACT" },
  { name: "Theology", aspect: "INT" },
  { name: "Torture", aspects: ["STR", "VER"] },
  { name: "Tracking", aspect: "ACT" },
  { name: "Trade", aspects: ["DEX", "INT"] },
  { name: "Trip", aspects: ["DEX", "STR"] },
  { name: "Use Rope", aspects: ["DEX", "INT"] }
];

const castSkillsData = [
  { name: "Abjuration", aspect: "VER" },
  { name: "Arcane Force", aspect: "VER" },
  { name: "Battle Magic: Darkness", aspect: "VER" },
  { name: "Battle Magic: Fire", aspect: "VER" },
  { name: "Battle Magic: Frost", aspect: "VER" },
  { name: "Battle Magic: Light", aspect: "VER" },
  { name: "Battle Magic: Lightning", aspect: "VER" },
  { name: "Battle Magic: Thunder", aspect: "VER" },
  { name: "Bewitchment", aspect: "VER" },
  { name: "Conjuration", aspect: "VER" },
  { name: "Divination", aspect: "ACT" },
  { name: "Druidism", aspect: "VER" },
  { name: "Esoteric", aspect: "VER" },
  { name: "Holy Radiance", aspect: "VER" },
  { name: "Illusion", aspect: "VER" },
  { name: "Innate Sorcery", aspect: "VER" },
  { name: "Ki Strike", aspect: "VER" },
  { name: "Necromancy", aspect: "VER" },
  { name: "Summoning", aspect: "VER" },
  { name: "Temple", aspect: "VER" },
  { name: "Thaumaturgy", aspect: "VER" },
  { name: "Zoomancy", aspect: "VER" }
];

const varOptions = [
  "DEX", 
  "DEX + 1/2 DEX", 
  "Dex + 1/2 STR", 
  "STR", 
  "STR + 1/2 STR", 
  "STR + 1/2 Dex", 
  "1/2 (DEX + STR)"
];

const masterTreeAutoCheckMap = {
  // Choice Driven Categories (Handled dynamically via separate dropdown selections)
  "background": [],     
  "interlocution": [],  
  "guild: sages": [],   

  // Progressive Level Milestones
  "athleticism": [
    ["Run", "Charge"],                   // Level 1
    ["Balance", "Climb", "Jump", "Swim"] // Level 2
  ],
  
  "observation": [          
    ["Listen", "Feel", "Spot", "Search", "Smell", "Taste"], // Level 1
    ["Empathy", "Discern Lie"], // Level 2
    [],                                  // Level 3 (Empty)
    ["Direction Sense"],                 // Level 4
    ["Disbelieve Illusion"]              // Level 5
  ],

  "stealth": [
    ["Hide", "Sneak"],           // Level 1
    ["Escape"],         // Level 2
    ["Sleight of Hand"],// Level 3
    ["Disguise"],       // Level 4
    ["Pick Locks", "Set Traps", "Disarm Traps"],     // Level 5
    ["Smuggling"],      // Level 6
    ["Forgery"]         // Level 7
  ],
  
  // Combat Specializations
  "arc-bows": [["Arc-bows"]],
  "brutal weapons": [["Brutal Weapons"]],
  "defense": [
    ["Avoidance", "Positioning", "Shield Bash"],   // Level 1
  ],
  "equestrianism": [
    ["equestrianism"], // Level 1
  ],
  "pugilism": [
    ["Pugil Weapons"], // Level 1
    [],                         // Level 2
    ["Grapple"],       // Level 3
    ["Trip"]           // Level 4
  ],
  "shrewd weapons": [["Shrewd Weapons"]],

  // Guild Profiles
  "guild: esoteric": [["Arcana"], ["Esoteric"]],
  "guild: temple": [["Theology"], ["Temple"]],
  "guild: troupe": [["Performance"], ["Bardic Knowledge"]],
  
  // Individual Casting Trees
  "abjuration": [["Abjuration"]],
  "arcane force": [["Arcane Force"]],
  "battle magic: darkness": [["Battle Magic: Darkness"]],
  "battle magic: fire": [["Battle Magic: Fire"]],
  "battle magic: frost": [["Battle Magic: Frost"]],
  "battle magic: light": [["Battle Magic: Light"]],
  "battle magic: lightning": [["Battle Magic: Lightning"]],
  "battle magic: thunder": [["Battle Magic: Thunder"]],
  "bewitchment": [["Bewitchment"]],
  "conjuration": [["Conjuration"]],
  "divination": [["Divination"]],
  "esoteric": [["Esoteric"]],
  "druidism": [["Druidism"]],
  "illusion": [["Illusion"]],
  "innate sorcery": [["Innate Sorcery"]],
  "summoning": [["Summoning"]],
  "thaumaturgy": [["Thaumaturgy"]],
  "temple": [["Temple"]],
  "zoomancy": [["Zoomancy"]],
  "occult: necromancer": [["Necromancy"]],
  "paragon: ki master": [["Ki Strike"]],
  "paragon: paladin": [["Holy Radiance"]]
};

    const skillAbilitiesRegistry = {
    // --- Common Skills ---
    "background": {
        description: "Vestigle skills, crafts, and trades indicative of your life before adventuring.",
        levels:    [
        "Level Headed", "Appraise", "Butcher & Grow Crops", "Common Weapons", "Craft",
        "Drive Cart", "Fish", "Handle Domestic Animal", "Handle Wild Animal", "Hunt & Forage",
        "Research", "Sail Boat", "Sleuthing", "Street Smarts", "Survival", "Tracking",
        "Trade", "Use & Make Rope", "Vim, Vigor, & Vitality"
    ]
},
    "athleticism": {
        description: "Skills relating to your honed athletic prowess and vigor.",
        levels:    [
        "Run & Charge", "Balance, Climb, Jump, & Swim", "Higher Balance, Climb, & Swim Pace", "Vitality Increase", "Regeneration"
    ]
},
    "interlocution": {
        description: "The art of knowing what to say, what not to say, and how to say many things and nothing all at once.",
        levels:    [
        "Coerce & Intimidate", "Etiquette", "Goad", "Haggle", "Improvise",
        "Interrogate & Torture", "Intimate", "Lie", "Orate", "Persuade"
    ]
},
    "observation": {
        description: "Skills relating to your sharpened mental faculties and inescapable vigilance.",
        levels:    [
        "Listen, Feel, Search, Spot, Smell, & Taste", "Empathy & Discern Lie", "Quickness of Mind", "Direction Sense", "Disbelieve Illusion", "Mana Increase", "Alertness"
    ]
},
    "stealth": {
        description: "The art of being undetected and the craft of artful misdirection.",
        levels:    [
        "Hide & Sneak", "Escape", "Sleight of Hand", "Disguise", "Pick Locks & Set/Disarm Traps", "Smuggling", "Forgery", "Backstab"
    ]
},
    "arc-bows": {
        description: "The mastery and handling of all manner of bows and firearms.",
        levels:    [
        "Arc-bows", "Aim", "Melee Shot", "Aim", "Arc-bow Tactics"
    ]
},
    "brutal weapons": {
        description: "Mastery of heavy impact and bludgeoning arms, relying on sheer force over precision.",
        levels:    [
        "Brutal Weapons", "Extra Damage", "Parry & Ripost", "Extra Damage", "Brutal Tactics"
    ]
},
    "defense": {
        description: "The art of getting the hell out of the way and keeping your head on your shoulders.",
        levels:    [
        "Avoidance, Total Defense, Positioning, & Shield Bash"
    ]
},
    "dual-wielding": {
        description: "No one ever told you what a shield was for, so now you kill with both hands.",
        levels:    [
        "Dual-Wielding", "No Shield? No Problem", "Gauche Feint"
    ]
},
    "equestrianism": {
        description: "Whoever said dog is man's best friend has never tried to saddle up a greyhound. The art of using a mount to cheese the fight.",
        levels:    [
        "Mounted Attack", "Beast Attack", "Equestrian Tactics"
    ]
},
    "pugilism": {
        description: "Long weapons are nice, but if you don't know how to fight hand-to-hand, you'll find yourself on your back with a knife in your visor.",
        levels:    [
        "Pugil Weapons", "Quickness of Body", "Grapple", "Trip", "Opportune Strike"
    ]
},
    "shrewd weapons": {
        description: "Mastery of all that is long and sharp and the art of knowing where and how to stick it.",
        levels:    [
        "Shrewd Weapons", "Accuracy", "Parry & Ripost", "Extra Damage", "Shrewd Tactics"
    ]
},
    "skill training": {
        description: "In-depth training of one specific skill, spell, or attack.",
        levels:    [
        "Extra Training"
    ]
},

    // --- Guild & Cast Skills ---
    "guild: esoteric": {
        description: "The school of magic concerned with the flow of Aether. Produces indigo light when divined.",
        requirements: "College Initiate",
        levels:    [
        "Arcana & New Language", "Arcane Mark", "Transfer Mana", "Dispel Magic", "Tongues", "Teleport"
    ]
},
    "guild: sages": {
        description: "All skills of scholastic interest and academic pursuit.",
        levels:    [
        "Arcana", "Architecture", "Biology", "Botany", "Cosmology",
        "Chthnology", "Engineering", "Ethnology", "Geography", "History",
        "Mathematics", "Medicine", "Physics", "Pneumonology", "Theology",
        "New Language", "Scholar", "Professor"
    ]
},
    "guild: temple": {
        description: "Foundational training for all servants of the pantheon. Produces alabaster light when divined.",
        requirements: "Temple Acolyte",
        levels:    [
        "Theology, Patron Deity, Mandatum Divinum, Bless, & New Language", "Dismiss Undead", "Wraithstrike", "Divine Judgement", "Divine Wrath", "Commune"
    ]
},
    "guild: troupe": {
        description: "The prerequisite skillset and the resultant benefits of living on the road and from the patron's purse",
        requirements: "Troupe Neophyte",
        levels:    [
        "Performance", "Bardic Knowledge", "Wyrdsinger"
    ]
},
    "abjuration": {
        description: "The school of magic concerned with the mitigation of harm. Produces cobolt blue light when divined.",
        levels:    [
        "Arcane Armor", "Picket Line", "Sanctum", "Abjure Creature", "Abjure Energy", "Abjure Wound", "Arcane Seal", "Abjure Death"
    ]
},
    "arcane force": {
        description: "The school of magic concerned with weaving explosive and impenatrable force from the Aether. Produces white light when divined.",
        requirements: "College Initiate",
        levels:    [
        "Arcane Dart", "Shockwave", "Arcane Wall", "Arcane Vortex"
    ]
},
    "battle magic: darkness": {
        description: "The school of magic concerned with weaving darkness from the Aether. Produces charcoal light when divined.",
        requirements: "College Initiate (Lvl 3+); Ethnos: Darkfolk",
        levels:    [
        "Orb of Darkness", "Dark Mantle", "Ball of Darkness", "Veil of Darkness", "Tendril of Darkness", "Dark Strike", "Foreboding Darkness", "Living Darkness"
    ]
},
    "battle magic: fire": {
        description: "The school of magic concerned with weaving fire from the Aether. Produces crimson light when divined.",
        requirements: "College Initiate (Lvl 3+)",
        levels:    [
        "Fire Sting", "Fire Corona", "Fireball", "Fire Wall", "Firebolt", "Fire Strike", "Intense Flames", "Living Flame"
    ]
},
    "battle magic: frost": {
        description: "The school of magic concerned with weaving frost from the Aether. Produces ice blue light when divined.",
        requirements: "College Initiate (Lvl 3+)",
        levels:    [
        "Frostbite", "Frostshield", "Frost Blast", "Frost Wall", "Coldsnap", "Frost Strike", "Intense Cold", "Living Frost"
    ]
},
    "battle magic: light": {
        description: "The school of magic concerned with weaving light from the Aether. Produces gold light when divined.",
        requirements: "College Initiate (Lvl 3+)",
        levels:    [
        "Arrow of Light", "Halo", "Flashbang", "Wall of Light", "Flash of Light", "Light Strike", "Searing Light", "Living Light"
    ]
},
    "battle magic: lightning": {
        description: "The school of magic concerned with weaving lightning from the Aether. Produces cyan light when divined.",
        requirements: "College Initiate (Lvl 3+)",
        levels:    [
        "Static Discharge", "Static Aura", "Lightning Blast", "Wall of Lightning", "Lightning Bolt", "Lightning Strike", "High Voltage", "Living Lightning"
    ]
},
    "battle magic: thunder": {
        description: "The school of magic concerned with weaving thunder from the Aether. Produces slate grey light when divined.",
        requirements: "College Initiate (Lvl 3+)",
        levels:    [
        "Transient Noise", "Shroud of Thunder", "Sonic Boom", "Wall of Thunder", "Rolling Thunder", "Thunder Strike", "Deafening Thunder", "Living Thunder"
    ]
},
    "bewitchment": {
        description: "The school of magic concerned with the manipulation of others. Produces magenta light when divined.",
        levels:    [
        "Charm Person", "Confusion", "Drain Vitality", "Command", "Sleep", "Geas"
    ]
},
    "conjuration": {
        description: "The school of magic concerned with weaving matter from the Aether. Produces opalescent light when divined.",
        levels:    [
        "Conjured Light", "Sustenance", "Cobweb", "Darkness", "Discipline: Acid", "Discipline: Air",
        "Discipline: Earth", "Discipline: Ice", "Discipline: Umbra", "Discipline: Water"
    ]
},
    "divination": {
        description: "The school of magic concerned with seeing through the Aether. Produces silver light when divined.",
        levels:    [
        "Detect Magic", "Detect Thoughts", "Locate", "Analyze", "Clairvoyance"
    ]
},
    "druidism": {
        description: "The school of magic concerned with manipulating nature. Produces forest green light when divined.",
        requirements: "Milieu: Tribal; Setting: Tribal / Wild; or Upbringing: Wild",
        levels:    [
        "Whispering Leaves", "Summon Animal", "Speak with Animal", "Barkskin", "Enthrall Animal", "Animal Form", "Wall of Thorns", "Entangle"
    ]
},
    "illusion": {
        description: "The school of magic concerned with imitation and obscuration. Produces teal light when divined.",
        levels:    [
        "Blur", "Invisibility", "Change/Render Image", "Change/Render Sound", "Fearsome Form", "Alluring Form", "Impersonate", "Mirage"
    ]
},
    "innate sorcery": {
        description: "The inherent ability some have to channel the Aether directly. Produces crimson-gold light when divined.",
        levels:    [
        "Manaburst, Mana Sting, Mana Bullet, & Manawall", "Mana Shield", "Sense Mana", "Rend Mana"
    ]
},
    "summoning": {
        description: "The school of magic concerned with the manipulation of the spirit. Produces black light when divined.",
        levels:    [
        "Private Hallway", "Private Chest", "Summon Spirit", "Trap Soul", "Summon Pneumon", "Bind Pneumon/Spirit", "Possess Other", "Private Sanctum"
    ]
},
    "thaumaturgy": {
        description: "The school of magic concerned with the fine manipulation of Aetherial force. Produces white light when divined.",
        levels:    [
        "Phantom Steed", "Cooperative Casting", "Arcane Lock", "Throw Weapon", "Etch Rune", "Levitate", "Alter Speed", "Force Choke"
    ]
},
    "zoomancy": {
        description: "The school of magic concerened with life. Produces viridian light when divined.",
        levels:    [
        "Stabilize", "Heal Wounds", "Inflict Wounds", "Purify", "Resurrection"
    ]
},

    // --- Rank 3+ Masteries ---
    "mastery: abjuror": {
        description: "In-depth mastery of the abjurative arts indicative of deep, contemplative study.",
        requirements: "Rank 3+; Abjuration (8)",
        levels:    ["Improved Sanctum", "Indomitable", "True Abjuration"
    ]
},
    "mastery: arcanist": {
        description: "In-depth mastery of the gross manipulation of vis arcana.",
        requirements: "Rank 3+; Arcane Force (5); Guild: Esoteric (6)",
        levels:    ["Improved Force", "Inexhaustible", "True Force"
    ]
},
    "mastery: battlemage": {
        description: "In-depth mastery of Aetherial energy.",
        requirements: "Rank 3+; Any Two Battle Magics (5)",
        levels:    ["Spellstorm", "Larger Effect", "Largest Effect"
    ]
},
    "mastery: conjuror": {
        description: "In-depth mastery of weaving matter from the Aether.",
        requirements: "Rank 3+; Conjuration (10)",
        levels:    ["Spell Fusion", "Transmutation"
    ]
},
    "mastery: deific boon": {
        description: "The elevation of a lay priest into a conduit of his God.",
        requirements: "Rank 3+; Guild: Temple (6)",
        levels:    ["Deific Boon", "Break Curse"
    ]
},
    "mastery: druid": {
        description: "In-depth mastery of the natural and primative magics.",
        requirements: "Rank 3+; Druidism (8)",
        levels:    ["Beast Whisperer", "Improved Animal Form", "Beast Form"
    ]
},
    "mastery: diviner": {
        description: "In-depth mastery of the art of divination.",
        requirements: "Rank 3+; Divination (5)",
        levels:    ["Telepathy", "Keen", "Inexhaustible"
    ]
},
    "mastery: dual-wielder": {
        description: "The tornadic mastery of dual-wielding.",
        requirements: "Rank 3+; Dual-Wielding (3)",
        levels:    ["Dual-Wield Tactics", "Fencer", "Ambidexter"
    ]
},
    "mastery: illusionist": {
        description: "In-depth mastery of the art of making things appear other than they are.",
        requirements: "Rank 3+; Illusion (8)",
        levels:    ["Obscuration", "Obscured Casting", "Illusory Spell"
    ]
},
    "mastery: jäger": {
        description: "Mastery of the bow to the point of legendary prowess.",
        requirements: "Rank 3+; Arc-Bows (5)",
        levels:    ["Multi-shot", "Ghost Arrow", "Burst Shot"
    ]
},
    "mastery: pugilist": {
        description: "In-depth mastery of the martial arts.",
        requirements: "Rank 3+; Pugilism (5)",
        levels:    ["Elusive", "Martial Prowess", "Viper Strike"
    ]
},
    "mastery: professor": {
        description: "In-depth mastery of many fields of study.",
        requirements: "Rank 3+; Sage; Guild: Sages (8)",
        levels:    ["Dazzle 'Em", "Baffle 'Em", "Polyglot"
    ]
},
    "mastery: scutifer": {
        description: "You really know how to keep your head on your shoulders.",
        requirements: "Rank 3+; Defense (1)",
        levels:    ["Shield Tactics", "Spatial Awareness", "Shield Mastery"
    ]
},
    "mastery: summoner": {
        description: "In-depth mastery of the spirit.",
        requirements: "Rank 3+; Summoning (8)",
        levels:    ["Improved Possess Other", "Indomitable", "Improved Summoning"
    ]
},
    "mastery: thaumaturgist": {
        description: "In-depth mastery of the fine manipulation of vis arcana.",
        requirements: "Rank 3+; Thaumaturgy (8)",
        levels:    ["Improved Levitation", "Glyph", "Haste"
    ]
},
    "mastery: zweihänder": {
        description: "In-depth mastery of the art of swinging a really big weapon.",
        requirements: "Rank 3+; Butal or Shrewd Weapons (5)",
        levels:    ["Two-hander Tactics", "Quick Strike", "Fortitudinous"
    ]
},
    "mastery: skill training": {
        description: "In-depth mastery of a specific skill, spell, or attack.",
        requirements: "Rank 3+; Skill Training: Any",
        levels:    ["Skill Mastery"
    ]
},

    // --- Occult & Paragon Paths ---
    "mandatory: manathrall": {
        description: "The unfortunate end for all sorcerors.",
        requirements: "Rank 3+; Innate Sorcery (4)",
        levels:    ["Mana Sickness"
    ]
},
    "occult: necromancer": {
        description: "The product of a lifelong search for eternal life: put your soul in a dead body because you can't die if you're already dead (well, you can, but there are lots of dead bodies lying around).",
        requirements: "Rank 3+; Zoomancy (5); Summoning (6)",
        levels:    ["Animate Dead", "Enthrall Undead", "Rend Life", "Rend Soul"
    ]
},
    "occult: woodswitch": {
        description: "Another adit to immortality and immense power, the path of the woodswitch is nightmarishly brutal.",
        requirements: "Rank 3+; Bewitchment (6)",
        levels:    ["Curse", "Beguiling", "Undying"
    ]
},
    "paragon: arcane warrior": {
        description: "A fusion of battle magic and old fashioned fighting, arcane warriors are the elite fighting force of the Guild Esoteric.",
        requirements: "Rank 3+; Abjuration (1); Illusion (1); Battle Magic: Any (2)",
        levels:    ["Arcane Assault", "Arcane Defense", "Arcane Surge"
    ]
},
    "paragon: assassin": {
        description: "Nobody likes you (but you're really good at killing them, so there's that).",
        requirements: "Rank 3+; Stealth (8)",
        levels:    ["Improved Stealth", "Trained Assassin", "Sniper"
    ]
},
    "paragon: ki master": {
        description: "In seeming defiance of all the Guild Esoteric knows of the Aether, instead of weaving it, you weave yourself into and through it to great effect.",
        requirements: "Rank 3+; Athleticism (5); Observation (7); Pugilism (5)",
        levels:    ["Ki Strike", "Bukūjutsu", "Wu Xiang"
    ]
},
    "paragon: knight": {
        description: "You have followed the path of immense discipline and now reap the benefits of unparalled combat prowess.",
        requirements: "Rank 3+; Brutal or Shrewd Weapons (5); Arc-Bow (1); Defense (1); Equestrianism (3)",
        levels:    ["Martial Training", "Meditative Healing", "Killing Machine"
    ]
},
    "paragon: paladin": {
        description: "The warriors of the Temple and enforcers of the Ecclesiastical Peace, keeping pneumons, the undead, and michieveous spirits at bay.",
        requirements: "Rank 3+; Brutal or Shrewd Weapons (5); Defense (1); Temple (1); Patron Deity: Any",
        levels:    ["Holy Strike", "Wraithguard", "Holy Radiance"
    ]
},
    "restricted: evocatus": {
        description: "The elite wariors of the empire, hand chosen by the Emperor and affirmed by both the Ecclesiarch and the Grand Arcanist.",
        requirements: "Rank 3+; ",
        levels:    ["Obedience", "Supreme Training", "Dissever"
    ]
},
};

    const guildCastSkillLevelCaps = {"guild: esoteric":         { maxLevel: 6,  isPackage: false, costPerLevel: 6 },
        "guild: sages":            { maxLevel: 16, isPackage: false, costPerLevel: 6 },
        "guild: temple":           { maxLevel: 6,  isPackage: false, costPerLevel: 6 },
        "guild: troupe":           { maxLevel: 3,  isPackage: false, costPerLevel: 6 },
        "abjuration":              { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "arcane force":            { maxLevel: 4,  isPackage: false, costPerLevel: 6 },
        "battle magic: darkness": { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "battle magic: fire":      { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "battle magic: frost":     { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "battle magic: light":     { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "battle magic: lightning": { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "battle magic: thunder":   { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "bewitchment":             { maxLevel: 6,  isPackage: false, costPerLevel: 6 },
        "conjuration":             { maxLevel: 14,  isPackage: false, costPerLevel: 6 },
        "divination":              { maxLevel: 5,  isPackage: false, costPerLevel: 6 },
        "druidism":                { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "illusion":                { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "innate sorcery":          { maxLevel: 4,  isPackage: false, costPerLevel: 6 },
        "summoning":               { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "thaumaturgy":             { maxLevel: 8,  isPackage: false, costPerLevel: 6 },
        "zoomancy":                { maxLevel: 5,  isPackage: false, costPerLevel: 6 }
    };
    
    // Defines structural level caps and costs. Infinity removes the max levels limit constraint organically.
    const commonSkillLevelCaps = {
        "background":     { maxLevel: 19, costPerLevel: 6 }, 
        "athleticism":    { maxLevel: 5, costPerLevel: 6 }, 
        "interlocution":  { maxLevel: 10, costPerLevel: 6 }, 
        "observation":    { maxLevel: 7, costPerLevel: 6 }, 
        "stealth":        { maxLevel: 8, costPerLevel: 6 },
        "arc-bows":       { maxLevel: 5, costPerLevel: 6 },
        "brutal weapons": { maxLevel: 5, costPerLevel: 6 },
        "defense":        { maxLevel: 1, costPerLevel: 6 },
        "dual-wielding":  { maxLevel: 3, costPerLevel: 6 },
        "equestrianism":  { maxLevel: 3, costPerLevel: 6 },
        "pugilism":       { maxLevel: 5, costPerLevel: 6 },
        "shrewd weapons": { maxLevel: 5, costPerLevel: 6 }, 
        "skill training": { maxLevel: 99, costPerLevel: 6 },
        "custom skills":  { maxLevel: Infinity, costPerLevel: 1 }, // Custom Skills box (1 Exp. per point, no levels)

    // Rank 3+ Advanced Mastery Level Caps
    "mastery: abjuror":      { maxLevel: 3, costPerLevel: 12 },
    "mastery: arcanist":      { maxLevel: 3, costPerLevel: 12 },
    "mastery: battlemage":    { maxLevel: 3, costPerLevel: 12 },
    "mastery: conjuror":      { maxLevel: 2, costPerLevel: 12 },
    "mastery: deific boon":   { maxLevel: 2, costPerLevel: 12 },
    "mastery: druid":         { maxLevel: 3, costPerLevel: 12 },
    "mastery: diviner":       { maxLevel: 3, costPerLevel: 12 },
    "mastery: dual-wielder":  { maxLevel: 3, costPerLevel: 12 },
    "mastery: illusionist":   { maxLevel: 3, costPerLevel: 12 },
    "mastery: jäger":         { maxLevel: 3, costPerLevel: 12 },
    "mastery: pugilist":      { maxLevel: 3, costPerLevel: 12 },
    "mastery: professor":     { maxLevel: 3, costPerLevel: 12 },
    "mastery: scutifer":      { maxLevel: 3, costPerLevel: 12 },
    "mastery: skill training": { maxLevel: 99, costPerLevel: 12 },
    "mastery: summoner":      { maxLevel: 3, costPerLevel: 12 },
    "mastery: thaumaturgist": { maxLevel: 3, costPerLevel: 12 },
    "mastery: zweihänder":    { maxLevel: 3, costPerLevel: 12 },

    // Occult Paths Level Caps
    "occult: manathrall":     { maxLevel: 1, costPerLevel: 12 },
    "occult: necromancer":    { maxLevel: 4, costPerLevel: 12 },
    "occult: woodswitch":     { maxLevel: 3, costPerLevel: 12 },

    // Paragon Path Level Caps
    "paragon: arcane warrior": { maxLevel: 3, costPerLevel: 12 },
    "paragon: assassin":       { maxLevel: 3, costPerLevel: 12 },
    "paragon: ki master":      { maxLevel: 3, costPerLevel: 12 },
    "paragon: knight":         { maxLevel: 3, costPerLevel: 12 },
    "paragon: paladin":        { maxLevel: 3, costPerLevel: 12 },

    // Restricted Tier Level Cap
    "restricted: evocatus":    { maxLevel: 3, costPerLevel: 12 }  // Adjusted to Max Level 3

    };

    // Array of numerical skill trees available for direct Exp investment during creation
    const creationSkillTrees = [
        "Background", "Athleticism", "Interlocution", "Observation", "Stealth", 
        "Arc-bows", "Brutal Weapons", "Defense", "Dual-Wielding", 
        "Equestrianism", "Pugilism", "Shrewd Weapons", "Skill Training",
        "Custom Skills" // Added here
    ];

    // Array of Guild and Magic classifications tracked as fixed checkmarks or custom fields
    const specializedMagicGuildTrees = [
        "Guild: Esoteric", "Guild: Sages", "Guild: Temple", "Guild: Troupe",
        "Abjuration", "Arcane Force", "Battle Magic: Darkness", "Battle Magic: Fire", "Battle Magic: Frost",
        "Battle Magic: Light", "Battle Magic: Lightning", "Battle Magic: Thunder",
        "Bewitchment", "Conjuration", "Divination", "Druidism", "Illusion",
        "Innate Sorcery", "Summoning", "Thaumaturgy", "Zoomancy"
    ];

    // Restricted late-game trees completely hidden or locked out during character creation
    const restrictedPostCreationTrees = [
        "Mastery: Abjuror", "Mastery: Arcanist", "Mastery: Battlemage", "Mastery: Conjuror",
        "Mastery: Deific Boon", "Mastery: Druid", "Mastery: Diviner", "Mastery: Dual-Wielder",
        "Mastery: Illusionist", "Mastery: Jäger", "Mastery: Pugilist", "Mastery: Professor",
        "Mastery: Scutifer", "Mastery: Skill Training", "Mastery: Summoner", "Mastery: Thaumaturgist",
        "Mastery: Zweihänder", "Occult: Manathrall", "Occult: Necromancer", "Occult: Woodswitch",
        "Paragon: Arcane Warrior", "Paragon: Assassin", "Paragon: Ki Master", "Paragon: Knight",
        "Paragon: Paladin", "Restricted: Evocatus"
    ];
    
    const ethnosLanguages = {
        "Aquoi": { native: "Aquoi", pidgins: ["Pidgin-Imperial", "Pidgin-Ilioniki", "Pidgin-Meso-daar", "Pidgin-Vriit"] },
        "Dökkálfarvian": { native: "Dökkálfarvian", pidgins: ["Pidgin-Darkfolk", "Pidgin-Elven", "Pidgin-Fey", "Pidgin-Dwarven"] },
        "Dwarven": { native: "Dwarven", pidgins: ["Pidgin-Imperial", "Pidgin-Aquoi", "Pidgin-Ilioniki", "Pidgin-Meso-daar", "Pidgin-Vriit"] },
        "Euskal": { native: "Euskal", pidgins: ["Pidgin-Imperial", "Pidgin-Frost Giant", "Pidgin-Old Dwarven"] },
        "High Elven": { native: "Elven", pidgins: ["Pidgin-Imperial", "Pidgin-Orcish"] },
        "Ilioniki": { native: "Ilioniki", pidgins: ["Pidgin-Imperial", "Pidgin-Aquoi", "Pidgin-Meso-daar", "Pidgin-Vriit"] },
        "Imperial": { native: "Imperial", pidgins: ["Pidgin-Ringi", "Pidgin-Aquoi", "Pidgin-Ilioniki", "Pidgin-Meso-daar", "Pidgin-Vriit"] },
        "Meso-daar": { native: "Meso-daar", pidgins: ["Pidgin-Imperial", "Pidgin-Aquoi", "Pidgin-Ilioniki", "Pidgin-Vriit"] },
        "Nuss-Jann": { native: "al-Lazha", pidgins: ["Pidgin-Imperial", "Pidgin-Fire Giant"] },
        "Ringi": { native: "Ringi", pidgins: ["Pidgin-Imperial", "Pidgin-al-Lazha", "Pidgin-Dwarven", "Pidgin-Elven", "Pidgin-Sylvan"] },
        "Sylvan": { native: "Sylvan", pidgins: ["Pidgin-Imperial", "Pidgin-Elven", "Pidgin-Fey"] },
        "Vriit": { native: "Vriit", pidgins: ["Pidgin-Imperial", "Pidgin-Aquoi", "Pidgin-Ilioniki", "Pidgin-Meso-daar"] },
        "Antaeon": { native: "Antaeonic", pidgins: ["Pidgin-Imperial"] },
        "Canivir, Wild": { native: "Caniviric", pidgins: ["Pidgin-Euskal"] },
        "Derro": { native: "Dwarven", pidgins: ["Pidgin-Imperial"] },
        "Dragon, Argent": { native: "Draconic" },
        "Dragon, Azure": { native: "Draconic" },
        "Dragon, Gules": { native: "Draconic" },
        "Dragon, Or": { native: "Draconic" },
        "Dragon, Sable": { native: "Draconic" },
        "Dragon, Vert": { native: "Draconic" },
        "Dryad": { native: "Fey", pidgins: ["Pidgin-Sylvan"] },
        "Ent": { native: "Entish", pidgins: ["Pidgin-Sylvan", "Pidgin-Elven"] },
        "Fey": { native: "Fey", pidgins: ["Pidgin-Sylvan"] },
        "Fishfolk": { native: "Piscean" },
        "Giant, Fire": { native: "Fire Giant", pidgins: ["Pidgin-Imperial"] },
        "Giant, Frost": { native: "Frost Giant", pidgins: ["Pidgin-Euskal"] },
        "Giant, Hill": { native: "Hill Giant", pidgins: ["Pidgin-Imperial"] },
        "Giant, Island": { native: "Island Giant", pidgins: ["Pidgin-Tauric"] },
        "Gnole": { native: "Crocutan", pidgins: ["Pidgin-Ringi"] },
        "Goritaur": { native: "Pithecan" },
        "Kathonid": { native: "Mute" },
        "Lizardfolk": { native: "Saurian", pidgins: ["Pidgin-Imperial"] },
        "Minotaur": { native: "Tauric", pidgins: ["Pidgin-Imperial"] },
        "Naga": { native: "Nagian", pidgins: ["Pidgin-Imperial"] },
        "Darkfolk": { native: "Darktounge", pidgins: ["Pidgin-Imperial"] },
        "Orc": { native: "Orcish", pidgins: ["Pidgin-Imperial", "Pidgin-Elven"] },
        "Scorpionfolk": { native: "Scorpionic", pidgins: ["Pidgin-Imperial"] },
        "Troll": { native: "Trollish" },
        "Troll, Frost": { native: "Trollish" },
        "Weftlings": { native: "Weftic", pidgins: ["Pidgin-Imperial"] },
        "Pneumonic": { native: "Draconic", pidgins: ["Pidgin-Imperial"] }
    };
    
    const racialData = {
        "Human": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Canivir": { size: "B", pace: 9, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Dökkálfar": { size: "B", pace: 8, dex: 1, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Dwarf": { size: "B", pace: 7, dex: -1, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Elf": { size: "B", pace: 8, dex: 1, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Felivir": { size: "B", pace: 10, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Half-elf": { size: "B", pace: 8, dex: 1, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Half-orc": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Hanyo (Earth)": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: -1 }, 
        "Hanyo (Fire)": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: -1 }, 
        "Hanyo (Shadow)": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: -1 }, 
        "Hanyo (Water)":  { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: -1 }, 
        "Hanyo (Wind)": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: -1 }, 
        "Haubid": { size: "B", pace: 7, dex: 1, hel: 0, str: 0, act: 1, int: 0, ver: 0, hap: 1 },
        "Nuss-janni": { size: "B", pace: 8, dex: 0, hel: 0, str: 0, act: 0, int: 0, ver: 0, hap: 0 },
        "Vulpivir": { size: "B", pace: 8, dex: 1, hel: 0, str: 0, act: 1, int: 0, ver: 0, hap: 0 },
        "Anpu": { size: "B", pace: 23, dex: 5, hel: 5, str: 5, act: -1, int: -2, ver: -2, hap: 0 },
        "Antaeon": { size: "B", pace: 9,  dex: 0,  hel: 0,  str: 0,  act: 2,  int: 2,  ver: 2,  hap: 0 },
        "Brownies": { size: "A", pace: 6,  dex: 2,  hel: -2, str: -2, act: -1, int: -1, ver: -1, hap: 0 },
        "Canivir, Wild": { size: "B", pace: 9,  dex: 1,  hel: 0,  str: 1,  act: 0,  int: -1, ver: 0,  hap: 0 },
        "Centaur": { size: "3B", pace: 22, dex: 3,  hel: 3,  str: 3,  act: 1,  int: 1,  ver: 1,  hap: 0 },
        "Derro": { size: "B", pace: 8,  dex: 0,  hel: 0,  str: 1,  act: 0,  int: 0,  ver: -1, hap: 0 },
        "Dhampir": { size: "B", pace: 12,  dex: 3,  hel: -2,  str: 3,  act: 3,  int: 0,  ver: 3, hap: 0 },
        "Dragon, Argent": { size: "2D", pace: 50, dex: 11, hel: 17, str: 11, act: 11, int: 11, ver: 11, hap: 0 },
        "Dragon, Azure":  { size: "2D", pace: 50, dex: 5,  hel: 17, str: 11, act: 17, int: 11, ver: 11, hap: 0 },
        "Dragon, Gules":  { size: "2D", pace: 50, dex: 5,  hel: 17, str: 17, act: 11, int: 17, ver: 17, hap: 0 },
        "Dragon, Or":     { size: "2D", pace: 50, dex: 5,  hel: 17, str: 11, act: 17, int: 17, ver: 17, hap: 0 },
        "Dragon, Sable":  { size: "2D", pace: 50, dex: 5,  hel: 17, str: 11, act: 17, int: 17, ver: 17, hap: 0 },
        "Dragon, Vert":   { size: "2D", pace: 50, dex: 11, hel: 17, str: 11, act: 17, int: 11, ver: 11, hap: 0 },
        "Doppelgänger, Transcendent": { size: "B", pace: 8,  dex: 0,  hel: 5,  str: 5,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Dryad": { size: "B", pace: 8,  dex: 0,  hel: 0,  str: 0,  act: 2,  int: 2,  ver: 2,  hap: 0 },
        "Ent": { size: "C", pace: 12, dex: -2, hel: 17, str: 17, act: 1,  int: 1,  ver: 1,  hap: 0 },
        "Fairy": { size: "A", pace: 22, dex: 3,  hel: -2, str: -2, act: 7,  int: 7,  ver: 7,  hap: 0 },
        "Fishfolk": { size: "B", pace: 8,  dex: 1,  hel: -1, str: -1, act: 1,  int: -1, ver: -1, hap: 0 },
        "Giant, Fire": { size: "D", pace: 24,  dex: 1,  hel: 13, str: 7,  act: 1,  int: 0,  ver: 1,  hap: 0 },
        "Giant, Frost": { size: "D", pace: 24,  dex: 1,  hel: 7,  str: 7,  act: 3,  int: 0,  ver: 1,  hap: 0 },
        "Giant, Hill": { size: "D", pace: 24,  dex: 0,  hel: 13, str: 13, act: 1,  int: 0,  ver: 1,  hap: 0 },
        "Giant, Island": { size: "D", pace: 24,  dex: 0,  hel: 7,  str: 13, act: 3,  int: 0,  ver: 1,  hap: 0 },
        "Gnole": { size: "B", pace: 9,  dex: 1,  hel: 1,  str: 1,  act: 0,  int: -2, ver: -1, hap: 0 },
        "Goblin": { size: "B", pace: 7,  dex: 1,  hel: -1, str: -1, act: 1,  int: 1,  ver: -1, hap: 0 },
        "Goritaur": { size: "3B", pace: 22, dex: 0,  hel: 8,  str: 8,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Hobgoblin": { size: "B", pace: 8,  dex: 0,  hel: 0,  str: 0,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Kathonid": { size: "B", pace: 8,  dex: -1, hel: -1, str: -1, act: 3,  int: 3,  ver: 3,  hap: 0 },
        "Kobold": { size: "B", pace: 7,  dex: 0,  hel: -1, str: -2, act: -1, int: -2, ver: -1, hap: 0 },
        "Lizardfolk": { size: "B", pace: 8,  dex: 1,  hel: 3,  str: 3,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Minotaur": { size: "B", pace: 9,  dex: 0,  hel: 2,  str: 2,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Naga": { size: "3B", pace: 7,  dex: 0,  hel: 0,  str: 0,  act: 2,  int: 2,  ver: 2,  hap: 0 },
        "Naiad": { size: "B", pace: 8,  dex: 0,  hel: 0,  str: 0,  act: 2,  int: 2,  ver: 2,  hap: 0 },
        "Ogre": { size: "C", pace: 12,  dex: 8,  hel: 8,  str: 8,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Oldra": { size: "C", pace: 12,  dex: 5,  hel: 5,  str: 5,  act: 5,  int: 5,  ver: 5,  hap: 0 },
        "Orc": { size: "B", pace: 8,  dex: 2,  hel: 2,  str: 2,  act: -1, int: -1, ver: -1, hap: 0 },
        "Pixie": { size: "A", pace: 22, dex: 3,  hel: -2, str: -2, act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Satyr": { size: "B", pace: 9,  dex: 0,  hel: 0,  str: 0,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Scorpionfolk": { size: "3B", pace: 8,  dex: 1,  hel: 1,  str: 1,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Troll": { size: "C", pace: 12, dex: 1,  hel: 11, str: 11, act: -2, int: -2, ver: 0,  hap: 0 },
        "Troll, Frost": { size: "C", pace: 12, dex: 3,  hel: 11, str: 11, act: 1,  int: -2, ver: 0,  hap: 0 },
        "Weftlings": { size: "C", pace: 8,  dex: 0,  hel: 1,  str: 1,  act: 0,  int: 0,  ver: 0,  hap: 0 },
        "Kappa": { size: "B", pace: 8, dex: 5, hel: 7, str: 7, act: -1, int: -1, ver: -1, hap: 0 },
        "Pneumon, Earth": { size: "B", pace: 8, dex: 3, hel: 11, str: 11, act: 6, int: 3, ver: 3, hap: 0 },
        "Pneumon, Fire": { size: "B", pace: 8, dex: 3, hel: 11, str: 6, act: 11, int: 3, ver: 3, hap: 0 },
        "Pneumon, Shadow": { size: "B", pace: 8, dex: 6, hel: 6, str: 6, act: 11, int: 3, ver: 3, hap: 0 },
        "Pneumon, Storm": { size: "B", pace: 8, dex: 6, hel: 11, str: 11, act: 11, int: 1, ver: 1, hap: 0 },
        "Pneumon, Wind": { size: "B", pace: 8, dex: 6, hel: 6, str: 11, act: 6, int: 3, ver: 3, hap: 0 },
        "Guardian of the Crystal Sphere": { size: "C", pace: 12, dex: 5, hel: 11, str: 11, act: 5, int: -1, ver: -1, hap: 0 }
    };
    
const xpCosts = { 
        0: 0,     1: 6,     2: 18,    3: 36,    4: 60, 
        5: 90,    6: 126,   7: 168,   8: 216,   9: 270, 
        10: 330,  11: 396,  12: 468,  13: 546,  14: 630, 
        15: 720,  16: 816,  17: 918,  18: 1026, 19: 1140, 
        20: 1260, 21: 1386, 22: 1518, 23: 1656, 24: 1800, 
        25: 1950, 26: 2106, 27: 2268, 28: 2436, 29: 2610, 
        30: 2790, 31: 2976, 32: 3168, 33: 3366, 34: 3570, 
        35: 3780, 36: 3996, 37: 4218, 38: 4446, 39: 4680, 
        40: 4920, 41: 5166, 42: 5418, 43: 5676, 44: 5940, 
        45: 6210, 46: 6486, 47: 6768, 48: 7056, 49: 7350, 
        50: 7650
    };

window.racialSkillsMap = {
    "Human":      ["human_curiosity"],
    "Canivir":    ["keen_sniffer"],
    "Dökkálfar":  ["inexhaustible_mana", "nimble_athlete", "dark_vision", "weapon_affinity_elf_battlemagic"],
    "Dwarf":      ["earthray_vision", "weapon_affinity_dwarf_brutal"],
    "Elf":        ["inexhaustible_mana", "nimble_athlete", "starlight_vision", "weapon_affinity_elf_battlemagic"],
    "Felivir":    ["natural_acrobat", "starlight_vision", "weapon_affinity_felivir_pugilism"],
    "Half-elf":   ["starlight_vision", "half_human", "weapon_affinity_halfelf_shrewd_arcbow"],
    "Half-orc":   ["sinuous_athlete", "starlight_vision", "half_human", "weapon_affinity_halforc_twohanded_brutal_shrewd"],
    "Hanyo (Earth)":  ["earthray_vision", "hardy"], 
    "Hanyo (Fire)":   ["creature_fire_resistance"], 
    "Hanyo (Shadow)": ["darkvision", "enshadowed"], 
    "Hanyo (Water)":  ["creature_lightning_resistance"], 
    "Hanyo (Wind)":   ["creature_frost_resistance"], 
    "Haubid":     ["light_footed", "small", "weapon_affinity_haubid_onehanded_common"],
    "Nuss-janni": ["half_jann", "half_human"],
    "Vulpivir":   ["nimble_athlete", "starlight_vision", "keen_sniffer",
                   "light_footed", "small", "weapon_affinity_vulpivir_crossbow"],
    "Anpu": ["creature_curse_disease_immunity", "divine_salvation", "creature_silver_aversion", "starlight_vision"],
    "Antaeon":                    ["starlight_vision"],
    "Brownies":                   ["creature_curse_disease_immunity", "starlight_vision"],
    "Canivir, Wild":              ["keen_sniffer"],
    "Centaur":                    ["creature_curse_disease_immunity", "starlight_vision"],
    "Derro":                      ["earthray_vision", "weapon_affinity_derro_brutal"],
    "Dhampir":                      ["darkvision", "creature_curse_disease_immunity", "creature_silver_aversion", "creature_light_aversion", "sense_undead"],
    "Dragon, Argent": ["creature_curse_disease_immunity", "creature_frost_immunity", "thick_hide", "frost_breath", "creature_fire_aversion", "creature_magic_resistance"],
    "Dragon, Azure": ["creature_curse_disease_immunity", "creature_lightning_immunity", "creature_thunder_immunity", "thick_hide", "lightning_arc", "creature_magic_resistance", "thunderous_roaring"],
    "Dragon, Gules": ["creature_curse_disease_immunity", "creature_fire_immunity", "thick_hide", "fire_breath", "creature_frost_aversion", "creature_magic_resistance"],
    "Dragon, Or": ["creature_curse_disease_immunity", "creature_light_immunity", "creature_darkness_aversion", "creature_umbra_aversion", "thick_hide", "creature_magic_resistance", "irradiating_light"],
    "Dragon, Sable": ["acid_breath", "creature_acid_immunity", "creature_curse_disease_immunity", "creature_darkness_immunity", "creature_umbra_immunity", "thick_hide", "creature_light_aversion", "creature_magic_resistance"],
    "Dragon, Vert": ["creature_curse_disease_immunity", "creature_poison_immunity", "thick_hide", "creature_magic_resistance", "petrifying_gaze__acuity_confronts", "poison_breath__tn_5"],
    "Doppelgänger, Transcendent": ["unhinging_jaw"],
    "Dryad":                      ["creature_curse_disease_immunity", "meld", "life_bond"],
    "Ent":                        ["creature_curse_disease_immunity", "creature_light_immunity", "creature_thunder_immunity", "creature_lightning_immunity", "creature_fire_vulnerability"],
    "Fairy":                    ["twilight_vision", "undying", "creature_curse_disease_immunity", "creature_magic_immunity"],
    "Fishfolk":                   ["creature_frost_vulnerability"],
    "Giant, Fire":                ["great_bow_affinity", "creature_fire_resistance"],
    "Giant, Frost":               ["battleaxe_affinity", "creature_frost_resistance"],
    "Giant, Hill":                ["quarterstaff_affinity"],
    "Giant, Island":              ["atgeir_affinity", "creature_thunder_resistance", "creature_lightning_resistance"],
    "Gnole":                      ["starlight_vision"],
    "Goblin":                     ["darkvision"],
    "Goritaur":                   ["rend", "starlight_vision"],
    "Hobgoblin":                  ["darkvision"],
    "Kathonid":                   ["creature_curse_disease_immunity", "enthral", "obscure_self", "ravage_mind", "share_senses", "telepathy", "unspeaking"],
    "Kobold":                     ["darkvision"],
    "Lizardfolk":                 ["poison_craft"],
    "Minotaur":                   [],
    "Naga":                       ["constrict", "deadly_bite", "creature_frost_vulnerability", "slither"],
    "Naiad":                      ["creature_curse_disease_immunity", "life_bond", "meld"],
    "Ogre":                       ["darkvision", "rend"],
    "Oldra":                      ["darkvision"],
    "Orc":                        ["creature_curse_disease_immunity", "starlight_vision"],
    "Pixie":                      ["creature_curse_disease_immunity", "creature_magic_immunity", "starlight_vision", "undying"],
    "Satyr":                      ["creature_curse_disease_immunity", "starlight_vision"],
    "Scorpionfolk":               ["claw_shield", "deadly_sting"],
    "Troll":                      ["darkvision", "creature_fire_vulnerability", "rend", "regenerate"],
    "Troll, Frost":               ["darkvision", "creature_fire_vulnerability", "creature_frost_resistance", "rend", "regenerate"],
    "Weftlings":                  ["web_blast"],
     "Kappa":                            ["creature_curse_disease_immunity", "divine_salvation", "poison_craft", "creature_silver_aversion"],
    "Pneumon, Earth":                   ["creature_battle_magic_resistance", "creature_curse_disease_immunity", "divine_salvation", "immortal"],
    "Pneumon, Fire":                    ["creature_curse_disease_immunity", "creature_fire_immunity", "divine_salvation", "creature_frost_vulnerability", "immortal"],
    "Pneumon, Shadow":                  ["creature_battle_magic_resistance", "creature_curse_disease_immunity", "creature_darkness_immunity", "creature_umbral_immunity", "divine_salvation", "immortal", "creature_light_vulnerability"],
    "Pneumon, Storm":                   ["creature_curse_disease_immunity", "creature_lightning_immunity", "creature_thunder_immunity", "divine_salvation", "immortal"],
    "Pneumon, Wind":                    ["creature_curse_disease_immunity", "creature_frost_immunity", "divine_salvation", "immortal", "creature_lightning_resistance", "creature_thunder_resistance"],
    "Guardian of the Crystal Sphere":  ["creature_curse_disease_immunity", "summoning_immunity", "divine_salvation", "creature_magic_resistance", "creature_physical_resistance"]
};
