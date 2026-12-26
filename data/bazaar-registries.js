const itemRegistry = {
    // ── BOWS & OTHER RANGED WEAPONS ──────────────────────────────────────
    "atlatl": {
        name: "Atlatl",
        modTags: ["ranged", "weapon", "wood_weapon", "atlatl"],
        governingSkill: "Common Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "4 + ½ Dexterity",
        range: "Afar–20 hexes",
        cost: 6,
        specialQualities: ["unwieldy"],
        description: "A lever launched dart primarily used by primitive tribes."
    },
    "bow_great_afar": {
        name: "Standard Use",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "4+ ½ Dexterity",
        range: "Afar–120 hexes"
    },
    "bow_great_staff_bow": {
        name: "Staff Bow",
        modTags: ["weapon", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "bow_great": {
        name: "Bow, Great",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        cost: 720,
        specialQualities: ["heavy_6", "unwieldy"],
        summary: "A bow made to pierce armor.",
        includes: ["bow_great_afar", "bow_great_staff_bow"]
    },
    "bow_horse": {
        name: "Bow, Horse",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Afar–84 hexes",
        cost: 216,
        specialQualities: ["heavy_3"],
        description: "A bow meant for hunting and fighting on horseback."
    },
    "bow_hunting": {
        name: "Bow, Hunting",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows or Common Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Afar–60 hexes",
        cost: 6,
        description: "A light bow meant for small game."
    },
    "bow_war": {
        name: "Bow, War",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+3",
        range: "Afar–96 hexes",
        cost: 360,
        specialQualities: ["heavy_5", "unwieldy"],
        description: "A bow meant for warfare."
    },
    "bow_yumi_afar": {
        name: "Standard Use",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+3",
        range: "Afar–96 hexes",
    },
    "bow_yumi_staff_bow": {
        name: "Staff Bow",
        modTags: ["weapon", "wood_weapon"],
        governingSkill: "Arc-bows",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "bow_yumi": {
        name: "Bow, Yumi",
        modTags: ["ranged", "weapon", "arc_bow", "wood_weapon"],
        governingSkill: "Arc-bows",
        cost: 720,
        specialQualities: ["heavy_5"],
        summary: "An asymmetrical bow meant to provide the most power possible while remaining usable from beastback.",
        includes: ["bow_yumi_afar", "bow_yumi_staff_bow"]
    },
    "crossbow": {
        name: "Crossbow",
        modTags: ["ranged", "weapon", "crossbow", "wood_weapon", "metal_weapon"],
        governingSkill: "Arc-bows or Common Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Afar–60 hexes",
        cost: 360,
        specialQualities: ["recumbent_shot"],
        description: "A mechanical two-handed bow that must be reloaded between shots as a standard attack action."
    },
    "crossbow_heavy": {
        name: "Crossbow, Heavy",
        modTags: ["ranged", "weapon", "crossbow", "wood_weapon", "metal_weapon"],
        governingSkill: "Arc-bows or Common Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "3 + ½ Dexterity",
        range: "Afar–120 hexes",
        cost: 720,
        specialQualities: ["recumbent_shot"],
        description: "A mechanical two-handed bow that must be reloaded between shots as a standard attack action."
    },
    "handgonne_afar": {
        name: "Standard Use",
        modTags: ["ranged", "weapon", "handgonne", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "6 + ½ Dexterity",
        range: "Afar–30 hexes"
    },
    "handgonne_club": {
        name: "Club Grip",
        modTags: ["weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "2 + ½ Strength",
        range: "Engaged"
    },
    "handgonne_butt": {
        name: "Butt",
        modTags: ["weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grapple & Engaged"
    },
    "handgonne": {
        name: "Handgonne",
        modTags: ["ranged", "weapon", "handgonne", "metal_weapon"],
        governingSkill: "Arc-bows or Common Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "6 + ½ Dexterity",
        range: "Afar–30 hexes",
        cost: 1440,
        specialQualities: ["goblin_weapon", "recumbent_shot"],
        summary: "A weapon of goblin engineering that shoots a single bullet at such a great speed, that the target can only avoid with a blind avoidance. Requires 6 pulses to load.",
        includes: ["handgonne_afar", "handgonne_club", "handgonne_butt"]
    },
    "sling": {
        name: "Sling",
        modTags: ["ranged", "weapon", "sling", "hide_weapon"],
        governingSkill: "Common Weapons",
        governingAspect: "DEX",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Afar–60 hexes",
        cost: 6,
        description: "A leather pouch designed to launch bullets. Requires a standard attack action to ready your shot."
    },
    "sling_staff_afar": {
        name: "Standard Use",
        modTags: ["ranged", "weapon", "sling", "wood_weapon", "hide_weapon"],
        governingAspect: "DEX",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Afar–120 hexes"
    },
    "sling_staff_butt": {
        name: "Butt",
        modTags: ["weapon", "wood_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "sling_staff": {
        name: "Sling, Staff",
        modTags: ["ranged", "weapon", "sling", "wood_weapon", "hide_weapon"],
        governingSkill: "Common Weapons",
        cost: 36,
        summary: "A leather pouch attached to a staff designed to launch bullets. Requires a standard attack action to ready your shot.",
        includes: ["sling_staff_afar", "sling_staff_butt"]
    },

    // ── BRUTAL WEAPONS ───────────────────────────────────────────────────
    "axe_woodsman": {
        name: "Axe, Woodsman’s",
        modTags: ["brutal", "common", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons or Common Weapons", governingAspect: "STR",
        damageType: "slash", bonusDamageText: "+2", range: "Engaged", cost: 216,
        specialQualities: ["heavy_3"],
        description: "A one-handed axe meant for chopping wood."
    },
    "battleaxe": {
        name: "Battleaxe",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons", governingAspect: "STR",
        damageType: "slash", bonusDamageText: "3 + ½ Strength", range: "Engaged", cost: 360,
        specialQualities: ["heavy_5", "unwieldy"],
        description: "A battleaxe is a two-handed axe with a double blade at the end."
    },
    "cudgel": {
        name: "Cudgel",
        modTags: ["brutal", "common", "weapon", "wood_weapon"],
        governingSkill: "Brutal Weapons, Common Weapons, or Pugil Strike", governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Engaged",
        cost: 6,
        description: "A one-handed wooden club with or without iron banding."
    },
    "flail": {
        name: "Flail",
        modTags: ["brutal", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons", governingAspect: "DEX",
        damageType: "bash & thrust", bonusDamageText: "+4", range: "Engaged", cost: 720,
        specialQualities: ["heavy_4", "wrap_strike"],
        description: "A one-handed spiked, metal ball on a chain. The flail can neither parry nor be parried, and it ignores the defender's shield."
    },
    "flail_great": {
        name: "Flail, Great",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapon", governingAspect: "DEX",
        damageType: "bash & thrust", bonusDamageText: "6 + ½ Dexterity", range: "Engaged", cost: 1440,
        specialQualities: ["heavy_5", "wrap_strike"],
        description: "A two-handed flail. Missing throws the wielder off-balance (TN 2). Ignores shields and can neither parry nor be parried."
    },
    "flail_pole_spiked": {
        name: "Flail, Pole [Spiked]",
        modTags: ["brutal", "common", "weapon", "wood_weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons, Common Weapons, or Pugil Strike", governingAspect: "DEX",
        damageType: "thrust", bonusDamageText: "+2", range: "Close (2 hexes)", cost: 36,
        specialQualities: ["wrap_strike", "sweep", "unwieldy"],
        description: "A two-handed hinged shaft with a wooden head covered in metal spikes."
    },
    "flail_pole_studded": {
        name: "Flail, Pole [Studded]",
        modTags: ["brutal", "common", "weapon", "wood_weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons, Common Weapons, or Pugil Strike", governingAspect: "DEX",
        damageType: "bash", bonusDamageText: "+2", range: "Close (2 hexes)", cost: 36,
        specialQualities: ["wrap_strike", "sweep", "unwieldy"],
        description: "A two-handed hinged shaft with a wooden head covered in metal studs."
    },
    "flail_pole": {
        name: "Flail, Pole",
        modTags: ["brutal", "common", "weapon", "wood_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons, Common Weapons, or Pugil Strike", governingAspect: "DEX",
        damageType: "bash", bonusDamageText: "+1", range: "Close (2 hexes)", cost: 36,
        specialQualities: ["wrap_strike", "sweep", "unwieldy"],
        description: "A two-handed hinged shaft with a wooden head."
    },
    "francisca": {
        name: "Francisca",
        modTags: ["brutal", "common", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons or Pugil Strike", governingAspect: "½ (Dexterity + Strength)",
        damageType: "slash", bonusDamageText: "+1", range: "Engaged & Afar–thrice Strength hexes", cost: 36,
        description: "A short-handled, curved axe meant to be thrown. Three franciscas fill one weapon slot or three belt slots."
    },
    "halberd_head": {
        name: "Head",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust", bonusDamageText: "4 + ½ Dexterity", range: "Close (2 hexes)"
    },
    "halberd_butt": {
        name: "Butt",
        modTags: ["brutal", "shrewd", "weapon", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+1", range: "Grappled & Engaged"
    },
    "halberd_half_pike": {
        name: "Half-Pike",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust", bonusDamageText: "+4", range: "Engaged"
    },
    "halberd": {
        name: "Halberd",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons or Shrewd Weapons", cost: 720,
        specialQualities: ["heavy_6", "sweep", "unwieldy"],
        summary: "A two-handed polearm with an axe head.",
        includes: ["halberd_head", "halberd_butt", "halberd_half_pike"]
    },
    "hammer_lucerne_head": {
        name: "Head",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash or thrust", bonusDamageText: "4 + ½ Dexterity", range: "Close (2 hexes)"
    },
    "hammer_lucerne_cue": {
        name: "Cue Strike",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "thrust", bonusDamageText: "+2", range: "Grappled & Engaged"
    },
    "hammer_lucerne_half_staff": {
        name: "Half-Staff",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash or thrust", bonusDamageText: "+4", range: "Engaged"
    },
    "hammer_lucerne": {
        name: "Hammer, Lucerne",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons",
        cost: 720,
        specialQualities: ["heavy_6", "sweep", "unwieldy"],
        summary: "A two-handed polearm designed to take out armored foes.",
        includes: ["hammer_lucerne_head", "hammer_lucerne_cue", "hammer_lucerne_half_staff"]
    },
    "hatchet_blade": {
        name: "Standard Grip",
        modTags: ["brutal", "common", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "+1",
        range: "Engaged"
    },
    "hatchet_hammer_strike": {
        name: "Hammer Strike",
        modTags: ["brutal", "common", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Engaged"
    },
    "hatchet": {
        name: "Hatchet",
        modTags: ["brutal", "common", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons, Common Weapons, or Pugil Strike",
        cost: 6,
        summary: "A small axe used for chopping.",
        includes: ["hatchet_blade", "hatchet_hammer_strike"]
    },
    "kanabo_close": {
        name: "Standard Use",
        modTags: ["brutal", "weapon", "metal_weapon", "wood_weapon",  "weapon_2h"],
        governingSkill: "Brutal Weapons",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "4 + ½ Strength",
        range: "Close (Two-Hexes)",
        cost: 36
    },
    "kanabo_half_staff": {
        name: "Half-Staff",
        modTags: ["brutal", "weapon", "wood_weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+4",
        range: "Engaged", cost: 36
    },
    "kanabo": {
        name: "Kanabō",
        modTags: ["brutal", "weapon", "wood_weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons",
        cost: 36,
        summary: "A two-handed iron-shod wooden club covered in studs.",
        includes: ["kanabo_close", "kanabo_half_staff"]
    },
    "mace": {
        name: "Mace",
        modTags: ["brutal", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+2",
        range: "Engaged",
        cost: 216,
        specialQualities: ["heavy_3"],
        description: "A one-handed, flanged, metal club."
    },
    "maul_metallic": {
        name: "Maul [Metallic]",
        modTags: ["brutal", "common", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons or Common Weapons",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "4 + ½ Strength",
        range: "Engaged",
        cost: 720,
        specialQualities: ["heavy_6", "unwieldy"],
        description: "A large two-handed metallic sledge hammer banded with iron."
    },
    "maul_wooden": {
        name: "Maul [Wooden]",
        modTags: ["brutal", "common", "weapon", "wood_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons or Common Weapons",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "3 + ½ Strength",
        range: "Engaged",
        cost: 360,
        specialQualities: ["unwieldy"],
        description: "A large two-handed wooden sledge hammer banded with iron."
    },
    "morningstar": {
        name: "Morningstar",
        modTags: ["brutal", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons", governingAspect: "STR",
        damageType: "bash & thrust", bonusDamageText: "+3", range: "Engaged", cost: 720,
        specialQualities: ["heavy_5"],
        description: "A one-handed, spiked, metal club. When damaged, its damage type changes to Bash or Thrust."
    },
    "morgenstern_head": {
        name: "Head",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash & thrust", bonusDamageText: "4 + ½ Strength", range: "Close (2 hexes)"
    },
    "morgenstern_butt": {
        name: "Butt",
        modTags: ["brutal", "weapon", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+1", range: "Grappled & Engaged"
    },
    "morgenstern_half_staff": {
        name: "Half-Staff",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash & thrust", bonusDamageText: "+4", range: "Engaged"
    },
    "morgenstern": {
        name: "Morgenstern",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons",
        cost: 720,
        specialQualities: ["heavy_5"],
        summary: "A two-handed, spiked, metal club. When damaged, its damage type changes to Bash or Thrust.",
        includes: ["morgenstern_head", "morgenstern_butt", "morgenstern_half_staff"]
    },
    "pollaxe_head": {
        name: "Head",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash, slash, or thrust", bonusDamageText: "4 + ½ Dexterity", range: "Close (2 hexes)"
    },
    "pollaxe_cue": {
        name: "Cue Strike",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "thrust", bonusDamageText: "+2", range: "Grappled & Engaged"
    },
    "pollaxe_half_pike": {
        name: "Half-Pike",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash, slash, or thrust", bonusDamageText: "+4", range: "Engaged"
    },
    "pollaxe": {
        name: "Pollaxe",
        modTags: ["brutal", "shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons or Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_6", "sweep", "unwieldy"],
        summary: "A two-handed polearm with an axe, a hammer, a top spike, and a bottom cue specialized for dueling and close-quarters armor penetration.",
        includes: ["pollaxe_head", "pollaxe_cue", "pollaxe_half_pike"]
    },
    "warhammer": {
        name: "Warhammer",
        modTags: ["brutal", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons", governingAspect: "½ (Dexterity + Strength)",
        damageType: "bash or thrust", bonusDamageText: "+3", range: "Engaged", cost: 360,
        specialQualities: ["heavy_5"],
        description: "A one-handed spiked hammer designed to take out armored foes."
    },
    "warpick_dwarven": {
        name: "Warpick, Dwarven",
        modTags: ["brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons", governingAspect: "DEX",
        damageType: "thrust", bonusDamageText: "5 + ½ Strength", range: "Engaged", cost: 720,
        specialQualities: ["heavy_6", "unwieldy"],
        description: "A two-handed pickaxe designed to break stone and skulls alike."
    },

    // ── PUGIL WEAPONS ────────────────────────────────────────────────────
    "bite": {
        name: "Bite",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush",
        bonusDamageText: "0",
        range: "Grappled",
        description: "A basic biting attack."
    },
    "bite_canivir": {
        name: "Bite [Canivir]",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush or slash",
        bonusDamageText: "0",
        range: "Grappled",
        description: "Canivir specialized natural bite."
    },
    "bite_felivir": {
        name: "Bite [Felivir]",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush or slash",
        bonusDamageText: "0",
        range: "Grappled",
        description: "Felivir specialized natural bite."
    },
    "bite_vulpivir": {
        name: "Bite [Vulpivir]",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush or slash",
        bonusDamageText: "0",
        range: "Grappled",
        description: "Vulpivir specialized natural bite."
    },
    "caestus_clawed": {
        name: "Caestus [Clawed]",
        modTags: ["pugil", "small_blade", "weapon", "metal_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "slash",
        bonusDamageText: "+1",
        range: "Grappled",
        cost: 36,
        description: "A modifiable glove used to make pugil strikes more lethal."
    },
    "caestus_spiked": {
        name: "Caestus [Spiked]",
        modTags: ["pugil", "small_blade", "weapon", "metal_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Grappled",
        cost: 36,
        description: "A modifiable glove used to make pugil strikes more lethal."
    },
    "caestus_studded": {
        name: "Caestus [Studded]",
        modTags: ["pugil", "weapon", "metal_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+2",
        range: "Grappled",
        cost: 36,
        description: "A modifiable glove used to make pugil strikes more lethal."
    },
    "cat_o_nine_tails": {
        name: "Cat o’ Nine Tails",
        modTags: ["pugil", "weapon", "hide_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "0",
        range: "Engaged",
        cost: 6,
        description: "A short, braided leather whip with multiple lashes. Best used against bare flesh."
    },
    "claw_felivir_vulpivir": {
        name: "Claw [Felivir or Vulpivir]",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "bash, crush, or slash",
        bonusDamageText: "0",
        range: "Grappled",
        description: "Natural claw capabilities of Felivir and Vulpivir."
    },
    "kusarigama_afar": {
        name: "Chain Cast",
        modTags: ["pugil", "weapon", "metal_weapon", "ranged_2h"],
        governingAspect: "DEX",
        damageType: "entangle, slash, or thrust",
        bonusDamageText: "2 + ½ Dexterity",
        range: "Afar–six hexes"
    },
    "kusarigama_sickle": {
        name: "Melee Grip",
        modTags: ["pugil", "weapon", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "slash or thrust",
        bonusDamageText: "+2",
        range: "Grappled & Engaged"
    },
    "kusarigama": {
        name: "Kusarigama",
        modTags: ["pugil", "weapon", "metal_weapon", "ranged_2h"],
        governingSkill: "Pugil Strike",
        cost: 720,
        summary: "A six-hex chain with a small, pickaxe-like weapon.",
        includes: ["kusarigama_afar", "kusarigama_sickle"]
    },
    "kyoketsu_shoge_afar": {
        name: "Rope Cast",
        modTags: ["pugil", "weapon", "metal_weapon", "ranged_2h"],
        governingAspect: "DEX",
        damageType: "entangle or thrust",
        bonusDamageText: "+1",
        range: "Afar–six hexes"
    },
    "kyoketsu_shoge_dagger": {
        name: "Melee Grip",
        modTags: ["pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "DEX",
        damageType: "slash or thrust",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "kyoketsu_shoge": {
        name: "Kyoketsu Shoge",
        modTags: ["pugil", "weapon", "metal_weapon", "ranged_2h"],
        governingSkill: "Pugil Strike",
        cost: 360,
        summary: "A six-hex chain with a small blade affixed.",
        includes: ["kyoketsu_shoge_afar", "kyoketsu_shoge_dagger"]
    },
    "lasso": {
        name: "Lasso",
        modTags: ["pugil", "weapon", "hide_weapon", "ranged_2h"],
        governingSkill: "Background: Rural",
        governingAspect: "DEX",
        damageType: "entangle",
        bonusDamageText: "0",
        range: "Afar–12 hexes",
        cost: 6,
        description: "Designed strictly to entangle livestock; deals no damage."
    },
    "nunchaku": {
        name: "Nunchaku",
        modTags: ["pugil", "weapon", "wood_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "DEX",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Engaged",
        cost: 36,
        description: "Nunchaku can neither parry nor be parried and ignore the defender’s shield bonus."
    },
"punch": {
        name: "Punch",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "bash",
        bonusDamageText: "0",
        range: "Grappled",
        description: "Standard unarmed punch strike."
    },
    "kick": {
        name: "Kick",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Engaged",
        description: "A heavier unarmed kick strike utilizing leg strength."
    },
    "trample": {
        name: "Trample",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "SIZE",
        damageType: "trample",
        bonusDamageText: "0",
        range: "Engaged",
        description: "So long as you are entitled to a Charge Bonus, you can make a trample attack against all targets smaller than yourself on your path. Once you veer, you must regain your Charge Bonus before you can trample again."
    },
    "quarterstaff_close": {
        name: "Quarterstaff",
        modTags: ["weapon", "common", "pugil", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "1 + ½ Strength",
        range: "Close (two hexes)"
    },
    "quarterstaff_half_staff": {
        name: "Half-Staff",
        modTags: ["weapon", "common", "pugil", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "quarterstaff": {
        name: "Quarterstaff",
        modTags: ["weapon", "common", "pugil", "wood_weapon", "weapon_2h"],
        governingSkill: "Common Weapons or Pugil Strike",
        cost: 6,
        specialQualities: ["sweep"],
        summary: "A robust two-handed staff used for martial arts.",
        includes: ["quarterstaff_close", "quarterstaff_half_staff"]
    },
    "whip": {
        name: "Whip",
        modTags: ["pugil", "weapon", "hide_weapon"],
        governingSkill: "Pugil Strike",
        governingAspect: "DEX",
        damageType: "slash or grapple",
        bonusDamageText: "0",
        range: "Close (2 hexes)",
        cost: 12,
        description: "A six-foot, braided leather whip which can be used to slash or grapple its target."
    },
"slam": {
        name: "Slam",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A heavy natural slam attack."
    },
    "gore": {
        name: "Gore",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "bash",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A natural gore attack."
    },
    "gore_thrust": {
        name: "Gore",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A natural horn thrust gore attack."
    },
    "sting": {
        name: "Sting",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "thrust & envenom",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A venomous natural stinger attack."
    },
    "rend": {
        name: "Rend",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "slash",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A vicious natural rending attack."
    },
    "rend_maim": {
        name: "Rend",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "maim",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A maiming natural rend attack."
    },
    "claw_crush": {
        name: "Claw",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A natural crushing claw attack."
    },
    "claw_crush_or_slash": {
        name: "Claw",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush or slash",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A natural crushing or slashing claw attack."
    },
    "bite_crush_slash": {
        name: "Bite",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush & slash",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A natural crushing and slashing bite attack."
    },
    "bite_envenom": {
        name: "Bite",
        modTags: ["natural", "pugil"],
        governingSkill: "Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "crush & envenom",
        bonusDamageText: "0",
        range: "Engaged",
        description: "A venomous natural bite attack."
    },
    // ── SHREWD WEAPONS ───────────────────────────────────────────────────

    "atgeir_head": {
        name: "Head",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "slash & thrust",
        bonusDamageText: "3 + ½ Strength",
        range: "Close (2 hexes)"
    },
    "atgeir_butt": {
        name: "Butt",
        modTags: ["shrewd", "weapon", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "atgeir_half_pike": {
        name: "Half-Pike",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "3",
        range: "Engaged"
    },
    "atgeir": {
        name: "Atgeir",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        cost: 36,
        specialQualities: ["heavy_5", "sweep"],
        description: "A robust shaft with an iron tip.",
        includes: ["atgeir_head", "atgeir_butt", "atgeir_half_pike"]
    },
    "dadao_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "+3",
        range: "Engaged"
    },
    "dadao_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "dadao": {
        name: "Dadao",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        cost: 216,
        summary: "A thick, single-edged cleaving sword.",
        includes: ["dadao_blade", "dadao_pommel_strike"]
    },
    "dagger_saber": {
        name: "Saber Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "slash or thrust",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "dagger_icepick": {
        name: "Icepick Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        governingAspect: "STR",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Grappled",
        specialQualities: ["piercing"]
    },
    "dagger": {
        name: "Dagger",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        cost: 36,
        summary: "A reliable personal sidearm. Adaptable to swift cuts or brutal armored thrusts.",
        includes: ["dagger_saber", "dagger_icepick"]
    },
    "dagger_rondel_icepick": {
        name: "Icepick Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "STR",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Grappled",
        specialQualities: ["piercing"]
    },
    "dagger_rondel_disk_strike": {
        name: "Disk Strike",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled"
    },
    "dagger_rondel": {
        name: "Rondel Dagger",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        cost: 216,
        summary: "A specialized, heavily reinforced military dagger with a stiff, needle-like blade and two flat, circular steel guards at the top and bottom of the handle.",
        includes: ["dagger_rondel_icepick", "dagger_rondel_disk_strike"]
    },
    "estoc_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "3 + ½ Dexterity",
        range: "Close (two-hexes)"
    },
    "estoc_half_sword": {
        name: "Half-Sword",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "3",
        range: "Engaged",
        specialQualities: ["piercing"]
    },
    "estoc_mordhau": {
        name: "Mordhau",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "1 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "estoc_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "estoc": {
        name: "Estoc",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        cost: 360,
        summary: "A long, two-handed thrusting blade meant to penetrate armor.",
        includes: ["estoc_blade", "estoc_half_sword", "estoc_mordhau", "estoc_pommel_strike"]
    },
"falx_blade_1h": {
        name: "Standard Grip [One-Handed]",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "+2",
        range: "Engaged"
    },
    "falx_blade_2h": {
        name: "Standard Grip [Two-Handed]",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "2 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "falx_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon", "wood_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "falx": {
        name: "Falx",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon"],
        governingSkill: "Brutal Weapons or Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_4", "shield_hook"],
        summary: "A forward-curved falcate blade designed to deliver devastating downward chops; can be wielded with one or two hands.",
        includes: ["falx_blade_1h", "falx_blade_2h", "falx_pommel_strike"]
    },
    "glaive_head": {
        name: "Head",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "slash",
        bonusDamageText: "4 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "glaive_butt": {
        name: "Butt",
        modTags: ["shrewd", "brutal", "weapon", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "glaive_half_pike": {
        name: "Half-Pike",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "+4",
        range: "Engaged"
    },
    "glaive": {
        name: "Glaive",
        modTags: ["shrewd", "brutal", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Brutal Weapons or Shrewd Weapons",
        governingAspect: "DEX",
        cost: 720,
        specialQualities: ["heavy_6", "sweep", "unwieldy"],
       summary: "A two-handed polearm with a bladed head.",
       includes: ["glaive_head", "glaive_butt", "glaive_half_pike"]
    },
    "javelin": {
        name: "Javelin",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Afar–thrice your Strength hexes",
        cost: 36,
        description: "Light, long-tipped spears designed to be thrown. If avoided by a shielded defender, they must pass a TN 1 Hap Save or their shield is disabled."
    },
    "katana": {
        name: "Katana",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "2 + ½ Dexterity",
        range: "Engaged",
        cost: 360,
        specialQualities: ["heavy_2"],
        description: "A light, two-handed single bladed weapon."
    },
    "knife": {
        name: "Knife",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        governingAspect: "½ (Dexterity + Strength)",
        damageType: "thrust or slash",
        range: "Grappled & Engaged",
        cost: 1,
        description: "A small fixed blade meant for utility."
    },
    "knife_throwing": {
        name: "Knife, Throwing",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Shrewd Weapons or Pugil Strike",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Afar–thrice your Strength hexes",
        cost: 36,
        description: "Light, aerodynamic blades. Six throwing knives fill one weapon or belt slot."
    },
    "kriegsmesser_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "common", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "3 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "kriegsmesser_half_sword": {
        name: "Half-Sword",
        modTags: ["shrewd", "common", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "+3",
        range: "Engaged"
    },
    "kriegsmesser_nagel_punch": {
        name: "Nagel Punch",
        modTags: ["shrewd", "common", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "thrust",
        range: "Grappled & Engaged"
    },
    "kriegsmesser": {
        name: "Kriegsmesser",
        modTags: ["shrewd", "common", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Common Weapons or Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_5", "unwieldy"],
        summary: "A large, slightly curved two-handed blade.",
        includes: ["kriegsmesser_blade", "kriegsmesser_half_sword", "kriegsmesser_nagel_punch"]
    },
    "lance": {
        name: "Lance",
        modTags: ["shrewd", "mounted", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons with Mounted Attack",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+4",
        range: "Close (two-hexes)",
        cost: 216,
        specialQualities: ["heavy_6"],
        description: "A long spear for beastback use. Chance of breaking after each use (TN 1 Hap Save)."
    },
    "langesmesser_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "common", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "+2",
        range: "Engaged"
    },
    "langesmesser_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "common", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "langesmesser": {
        name: "Langesmesser",
        modTags: ["shrewd", "common", "weapon", "metal_weapon"],
        governingSkill: "Common Weapons or Shrewd Weapons",
        cost: 216,
        specialQualities: ["heavy_3"],
        summary: "A slightly curved one-handed blade meant for chopping into a foe.",
        includes: ["langesmesser_blade", "langesmesser_pommel_strike"]
    },
    "longsword_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "slash or thrust",
        bonusDamageText: "3 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "longsword_half_sword": {
        name: "Half-Sword",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "3",
        range: "Engaged"
    },
    "longsword_mordhau": {
        name: "Mordhau",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "1 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "longsword_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "longsword": {
        name: "Longsword",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_5", "unwieldy"],
        summary: "A two-handed blade that can deliver a flurry of blows.",
        includes: ["longsword_blade", "longsword_half_sword", "longsword_mordhau", "longsword_pommel_strike"]
    },
    "machete": {
        name: "Machete",
        modTags: ["shrewd", "common", "weapon", "metal_weapon"],
        governingSkill: "Common Weapons or Shrewd Weapons",
        governingAspect: "STR",
        damageType: "slash",
        bonusDamageText: "+1",
        range: "Engaged",
        cost: 216,
        description: "A one-handed blade meant for chopping."
    },
    "odachi_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "4 + ½ Dexterity",
        range: "Close (two-hexes)"
    },
    "odachi_half_sword": {
        name: "Half-Sword",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "thrust",
        bonusDamageText: "+4",
        range: "Grappled & Engaged"
    },
    "odachi": {
        name: "Odachi",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_5"],
        summary: "A long, two-handed single bladed weapon.",
        includes: ["odachi_blade", "odachi_half_sword"]
    },
    "rapier": {
        name: "Rapier",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Engaged",
        cost: 216,
        description: "A light, one-handed blade meant for dueling."
    },
    "saber_standard_grip": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "slash",
        bonusDamageText: "+2",
        range: "Engaged"
    },
    "saber_basket_punch": {
        name: "Basket Punch",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "bash",
        range: "Engaged"
    },
    "saber_pommel_strike": {
        name: "Saber",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        governingAspect: "DEX",
        damageType: "bash",
        range: "Engaged",
        cost: 216,
        description: "A light, one-handed blade for cavalry use. When used from beastback during a charge, add +1cc."
    },
    "saber": {
        name: "Saber",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        cost: 216,
        specialQualities: ["cavalry_blade"],
        summary: "A light, one-handed blade for cavalry use.",
        includes: ["saber_standard_grip", "saber_basket_punch", "saber_pommel_strike"]
    },
    "seax_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "+2",
        range: "Grappled & Engaged"
    },
    "seax_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "0",
        range: "Grappled"
    },
    "seax": {
        name: "Seax",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        cost: 36,
        summary: "An eight-inch single-sided blade designed for chopping.",
        includes: ["seax_blade", "seax_pommel_strike"]
    },
    "spear_head_1": {
        name: "Head [One-Handed]",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Close (two-hexes)"
    },
    "spear_head_2": {
        name: "Head [Two-Handed]",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "2+1/2 Dexterity",
        range: "Close (two-hexes)"
    },
    "spear_butt": {
        name: "Butt [Two-Handed]",
        modTags: ["shrewd", "weapon", "wood_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Grappled & Engaged"
    },
    "spear_half_pike": {
        name: "Half-Pike [Two-Handed]",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Grappled & Engaged"
    },
    "spear": {
        name: "Spear",
        modTags: ["shrewd", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Shrewd Weapons",
        cost: 36,
        summary: "A robust shaft with an iron tip.",
        specialQualities: ["heavy_3", "sweep"],
        includes: ["spear_head_1", "spear_head_2", "spear_butt", "spear_half_pike"]
    },
    "stiletto_saber": {
        name: "Saber Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Engaged & Grappled"
    },
    "stiletto_icepick": {
        name: "Icepick Grip",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingAspect: "STR",
        damageType: "thrust",
        bonusDamageText: "+1",
        range: "Grappled"
    },
    "stiletto": {
        name: "Stiletto",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        cost: 36,
        specialQualities: ["piercing"],
        summary: "A six-inch slender blade designed for assassinations.",
        includes: ["stiletto_saber", "stiletto_icepick"]
    },
    "sword_arming_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "slash or thrust",
        bonusDamageText: "+2",
        range: "Engaged"
    },
    "sword_arming_half_sword": {
        name: "Half-Sword [two-handed]",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "DEX",
        damageType: "thrust",
        bonusDamageText: "+2",
        range: "Grappled & Engaged",
        specialQualities: ["Piercing"]
    },
    "sword_arming_mordhau_1": {
        name: "Mordhau [one-handed]",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+1",
        range: "Engaged"
    },
    "sword_arming_mordhau_2": {
        name: "Mordhau [two-handed]",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "1 + ½ Strength",
        range: "Engaged"
    },
    "sword_arming_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "sword_arming": {
        name: "Sword, Arming",
        modTags: ["shrewd", "weapon", "metal_weapon"],
        governingSkill: "Shrewd Weapons",
        cost: 360,
        specialQualities: ["heavy_3"],
        summary: "A light, one-handed blade meant for infantry use.",
        includes: ["sword_arming_blade", "sword_arming_half_sword", "sword_arming_mordhau_1", "sword_arming_mordhau_2", "sword_arming_pommel_strike"]
    },
    "tanto": {
        name: "Tanto",
        modTags: ["shrewd", "common", "pugil", "weapon", "metal_weapon", "small_blade"],
        governingSkill: "Common Weapons, Shrewd Weapons, or Pugil Strike",
        governingAspect: "½ (Strength + Dexterity)",
        damageType: "slash or thrust",
        bonusDamageText: "+1",
        range: "Grappled & Engaged",
        cost: 1,
        description: "A small single-bladed dagger."
    },
    "zweihander_blade": {
        name: "Standard Grip",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "slash or thrust",
        bonusDamageText: "4 + ½ Dexterity",
        range: "Close (two-hexes)"
    },
    "zweihander_half_sword": {
        name: "Half-Sword",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "thrust",
        bonusDamageText: "4",
        range: "Engaged"
    },
    "zweihander_mordhau": {
        name: "Mordhau",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "2 + ½ Strength",
        range: "Close (two-hexes)"
    },
    "zweihander_pommel_strike": {
        name: "Pommel Strike",
        modTags: ["shrewd", "weapon", "metal_weapon", "wood_weapon", "weapon_2h"],
        governingAspect: "STR",
        damageType: "bash",
        range: "Grappled & Engaged"
    },
    "zweihander": {
        name: "Zweihänder",
        modTags: ["shrewd", "weapon", "metal_weapon", "weapon_2h"],
        governingSkill: "Shrewd Weapons",
        cost: 720,
        specialQualities: ["heavy_6", "unwieldy"],
        summary: "A two-handed blade that can deliver terrible blows.",
        includes: ["zweihander_blade", "zweihander_half_sword", "zweihander_mordhau", "zweihander_pommel_strike"]
    },

    // ── Mage Weapons ────────────────────────────────────────────────────────────
    "holy_symbol": {
        name: "Holy Symbol",
        modTags: ["weapon", "wood_weapon", "metal_weapon"],
        governingSkill: "Guild: Temple",
        governingAspect: "VER + RANK",
        damageType: "Holy",
        bonusDamageText: "0",
        range: "Afar",
        cost: 360,
        description: "A priest’s holy symbol enables the casting of Temple spells."
    },
    "wizards_staff_cast": {
        name: "Casting",
        modTags: ["weapon"],
        governingAspect: "VER + RANK",
        damageType: "Magic",
        bonusDamageText: "4",
        range: "Afar"
    },
    "wizards_staff": {
        name: "Wizard’s Staff",
        modTags: ["common", "pugil", "weapon", "wood_weapon", "metal_weapon", "hide_weapon", "weapon_2h", "specialized"],
        governingSkill: "Var.",
        cost: 720,
        specialQualities: ["sweep"],
        summary: "A robust two-handed staff that can be used for martial arts. A wizard’s staff grants +4 to any spell cast through it.",
        includes: ["wizards_staff_cast", "quarterstaff_close", "quarterstaff_half_staff"]
    },
    "wizards_wand": {
        name: "Wizard’s Wand",
        modTags: ["weapon", "wood_weapon"],
        governingSkill: "Var.",
        governingAspect: "VER + RANK",
        damageType: "Magic",
        bonusDamageText: "2",
        range: "Afar",
        cost: 360,
        description: "A wizard’s wand grants +2 to any spell cast through it."
    },

    // ── AMMO ────────────────────────────────────────────────────────────
    "arrows": {
        name: "Arrows",
        type: "munitions",
        modTags: ["arrow", "ammo", "metal_weapon"],
        itemSlot: "Belt",
        cost: 6,
        description: "Standard quiver of 20 arrows."
    },
    "bolts": {
        name: "Bolts",
        type: "munitions",
        modTags: ["bolt", "ammo", "metal_weapon"],
        itemSlot: "Belt",
        cost: 6,
        description: "Standard quiver of 20 bolts."
    },
    "bullets": {
        name: "Bullets",
        type: "munitions",
        modTags: ["bullet", "ammo", "metal_weapon"],
        itemSlot: "Belt",
        cost: 6,
        description: "Standard pouch of 20 stone bullets."
    },
    "handgonne_powder": {
        name: "Handgonne Powder",
        type: "munitions",
        modTags: ["powder"],
        itemSlot: "Belt",
        cost: 720,
        rarity: 3,
        description: "A powder horn with 20 charges worth of powder."
    },
    "long_darts": {
        name: "Long Darts",
        type: "munitions",
        modTags: ["long_dart", "ammo", "wood_weapon"],
        itemSlot: "Belt",
        cost: 6,
        description: "Standard quiver of 20 long darts."
    },

    // ── ARMOR ────────────────────────────────────────────────────────────
    "tengjia": {
        name: "Téngjiǎ",
        modTags: ["armor", "wood_armor"],
        avoidanceBonus: 7,
        critCount: 2,
        cost: 144,
        donTime: "1 Pulse",
        specialQualities: ["heavy_2", "flexible", "bash_resistance", "slash_resistance", "thrust_aversion", "inflamable"],
        description: ""
    },
    "liangdangkai": {
        name: "Liǎngdāngkǎi",
        modTags: ["armor", "metal_armor"],
        avoidanceBonus: 9,
        critCount: 2,
        cost: 1080,
        donTime: "1 Pulse",
        specialQualities: ["heavy_4", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "mingguangkai": {
        name: "Míngguāngkǎi",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 12,
        critCount: 3,
        cost: 4320,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "zhǐjiǎ": {
        name: "Zhǐjiǎ",
        modTags: ["armor", "wood_armor", "cloth_armor"],
        avoidanceBonus: 6,
        critCount: 2,
        cost: 72,
        donTime: "1 Pulse",
        specialQualities: ["heavy_2", "flexible", "bash_resistance", "slash_resistance", "thrust_aversion", "inflamable"],
        description: ""
    },
    "shanwenjia": {
        name: "Shanwenjia",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 10,
        critCount: 2,
        cost: 2160,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "fitted", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "dingjia": {
        name: "Dingjia",
        modTags: ["armor", "metal_armor", "cloth_armor", "hide_armor"],
        avoidanceBonus: 11,
        critCount: 3,
        cost: 2880,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "flexible", "fitted", "slash_resistance", "thrust_resistance"],
        description: ""
    },
    "quantiejia": {
        name: "Quantiejia",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 13,
        critCount: 4,
        cost: 5760,
        donTime: "3 Pulses",
        specialQualities: ["heavy_6", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "gambeson": {
        name: "Gambeson",
        modTags: ["armor", "cloth_armor"],
        avoidanceBonus: 6,
        critCount: 2,
        cost: 144,
        donTime: "1 Pulse",
        specialQualities: ["heavy_3", "flexible", "bash_resistance", "thrust_aversion", "inflamable"],
        description: ""
    },
    "boiled_leather": {
        name: "Boiled Leather",
        modTags: ["armor", "hide_armor"],
        avoidanceBonus: 8,
        critCount: 2,
        cost: 216,
        donTime: "1 Pulse",
        specialQualities: ["heavy_3", "fitted", "slash_resistance", "thrust_aversion"],
        description: ""
    },
    "brigandine": {
        name: "Brigandine",
        modTags: ["armor", "metal_armor", "cloth_armor", "hide_armor"],
        avoidanceBonus: 11,
        critCount: 3,
        cost: 2880,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "flexible", "fitted", "slash_resistance", "thrust_resistance"],
        description: ""
    },
    "coat_of_plates": {
        name: "Coat of Plates",
        modTags: ["armor", "metal_armor", "hide_armor"],
        avoidanceBonus: 11,
        critCount: 3,
        cost: 2160,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "bash_resistance", "slash_resistance"],
        description: ""
    },
    "mail_hauberk": {
        name: "Mail Hauberk",
        modTags: ["armor", "metal_armor"],
        avoidanceBonus: 10,
        critCount: 3,
        cost: 1440,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "flexible", "slash_resistance", "bash_aversion", "thrust_aversion"],
        description: ""
    },
    "gothic_plate": {
        name: "Gothic Plate Harness",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 12,
        critCount: 4,
        cost: 5760,
        donTime: "3 Pulses",
        specialQualities: ["heavy_6", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "jack_of_plates": {
        name: "Jack of Plates",
        modTags: ["armor", "cloth_armor", "metal_armor"],
        avoidanceBonus: 9,
        critCount: 2,
        cost: 720,
        donTime: "1 Pulse",
        specialQualities: ["heavy_4", "flexible", "bash_resistance", "slash_resistance"],
        description: ""
    },
    "maximilian_plate": {
        name: "Maximilian Plate Harness",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 14,
        critCount: 4,
        cost: 8640,
        donTime: "3 Pulses with assistance",
        specialQualities: ["heavy_7", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "linothorax": {
        name: "Linothorax",
        modTags: ["armor", "cloth_armor"],
        avoidanceBonus: 6,
        critCount: 2,
        cost: 216,
        donTime: "1 Pulse",
        specialQualities: ["heavy_3", "flexible", "slash_resistance", "thrust_resistance", "inflamable"],
        description: ""
    },
    "lorica_hamata": {
        name: "Lorica Hamata",
        modTags: ["armor", "metal_armor"],
        avoidanceBonus: 8,
        critCount: 3,
        cost: 720,
        donTime: "2 Pulses",
        specialQualities: ["heavy_4", "flexible", "slash_resistance", "bash_aversion", "thrust_aversion"],
        description: ""
    },
    "lorica_squamata": {
        name: "Lorica Squamata",
        modTags: ["armor", "metal_armor", "cloth_armor"],
        avoidanceBonus: 10,
        critCount: 2,
        cost: 1080,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "fitted", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "lorica_segmentata": {
        name: "Lorica Segmentata",
        modTags: ["armor", "metal_armor"],
        avoidanceBonus: 12,
        critCount: 3,
        cost: 1800,
        donTime: "1 Pulse",
        specialQualities: ["heavy_6", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "lorica_musculata": {
        name: "Lorica Musculata",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 14,
        critCount: 4,
        cost: 6480,
        donTime: "3 Pulses",
        specialQualities: ["heavy_6", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "ring_reinforced_linothorax": {
        name: "Ring-Reinforced Linothorax",
        modTags: ["armor", "cloth_armor", "metal_armor"],
        avoidanceBonus: 7,
        critCount: 2,
        cost: 432,
        donTime: "1 Pulse",
        specialQualities: ["heavy_3", "flexible", "slash_resistance", "thrust_resistance"],
        description: ""
    },
    "subarmalis": {
        name: "Subarmalis",
        modTags: ["armor", "cloth_armor"],
        avoidanceBonus: 5,
        critCount: 2,
        cost: 72,
        donTime: "1 Pulse",
        specialQualities: ["heavy_2", "flexible", "bash_resistance", "thrust_aversion", "inflamable"],
        description: ""
    },
    "kikko": {
        name: "Kikko",
        modTags: ["armor", "cloth_armor", "metal_armor"],
        avoidanceBonus: 5,
        critCount: 2,
        cost: 144,
        donTime: "1 Pulse",
        specialQualities: ["heavy_2", "flexible", "slash_resistance", "thrust_aversion"],
        description: ""
    },
    "haraate": {
        name: "Haraate",
        modTags: ["armor", "metal_armor", "cloth_armor"],
        avoidanceBonus: 7,
        critCount: 2,
        cost: 288,
        donTime: "1 Pulse",
        specialQualities: ["heavy_3", "flexible", "slash_resistance", "thrust_aversion"],
        description: ""
    },
    "tatami_do": {
        name: "Tatami-do",
        modTags: ["armor", "metal_armor", "hide_armor", "cloth_armor"],
        avoidanceBonus: 8,
        critCount: 2,
        cost: 360,
        donTime: "1 Pulse",
        specialQualities: ["heavy_4", "flexible", "slash_resistance", "bash_aversion", "inflamable"],
        description: ""
    },
    "lacquered_lamellar": {
        name: "Lacquered Lamellar",
        modTags: ["armor", "metal_armor", "hide_armor", "bone_armor"],
        avoidanceBonus: 10,
        critCount: 3,
        cost: 1800,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "fitted", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "do_maru": {
        name: "Do-maru",
        modTags: ["armor", "metal_armor", "hide_armor"],
        avoidanceBonus: 12,
        critCount: 3,
        cost: 3600,
        donTime: "2 Pulses",
        specialQualities: ["heavy_5", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },
    "tosei_gusoku": {
        name: "Tosei-gusoku",
        modTags: ["armor", "metal_armor", "fitted"],
        avoidanceBonus: 14,
        critCount: 4,
        cost: 7200,
        donTime: "3 Pulses",
        specialQualities: ["heavy_6", "fitted", "bash_resistance", "slash_resistance", "thrust_resistance", "bash_aversion"],
        description: ""
    },

    // ── BUCKLER ──────────────────────────────────────────────────────────
    "buckler_punch": {
        name: "Buckler Punch",
        modTags: ["weapon", "metal_weapon", "wood_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Grappled & Engaged"
    },
    "buckler": {
        name: "Buckler",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+1d", cost: 36,
        summary: "A small, round steel shield held in a center fist-grip.",
        includes: ["buckler_punch"]
    },
    // ── TENGPAI SHIELD ───────────────────────────────────────────────────
    "tengpai_shield_bash": {
        name: "Shield Bash",
        modTags: ["weapon", "wood_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Engaged"
    },
    "tengpai_shield": {
        name: "Tengpai Shield",
        modTags: ["shield", "wood_shield"],
        avoidanceBonusText: "+1d", cost: 72,
        specialQualities: ["heavy_3", "inflamable"],
        summary: "A domed, circular shield woven from resilient rattan. Extremely lightweight and buoyant, but highly vulnerable to open flame.",
        includes: ["tengpai_shield_bash"]
    },
    // ── TARGE ────────────────────────────────────────────────────────────
    "targe_bash": {
        name: "Shield Bash",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Engaged"
    },
    "targe_spike": {
        name: "Boss Spike Thrust",
        modTags: ["weapon", "metal_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "thrust", bonusDamageText: "+1", range: "Engaged"
    },
    "targe": {
        name: "Targe",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 144,
        specialQualities: ["heavy_4"],
        summary: "A round wooden shield strapped to the forearm. Often fitted with a heavy steel central spike, its strapping configuration allows the user to hold reins or grip a light secondary weapon in the shield-hand.",
        includes: ["targe_bash", "targe_spike"]
    },
    // ── HEATER SHIELD ────────────────────────────────────────────────────
    "heater_shield_bash": {
        name: "Shield Bash",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Engaged"
    },
    "heater_shield": {
        name: "Heater Shield",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 144,
        specialQualities: ["heavy_4"],
        summary: "The classic medieval heater shield. Strapped to the forearm, it offers reliable deflection for mounted or foot combat at a manageable weight.",
        includes: ["heater_shield_bash"]
    },
    // ── KALKAN ───────────────────────────────────────────────────────────
    "kalkan_bash": {
        name: "Shield Shove",
        modTags: ["weapon", "wood_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Engaged"
    },
    "kalkan": {
        name: "Kalkan",
        modTags: ["shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 216,
        specialQualities: ["heavy_3"],
        summary: "A lightweight Central Asian shield woven from willow rods and bound with silk thread. Exceptionally tough for its weight, its flexible face easily cushions heavy arrow fire.",
        includes: ["kalkan_bash"]
    },
    // ── ROUND SHIELD ─────────────────────────────────────────────────────
    "round_shield_bash": {
        name: "Boss Smash",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+1", range: "Engaged"
    },
    "round_shield": {
        name: "Round Shield",
        modTags: ["shield", "wood_shield", "metal_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 216,
        specialQualities: ["heavy_5"],
        summary: "A large round wooden shield with an iron boss in the center. Its size makes it too unwieldy to use effectively from beastback.",
        includes: ["round_shield_bash"]
    },
    // ── DHAL ─────────────────────────────────────────────────────────────
    "dhal_bash": {
        name: "Steel Boss Bash",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+1", range: "Engaged"
    },
    "dhal": {
        name: "Dhal",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 288,
        specialQualities: ["heavy_4"],
        summary: "A circular, highly convex Indo-Persian shield of steel. Its steep, sloped curvature easily slides incoming thrusts and strikes harmlessly off its edge.",
        includes: ["dhal_bash"]
    },
    // ── KITE SHIELD ──────────────────────────────────────────────────────
    "kite_shield_bash": {
        name: "Edge Strike",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+1", range: "Engaged"
    },
    "kite_shield": {
        name: "Kite Shield",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+2d", cost: 360,
        specialQualities: ["heavy_5"],
        summary: "A large, teardrop-shaped shield designed to protect the user's flank and leg, specifically shaped to be used effectively from beastback.",
        includes: ["kite_shield_bash"]
    },
    // ── FULL SHIELD ──────────────────────────────────────────────────────
    "full_shield_shove": {
        name: "Body Shove",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "+2", range: "Engaged"
    },
    "full_shield": {
        name: "Full Shield",
        modTags: ["shield", "metal_shield", "wood_shield", "hide_shield"],
        avoidanceBonusText: "+3d", cost: 504,
        specialQualities: ["heavy_6", "unwieldy"],
        summary: "A massive rectangular infantry shield (such as a scutum or pavise) offering maximum coverage on the battle line.",
        includes: ["full_shield_shove"]
    },
    // ── SCRAP SHIELD ─────────────────────────────────────────────────────
    "scrap_shield_bash": {
        name: "Shield Shove",
        modTags: ["weapon", "wood_weapon", "metal_weapon", "hide_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "bash", bonusDamageText: "0", range: "Engaged"
    },
    "scrap_shield": {
        name: "Scrap Shield",
        modTags: ["shield", "wood_shield", "metal_shield", "hide_shield"],
        avoidanceBonusText: "+1d", cost: 12,
        specialQualities: ["heavy_4"],
        summary: "An improvised defense cobbled from a barrel lid, cart wheel, or bound scraps of timber. Heavy and poorly balanced, it is easily broken.",
        includes: ["scrap_shield_bash"]
    },
    // ── MADUVU ───────────────────────────────────────────────────────────
    "maduvu_bash": {
        name: "Shield Bash",
        modTags: ["metal_shield", "wood_shield", "shield"],
        governingSkill: "Shield Bash",
        governingAspect: "STR",
        damageType: "bash",
        bonusDamageText: "+0",
        range: "Grappled & Engaged"
    },
    "maduvu_strike": {
        name: "Horn Strike",
        modTags: ["weapon", "bone_weapon", "metal_weapon"],
        subType: "shields", governingSkill: "Shield Bash", governingAspect: "STR",
        damageType: "thrust", bonusDamageText: "+1", range: "Grappled & Engaged"
    },
    "maduvu": {
        name: "Maduvu",
        modTags: ["shield", "metal_shield"],
        avoidanceBonusText: "+1d", cost: 144,
        specialQualities: ["heavy_3"],
        summary: "A specialized South Asian weapon-shield consisting of a small steel hand-guard flanked by two sharpened horn spikes. It functions simultaneously as an avoidance shield and a light punching weapon.",
        includes: ["maduvu_strike", "maduvu_bash"]
    },
    // ── PAVISE (NO BASH CARD) ────────────────────────────────────────────
    "pavise": {
        name: "Pavise",
        modTags: ["shield", "wood_shield", "metal_shield", "hide_shield"],
        avoidanceBonusText: "+3d", cost: 360,
        specialQualities: ["heavy_5"],
        description: "A massive, heavy infantry shield with a propping stake. As a move action, it can be planted into the earth to provide stationary cover, allowing archers and crossbowmen to reload with both hands free."
    },

    // ── POISONS ──────────────────────────────────────────────────────────
    "additive_potent": {
        name: "Additive, Potent",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 3,
        description: "This additive increases the TN of any single dose of poison by two."
    },
    "additive_quick_acting": {
        name: "Additive, Quick Acting",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 3,
        description: "This additive makes any single dose of poison act over pulses instead of phases."
    },
    "poison_black_lotus": {
        name: "Poison, Black Lotus",
        type: "poison",
        itemSlot: "Belt",
        cost: 720,
        rarity: 4,
        description: "If ingested, inhaled, or injected, causes death unless the target passes a TN 3 Health Save. Those who save are violently ill for one phase."
    },
    "poison_fear": {
        name: "Poison, Fear",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Inhaled, causes the target to become easily panicked for one phase unless they pass a TN 3 Acuity Save."
    },
    "poison_gullibility": {
        name: "Poison, Gullibility",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Causes target to suffer -2d penalty when confronting or saving against deception, persuasion, intimidation, or Bewitchment spells for one phase (TN 3 Acuity Save)."
    },
    "poison_vitality_i": {
        name: "Poison, Vitality I",
        type: "poison",
        itemSlot: "Belt",
        cost: 36,
        rarity: 1,
        description: "Suffer 1d damage per phase, prevents healing and regeneration, and inflicts -1d penalty to Strength and Dexterity based Checks and Saves (TN 1 Health Save)."
    },
    "poison_vitality_ii": {
        name: "Poison, Vitality II",
        type: "poison",
        itemSlot: "Belt",
        cost: 72,
        rarity: 2,
        description: "Suffer 2d damage per phase, prevents healing and regeneration, and inflicts -2d penalty to Strength and Dexterity based Checks and Saves (TN 2 Health Save)."
    },
    "poison_vitality_iii": {
        name: "Poison, Vitality III",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Suffer 3d damage per phase, prevents healing and regeneration, and inflicts -3d penalty to Strength and Dexterity based Checks and Saves (TN 3 Health Save)."
    },
    "poison_vitality_iv": {
        name: "Poison, Vitality IV",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 4,
        description: "Suffer 4d damage per phase, prevents healing and regeneration, and inflicts -4d penalty to Strength and Dexterity based Checks and Saves (TN 4 Health Save)."
    },
    "poison_mind_i": {
        name: "Poison, Mind I",
        type: "poison",
        itemSlot: "Belt",
        cost: 36,
        rarity: 1,
        description: "Inhaled, deals 1d Mana damage per phase, prevents recovery of Mana, and inflicts -1d penalty to Acuity, Intellect, and Verve based Checks and Saves (TN 1 Health Save)."
    },
    "poison_mind_ii": {
        name: "Poison, Mind II",
        type: "poison",
        itemSlot: "Belt",
        cost: 72,
        rarity: 2,
        description: "Inhaled, deals 2d Mana damage per phase, prevents recovery of Mana, and inflicts -2d penalty to Acuity, Intellect, and Verve based Checks and Saves (TN 2 Health Save)."
    },
    "poison_mind_iii": {
        name: "Poison, Mind III",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Inhaled, deals 3d Mana damage per phase, prevents recovery of Mana, and inflicts -3d penalty to Acuity, Intellect, and Verve based Checks and Saves (TN 3 Health Save)."
    },
    "poison_mind_iv": {
        name: "Poison, Mind IV",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 4,
        description: "Inhaled, deals 4d Mana damage per phase, prevents recovery of Mana, and inflicts -4d penalty to Acuity, Intellect, and Verve based Checks and Saves (TN 4 Health Save)."
    },
    "poison_painful_i": {
        name: "Poison, Painful I",
        type: "poison",
        itemSlot: "Belt",
        cost: 36,
        rarity: 1,
        description: "Insinuated into body, inflicts pain upon target (TN 1). Target can make Health Save each phase to fight off the effect."
    },
    "poison_painful_ii": {
        name: "Poison, Painful II",
        type: "poison",
        itemSlot: "Belt",
        cost: 72,
        rarity: 2,
        description: "Insinuated into body, inflicts pain upon target (TN 2). Target can make Health Save each phase to fight off the effect."
    },
    "poison_painful_iii": {
        name: "Poison, Painful III",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Insinuated into body, inflicts pain upon target (TN 3). Target can make Health Save each phase to fight off the effect."
    },
    "poison_painful_iv": {
        name: "Poison, Painful IV",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 4,
        description: "Insinuated into body, inflicts pain upon target (TN 4). Target can make Health Save each phase to fight off the effect."
    },
    "poison_paralytic": {
        name: "Poison, Paralytic",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 5,
        description: "Causes target to be completely unable to move for 1/4 phase unless they pass a TN 3 Health Save."
    },
    "poison_sleeping": {
        name: "Poison, Sleeping",
        type: "poison",
        itemSlot: "Belt",
        cost: 288,
        rarity: 5,
        description: "Causes target to fall unconscious for 1/4 phase unless they pass a TN 3 Health Save."
    },
    "poison_truth": {
        name: "Poison, Truth",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Causes target to suffer inability to lie for 1/4 phase unless they pass a TN 4 Verve Save and TN 3 Acuity Save."
    },
    "poison_vulnerability": {
        name: "Poison, Vulnerability",
        type: "poison",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Causes target to suffer double damage from fire, frost, light, lightning, or thunder for 1/4 phase (TN 3 Health Save)."
    },

    // ── POTIONS ──────────────────────────────────────────────────────────
    "potion_antidote": {
        name: "Potion, Antidote",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 72,
        rarity: 1,
        description: "The target is cured of all poisons."
    },
    "potion_antivenom": {
        name: "Potion, Antivenom",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 360,
        rarity: 1,
        description: "Whatever venom the target is suffering from is cured."
    },
    "potion_mana_i": {
        name: "Potion, Mana I",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 36,
        rarity: 1,
        description: "The target recovers four points of Mana."
    },
    "potion_mana_ii": {
        name: "Potion, Mana II",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 72,
        rarity: 2,
        description: "The target recovers eight points of Mana."
    },
    "potion_mana_iii": {
        name: "Potion, Mana III",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 144,
        rarity: 3,
        description: "The target recovers 12 points of Mana."
    },
    "potion_mana_iv": {
        name: "Potion, Mana IV",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 288,
        rarity: 4,
        description: "The target recovers 16 points of Mana."
    },
    "potion_regeneration": {
        name: "Potion, Regeneration",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 720,
        rarity: 1,
        description: "The target rolls Regeneration once per pulse until he passes a TN 3 Health Save."
    },
    "potion_vitality_i": {
        name: "Potion, Vitality I",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 36,
        rarity: 1,
        description: "The target recovers four points of Vitality."
    },
    "potion_vitality_ii": {
        name: "Potion, Vitality II",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 72,
        rarity: 2,
        description: "The target recovers eight points of Vitality."
    },
    "potion_vitality_iii": {
        name: "Potion, Vitality III",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 144,
        rarity: 3,
        description: "The target recovers 12 points of Vitality."
    },
    "potion_vitality_iv": {
        name: "Potion, Vitality IV",
        type: "potion",
        itemSlot: "Belt",
        action: "Move/Full",
        cost: 288,
        rarity: 4,
        description: "The target recovers 16 points of Vitality."
    },

    // ── GEAR ─────────────────────────────────────────────────────────────
"alchemist_fire": {
        name: "Alchemist Fire",
        type: "munitions",
        itemSlot: "Belt",
        range: "Thrice your Strength hexes",
        cost: 360,
        rarity: 3,
        description: "Smashed, contents fill a 3-hex circle dealing 6d fire damage. Target takes damage each Pulse until putting it out."
    },
    "alicorn": {
        name: "Alicorn",
        type: "arcana",
        itemSlot: "Belt",
        cost: 1440,
        rarity: 5,
        description: "Ground horn of a unicorn; as spell component, adds six to the effective Verve of the caster."
    },
    "beartrap": {
        name: "Beartrap",
        type: "adventuring_gear",
        itemSlot: "Cart",
        cost: 36,
        description: "Deals 6d damage and immobilizes target. TN 5 Strength Save to pry off."
    },
    "enchanted_purse": {
        name: "Enchanted Purse",
        type: "wondrous_gear",
        itemSlot: "Purse",
        cost: 3000,
        rarity: 3,
        description: "Capable of holding one cubic yard. Items inside do not rot, break, or weigh down the purse."
    },
    "elemental_essence_air": {
        name: "Elemental Essence: Air",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Essence of air enhances Discipline [Air] spells, adding six to the effective Verve of the caster."
    },
    "elemental_essence_clay": {
        name: "Elemental Essence: Clay",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Essence of clay enhances Zoomancy spells, halving the Mana cost for Heal Wounds, Purify, Resurrection, & Stabilize."
    },
    "elemental_essence_dirt": {
        name: "Elemental Essence: Dirt",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Essence of dirt enhances Druidism spells, adding six to the effective Verve of the caster."
    },
    "elemental_essence_fog": {
        name: "Elemental Essence: Fog",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Essence of fog enhances Illusion spells, adding six to the effective Verve of the caster."
    },
    "elemental_essence_magma": {
        name: "Elemental Essence: Magma",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Enhances Battle Magic: Fire spells, adding Magmatic Splash: each Pulse, hit targets take -3d damage."
    },
    "elemental_essence_mud": {
        name: "Elemental Essence: Mud",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 3,
        description: "Enhances Discipline [Earth] spells, covering areas with slick mud. Targets cannot climb mud walls."
    },
    "elemental_essence_sand": {
        name: "Elemental Essence: Sand",
        type: "arcana",
        itemSlot: "Belt",
        cost: 6,
        rarity: 3,
        description: "Sand essence enhances Discipline [Air] spells, adding Verve + Rank damage to wind spells."
    },
    "elemental_essence_smoke": {
        name: "Elemental Essence: Smoke",
        type: "arcana",
        itemSlot: "Belt",
        cost: 6,
        rarity: 3,
        description: "Adds Verve + Rank dice of asphyxiation damage (cc1) to wind spells."
    },
    "elemental_essence_stone": {
        name: "Elemental Essence: Stone",
        type: "arcana",
        itemSlot: "Belt",
        cost: 6,
        rarity: 3,
        description: "Stone essence enhances Discipline [Earth] spells, adding six to the effective Verve of the caster."
    },
    "elemental_essence_water": {
        name: "Elemental Essence: Water",
        type: "arcana",
        itemSlot: "Belt",
        cost: 6,
        rarity: 3,
        description: "Enhances Discipline [Water] spells, adding six to Verve and increasing Water Shield limit to six."
    },
    "leaded_chest": {
        name: "Leaded Chest",
        type: "adventuring_gear",
        itemSlot: "Cart",
        cost: 360,
        description: "Extremely heavy chest that blocks all magical effects from entering or escaping. Measures 3’x2’x1’."
    },
    "magic_camp": {
        name: "Magic Camp",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 720,
        rarity: 5,
        description: "A custom 1:12 scale model campsite. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_cabin": {
        name: "Magic Cabin",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 4320,
        rarity: 6,
        description: "A custom 1:12 scale model wooden structure. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_keep": {
        name: "Magic Keep",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 25920,
        rarity: 7,
        description: "A custom 1:12 scale model stone structure. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_fortress": {
        name: "Magic Fortress",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 155520,
        rarity: 8,
        description: "A custom 1:12 scale model steel structure. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_sloop": {
        name: "Magic Sloop",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 720,
        rarity: 5,
        description: "A custom 1:12 scale model sloop. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_brigantine": {
        name: "Magic Brigantine",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 4320,
        rarity: 6,
        description: "A custom 1:12 scale model brigantine. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_frigate": {
        name: "Magic Frigate",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 25920,
        rarity: 7,
        description: "A custom 1:12 scale model frigate. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_galleon": {
        name: "Magic Galleon",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 155520,
        rarity: 8,
        description: "A custom 1:12 scale model galleon. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_cart": {
        name: "Magic Cart",
        type: "wondrous_gear",
        itemSlot: "Bag",
        cost: 720,
        rarity: 5,
        description: "A custom 1:12 scale model cart. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_wagon": {
        name: "Magic Wagon",
        type: "wondrous_gear",
        itemSlot: "Bag",
        cost: 4320,
        rarity: 6,
        description: "A custom 1:12 scale model wagon. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "magic_workshop": {
        name: "Magic Workshop",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 25920,
        rarity: 7,
        description: "A custom 1:12 scale model workshop. When commanded, the model will grow to full size and revert to miniature. If the requisite area is not clear, the command will fail."
    },
    "manastone_i": {
        name: "Manastone I",
        type: "arcana",
        itemSlot: "Belt",
        cost: 36,
        rarity: 1,
        description: "Stores three points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_ii": {
        name: "Manastone II",
        type: "arcana",
        itemSlot: "Belt",
        cost: 72,
        rarity: 2,
        description: "Stores six points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_iii": {
        name: "Manastone III",
        type: "arcana",
        itemSlot: "Belt",
        cost: 144,
        rarity: 3,
        description: "Stores nine points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_iv": {
        name: "Manastone IV",
        type: "arcana",
        itemSlot: "Belt",
        cost: 288,
        rarity: 4,
        description: "Stores 12 points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_v": {
        name: "Manastone V",
        type: "arcana",
        itemSlot: "Belt",
        cost: 576,
        rarity: 5,
        description: "Stores 15 points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_vi": {
        name: "Manastone VI",
        type: "arcana",
        itemSlot: "Belt",
        cost: 1152,
        rarity: 6,
        description: "Stores 18 points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_vii": {
        name: "Manastone VII",
        type: "arcana",
        itemSlot: "Belt",
        cost: 2304,
        rarity: 7,
        description: "Stores 21 points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "manastone_viii": {
        name: "Manastone VIII",
        type: "arcana",
        itemSlot: "Belt",
        cost: 4608,
        rarity: 8,
        description: "Stores 24 points of Mana. If Hap Save fails upon use, the Manastone explodes."
    },
    "phoenix_plume": {
        name: "Phoenix Plume",
        type: "arcana",
        itemSlot: "Belt",
        cost: 6000,
        rarity: 5,
        description: "A phoenix plume guarantees the success of resurrection."
    },
    "preservator": {
        name: "Preservator",
        type: "wondrous_gear",
        itemSlot: "Cart",
        cost: 360,
        rarity: 3,
        description: "An enchanted chest that prevents biological parts from rotting. Measures 3’x2’x1’."
    },
    "quiver_inexhaustible": {
        name: "Quiver, Inexhaustible",
        type: "wondrous_gear",
        itemSlot: "Belt",
        cost: 2000,
        rarity: 3,
        description: "This quiver allows the wearer to create ammunition from their Mana. Saps 1 Mana per use."
    },
    "ritual_stones": {
        name: "Ritual Stones",
        type: "arcana",
        itemSlot: "Cart",
        cost: 36,
        rarity: 1,
        description: "Identical stones hewn from the same rock used for various encænia."
    },
    "scroll": {
        name: "Scroll",
        type: "arcana",
        itemSlot: "Scroll",
        modTags: ["scroll"],
        cost: 6,
        rarity: 1,
        description: "A special quality of stationary capable of bearing enchantment."
    },
    "soulstone": {
        name: "Soulstone",
        type: "arcana",
        itemSlot: "Belt",
        cost: 120,
        rarity: 3,
        description: "Soulstones are used for the Trap Soul skill."
    },
    "boots_of_haste": {
        name: "Boots of Haste",
        type: "worn_enchantments",
        itemSlot: "Footwear",
        cost: 6000,
        rarity: 3,
        description: "These enchanted boots allow the wearer a bonus Move action between Pulses for one Mana per bonus movement."
    },
    "charm_of_quickness": {
        name: "Charm of Quickness",
        type: "worn_enchantments",
        itemSlot: "Charm",
        cost: 2000,
        rarity: 3,
        description: "This charm grants the wearer plus two when rolling for initiative."
    },
    "cloak_of_comfort": {
        name: "Cloak of Comfort",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 1000,
        rarity: 3,
        description: "Allows the wearer to completely ignore either freezing or torrid weather."
    },
    "cloak_of_invisibility": {
        name: "Cloak of Invisibility",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 2000,
        rarity: 3,
        description: "Allows the wearer to become invisible for 12 Pulses once per day."
    },
    "gloves_of_the_whirlwind": {
        name: "Gloves of the Whirlwind",
        type: "worn_enchantments",
        itemSlot: "Gloves",
        cost: 6000,
        rarity: 3,
        description: "These enchanted gloves allow the wearer a bonus attack action between Pulses for one Mana per bonus attack."
    },
    "greaves_of_athleticism": {
        name: "Greaves of Athleticism",
        type: "worn_enchantments",
        itemSlot: "Greaves",
        cost: 4000,
        rarity: 3,
        description: "These greaves allow the wearer to perform all Athleticism skills without armor penalties."
    },
    "mask_of_fresh_air": {
        name: "Mask of Fresh Air",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "Allows the wearer to breathe underwater or in toxic vapors."
    },
    "mask_of_impersonation": {
        name: "Mask of Impersonation",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "This mask makes the wearer look exactly like a specific person as determined upon creation."
    },
    "mask_of_the_dwarf": {
        name: "Mask of the Dwarf",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "This mask grants the wearer Earthray Vision the same as Dwarves have."
    },
    "mask_of_the_elf": {
        name: "Mask of the Elf",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "This mask grants the wearer Starlight Vision the same as Elves and Half-elves have."
    },
    "mask_of_the_oldra": {
        name: "Mask of the Oldra",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "This mask grants the wearer Dark Vision the same as the Darkfolk have."
    },
    "mask_of_true_sight": {
        name: "Mask of True Sight",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "Grants ability to see invisible things and through all illusions for one-quarter phase once per day."
    },
    "ring_of_the_cat": {
        name: "Ring of the Cat",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 3000,
        rarity: 3,
        description: "Ignores the first 24 points of fall damage, sapping six Mana per fall above two hexes."
    },
    "ring_of_the_summoner_i": {
        name: "Ring of the Summoner I",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 12000,
        rarity: 4,
        description: "A ring set with a soulgem containing a Rank I spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "ring_of_the_summoner_ii": {
        name: "Ring of the Summoner II",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 18000,
        rarity: 5,
        description: "A ring set with a soulgem containing a Rank II spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "ring_of_the_summoner_iii": {
        name: "Ring of the Summoner III",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 24000,
        rarity: 6,
        description: "A ring set with a soulgem containing a Rank III spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "ring_of_the_summoner_iv": {
        name: "Ring of the Summoner IV",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 30000,
        rarity: 7,
        description: "A ring set with a soulgem containing a Rank IV spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "ring_of_the_summoner_v": {
        name: "Ring of the Summoner V",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 36000,
        rarity: 8,
        description: "A ring set with a soulgem containing a Rank V spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "ring_of_the_summoner_vi": {
        name: "Ring of the Summoner VI",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 42000,
        rarity: 9,
        description: "A ring set with a soulgem containing a Rank VI spirit that is bound to the will of whomever wears it. While in use, the spirit may attempt to break free via a Verve Confrontation at disadvantage. When commanded, the ring either releases or recaptures the spirit."
    },
    "bracers_of_deflection": {
        name: "Bracers of Deflection",
        type: "worn_enchantments",
        itemSlot: "Bracers",
        cost: 4000,
        rarity: 3,
        description: "When shot, the wearer can expend six Mana to change one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> before damage is calculated."
    },
    "shackles_of_imprisonment": {
        name: "Shackles of Imprisonment",
        type: "worn_enchantments",
        itemSlot: "Bracers",
        cost: 5000,
        rarity: 4,
        description: "When commanded, you must do as you are told unless you pass a TN 6 Verve Save."
    },
    "gloves_of_amanuensis": {
        name: "Gloves of Amanuensis",
        type: "worn_enchantments",
        itemSlot: "Gloves",
        cost: 2000,
        rarity: 3,
        description: "Allows the wearer to write and transcribe automatically and in any language or style. Grants Advantage to Forgery Checks."
    },
    "sandals_of_waterwalking": {
        name: "Sandals of Waterwalking",
        type: "worn_enchantments",
        itemSlot: "Footwear",
        cost: 3000,
        rarity: 3,
        description: "Allows the wearer to walk on liquid surfaces for one Mana per Pulse."
    },
    "greaves_of_somnambulism": {
        name: "Greaves of Somnambulism",
        type: "worn_enchantments",
        itemSlot: "Greaves",
        cost: 3000,
        rarity: 3,
        description: "Guides the sleeping wearer toward a destination for one Mana per Phase."
    },
    "gloves_of_driving": {
        name: "Gloves of Driving",
        type: "worn_enchantments",
        itemSlot: "Gloves",
        cost: 2500,
        rarity: 3,
        description: "Allows the wearer to rest while draft animals are safely guided for one Mana per Phase."
    },
    "helm_of_understanding": {
        name: "Helm of Understanding",
        type: "worn_enchantments",
        itemSlot: "Helmet",
        cost: 3000,
        rarity: 3,
        description: "Allows the wearer to understand all spoken languages for one Mana per Quarter-phase."
    },
    "spectacles_of_understanding": {
        name: "Spectacles of Understanding",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 3000,
        rarity: 3,
        description: "Allows the wearer to understand all written languages."
    },
    "collar_of_tongues": {
        name: "Collar of Tongues",
        type: "worn_enchantments",
        itemSlot: "Amulet",
        cost: 3000,
        rarity: 3,
        description: "Allows the wearer to speak and make themselves understood in any language for one Mana per Quarter-phase."
    },
    "charm_of_attraction": {
        name: "Charm of Attraction",
        type: "worn_enchantments",
        itemSlot: "Charm",
        cost: 2000,
        rarity: 3,
        description: "Grants Advantage on Persuasion Checks against receptive targets for one Mana per Quarter-phase."
    },
    "helm_of_iron_will": {
        name: "Helm of Iron Will",
        type: "worn_enchantments",
        itemSlot: "Helmet",
        cost: 6000,
        rarity: 4,
        description: "Grants immunity against mental influence and panic."
    },
    "veil_of_ventriloquism": {
        name: "Veil of Ventriloquism",
        type: "worn_enchantments",
        itemSlot: "Mask",
        cost: 2000,
        rarity: 3,
        description: "Allows the wearer to project and isolate their voice up to six times their Verve hexes away for one Mana per utterance."
    },
    "fey_cloak": {
        name: "Fey Cloak",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 3000,
        rarity: 3,
        description: "Grants Advantage on Hide Checks made in nature."
    },
    "robes_of_the_pocket_meister": {
        name: "Robes of the Pocket Meister",
        type: "worn_enchantments",
        itemSlot: "Torso",
        cost: 4000,
        rarity: 3,
        description: "Each pocket, of which there are many, is enchanted to hold and provide ready access to several dozen belt items."
    },
    "cloak_of_the_street_urchin": {
        name: "Cloak of the Street Urchin",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 3000,
        rarity: 3,
        description: "Grants Advantage on Hide Checks made in urban environments for one Mana per Quarter-phase."
    },
    "cloak_of_vanishing": {
        name: "Cloak of Vanishing",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 5000,
        rarity: 3,
        description: "Teleports the wearer to an unoccupied space up to six times their Verve hexes away for one Mana per hex."
    },
    "feathered_cloak_of_flight": {
        name: "Feathered Cloak of Flight",
        type: "worn_enchantments",
        itemSlot: "Cloak",
        cost: 8000,
        rarity: 4,
        description: "Grants the wearer a flying speed equal to thrice their Pace for one Mana per Pulse."
    },
    "gloves_of_the_locksmith": {
        name: "Gloves of the Locksmith",
        type: "worn_enchantments",
        itemSlot: "Gloves",
        cost: 3000,
        rarity: 3,
        description: "Grants Advantage on Pick Locks Checks, sapping one Mana per attempt."
    },
    "gloves_of_the_trapsmith": {
        name: "Gloves of the Trapsmith",
        type: "worn_enchantments",
        itemSlot: "Gloves",
        cost: 3000,
        rarity: 3,
        description: "Grants Advantage on Set and Disarm Traps Checks, sapping one Mana per attempt."
    },
    "greaves_of_the_juggernaut": {
        name: "Greaves of the Juggernaut",
        type: "worn_enchantments",
        itemSlot: "Greaves",
        cost: 5000,
        rarity: 3,
        description: "Grants the wearer immunity to being knocked down or moved against their will, and provides a plus six bonus to charges made by or against them."
    },
    "boots_of_the_strider": {
        name: "Boots of the Strider",
        type: "worn_enchantments",
        itemSlot: "Footwear",
        cost: 4000,
        rarity: 3,
        description: "Increases the wearer's Pace by six for one Mana per Pulse."
    },
    "boots_of_good_fortune": {
        name: "Boots of Good Fortune",
        type: "worn_enchantments",
        itemSlot: "Footwear",
        cost: 2500,
        rarity: 3,
        description: "Grants Advantage on Hap Saves concerning stepping on traps or hazards."
    },
    "charm_of_the_hearth": {
        name: "Charm of the Hearth",
        type: "worn_enchantments",
        itemSlot: "Charm",
        cost: 2000,
        rarity: 3,
        description: "Grants one point of Vitality and Mana Regen when resting by a fire."
    },
    "fons_lucas": {
        name: "Fons Lucas",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 1500,
        rarity: 2,
        description: "Emits a clear, pleasant light extending six hexes in all directions for one Mana per Quarter-phase."
    },
    "ring_of_sustenance": {
        name: "Ring of Sustenance",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 3000,
        rarity: 3,
        description: "Satiates and hydrates the wearer for six Mana per day."
    },
    "ring_of_reach_i": {
        name: "Ring of Reach I",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 1000,
        rarity: 2,
        description: "Provides one hex of telekinesis on objects weighing up to the wearer's Verve in pounds for one Mana per Pulse."
    },
    "ring_of_reach_ii": {
        name: "Ring of Reach II",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 2000,
        rarity: 2,
        description: "Provides two hexes of telekinesis on objects weighing up to the wearer's Verve in pounds for one Mana per Pulse."
    },
    "ring_of_reach_iii": {
        name: "Ring of Reach III",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 3000,
        rarity: 3,
        description: "Provides three hexes of telekinesis on objects weighing up to twice the wearer's Verve in pounds for one Mana per Pulse."
    },
    "ring_of_reach_iv": {
        name: "Ring of Reach IV",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 4000,
        rarity: 3,
        description: "Provides four hexes of telekinesis on objects weighing up to twice the wearer's Verve in pounds for one Mana per Pulse."
    },
    "ring_of_reach_v": {
        name: "Ring of Reach V",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 5000,
        rarity: 4,
        description: "Provides five hexes of telekinesis on objects weighing up to thrice the wearer's Verve in pounds for one Mana per Pulse."
    },
    "ring_of_reach_vi": {
        name: "Ring of Reach VI",
        type: "worn_enchantments",
        itemSlot: "Ring",
        cost: 6000,
        rarity: 4,
        description: "Provides six hexes of telekinesis on objects weighing up to thrice the wearer's Verve in pounds for one Mana per Pulse."
    },
    "helm_of_intuition": {
        name: "Helm of Intuition",
        type: "worn_enchantments",
        itemSlot: "Helmet",
        cost: 4000,
        rarity: 3,
        description: "Grants Advantage on Empathy and Discern Lie Checks for one Mana per Check."
    },
    "deathward_amulet_vitality": {
        name: "Deathward Amulet [Vitality]",
        type: "worn_enchantments",
        itemSlot: "Amulet",
        cost: 5000,
        rarity: 4,
        description: "Houses an enchanted Manastone containing 12 stored Mana. Upon suffering damage that would have killed the wearer, it stabilizes them and heals 12 Vitality. The wearer must then roll a Hap Save (TN 2); on a failure, the amulet explodes."
    },
    "deathward_amulet_mana": {
        name: "Deathward Amulet [Mana]",
        type: "worn_enchantments",
        itemSlot: "Amulet",
        cost: 5000,
        rarity: 4,
        description: "Houses an enchanted Manastone containing 12 stored Mana. Upon suffering damage or mana depletion that would have killed the wearer, it stabilizes them and restores 12 Mana. The wearer must then roll a Hap Save (TN 2); on a failure, the amulet explodes."
    },
    "girdle_of_fortitude": {
        name: "Girdle of Fortitude",
        type: "worn_enchantments",
        itemSlot: "Girdle",
        cost: 4000,
        rarity: 3,
        description: "When struck, the wearer can expend six Mana to change one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> before damage is calculated."
    },
    "purse_of_liquification": {
        name: "Purse of Liquification",
        type: "wondrous_gear",
        itemSlot: "Purse",
        cost: 5000,
        rarity: 3,
        description: "When coins, gems, and other small trinkets of value are deposited, they are transported to the associated bank which will liquify the assets, crediting your account with the proceeds."
    },
    "purse_of_need": {
        name: "Purse of Need",
        type: "wondrous_gear",
        itemSlot: "Purse",
        cost: 6000,
        rarity: 4,
        description: "Once per day, when reached into, the purse provides an item it perceives the wearer needs. The wearer cannot influence this choice, and the purse will not function again until the provided item is used."
    },
    "pendant_of_opalescent_immunity": {
        name: "Pendant of Opalescent Immunity",
        type: "worn_enchantments",
        itemSlot: "Amulet",
        cost: 8000,
        rarity: 4,
        description: "When commanded, this pendant will absorb all damage of a particular kind for six Mana per Pulse. When commanded a second time, the pendant will release the attack in whichever direction the bearer aims it."
    },

    // ── Adventuring Gear ─────────────────────────────────────────────────────────────
// --- Light & Fire ---
    "torch": {
        name: "Torch",
        type: "adventuring_gear",
        itemSlot: "Light",
        cost: 1,
        description: "Provides light out to eight Hexes in all directions for up to ¼ Phase."
    },
    "lantern_hooded": {
        name: "Hooded Lantern",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 18,
        description: "Provides an adjustable amount of light up to 12 Hexes out in all directions."
    },
    "lantern_bullseye": {
        name: "Bullseye Lantern",
        type: "adventuring_gear",
        itemSlot: "Light",
        cost: 24,
        description: "Provides a beam of light 20 Hexes long in a single direction."
    },
    "lamp_oil": {
        name: "Lamp Oil (Flask)",
        type: "adventuring_gear",
        itemSlot: "Consumable",
        cost: 3,
        description: "Enough lantern fuel for three Phases of continuous use."
    },
    "tinderbox": {
        name: "Tinderbox",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 6,
        description: "A waterproof box containing a pyroignitor and fair supply of tinder, which can be replinished by a TN 2 Survival Check."
    },
    "candles_bundle": {
        name: "Candles (Bundle of 6)",
        type: "adventuring_gear",
        itemSlot: "Light",
        cost: 2,
        description: "Six tallow candles that illuminate three Hexes in all directions and burn for one Phase of continuous use each."
    },

    // --- Climbing & Delving ---
    "rope_hemp": {
        name: "Hemp Rope",
        type: "adventuring_gear",
        itemSlot: "Rope",
        cost: 6,
        description: "24 Hexes of rope. The price and length can be adjusting proportionally down to two Hexes (one fathom) for a Half-Laria."
    },
    "rope_silk": {
        name: "Silk Rope (50 ft.)",
        type: "adventuring_gear",
        itemSlot: "Rope",
        cost: 36,
        description: "24 Hexes of silken rope. The price and length can be adjusting proportionally down to two Hexes (one fathom) for £3."
    },
    "grappling_hook": {
        name: "Grappling Hook",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 12,
        description: "A three pronged hook designed to facilitate climbing. When thrown blindly, a Hap save is required to see if it catches."
    },
    "pitons_set": {
        name: "Iron Pitons & Hammer",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 12,
        description: "Prevents catastrophic falls when climbing."
    },
    "crowbar": {
        name: "Crowbar",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 12,
        description: "Allows leverage based sunder attacks. Situationally precludes Disadvantage or provides Advantage."
    },
    "ten_foot_pole": {
        name: "10-Foot Pole",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 2,
        description: ""
    },
    "block_and_tackle": {
        name: "Block and Tackle",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 24,
        description: ""
    },
    "shovel": {
        name: "Folding Spade",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 12,
        description: ""
    },

    // --- Tactical, Traps & Security ---
    "caltrops": {
        name: "Caltrops (Bag)",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 12,
        description: ""
    },
    "ball_bearings": {
        name: "Ball Bearings (Bag)",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 12,
        description: ""
    },
    "chalk_sticks": {
        name: "Chalk (Bundle)",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 1,
        description: ""
    },
    "flour_pouch": {
        name: "Pouch of Flour",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 2,
        description: ""
    },
    "steel_mirror": {
        name: "Small Steel Mirror",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 18,
        description: ""
    },
    "manacles": {
        name: "Iron Manacles",
        type: "adventuring_gear",
        itemSlot: "Restraint",
        cost: 24,
        description: ""
    },
    "padlock": {
        name: "Padlock & Key",
        type: "adventuring_gear",
        itemSlot: "Lock",
        cost: 18,
        description: ""
    },
    "signal_whistle": {
        name: "Signal Whistle",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 6,
        description: ""
    },
    "twine_and_bell": {
        name: "Tripwire & Brass Bell",
        type: "adventuring_gear",
        itemSlot: "Trap",
        cost: 12,
        description: ""
    },

    // --- Camping, Rations & Survival ---
    "rations_travel": {
        name: "Travel Rations (1 Day)",
        type: "adventuring_gear",
        itemSlot: "Consumable",
        cost: 3,
        description: ""
    },
    "waterskin": {
        name: "Waterskin",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 3,
        description: ""
    },
    "bedroll": {
        name: "Bedroll & Wool Blanket",
        type: "adventuring_gear",
        itemSlot: "Camping",
        cost: 12,
        description: ""
    },
    "tent_two_person": {
        name: "Canvas Tent",
        type: "adventuring_gear",
        itemSlot: "Camping",
        cost: 36,
        description: ""
    },
    "mess_kit": {
        name: "Mess Kit",
        type: "adventuring_gear",
        itemSlot: "Camping",
        cost: 6,
        description: ""
    },
    "whetstone": {
        name: "Whetstone",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 2,
        description: ""
    },
    "fishing_tackle": {
        name: "Fishing Tackle",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 6,
        description: ""
    },
    "healers_kit": {
        name: "Healer's Kit",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 36,
        description: ""
    },

    // --- Containers & Carry Gear ---
    "backpack": {
        name: "Canvas Backpack",
        type: "adventuring_gear",
        itemSlot: "Back",
        cost: 12,
        description: ""
    },
    "belt_accoutrement": {
        name: "Belt Accoutrement",
        type: "adventuring_gear",
        itemSlot: "waist",
        cost: 6,
        description: "Adds one belt slot."
    },
    "burlap_sacks": {
        name: "Burlap Sacks (Pair)",
        type: "adventuring_gear",
        itemSlot: "Container",
        cost: 2,
        description: ""
    },
    "map_case": {
        name: "Leather Map Case",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 12,
        description: ""
    },
    "ironbound_chest": {
        name: "Ironbound Chest",
        type: "adventuring_gear",
        itemSlot: "Container",
        cost: 72,
        description: ""
    },

    // --- Observation, Writing & Specialist Kits ---
    "spyglass": {
        name: "Brass Spyglass",
        type: "adventuring_gear",
        itemSlot: "Optic",
        cost: 240,
        description: ""
    },
    "compass": {
        name: "Magnetic Compass",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 72,
        description: ""
    },
    "magnifying_glass": {
        name: "Magnifying Glass",
        type: "adventuring_gear",
        itemSlot: "Optic",
        cost: 72,
        description: ""
    },
    "writing_kit": {
        name: "Scribe's Kit",
        type: "adventuring_gear",
        itemSlot: "Writing",
        cost: 18,
        description: ""
    },
    "thieves_tools": {
        name: "Lockpicks & Thieves' Tools",
        type: "adventuring_gear",
        itemSlot: "Belt",
        cost: 72,
        description: ""
    },
    "disguise_kit": {
        name: "Disguise Kit",
        type: "adventuring_gear",
        itemSlot: "Kit",
        cost: 72,
        description: ""
    },
    "sewing_kit": {
        name: "Traveler's Sewing Kit",
        type: "adventuring_gear",
        itemSlot: "Tool",
        cost: 6,
        description: ""
    },

    // --- Clothing & Climate Gear ---
    "heavy_cloak": {
        name: "Waxed Travel Cloak",
        type: "adventuring_gear",
        itemSlot: "Back",
        cost: 18,
        description: ""
    },
    "cold_weather_gear": {
        name: "Cold-Weather Furs",
        type: "adventuring_gear",
        itemSlot: "Torso",
        cost: 36,
        description: ""
    },
    "desert_garb": {
        name: "Desert Wraps & Goggles",
        type: "adventuring_gear",
        itemSlot: "Face",
        cost: 24,
        description: ""
    },

    // ── PETS ─────────────────────────────────────────────────────────────
    "canary": {
        name: "Canary",
        type: "pet",
        cost: 1,
        description: "Canaries can detect deadly underground gases by dying."
    },
    "dog_guard": {
        name: "Dog, Guard",
        type: "pet",
        cost: 12,
        description: "Trained to keep watch and bark ferociously. Cannot serve as mount or war beast."
    },
    "dog_hunting": {
        name: "Dog, Hunting",
        type: "pet",
        cost: 60,
        description: "Trained to track and retrieve game. Cannot serve as mount or war beast."
    },
    "eagle": {
        name: "Eagle",
        type: "pet",
        cost: 300,
        description: "Trained to hunt prey up to the size of a fox. Can make spot Checks up to three miles out."
    },
    "falcon": {
        name: "Falcon",
        type: "pet",
        cost: 300,
        description: "Trained to hunt prey up to the size of a dove. Can make spot Checks up to one mile high."
    },
    "hawk": {
        name: "Hawk",
        type: "pet",
        cost: 180,
        description: "Trained to hunt in dense forests. Can make spot Checks up to one mile out."
    },
    "monkey": {
        name: "Monkey",
        type: "pet",
        cost: 300,
        description: "Highly intelligent pet that can be trained to complete complex tasks."
    },
    "pigeon": {
        name: "Pigeon",
        type: "pet",
        cost: 1,
        description: "Used to carry messages back to their loft. Generally, this is one-way communication."
    },
    "snake": {
        name: "Snake",
        type: "pet",
        cost: 180,
        description: "Cannot be trained, but venomous snakes are highly useful for covert assassinations."
    },

    // ── SLAVES ───────────────────────────────────────────────────────────
    "slave_untrained": {
        name: "Slave, Untrained",
        type: "slave",
        cost: 21000,
        description: "An untrained slave is a Rank I character with heavily reduced Skill Points."
    },
    "slave_skilled": {
        name: "Slave, Skilled",
        type: "slave",
        cost: "60000 / Rank",
        description: "A skilled slave is a Rank I–VI character."
    },

    // ── VEHICLES ─────────────────────────────────────────────────────────
    "cart": {
        name: "Cart",
        type: "vehicle",
        terrain: "Packed",
        speed: "36 miles/day",
        fare: "£6/Mile",
        cost: 1200,
        description: "A four-wheeled vehicle designed for one to two dray beasts with a cargo space of 2x4x11 feet."
    },
    "coach": {
        name: "Coach",
        type: "vehicle",
        terrain: "Packed",
        speed: "72 miles/day",
        fare: "£6/Mile",
        cost: 2000,
        description: "A four-wheeled vehicle designed for one to two dray beasts with a covered cab for up to four persons."
    },
    "sledge": {
        name: "Sledge",
        type: "vehicle",
        terrain: "Loose",
        speed: "72 miles/day",
        fare: "£6/Mile",
        cost: 1200,
        description: "Designed for 1-2 dray beasts or dogs for traveling across snow or sand. Holds 1 driver and 2x4x6 cargo space."
    },
    "wagon": {
        name: "Wagon",
        type: "vehicle",
        terrain: "Packed",
        speed: "72 miles/day",
        fare: "£6/Mile",
        cost: 2000,
        description: "A covered cart designed for 2-4 dray beasts with a cargo space of 4x6x11 feet and room for a driver."
    },
    "barge": {
        name: "Barge",
        type: "vehicle",
        terrain: "River",
        speed: "108 miles/day",
        fare: "£36/day",
        cost: 10000,
        description: "A flat, pole-operated river vehicle intended for both cargo and passengers."
    },
    "boat_fishing": {
        name: "Boat, Fishing",
        type: "vehicle",
        terrain: "River; Sea",
        speed: "36 miles/day",
        fare: "£36/day",
        cost: 1200,
        description: "A fishing boat large enough for four persons."
    },
    "ship": {
        name: "Ship",
        type: "vehicle",
        terrain: "Sea",
        speed: "108 miles/day",
        fare: "£300",
        cost: 30000,
        description: "A large boat meant for carrying cargo and passengers."
    }
};

// Helper to automatically pull lore text from compendiumRegistry
function getCompendiumLore(creatureName) {
    const registry = window.compendiumRegistry || (typeof compendiumRegistry !== "undefined" ? compendiumRegistry : {});
    for (const list of Object.values(registry)) {
        if (Array.isArray(list)) {
            const match = list.find(c => c.name.toLowerCase() === creatureName.toLowerCase());
            if (match && match.description) return match.description;
        }
    }
    return "A formidable beast of the Crystal Sphere.";
}

// ── DYNAMIC MOUNT REGISTRY ──────────────────────────────────────────
const compendiumMountConfigs = {
    // Tier 1: Livestock & Basic Travel (£50 – £600)
    "Sheep": { cost: 50 },
    "Dog": { cost: 150 },
    "Keck": { cost: 300 },
    "Pony": { cost: 350 },
    "Boar": { cost: 400 },
    "Hyena": { cost: 450 },
    "Wolf": { cost: 500 },
    "Horse": { cost: 600 },
    "Camel": { cost: 600 },
    
    // Tier 2: Heavy Working & Apex Predators (£1,000 – £5,000)
    "Urox": { cost: 1000 },
    "Goat, War": { cost: 1200 },
    "Lion, Mountain": { cost: 1400 },
    "Crocodile": { cost: 1500 },
    "Jaguar": { cost: 1800 },
    "Snow Leopard": { cost: 2000 },
    "Lion": { cost: 2200 },
    "Keck [Terror Bird]": { cost: 2500 },
    "Hyena, Six-paw": { cost: 2500 },
    "Wolf, Frost": { cost: 2800 },
    "Bear": { cost: 3000 },
    "Tiger": { cost: 3200 },
    "Hellhound": { cost: 3500 },
    "Spider, Giant": { cost: 4000 },
    "Tarantula, Giant": { cost: 4500 },
    "Lion, Fire": { cost: 5000 },
    "Granas": { cost: 5000 },
    "Badgerknight": { cost: 5500 },
    
    // Tier 3: Exotic Heavy Hitters & Flight (£6,000 – £20,000)
    "Hawk, Giant": { cost: 6000 },
    "Shadowcat": { cost: 6000 },
    "Raven, Giant": { cost: 7000 },
    "Eagle, Giant": { cost: 8000 },
    "Quadricorn": { cost: 8000 },
    "Urox [Juggernaut]": {cost: 8000 }, 
    "Gryphon": { cost: 12000 },
    "Manticore": { cost: 14000 },
    "Pegasus": { cost: 15000 },
    "Wyvern": { cost: 16000 },
    
    // Tier 4: Draconic Siege Assets (£35,000 – £50,000)
    "Drake, Black": { cost: 35000 },
    "Drake, Blue": { cost: 35000 },
    "Drake, Green": { cost: 35000 },
    "Drake, Yellow": { cost: 35000 },
    "Drake, Red": { cost: 40000 },
    "Drake, White": { cost: 40000 },
    
    // Tier 5: Absolute Apex Titans (£60,000 – £85,000)
    "Wyrm, Cloud-": { cost: 65000 },
    "Unicorn": { cost: 70000 },
    "Wyrm, Glow-": { cost: 70000 },
    "Wyrm [Sarpa]": { cost: 72000 },
    "Wyrm, Fire-": { cost: 80000 },
    "Wyrm, Frost-": { cost: 80000 },
    "Roc": { cost: 85000 }
};

// Automatically populate itemRegistry with dynamic compendium references
Object.entries(compendiumMountConfigs).forEach(([name, cfg]) => {
    const safeKey = "beast_" + name.toLowerCase().replace(/[^a-z0-9]/g, "_");
    itemRegistry[safeKey] = {
        name: name,
        type: "beast",
        cost: cfg.cost,
        get description() {
            return getCompendiumLore(name);
        }
    };
});

    const specialQualitiesRegistry = {
        "heavy": { name: "Heavy", description: "Requires a certain amount of Strength to be used/worn without disadvantage.", allowedTags: [] },
        "heavy_1": { name: "Heavy I", description: "Requires at least Strength 1 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_2": { name: "Heavy II", description: "Requires at least Strength 2 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_3": { name: "Heavy III", description: "Requires at least Strength 3 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_4": { name: "Heavy IV", description: "Requires at least Strength 4 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_5": { name: "Heavy V", description: "Requires at least Strength 5 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_6": { name: "Heavy VI", description: "Requires at least Strength 6 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_7": { name: "Heavy VII", description: "Requires at least Strength 7 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_8": { name: "Heavy VIII", description: "Requires at least Strength 8 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_9": { name: "Heavy IX", description: "Requires at least Strength 9 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_10": { name: "Heavy X", description: "Requires at least Strength 10 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_11": { name: "Heavy XI", description: "Requires at least Strength 11 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "heavy_12": { name: "Heavy XII", description: "Requires at least Strength 12 to be used/worn without disadvantage.", allowedTags: ["any"] },
        "cavalry_blade": {name: "Cavalry Blade", description: "When used from beastback in a charge, add +1cc.", allowedTags: ["weapon"] },
        "flexible": { name: "Flexible", description: "This armor inflicts no penalty to Balance, Climb, or Jump Checks.", allowedTags: ["armor"] },
        "fitted": { name: "Fitted", description: "This suit can only be worn by the combatant for whom it was designed without inflicting disadvantage to all combat and Athleticism Checks.", allowedTags: ["armor"] },
        "piercing": { name: "Piercing", description: "When used in a grapple or against a foe who is not actively avoiding the strike, two <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> may be spent to deny the defender his Bonus.", allowedTags: ["weapon"] },
        "recumbent_shot": { name: "Recumbent Shot", description: "This weapon can be used either prone or supine without disadvantage.", allowedTags: ["weapon"] },
        "resilient": { name: "Resilient", description: "Whenever rolling Hap to determine whether the item is damaged, reroll blanks once.", allowedTags: ["any"] },
        "shield_hook": { name: "Shield Hook", description: "Attacks ignore the opponents shield.", allowedTags: ["weapon"] },
        "sweep": { name: "Sweep", description: "Provides a +2d bonus to Trip attempts when the weapon is wielded with both hands.", allowedTags: ["weapon"] },
        "unwieldy": { name: "Unwieldy", description: "This item cannot be used from beastback without disadvantage, unless it can be wielded half-pike.", allowedTags: ["weapon", "shield"] },
        "wrap_strike": { name: "Wrap Strike", description: "Attacks ignore the opponents shield and cannot be parried.", allowedTags: ["weapon"] },
        "brittle": { name: "Brittle", description: "Upon any attack that hits but deals no damage, pass a TN 1 Hap Save or the item breaks.", allowedTags: ["any"] },
        "resistance": { name: "Resistance", description: "The wearer suffers only ½ damage from a particular damage type.", allowedTags: [] },
        "slash_resistance": { name: "Slash Resistance", description: "The wearer suffers only ½ damage from slashing.", allowedTags: ["armor", "shield"] },
        "thrust_resistance": { name: "Thrust Resistance", description: "The wearer suffers only ½ damage from thrusting.", allowedTags: ["armor", "shield"] },
        "bash_resistance": { name: "Bash Resistance", description: "The wearer suffers only ½ damage from bashing.", allowedTags: ["armor", "shield"] },
        "crush_resistance": { name: "Crush Resistance", description: "The wearer suffers only ½ damage from crushing.", allowedTags: ["armor", "shield"] },
        "fire_resistance": { name: "Fire Resistance", description: "The wearer suffers only ½ damage from fire.", allowedTags: ["armor", "shield"] },
        "frost_resistance": { name: "Frost Resistance", description: "The wearer suffers only ½ damage from frost.", allowedTags: ["armor", "shield"] },
        "lightning_resistance": { name: "Lightning Resistance", description: "The wearer suffers only ½ damage from lightning.", allowedTags: ["armor", "shield"] },
        "thunder_resistance": { name: "Thunder Resistance", description: "The wearer suffers only ½ damage from thunder.", allowedTags: ["armor", "shield"] },
        "light_resistance": { name: "Light Resistance", description: "The wearer suffers only ½ damage from light.", allowedTags: ["armor", "shield"] },
        "battle_magic_resistance": { name: "Battle Magic Resistance", description: "The wearer suffers only ½ damage from Battle Magic.", allowedTags: ["armor", "shield"] },
        "arcane_force_resistance": { name: "Arcane Force Resistance", description: "The wearer suffers only ½ damage from Arcane Force.", allowedTags: ["armor", "shield"] },
        "magic_resistance": { name: "Magic Resistance", description: "The wearer suffers only ½ damage from magic.", allowedTags: ["armor", "shield"] },
        "immunity": { name: "Immunity", description: "The wearer suffers no damage from a particular damage type.", allowedTags: [] },
        "slash_immunity": { name: "Slash Immunity", description: "The wearer is immune to slashing damage.", allowedTags: ["armor", "shield"] },
        "thrust_immunity": { name: "Thrust Immunity", description: "The wearer is immune to thrusting damage.", allowedTags: ["armor", "shield"] },
        "bash_immunity": { name: "Bash Immunity", description: "The wearer is immune to bashing damage.", allowedTags: ["armor", "shield"] },
        "crush_immunity": { name: "Crush Immunity", description: "The wearer is immune to crushing damage.", allowedTags: ["armor", "shield"] },
        "fire_immunity": { name: "Fire Immunity", description: "The wearer is immune to fire damage.", allowedTags: ["armor", "shield"] },
        "frost_immunity": { name: "Frost Immunity", description: "The wearer is immune to frost damage.", allowedTags: ["armor", "shield"] },
        "lightning_immunity": { name: "Lightning Immunity", description: "The wearer is immune to lightning damage.", allowedTags: ["armor", "shield"] },
        "thunder_immunity": { name: "Thunder Immunity", description: "The wearer is immune to thunder damage.", allowedTags: ["armor", "shield"] },
        "light_immunity": { name: "Light Immunity", description: "The wearer is immune to light damage.", allowedTags: ["armor", "shield"] },
        "battle_magic_immunity": { name: "Battle Magic Immunity", description: "The wearer is immune to Battle Magic spells.", allowedTags: ["armor", "shield"] },
        "arcane_force_immunity": { name: "Arcane Force Immunity", description: "The wearer is immune to Arcane Force.", allowedTags: ["armor", "shield"] },
        "magic_immunity": { name: "Magic Immunity", description: "The wearer is immune to magic.", allowedTags: ["armor", "shield"] },
        "inflamable": { name: "Inflamable", description: "After suffering critical Fire damage, pass a TN 1 Hap Save or the item takes damage.", allowedTags: ["armor", "shield"] },
        "vulnerability": { name: "Resistance", description: "The wearer suffers double damage from a particular damage type.", allowedTags: [] },
        "lightning_vulnerability": { name: "Lightning Vulnerability", description: "The wearer suffers double damage from Lightning attacks.", allowedTags: ["armor", "shield"] },
        "slash_aversion": { name: "Slash Aversion", description: "DR cannot be applied to mitigate Slash damage.", allowedTags: ["armor"] },
        "thrust_aversion": { name: "Thrust Aversion", description: "DR cannot be applied to mitigate Thrust damage.", allowedTags: ["armor"] },
        "bash_aversion": { name: "Bash Aversion", description: "DR cannot be applied to mitigate Bash damage.", allowedTags: ["armor"] },
        "crush_aversion": { name: "Crush Aversion", description: "DR cannot be applied to mitigate Crush damage.", allowedTags: ["armor"] },
        "fire_aversion": { name: "Fire Aversion", description: "DR cannot be applied to mitigate Fire damage.", allowedTags: ["armor"] },
        "frost_aversion": { name: "Frost Aversion", description: "DR cannot be applied to mitigate Frost damage.", allowedTags: ["armor"] },
        "holy_aversion": { name: "Holy Aversion", description: "DR cannot be applied to mitigate Holy damage.", allowedTags: ["armor"] },
        "lightning_aversion": { name: "Lightning Aversion", description: "DR cannot be applied to mitigate Lightning damage.", allowedTags: ["armor"] },
        "silve_aversion": { name: "Silver Aversion", description: "DR cannot be applied to mitigate Silver or Argent-Steel damage.", allowedTags: ["armor"] },
        "mythral_aversion": { name: "Mythral Aversion", description: "DR cannot be applied to mitigate Mythral damage.", allowedTags: ["armor"] },
        "cold_iron_aversion": { name: "Cold-Iron Aversion", description: "DR cannot be applied to mitigate Cold Iron damage.", allowedTags: ["armor"] },
        "orichalcum_aversion": { name: "Orichalcum Aversion", description: "DR cannot be applied to mitigate Orichalcum damage.", allowedTags: ["armor"] },
        "stars_glass_aversion": { name: "Star-Glass Aversion", description: "DR cannot be applied to mitigate Star-Glass damage.", allowedTags: ["armor"] },
        "obsidian_aversion": { name: "Obsidian Aversion", description: "DR cannot be applied to mitigate Obsidian damage.", allowedTags: ["armor"] },
        "ironwood_aversion": { name: "Ironwood Aversion", description: "DR cannot be applied to mitigate Ironwood damage.", allowedTags: ["armor"] },
        "electrum_aversion": { name: "Electrum Aversion", description: "DR cannot be applied to mitigate Electrum damage.", allowedTags: ["armor"] },
        "thunder_aversion": { name: "Thunder Aversion", description: "DR cannot be applied to mitigate Thunder damage.", allowedTags: ["armor"] },
        "light_aversion": { name: "Light Aversion", description: "DR cannot be applied to mitigate Light damage.", allowedTags: ["armor"] },
        "battle_magic_aversion": { name: "Battle Magic Aversion", description: "DR cannot be applied to mitigate Battle Magic damage.", allowedTags: ["armor"] },
        "arcane_force_aversion": { name: "Arcane Force Aversion", description: "DR cannot be applied to mitigate Arcane Force damage.", allowedTags: ["armor"] },
        "magic_aversion": { name: "Magic Aversion", description: "DR cannot be applied to mitigate Magic damage.", allowedTags: ["armor"] }
    };

const makerRegistry = {
    "darkfolk": {
        name: "Darkfolk",
        rarity: 3,
        costMultiplier: 2,
        allowedTags: ["weapon", "armor", "shield"],
        bonus: "+1cc; +2 heavy",
        description: "The craft of the Darkfolk is as indomitable as the Oldra themselves. Their weapons seek flesh, their armor stays the brutalist of blows, and their shields are nearly as cruel as they are protective."
    },
    "dwarven": {
        name: "Dwarven",
        rarity: 3,
        costMultiplier: 2,
        allowedTags: ["brutal", "crossbow", "fitted", "shield"],
        bonus: "+2 Brutal, +1 Crossbows;+3 Fitted Suits;+1 Shield Bash;+1 heavy",
        description: "Dwarvencraft is unparalleled, their smiths controlling some of the most arcane secrets of engineering and metallurgy."
    },
    "elven": {
        name: "Elven",
        rarity: 3,
        costMultiplier: 2,
        allowedTags: ["shrewd", "arc_bow", "armor", "shield"],
        bonus: "+1d Shrewd;+2d Arc-bows;+1 DR; +1d Avoidance; -1 Heavy",
        description: "Elvencraft is of a delicate and magical nature: chain shirts as light as silk, bows that seem to aim themselves, and blades that feel more like an extension of one’s arm."
    },
    "euskal": {
        name: "Euskalan",
        rarity: 3,
        costMultiplier: 1.5,
        allowedTags: ["armor"],
        bonus: "Cold Resistance, +1 heavy",
        description: "Built solely to defy the elements, Euskal armor is heavily insulated, shutting out the deadly bite of frost."
    },
    "fey": {
        name: "Fey",
        rarity: 4,
        costMultiplier: 3,
        allowedTags: ["cloth_armor", "clothing"],
        bonus: "Advantage on Hide Checks in nature",
        description: "It is said that the Fey are only visible when they wish to be seen. When clad in Fey garments, even non-fey seem to inherit this trait."
    },
    "goblin": {
        name: "Goblin",
        rarity: 3,
        costMultiplier: 0.5,
        allowedTags: ["weapon", "handgonne", "armor", "shield"],
        bonus: "Grievous; Virtueless",
        description: "Goblin weapons inflict grievous wounds, but something in their fabric prevents them from bearing virtues."
    },
    "jann": {
        name: "Jannic",
        rarity: 4,
        costMultiplier: 6,
        allowedTags: ["shrewd", "metal_armor"],
        bonus: "+1cc Shrewd; Fire Resistance",
        description: "Infused with Ramil, the blades of the Jann are particularly deadly while their suits reduce the efficacy of flame."
    },
    "minotaur": {
        name: "Minotauran",
        rarity: 3,
        costMultiplier: 8,
        allowedTags: ["weapon_2h"],
        bonus: "+3 Two-handed Melee; +3 heavy",
        description: "Minotaurin craft is a display of heavy, unbridled power and immense wealth. As a show of their opulence, their massive weapons are heavily encrusted with the gold and gems of Mortis Insula, striking with a crushing force that few can withstand."
    },
"orcish": {
        name: "Orcish",
        rarity: 2,
        costMultiplier: 2,
        allowedTags: ["weapon_2h"],
        bonus: "+1 Two-handed Melee; +2 heavy",
        description: "Orcish weapons are of a crude, yet devastatingly effective craft: massive slabs of iron built to crush as much as cleave, and rough-hewn hilts made to withstand brute force. They disdain all fine balance and elegance, relying instead on the immense strength of their wielders to deliver heavy, two-handed trauma."
    },
"sylvan": {
        name: "Sylvan",
        rarity: 3,
        costMultiplier: 2,
        allowedTags: ["arc_bow", "arrow"],
        bonus: "+1d arc-bows; +3 arrow",
        description: "Sylvan craft is a delicate art of the deep, old-growth forests: supple arc-bows that draw with silent grace, and razor-sharp arrows fletched with whisper-quiet feathers. Their woodwork is light, perfectly balanced, and built to strike from the shadows before the quarry ever senses danger."
    }
};

const materialRegistry = {
    "flint": {
        name: "Flint",
        rarity: 0,
        costMultiplier: 0.25,
        allowedTags: ["small_blade", "arrow", "bolt", "long_dart"],
        bonus: "-1cc",
        specialQualities: ["brittle"],
        description: "A sharp but brittle stone used by primitive peoples."
    },
    "steel": {
        name: "Steel",
        rarity: 1,
        costMultiplier: 2,
        allowedTags: ["metal_armor", "metal_shield", "metal_weapon", "ammunition"],
        bonus: "+1; +2d Avoidance; -1 Heaviness",
        description: "An unnatural metal forged via arcane secrets closely guarded by the Guild of Imperial Blacksmiths."
    },
    "obsidian": {
        name: "Obsidian",
        rarity: 1,
        costMultiplier: 0.5,
        allowedTags: ["small_blade", "arrow", "bolt", "long_dart"],
        bonus: "+1cc",
        specialQualities: ["brittle"],
        description: "A deadly, black volcanic glass used by primitive peoples."
    },
    "argent_steel": {
        name: "Argent-Steel",
        rarity: 3,
        costMultiplier: 4,
        allowedTags: ["metal_weapon", "ammunition"],
        bonus: "+1; +2d Avoidance; Deadly to lycanthropes and the undead.",
        description: "Steel blades with patterned layers of bright silver folded into them, Argent-Steel weapons are often carried by priests, paladins, and guild captains to stave off the unnatural."
    },
    "cold_iron": {
        name: "Cold-Iron",
        rarity: 3,
        costMultiplier: 4,
        allowedTags: ["metal_weapon", "ammunition"],
        bonus: "Deadly to fey, pneumons, elementals, and djinn.",
        description: "Crafted by the brute strength of the ancient Oldra, Cold-Iron weapons retain their connection to nature, ironically spelling tragedy for creatures similarly attuned."
    },
    "electrum_plating": {
        name: "Electrum Plating",
        rarity: 2,
        costMultiplier: 3,
        allowedTags: ["metal_armor", "metal_shield", "jewelry"],
        bonus: "+2 to all Saves against magic.",
        description: "A brilliant, pale-gold coating that disrupts the flow of magic."
    },
    "mythral": {
        name: "Mythral",
        rarity: 4,
        costMultiplier: 10,
        allowedTags: ["metal_armor", "metal_shield", "metal_weapon", "ammunition"],
        bonus: "+4;  +4d Avoidance; You can change all Blank results to <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>; -2 Heaviness",
        description: "An untarnishing and rare, silvery metal mined deep within the Crystal Sphere. Although nearly all of the Mythral in circulation has been wrought by the Dwarven smiths, it is most associated with Elves due to their great love of it."
    },
    "orichalcum": {
        name: "Orichalcum",
        rarity: 5,
        costMultiplier: 18,
        allowedTags: ["metal_armor", "metal_shield", "metal_weapon", "ammunition"],
        bonus: "+6; +1d Avoidance; +2 heaviness",
        description: "A legendary, dense metal with a copper-like hue, Orichalcum provides unparalleled protection and force for those strong enough to wear or wield it."
    },
    "adamantine": {
        name: "Adamantine",
        rarity: 5,
        costMultiplier: 11,
        allowedTags: ["metal_armor", "metal_shield", "metal_weapon"],
        bonus: "+3; +1d Avoidance; increases Crit Multiplier by one on critical success; +1 heaviness",
        description: "A rare white metal of unknown origin. Nowhere in the Crystal Sphere has Adamantine been found in situ, but rather existing Adamantine artifacts must be reforged in order to create something new."
    },
    "star_glass": {
        name: "Star-Glass",
        rarity: 6,
        costMultiplier: 25,
        allowedTags: ["metal_armor", "metal_shield", "metal_weapon"],
        bonus: "+2; +3d Avoidance; Grants Battle Magic, Innate Sorcery, and Arcane Force resistance (immunity for armor and shield); Weapons ignore Abjuration",
        description: "Thought originally to be of the sphere itself, the translucent shards of various colored Star-Glass that can be found throughout the Crystal Sphere are now understood to be drops of divine blood from an ancient celestial battle."
    },
    "drake_hide": {
        name: "Drakehide",
        rarity: 3,
        costMultiplier: 4,
        allowedTags: ["hide_armor", "hide_shield", "hide_weapon"],
        bonus: "+2; Apposite elemental resistance; +3 bonus on apposite elemental attacks",
        description: "Grants resistance to elemental attacks matching the dragon's breath weapon and adds +3 bonus when used to inflict such attacks."
    },
    "drake_bone": {
        name: "Drakebone",
        rarity: 3,
        costMultiplier: 6,
        allowedTags: ["metal_shield", "wood_shield", "metal_weapon", "wood_weapon", "ammo"],
        bonus: "+2; +3d Avoidance; Apposite elemental resistance; +3 bonus on apposite elemental attacks; -2 Heavy",
        description: "Drakebone armor grants immunity to elemental attacks matching the drake's breath weapon and drakebone weaponry adds +3 when used to inflict such attacks (not calculated)."
    },
    "wyrm_scale": {
        name: "Wyrmscale",
        rarity: 4,
        costMultiplier: 8,
        allowedTags: ["hide_armor", "hide_shield"],
        bonus: "+3; +3d Avoidance",
        description: "Deadly sharp and harder than steel, wyrm scales are a highly coverted material."
    },
    "dragon_hide": {
        name: "Dragonhide",
        rarity: 5,
        costMultiplier: 12,
        allowedTags: ["hide_armor", "hide_shield", "hide_weapon"],
        bonus: "+4; Apposite elemental immunity; +6 bonus on apposite elemental attacks",
        description: "Dragonhide accoutrements can be triple enchanted. Dragonhide armor grants immunity to elemental attacks matching the dragon's breath weapon and dragonhide weaponry adds +6 when used to inflict such attacks (not calculated)."
    },
    "dragon_bone": {
        name: "Dragonbone",
        rarity: 5,
        costMultiplier: 15,
        allowedTags: ["metal_armor", "wood_armor", "metal_shield", "wood_shield", "metal_weapon", "wood_weapon", "shrewd", "ammunition"],
        bonus: "+4; +4d Avoidance; Apposite elemental immunity; Allows triple enchanting; -1 Heavy",
        description: "Dragonbone accoutrements can be triple enchanted. Dragonbone armor grants immunity to elemental attacks matching the dragon's breath weapon and dragonbone weaponry adds +6 when used to inflict such attacks (not calculated)."
    },
    "ironwood": {
        name: "Ironwood",
        rarity: 2,
        costMultiplier: 2,
        allowedTags: ["wood_weapon", "wood_shield", "wood_armor"],
        bonus: "+1; +1 heaviness",
        description: "PLACEHOLDER: Melee & Armor only"
    },
    "yew_wood": {
        name: "Yew",
        rarity: 2,
        costMultiplier: 3,
        allowedTags: ["arc_bow"],
        bonus: "+1d",
        description: "PLACEHOLDER: Arc-bow only"
    },
    "weftling_silk": {
        name: "Weftling Silk",
        rarity: 4,
        costMultiplier: 6,
        allowedTags: ["cloth_armor"],
        bonus: "+1; Slash & Thrust resistance",
        description: "PLACEHOLDER"
    }
};

const qualityRegistry = {
    "crude": {
        name: "Crude",
        rarity: 0,
        costMultiplier: 1/4,
        allowedTags: ["any"],
        penalty: "-2d; -24 hex Arrow Range",
        description: "Fashioned with haste or a lack of proper tools, this item is barely functional, poorly balanced, and highly unreliable."
    },
    "novice": {
        name: "Novice",
        rarity: 0,
        costMultiplier: 1/2,
        allowedTags: ["any"],
        penalty: "-1d; -6 hex Arrow Range",
        description: "The work of an untrained hand or a rushed craftsman. It serves its purpose, though its flaws are obvious to anyone with basic experience."
    },
    "apprentice": {
        name: "Apprentice",
        rarity: 1,
        costMultiplier: 1,
        allowedTags: ["any"],
        bonus: "Standard work",
        description: "Standard, reliable craftsmanship. It lacks exceptional balance or artistic flair, but it is sturdy and performs exactly as intended."
    },
    "journeyman": {
        name: "Journeyman",
        rarity: 2,
        costMultiplier: 2,
        allowedTags: ["any"],
        bonus: "+1d; +6 hex Arrow Range",
        description: "Crafted by an experienced artisan who has mastered the fundamentals. The item is well-balanced and responds cleanly to its user."
    },
    "master": {
        name: "Master",
        rarity: 3,
        costMultiplier: 4,
        allowedTags: ["any"],
        bonus: "+2d; +12 hex Arrow Range",
        description: "An exceptional piece of equipment, made by a dedicated craftsman. Its weight distribution, durability, and alignment are superb."
    },
    "grandmaster": {
        name: "Grandmaster",
        rarity: 4,
        costMultiplier: 8,
        allowedTags: ["any"],
        bonus: "+3d; +1 dice limit; +18 hex Arrow Range",
        description: "A rare masterpiece that pushes the limits of craft. It represents the pinnacle of an artisan's life work, behaving almost effortlessly in the hands of an expert."
    }
};

const enchantmentRegistry = {
    "abjure_fire": {
        name: "Abjure Fire",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 6000,
        rarity: 3,
        description: "This virtue grants the wearer resistance to fire."
    },
    "abjure_frost": {
        name: "Abjure Frost",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 6000,
        rarity: 3,
        description: "This virtue grants the wearer resistance to frost."
    },
    "abjure_light": {
        name: "Abjure Light",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 6000,
        rarity: 3,
        description: "This virtue grants the wearer resistance to light."
    },
    "abjure_lightning": {
        name: "Abjure Lightning",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 6000,
        rarity: 3,
        description: "This virtue grants the wearer resistance to lightning."
    },
    "abjure_thunder": {
        name: "Abjure Thunder",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 6000,
        rarity: 3,
        description: "This virtue grants the wearer resistance to thunder."
    },
    "aetheric_impedence": {
        name: "Aetheric Impedence",
        allowedTags: ["armor", "shield", "ring", "torso", "back"],
        cost: 18000,
        rarity: 4,
        description: "This virtue cause all spells targeting the wearer to be made at Disadvantage."
    },
    "apotropaic": {
        name: "Apotropaic",
        allowedTags: ["jewelry"],
        cost: 1000,
        rarity: 3,
        description: "Grants the wearer a <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Hap Saves and Checks against curses."
    },
    "awareness": {
        name: "Awareness",
        allowedTags: ["charm", "head", "mask"],
        cost: 1000,
        rarity: 3,
        description: "Grants +2d on Acuity based Checks and Saves."
    },
    "casting_consumable": {
        name: "Casting (consumable)",
        allowedTags: ["scroll"],
        itemType: "Scroll",
        cost: 1000,
        rarity: 3,
        description: "Allows the user to trigger a specific spell (Rank I or II) on command, destroying the scroll in the process."
    },
    "casting_chargeable": {
        name: "Casting (chargeable)",
        allowedTags: ["weapon", "ammo", "armor", "shield", "helmet", "cloak", "hands", "legs", "mask", "torso", "arms", "waist", "feet", "jewelry", "purse"],
        cost: 6000,
        rarity: 3,
        description: "Allows the user to cast a specific spell (Rank III or IV) on command, consuming six Mana from an attached Manastone."
    },
    "casting_sapping": {
        name: "Casting (sapping)",
        allowedTags: ["weapon",  "ammo", "armor", "shield", "helmet", "cloak", "hands", "legs", "mask", "torso", "arms", "waist", "feet", "jewelry", "purse"],
        cost: 6000,
        rarity: 3,
        description: "Allows the user to cast a specific spell (Rank V or VI) on command, sapping six Mana the user."
    },
    "deadly": {
        name: "Deadly",
        allowedTags: ["weapon", "ammo", "ring", "amulet", "shield"],
        cost: 18000,
        rarity: 4,
        description: "While attacking with this weapon, add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to your roll. Rings and amulets modify natural attacks only."
    },
    "defending": {
        name: "Defending",
        allowedTags: ["shield", "cloak", "torso", "arms", "helmet", "jewelry"],
        cost: 6000,
        rarity: 3,
        description: "Your dice limit is increased by one for Avoidance Checks."
    },
    "donning": {
        name: "Donning",
        allowedTags: ["armor", "helmet", "cloak", "hands", "legs", "mask", "torso", "arms", "waist", "feet", "jewelry", "purse"],
        cost: 1000,
        rarity: 3,
        description: "The enchanted armor clasps and tightens itself when commanded, making it possible to don as a word."
    },
    "flaming": {
        name: "Flaming",
        allowedTags: ["weapon", "ammo", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "The weapon bursts into flames upon striking, dealing an additional 2d fire damage. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Pain."
    },
    "fortitude": {
        name: "Fortitude",
        allowedTags: ["jewelry", "waist", "torso"],
        cost: 2000,
        rarity: 3,
        description: "Grants +2d to all Health based Saves."
    },
    "freezing": {
        name: "Freezing",
        allowedTags: ["weapon", "ammo", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "The weapon freezes the target upon striking, dealing an additional 2d frost damage. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflcit Numb."
    },
    "health": {
        name: "Health",
        allowedTags: ["jewelry", "waist", "torso"],
        cost: 2000,
        rarity: 3,
        description: "Grants +4 to Vitality and allows the wearer to reroll Blank Results once for Vitality regeneration."
    },
    "inexhaustible": {
        name: "Inexhaustible",
        allowedTags: ["arc_bow", "crossbow", "sling", "handgonne"],
        cost: 6000,
        rarity: 3,
        description: "Shoots arrows of arcane force. Draws 1 Mana per pulse drawn; adds +1 damage per Mana spent."
    },
    "intellect": {
        name: "Intellect",
        allowedTags: ["jewelry", "helmet"],
        cost: 1000,
        rarity: 3,
        description: "Grants +2d on Intellect based Checks or Saves."
    },
    "mana": {
        name: "Mana",
        allowedTags: ["jewelry", "helmet"],
        cost: 2000,
        rarity: 3,
        description: "Grants +4 to Mana and allows the wearer to reroll Blank Results once for Mana regeneration."
    },
    "painful": {
        name: "Painful",
        allowedTags: ["weapon", "ammo", "ring", "amulet", "shield"],
        cost: 4000,
        rarity: 3,
        description: "+3 Attack Bonus. Rings and amulets modify natural attacks only."
    },
    "powered_blade": {
        name: "Powered Blade",
        allowedTags: ["weapon", "arrow", "bolt", "ring", "arms", "feet"],
        cost: 18000,
        rarity: 4,
        description: "Emits a blade of cold, colored arcane force. Ignores parries and Avoidance. Deals Verve + Rank damage."
    },
    "power": {
        name: "Power",
        allowedTags: ["jewelry", "mask", "helmet"],
        cost: 18000,
        rarity: 4,
        description: "Grants +2d on non-cast Verve based Checks and Saves."
    },
    "protection": {
        name: "Protection",
        allowedTags: ["armor", "jewelry", "arms", "cloak", "torso", "waist", "legs"],
        cost: 4000,
        rarity: 3,
        description: "+3 DR."
    },
    "returning": {
        name: "Returning",
        allowedTags: ["weapon", "ammo", "armor", "shield", "helmet", "cloak", "hands", "legs", "mask", "torso", "arms", "waist", "feet", "jewelry", "purse"],
        cost: 2000,
        rarity: 3,
        description: "Enchated item telekinetically returns to you upon command from as far as six times your Verve hexes away."
    },
    "salvation": {
        name: "Salvation",
        allowedTags: ["armor", "helmet", "jewelry"],
        cost: 18000,
        rarity: 4,
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to your Avoidance Check."
    },
    "sapping": {
        name: "Sapping",
        allowedTags: ["weapon", "ammo", "shield", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "Inflicts 2d Mana damage after any attack that hits."
    },
    "shining": {
        name: "Shining",
        allowedTags: ["weapon", "ammo", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "Weapon emits burst of radiation upon striking, dealing an additional 2d light damage. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Blind."
    },
    "skill": {
        name: "Skill",
        allowedTags: ["jewelry", "gloves"],
        cost: 1000,
        rarity: 3,
        description: "Grants +2d on non-attack Dexterity based Checks or Saves."
    },
    "sounding": {
        name: "Sounding",
        allowedTags: ["weapon", "ammo", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "Weapon creates shockwave upon striking, dealing an additional 2d thunder damage. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze."
    },
    "static": {
        name: "Static",
        allowedTags: ["weapon", "ammo", "ring", "amulet"],
        cost: 2000,
        rarity: 3,
        description: "Weapon shocks target upon striking, dealing an additional 2d lightning damage. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Weakness."
    },
    "strength": {
        name: "Strength",
        allowedTags: ["jewelry", "torso", "waist", "arms"],
        cost: 1000,
        rarity: 3,
        description: "Grants +2d on non-attack Strength based Checks or Saves."
    },
    "surestrike": {
        name: "Surestrike",
        allowedTags: ["weapon", "ammo", "ring", "amulet", "shield"],
        cost: 6000,
        rarity: 3,
        description: "Your dice limit is increased by one for all attacks with this weapon."
    },
    "unbreaking": {
        name: "Unbreaking",
        allowedTags: ["weapon",  "ammo", "armor", "shield", "helmet", "cloak", "hands", "legs", "mask", "torso", "arms", "waist", "feet", "jewelry", "purse"],
        cost: 2000,
        rarity: 3,
        description: "The object must be fully disenchanted before it can be damaged."
    }
};
