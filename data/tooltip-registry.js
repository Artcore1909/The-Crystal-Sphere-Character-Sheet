const tooltipRegistry = {
  // ═══════════════════════════════════════════════════════════════════════
  // RACIAL SKILLS
  // ═══════════════════════════════════════════════════════════════════════
  "darkvision": {
    title: "Darkvision",
    description: "You can see perfectly at night and in darkness."
  },
  "starlight_vision": {
    title: "Starlight Vision",
    description: "You can see perfectly at night."
  },
  "twilight_vision": {
    title: "Twilight Vision",
    description: "You can see perfectly at dawn and dusk."
  },
  "earthray_vision": {
    title: "Earthray Vision",
    description: "You can see perfectly underground."
  },
  "enshadowed": {
    title: "Enshadowed",
    description: "You gain +1 to your Avoidance dice limit."
  },
  "fire_resistance": {
    title: "Fire Resistance",
    description: "You suffer only ½ damage from Fire damage."
  },
  "frost_resistance": {
    title: "Frost Resistance",
    description: "You suffer only ½ damage from Frost damage."
  },
  "lightning_resistance": {
    title: "Lightning Resistance",
    description: "You suffer only ½ damage from Lightning damage."
  },
  "hardy": {
    title: "Hardy",
    description: "You gain +2 to your DR."
  },
  "inexhaustible_mana": {
    title: "Inexhaustible Mana",
    description: "You are considered proficient when rolling for Mana regeneration."
  },
  "nimble_athlete": {
    title: "Nimble Athlete",
    description: "The Governing Aspect for all Athleticism Checks is changed to Dexterity, and you gain a two-hex bonus to Balance and Climb Pace."
  },
  "natural_acrobat": {
    title: "Natural Acrobat",
    description: "You gain a three-hex bonus to Balance, Climb, and Jump Pace."
  },
  "sinuous_athlete": {
    title: "Sinuous Athlete",
    description: "You gain +1d on Athleticism Checks."
  },
  "light_footed": {
    title: "Light-Footed",
    description: "You gain +1d to Hide Sneak and others suffer -1d to all Listen and Tracking Checks made against you."
  },
  "keen_vision": {
    title: "Keen Vision",
    description: "You gain +1 <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Spot and Search Checks."
  },
  "keen_sniffer": {
    title: "Keen Sniffer",
    description: "You gain +1 <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Smell and Tracking Checks."
  },
  "small": {
    title: "Small",
    description: "Your Charge Bonus while afoot is reduced to 3, and you cannot wield weapons or shields with the special quality Heavy 5 or greater."
  },
  "half_human": {
    title: "Half-Human",
    description: "You receive +1 Exp. per award."
  },
  "human_curiosity": {
    title: "Human Curiosity",
    description: "You receive +2 Exp. per award."
  },
  "half_jann": {
    title: "Half-Jann",
    description: "As a word only, you can cast one of the following: Fire Corona, Frostshield, Static Aura, or Stone Fist."
  },
  "weapon_affinity_dwarf_brutal": {
    title: "Weapon Affinity (Brutal Weapons)",
    description: "You gain +1d on attacks with Brutal weapons."
  },
  "weapon_affinity_elf_battlemagic": {
    title: "Weapon Affinity (Battle Magic)",
    description: "You gain +1d on attacks with Battle Magic."
  },
  "weapon_affinity_felivir_pugilism": {
    title: "Weapon Affinity (Pugilism)",
    description: "You gain +1d on attacks with Pugilism."
  },
  "weapon_affinity_halfelf_shrewd_arcbow": {
    title: "Weapon Affinity (Shrewd & Arc-bow)",
    description: "You gain +1d on attacks with Shrewd weapons and Arc-bows."
  },
  "weapon_affinity_halforc_twohanded_brutal_shrewd": {
    title: "Weapon Affinity (Two-Handed Brutal & Shrewd)",
    description: "You gain +1d on attacks with Two-Handed Brutal and Shrewd weapons."
  },
  "weapon_affinity_haubid_onehanded_common": {
    title: "Weapon Affinity (One-Handed Common)",
    description: "You gain +1d on attacks with One-Handed Common weapons."
  },
  "weapon_affinity_vulpivir_crossbow": {
    title: "Weapon Affinity (Crossbow)",
    description: "You gain +1d on attacks with Crossbows."
  },
    "acid_breath": {
        title: "Acid Breath",
        description: "As an Attack action, the creature can spray acid at an 8-hex, adjacent diamond."
    },
    "aetherial_tension": {
        title: "Aetherial Tension",
        description: "So long as the spirit is within its Mana reserve number of Hexes, all regenerated Mana goes to it instead the target anthropoids."
    },
    "affinity": {
        title: "Affinity",
        description: "The creature gains a 1d bonus with the specified skill or weapon."
    },
    "alter_path": {
        title: "Alter Path",
        actionType: "Skill Check [Verve]",
        description: "The creature forges and erases paths through the woods by magically and socially manipulating the flora and fauna. This skill is confronted by Survival, Direction Sense, Observation, & Tracking."
    },
    "asphyxiation": {
        title: "Asphyxiation",
        description: "Instead of taking damage, the target acquires one point of asphyxiation per pulse. If the target’s Asphyxiation points exceeds their Vitality, they fall unconscious and are Actively Dying. Once stabilized and their airway is cleared, all Asphyxiation points are removed."
    },
    "atgeir_affinity": {
        title: "Atgeir Affinity",
        description: "You gain +1d on attacks with Atgeirs."
    },
    "banshees_wail": {
        title: "Banshee’s Wail",
        description: "The target must pass a Verve save upon hearing the wail or become cursed."
    },
    "battleaxe_affinity": {
        title: "Battleaxe Affinity",
        description: "You gain +1d on attacks with Battleaxes."
    },
    "cause_mischief": {
        title: "Cause Mischief",
        description: "The target must pass a Hap save or suffer misfortune. Such misfortune can always be attributed to normal bad luck and often affects those near the target as well."
    },
    "claw_shield": {
        title: "Claw Shield",
        description: "Provides a +2d bonus to Avoidance."
    },
    "constrict": {
        title: "Constrict",
        description: "The damage for a constrict attack is the creature's Strength times one, two, three, or four for size A, B, C, or D creatures respectively. When constricted, creatures trying to oppose the grapple are at disadvantage."
    },
    "corrupting_breath": {
        title: "Corrupting Breath",
        description: "All targets are envenomed."
    },
    "creature_acid_immunity": {
        title: "Acid Immunity",
        description: "The creature suffers no damage or ill effects from acid."
    },
    "creature_magic_resistance": {
        title: "Magic Resistance",
        description: "The creature suffers ½ damage from Magic."
    },
    "creature_aversion": {
        title: "Aversion",
        description: "Do not add DR against a particular damage type nor apply Divine Salvation."
    },
    "creature_battle_magic_resistance": {
        title: "Battle Magic Resistance",
        description: "The creature suffers ½ damage from Battle Magic."
    },
    "creature_critical_effect_immunity": {
        title: "Critical Effect Immunity",
        description: "The creature is immune to all critical effects (such as Daze, Impair, Numb, and Pain) resulting from attacks."
    },
    "creature_curse_disease_immunity": {
        title: "Curse & Disease Immunity",
        description: "The creature suffers no damage or ill effects from curses and diseases."
    },
    "creature_darkness_immunity": {
        title: "Darkness Immunity",
        description: "The creature suffers no damage or ill effects from darkness attacks."
    },
    "creature_darkness_vulnerability": {
        title: "Darkness Vulnerability",
        description: "The creature suffers double damage from darkness attacks."
    },
    "creature_disease_immunity": {
        title: "Disease Immunity",
        description: "The creature suffers no damage or ill effects from diseases and parasitic infections."
    },
    "creature_fire_immunity": {
        title: "Fire Immunity",
        description: "The creature suffers no damage or ill effects from fire attacks."
    },
    "creature_fire_resistance": {
        title: "Fire Resistance",
        description: "The creature suffers ½ damage from fire attacks."
    },
    "creature_fire_vulnerability": {
        title: "Fire Vulnerability",
        description: "The creature suffers double damage from fire attacks."
    },
    "creature_frost_immunity": {
        title: "Frost Immunity",
        description: "The creature suffers no damage or ill effects from frost attacks."
    },
    "creature_frost_resistance": {
        title: "Frost Resistance",
        description: "The creature suffers ½ damage from frost attacks."
    },
    "creature_frost_vulnerability": {
        title: "Frost Vulnerability",
        description: "The creature suffers double damage from frost attacks."
    },
    "creature_immunity": {
        title: "Immunity",
        description: "The creature suffers no damage or ill effects from the specified damage type."
    },
    "creature_light_immunity": {
        title: "Light Immunity",
        description: "The creature suffers no damage or ill effects from light attacks."
    },
    "creature_light_vulnerability": {
        title: "Light Vulnerability",
        description: "The creature suffers double damage from light attacks."
    },
    "creature_lightning_immunity": {
        title: "Lightning Immunity",
        description: "The creature suffers no damage or ill effects from lightning attacks."
    },
    "creature_lightning_resistance": {
        title: "Lightning Resistance",
        description: "The creature suffers ½ damage from lightning attacks."
    },
    "creature_lightning_vulnerability": {
        title: "Lightning Vulnerability",
        description: "The creature suffers double damage from lightning attacks."
    },
    "creature_magic_immunity": {
        title: "Magic Immunity",
        description: "The creature suffers no damage or ill effects from magic."
    },
    "creature_non_sundering_attacks_immunity": {
        title: "Non-sundering Attacks Immunity",
        description: "In order to damage the creature, you must follow the sundering rules: Minor, Moderate, Major, and Catastrophic damage deal 1, 2, 4, or 8 points of Vitality damage respectively."
    },
    "creature_physical_immunity": {
        title: "Physical Immunity",
        description: "The creature suffers no damage or ill effects from physical attacks."
    },
    "creature_physical_resistance": {
        title: "Physical Resistance",
        description: "The creature suffers ½ damage from physical damage."
    },
    "creature_poison_immunity": {
        title: "Poison Immunity",
        description: "The creature suffers no damage or ill effects from poison and venom."
    },
    "creature_resistance": {
        title: "Resistance",
        description: "The creature suffers ½ damage from the specified damage type."
    },
    "creature_silver_aversion": {
        title: "Silver Aversion",
        description: "Do not add DR against silver weapons."
    },
    "creature_darkness_aversion": {
      title: "Darkness Aversion",
      description: "Do not add DR against Darkness damage."
    },
    "creature_fire_aversion": {
      title: "Fire Aversion",
      description: "Do not add DR against Fire damage."
    },
    "creature_frost_aversion": {
      title: "Frost Aversion",
      description: "Do not add DR against Frost damage."
    },
    "creature_light_aversion": {
      title: "Light Aversion",
      description: "Do not add DR against Light damage."
    },
    "creature_umbra_aversion": {
      title: "Umbra Aversion",
      description: "Do not add DR against Umbral damage."
    },
    "creature_summoning_immunity": {
        title: "Summoning Immunity",
        description: "The creature suffers no damage or ill effects from summoning magic."
    },
    "creature_thunder_immunity": {
        title: "Thunder Immunity",
        description: "The creature suffers no damage or ill effects from thunder attacks."
    },
    "creature_thunder_resistance": {
        title: "Thunder Resistance",
        description: "The creature suffers ½ damage from thunder attacks."
    },
    "creature_thunder_vulnerability": {
        title: "Thunder Vulnerability",
        description: "The creature suffers double damage from thunder attacks."
    },
    "creature_umbra_immunity": {
        title: "Umbra Immunity",
        description: "The creature suffers no damage or ill effects from umbral attacks."
    },
    "creature_vulnerability": {
        title: "Vulnerability",
        description: "The creature suffers double damage from the specified damage type."
    },
    "creature_water_vulnerability": {
        title: "Water Vulnerability",
        description: "The creature suffers double damage from water attacks."
    },
    "curse_of_lycanthropy": {
        title: "Curse of Lycanthropy",
        description: "The target turns into their lycanthropic form whenever a particular moon is risen or on True Nights when none of the four moons are risen as befits their form. All werecreatures are prone to violence, and a TN 4 Verve save is required to exercise discretion."
    },
    "curse_of_the_banshee": {
        title: "Curse of the Banshee",
        description: "The target recovers neither Vitality nor Mana from sleeping and suffers a -1d penalty on all actions until the Banshee is quelled."
    },
    "damage_type_acid": {
        title: "Acid Damage",
        description: "Special Effect: Each pulse, the target suffers 1 fewer point of damage until no further damage can be dealt.\nCritical Effect: At the end of the encounter, the target must pass a TN 1 Hap save for each item hit by the attack to prevent minor damage."
    },
    "damage_type_darkness": {
        title: "Darkness Damage",
        description: "Special Effect: Any area of effect Darkness spell renders all targets without Dark Vision effectively blind.\nCritical Effect: The target must pass a TN Rank Verve save or panic."
    },
    "deadly_bite": {
        title: "Deadly Bite",
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to bite attacks."
    },
    "deadly_charge": {
        title: "Deadly Charge",
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to charge attacks."
    },
    "deadly_gore": {
        title: "Deadly Gore",
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to gore attacks."
    },
    "deadly_sting": {
        title: "Deadly Sting",
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to specified sting attacks."
    },
    "deadly_trample": {
        title: "Deadly Trample",
        description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to trample attacks."
    },
    "devour": {
        title: "Devour",
        description: "The creature can swallow whole targets 2 or 3 sizes smaller than itself."
    },
    "divine_salvation": {
        title: "Divine Salvation",
        description: "The creature is granted a free <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Avoidance Checks."
    },
    "elusive": {
        title: "Elusive",
        description: "When rolling Avoidance, <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, in addition to their normal effect, negate <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> made against you."
    },
    "enthral": {
        title: "Enthral",
        description: "The target creature must pass a Verve confrontation or become a thrall, obeying its master until the master dies."
    },
    "erupt": {
        title: "Erupt",
        description: "All targets fall in the direction opposite the center hex of the eruption. This skill is confronted by Balance."
    },
    "explode": {
        title: "Explode",
        description: "All targets within 1 hex of the creature suffer damage and fall in the direction opposite that hex. Their falling is confronted by Balance."
    },
    "filthy": {
        title: "Filthy",
        description: "The target must pass a Health save or become affected by the plague."
    },
    "fire_breath": {
        title: "Fire Breath",
        description: "As an Attack action, the creature can spray fire at an 8-hex, adjacent diamond."
    },
    "fire_spray": {
        title: "Fire Spray",
        description: "As a standard attack action, the creature can spray fire at 1 hex within its spray range."
    },
    "fire_touch": {
        title: "Fire Touch",
        description: "The creature's natural critical attacks inflict Pain."
    },
    "firststrike": {
        title: "Firststrike",
        description: "You retain the right of first strike against approaching combatants."
    },
    "frost_breath": {
        title: "Frost Breath",
        description: "As an Attack action, the creature can spray frost at an 8-hex, adjacent diamond."
    },
    "frost_touch": {
        title: "Frost Touch",
        description: "The creature's natural critical attacks Benumb the target."
    },
    "ghost_touch": {
        title: "Ghost Touch",
        description: "This attack is confronted by a Dexterity save and deals Mana damage. The target must pass an Acuity save or suffer Mindrot."
    },
    "grant_wish": {
        title: "Grant Wish",
        description: "Djinni can cast Wish as a 72 Mana word. The power of the wish is only limited by the LM, but should not be able to unweave the magics of the gods—not to be confused with that of a priest."
    },
    "great_bow_affinity": {
        title: "Great Bow Affinity",
        description: "You gain +1d on attacks with Great Bows."
    },
    "immortal": {
        title: "Immortal",
        description: "When this creature is felled, it undergoes a period of quiescence instead of dying."
    },
    "inept": {
        title: "Inept",
        description: "The creature has only one Mana."
    },
    "ink_cloud": {
        title: "Ink Cloud",
        description: "As a Free Action, the creature jettisons Ink into the water. On the following pulse and for six pulses thereafter, the water is completely opaque."
    },
    "inundate_being": {
        title: "Inundate Being",
        description: "When in control of a Grapple, a fluid elemental can force itself into the lungs of its target, causing them to asphyxiate. It is important to note that if a sand elemental dies whilst inundating its victim, the process of removing it requires a rite of Heal Wounds."
    },
    "kindorei_infection": {
        title: "Kindorei Infection",
        description: "The target has acquired a parasitic fungus which aims to kill him and take over his corpse. Immediately after acquiring the disease, the target permanently loses 2d Mana per pulse. Once he reaches zero Mana, he becomes a Kindorei Zombie and will immediately try to bite as many people as possible before getting himself killed in the process. TN 6 to purify."
    },
    "life_bond": {
        title: "Life Bond",
        description: "A nymph will only die when the subject of their life bond is killed, and the subject of their life bond is undying."
    },
    "light_touch": {
        title: "Light Touch",
        description: "The creature's natural critical attacks inflict Blindness."
    },
    "lightning_arc": {
        title: "Lightning Arc",
        description: "As an Attack, the creature can arc lightning at one target within an 8-hex, adjacent diamond."
    },
    "lightning_touch": {
        title: "Lightning Touch",
        description: "The creature's natural critical attacks inflict Weakness."
    },
    "lycanthropic_bite": {
        title: "Lycanthropic Bite",
        description: "The target must pass a Health save or suffer the Curse of Lycanthropy."
    },
    "magmatic_splash": {
        title: "Magmatic Splash",
        description: "When a magma elemental is impacted or impacts a target, all within 1 hex must avoid his splash attack. Each Pulse, attacks that hit deal 1 fewer die of damage until no further damage can be dealt or the magma is removed."
    },
    "mantle_of_shadow": {
        title: "Mantle of Shadow",
        description: "All attacks and Avoidance rolls made against the target are considered blind."
    },
    "meld": {
        title: "Meld",
        description: "Nymphs can meld into the subject of their life bond at will through physical contact. When they do, the two are indistinguishable."
    },
    "elemental_meld": {
        title: "Elemental Meld",
        description: "Elementals can meld into any body of their constituent matter and move freely and invisibly therewithin."
    },
    "accretion": {
        title: "Accretion",
        description: "So long as an elemental is within a body of its constituent matter, it rolls Vitality Regen every Pulse and cannot be killed via Vitality damage."
    },
    "mindrot": {
        title: "Mindrot",
        description: "The target’s total Mana is lowered by the amount rolled, and he suffers a penalty to all Acuity, Intellect, and Verve based skills & saves. This effect recurs every week and each time the subject would have acquired it until the creature has no Mana remaining, at which point he dies and his spirit becomes a specter. TN 5 to purify."
    },
    "mortal_gaze": {
        title: "Mortal Gaze",
        description: "The target is entitled to an Acuity save to perceive the threat and break eye contact. If they fail, they must pass a Verve confrontation or die."
    },
    "light_hide": {
        title: "Light Hide",
        description: "DR+4; cc4"
    },
    "silk_hauberk": {
        title: "Silk Hauberk",
        description: "DR+4; cc3"
    },
    "light_breastplate": {
        title: "Light Breastplate",
        description: "DR+4; cc2"
    },
    "light_hauberk": {
        title: "Light Hauberk",
        description: "DR+4; cc3"
    },
    "light_suit": {
        title: "Light Suit",
        description: "DR+4; cc4"
    },
    "dwarven_light_suit_dwarven": {
        title: "Dwarven Light Suit",
        description: "DR+6; cc4"
    },
    "thick_hide": {
        title: "Thick Hide",
        description: "DR+8; cc4"
    },
    "clay": {
        title: "Clay",
        description: "DR+8; cc4"
    },
    "shell": {
        title: "Shell",
        description: "DR+8; cc4"
    },
    "medium_breastplate": {
        title: "Medium Breastplate",
        description: "DR+8; cc2"
    },
    "medium_hauberk": {
        title: "Medium Hauberk",
        description: "DR+8; cc3"
    },
    "medium_suit": {
        title: "Medium Suit",
        description: "DR+8; cc4"
    },
    "elven_medium_suit": {
        title: "Elven Medium Suit",
        description: "DR+9; cc4"
    },
    "elven_round_shield": {
        title: "Elven Round Shield",
        description: "+3d Avoidance"
    },
    "claw_shield": {
        title: "Claw Shield",
        description: "+2d Avoidance"
    },
    "plate": {
        title: "Plate",
        description: "DR+12; cc4"
    },
    "bark": {
        title: "Bark",
        description: "DR+12; cc4"
    },
    "heavy_breastplate": {
        title: "Heavy Breastplate",
        description: "DR+12; cc2"
    },
    "heavy_hauberk": {
        title: "Heavy Hauberk",
        description: "DR+12; cc3"
    },
    "heavy_suit": {
        title: "Heavy Suit",
        description: "DR+12; cc4"
    },
    "clay_suit": {
        title: "Iron Suit",
        description: "DR+8; cc4"
    },
    "iron_suit": {
        title: "Iron Suit",
        description: "DR+14; cc4"
    },
    "orichalcum_suit": {
        title: "Orichalcum Suit",
        description: "DR+20; cc4"
    },
    "stone_suit": {
        title: "Stone Suit",
        description: "DR+18; cc4"
    },
    "guardian_armor": {
        title: "Guardian Armor",
        description: "DR+20; cc4"
    },
    "ironclad": {
        title: "Ironclad",
        description: "DR+24; cc4"
    },
    "obscure_self": {
        title: "Obscure Self",
        description: "All who look upon you must pass a TN Acuity save when they turn away or lose all memory of you."
    },
    "plague": {
        title: "Plague",
        description: "The target suffers a 3d penalty to all Skills Checks and saves of a single Aspect randomly determined. TN 3 to purify."
    },
    "quarterstaff_affinity": {
        title: "Quarterstaff Affinity",
        description: "You gain +1d on attacks with Quarterstaffs."
    },
    "quick_acting_vitality_poison": {
        title: "Quick Acting Vitality Poison",
        description: "A potent and rapid poison that targets Vitality and requires a Health save to resist."
    },
    "ravage_mind": {
        title: "Ravage Mind",
        description: "As a Word, the creature can attack its target's Mana directly."
    },
    "regenerate": {
        title: "Regenerate",
        description: "The creature regenerates its Vitality each pulse unless that damage was caused by acid or fire."
    },
    "rend": {
        title: "Rend",
        description: "If the creature is in control of the grapple, it can use its rend attack. The defender loses the defense dice granted by their Dexterity and shield, and the grapple is ended."
    },
    "rooted": {
        title: "Rooted",
        description: "The creature cannot move or avoid."
    },
    "rot": {
        title: "Rot",
        description: "The target’s total Vitality is lowered by the amount rolled, and he suffers a penalty to all Dexterity, Health, and Strength based skills & saves. This effect recurs every week until the creature has no vitality remaining, at which point he dies and becomes a zombie. TN 5 to purify."
    },
    "irradiating_light": {
        title: "Irradiating Light",
        description: "As an Attack, the creature can irradiate all targets within an 8-hex, adjacent diamond."
    },
    "sense_undead": {
        title: "Sense Undead",
        description: "The creature can feel whether any undead is within 36 miles. The sensation grows stronger the nearer it is."
    },
    "share_senses": {
        title: "Share Senses",
        description: "The creature can see, hear, feel, taste, and smell what his thrall is experiencing at will."
    },
    "slither": {
        title: "Slither",
        description: "The creature's affot charge bonus is limited to their size x one hex."
    },
    "soporific_touch": {
        title: "Soporific Touch",
        description: "The target must pass a Verve confrontation or fall asleep."
    },
    "squishy": {
        title: "Squishy",
        description: "The creature has only one Vitality."
    },
    "susceptibility": {
        title: "Susceptibility",
        description: "The damage type or weapon group indicated ignores the creature’s resistances and immunities."
    },
    "thunder_touch": {
        title: "Thunder Touch",
        description: "The creature's natural critical attacks inflict Daze."
    },
    "transcend": {
        title: "Transcend",
        description: "As a 72 Mana rite, a living spirit becomes manifest."
    },
    "undead_bite": {
        title: "Undead Bite",
        description: "The target must pass a Health save or acquire Rot."
    },
    "undying": {
        title: "Undying",
        description: "Undying do not die from old age: they must be killed."
    },
    "unhinging_jaw": {
        title: "Unhinging Jaw",
        description: "The creature possesses the ability to unhinge its jaw, much like a snake does, allowing it to fit its maw about a victim's head and crush its skull."
    },
    "unspeaking": {
        title: "Unspeaking",
        description: "The creature can cast spells without speaking."
    },
    "vampiric_bite": {
        title: "Vampiric Bite",
        description: "If bitten by a vampire, and in turn drink of that vampire’s blood, the target must pass a Health save, TN 6, or die and become a vampire themself."
    },
    "venom": {
        title: "Venom",
        description: "Applies a toxic venom upon a successful strike that requires a Health save to resist or suffer its adverse effects (such as Pain, Nausea, or Paralysis)."
    },
    "vibrotactile_perception": {
        title: "Vibrotactile Perception",
        description: "The creature can detect the exact location of movement within Acuity hexes of its body."
    },
    "weapon_affinity_derro_brutal": {
        title: "Brutal Weapons Affinity",
        description: "You gain +1d on attacks with Brutal weapons."
    },
    "creature_web_blast": {
        title: "Web Blast",
        description: "Forces the target to pass a TN 5 Escape or Strength save to avoid or break entanglement."
    },
    "creature_mortal_gaze": {
        title: "Mortal Gaze",
        description: "The target is entitled to an Acuity save to perceive the threat and break eye contact. If they fail, they must pass a Verve confrontation or die."
    },
    "imperious_gaze": {
        title: "Imperious Gaze",
        description: "Jann add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to all commands given eye to eye."
    },
    "infernal_gaze": {
        title: "Infernal Gaze",
        description: "All who meet the gaze of the ifrit must pass a Verve Confrontation or their eyes will quite literally melt. Guided by instinct, all characters are granted an initial TN1 Acuity save to avert their eyes." 
    },
    "lapidific_gaze": {
        title: "Lapidific Gaze",
        description: "All who meet the gaze of the thura must pass a Health Confrontation or be turned to stone. Guided by instinct, all characters are granted an initial TN1 Acuity save to avert their eyes." 
    },
    "sirens_call": {
        title: "Siren's Call",
        description: "All who hear the song of the undine must pass a Verve Confrontation or walk headlong into the sea." 
    },
    "petrifying_gaze__acuity_confronts": {
        title: "Petrifying Gaze",
        description: "One target must pass an Acuity Save or become Petrified."
    },
    "poison_breath__tn_5": {
        title: "Poison Breath",
        description: "As an Attack action, the creature can spray poison at an 8-hex, adjacent diamond."
    },
    "thunderous_roaring": {
            title: "Thunderous Roaring",
            description: "As an Attack action, the creature can unleash a thunderous roar affecting all creatures within an 8-hex, adjacent diamond."
    },
    "screech": {
        title: "Screech",
        description: "Targets all creatures within a 9-hex diamond."
    },
  // ═══════════════════════════════════════════════════════════════════════
  // SKILLS & ABILITIES
  // ═══════════════════════════════════════════════════════════════════════
 "proficiency": {
    title: "Proficiency",
    description: "Change up to your Rank <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> once per Check."
  },  
"alertness": {
    title: "Alertness",
    description: "Add a <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to all Surprise and Initiative Checks."
  },
  "appraise": {
    title: "Appraise",
    actionType: "Skill Check [Acuity or Intellect]",
    description: "You are able to estimate the market value of something. If employed, you may earn up to 10% of the value of any items you appraise."
  },
  "arcana": {
    title: "Arcana",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of all things magical."
  },
  "arc_bows": {
    title: "Arc Bows",
    actionType: "Attack",
    description: "You are proficient with arc-bows."
  },
  "aim": {
    title: "Aim",
    description: "You gain +1d when using arc-bows."
  },
  "melee_shot": {
    title: "Melee Shot",
    description: "Shoot targets with whom you are engaged without Disadvantage."
  },
  "arc_bow_tactics": {
    title: "Arc-bow Tactics",
    description: "Choose one of the following fighting styles when attacking with an arc-bow.",
    includes: ["longshot", "rapid_shot", "steady_shot"]
  },
  "longshot": {
    title: "Longshot",
    description: "Shoot at up to double your normal range without Disadvantage."
  },
  "rapid_shot": {
    title: "Rapid Shot",
    description: "Add one shot to your Attack."
  },
  "steady_shot": {
    title: "Steady Shot",
    description: "Change up to your DEX <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, but <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, and <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are removed from the roll."
},
  "architecture": {
    title: "Architecture",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of building practices. The more dissimilar the practice is from your own people’s, the higher the TN."
  },
  "total_defense": {
    title: "Total Defense",
    actionType: "Move",
    description: "By holding your initiative, gain Advantage on all Avoidance rolls. If you are using a shield, add a Crit to your Avoidance."
  },
  "avoidance": {
    title: "Avoidance",
    description: "You are proficient at avoiding and mitigating incoming damage in combat. Your unarmored CC is one."
  },
  "balance": {
    title: "Balance",
    actionType: "Skill Check [Strength]",
    description: "Maintain balance for ¼ of your pace plus a number of hexes equal to your Skill Check result."
  },
  "battle_magic__any": {
    title: "Battle Magic: Any",
    description: "You can weave one or more elements from the Aether."
  },
  "battle_magic__fire": {
    title: "Battle Magic: Fire",
    description: "You can weave fire from the Aether."
  },
  "battle_magic__frost": {
    title: "Battle Magic: Frost",
    description: "You can weave frost from the Aether."
  },
  "battle_magic__light": {
    title: "Battle Magic: Light",
    description: "You can weave light from the Aether."
  },
  "battle_magic__lightning": {
    title: "Battle Magic: Lightning",
    description: "You can weave lightning from the Aether."
  },
  "battle_magic__thunder": {
    title: "Battle Magic: Thunder",
    description: "You can weave thunder from the Aether."
  },
  "bardic_knowledge": {
    title: "Bardic Knowledge",
    actionType: "Skill Check [Intellect]",
    description: "Being a member of a troupe, you have travelled much of the world and have seen and heard many things. You can use Bardic Knowledge in lieu of any Lore Check, but your results are limited to things that are widely known—though this includes things that are widely known in one part of the world but not another."
  },
  "biology": {
    title: "Biology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of all things living. Rare life forms–such as pneumons, elementals, and dragons–have a very high TN for anything more than cursory knowledge."
  },
  "botany": {
    title: "Botany",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of plants and their effects."
  },
  "brutal_weapons": {
    title: "Brutal Weapons",
    actionType: "Attack",
    description: "You are proficient with brutal weapons. Brutal weapons can be used to sunder environmental objects according to their function."
  },
  "extra_damage": {
    title: "Extra Damage",
    description: "+1 to your Attack Bonus."
  },
  "parry_ripost": {
    title: "Parry & Ripost",
    description: "Use the dice pool of a melee attack of your choice in lieu of your Avoidance. If you are hit, only your DR can mitigate the damage. So long as you suffer no damage from the attack, you are granted a free basic strike against your opponent. The number of parries you can make per Pulse is limited by your Dexterity."
  },
  "brutal_tactics": {
    title: "Brutal Tactics",
    summary: "Choose one of the following bonuses when attacking with a brutal weapon.",
    includes: ["crushing_blow", "flurry", "lunge"]
  },
  "crushing_blow": {
    title: "Crushing Blow",
    description: "Change up to your Rank <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, but <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> cannot be modified. When you use this skill, your attack is limited to one strike."
  },
  "flurry": {
    title: "Flurry",
    description: "Add one strike to your Attack. This cannot be applied to Charge Attacks."
  },
  "lunge": {
    title: "Lunge",
    description: "Increase the range of your attack by one hex. When you use this skill, your attack is limited to one strike."
  },
  "dual_wielding": {
    title: "Dual-Wielding",
    description: "Using one-handed melee weapons with which you are proficient, you can dual-wield. While dual-wielding, you may strike once with each hand per attack but you must change one <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> per roll."
  },
  "no_shield_no_problem": {
    title: "No Shield? No Problem",
    description: "Wielding two weapons increases your Avoidance by +2d."
  },
  "gauche_feint": {
    title: "Gauche Feint",
    actionType: "Skill Check [Verve] + Attack",
    description: "Sacrifice one strike to increase your Attack Bonus by the amount your Skill Check exceeds the target’s Empathy."
  },
  "butcher": {
    title: "Butcher",
    actionType: "Skill Check [Intellect]",
    description: "You are proficient in butchering."
  },
  "charge": {
    title: "Charge",
    actionType: "Move",
    description: "Charge at a target who is at least three hexes away (based on the charging creature's hex size) to add a momentum bonus to your attack: Size A creatures gain +3 per hex they occupy; B, +6; C, +12; and D, +24. Set spears or Sarrissas directed against you also gain this bonus. After impact, you may engage your target or charge past them. If you charge past to wheel, you may only turn 60° per hex traveled and another three hexes of straightaway is required to regain the bonus."
  },
  "climb": {
    title: "Climb",
    actionType: "Skill Check [Strength]",
    description: "Climb at ¼ of your pace plus a number of hexes equal to your Skill Check result. You suffer a -1d penalty to Climb when wearing medium or heavy armor."
  },
  "coerce": {
    title: "Coerce",
    actionType: "Skill Check [Strength or Verve]",
    description: "You are proficient in suggesting just the right amount of violence to get your way."
  },
  "common_weapons": {
    title: "Common Weapons",
    actionType: "Attack",
    description: "You are proficient with common weapons."
  },
  "cosmology": {
    title: "Cosmology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of astronomy."
  },
  "craft": {
    title: "Craft",
    actionType: "Skill Check [Dexterity or Intellect]",
    description: "You are able to competently engage in a particular craft. The difficulty, required time, and value for any given piece must be determined by the LM, but the following list should serve as a guide:\n● TN 1: ₤6; ¼ phase\n● TN 2: ₤12; ¼ phase\n● TN 3: ₤24; 1 phase\n● TN 4: ₤48; 1 phase\n● TN 5: ₤96; 1 day\n● TN 6: ₤192; 1 day\n● TN 7: ₤384; 1 week\n● TN 8: ₤768; 1 week"
  },
  "chthnology": {
    title: "Chthnology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of the underworld."
  },
  "quickness_of_mind": {
    title: "Quickness Of Mind",
    description: "You are considered proficient when rolling for initiative and Acuity, Intellect, or Verve Saves."
  },
  "direction_sense": {
    title: "Direction Sense",
    actionType: "Hidden Check [Acuity]",
    description: "Find your way back to where you have been before."
  },
  "disbelieve_illusion": {
    title: "Disbelieve Illusion",
    actionType: "Hidden Check [Acuity]",
    description: "You can tell if something isn’t real."
  },
  "mana_increase": {
    title: "Mana Increase",
    description: "Your Mana is increased by 12 points."
  },
  "level_headed": {
    title: "Level Headed",
    description: "Add a <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Verve Saves against Panic."
  },
  "discern_lie": {
    title: "Discern Lie",
    actionType: "Skill Check [Acuity]",
    description: "You can tell if someone is lying."
  },
  "disguise": {
    title: "Disguise",
    actionType: "Hidden Check [Verve]",
    description: "Disguise yourself. This skill is confronted by Empathy."
  },
  "drive_cart": {
    title: "Drive Cart",
    actionType: "Skill Check [Dexterity or Acuity]",
    description: "You can drive a cart."
  },
  "empathy": {
    title: "Empathy",
    actionType: "Skill Check [Acuity]",
    description: "You can sense the motives and desires of others."
  },
  "engineering": {
    title: "Engineering",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of state-of-the-art building practices."
  },
  "escape": {
    title: "Escape",
    actionType: "Skill Check [Dexterity]",
    description: "Free yourself or others from restraints. This skill is confronted by Use Rope."
  },
  "ethnology": {
    title: "Ethnology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of society."
  },
  "etiquette": {
    title: "Etiquette",
    actionType: "Skill Check [Acuity or Intellect]",
    description: "You know what is expected of you in high-class social situations."
  },
  "equestrianism": {
    title: "Equestrianism",
    actionType: "Skill Check [Verve]",
    description: "You know how to handle a war beast."
  },
  "feel": {
    title: "Feel",
    actionType: "Skill Check [Acuity]",
    description: "You can pratically see with your fingers."
  },
  "fish": {
    title: "Fish",
    actionType: "Skill Check [Dexterity or Intellect]",
    description: "Fish enough food for your Skill Check size B creatures."
  },
  "forage": {
    title: "Forage",
    actionType: "Skill Check [Dexterity or Acuity]",
    description: "Forage enough food for your Skill Check size B creatures."
  },
  "forgery": {
    title: "Forgery",
    actionType: "Hidden Check [Verve]",
    description: "You can create seemingly official documents. This skill is confronted by Search."
  },
  "backstab": {
    title: "Backstab",
    description: "When you strike a relatively still foe that is unaware of your presence, change up to your Rank <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>. When you use this skill, your attack is limited to one strike."
  },
  "geography": {
    title: "Geography",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of the physical features of the Crystal Sphere and all things inside it."
  },
  "goad": {
    title: "Goad",
    actionType: "Skill Check [Acuity or Verve]",
    description: "You have a knack for taunting and teasing others to get them to act."
  },
  "grapple": {
    title: "Grapple",
    actionType: "Skill Check [Dexterity or Strength]",
    description: "You can initiate, and vie for control of a grapple. This skill is confronted by Grapple."
  },
  "grow_crops": {
    title: "Grow Crops",
    actionType: "Skill Check [Intellect]",
    description: "You are proficient in sustenance farming."
  },
  "haggle": {
    title: "Haggle",
    actionType: "Skill Check [Verve]",
    description: "You are able to get people to lower their prices for you. In general, a successful Check lowers a price by 1% per degree of success. If you fail, however, people may be less inclined to do business with you."
  },
  "handle_domestic_animal": {
    title: "Handle Domestic Animal",
    actionType: "Skill Check [Acuity]",
    description: "You can calm, harness, and groom domesticated beasts."
  },
  "handle_wild_animal": {
    title: "Handle Wild Animal",
    actionType: "Skill Check [Acuity]",
    description: "You have a natural affinity for handling wild beasts and wild beast encounters."
  },
  "hide": {
    title: "Hide",
    actionType: "Hidden Check [Dexterity]",
    description: "You can conceal yourself and objects and can move without being detected. This skill is confronted by Search, Spot & Listen"
  },
  "history": {
    title: "History",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of all that has ever happened."
  },
  "hunt": {
    title: "Hunt",
    actionType: "Skill Check [Dexterity or Acuity]",
    description: "Hunt enough food for your Skill Check size B creatures."
  },
  "improvise": {
    title: "Improvise",
    actionType: "Skill Check [Verve]",
    description: "You are able to play pretend exceptionally well. You know just what to say in any given moment to get a laugh, to impress, or to dupe others."
  },
  "interrogate": {
    title: "Interrogate",
    actionType: "Skill Check [Acuity or Verve]",
    description: "You are proficient in the art of questioning."
  },
  "intimate": {
    title: "Intimate",
    actionType: "Skill Check [Intellect or Verve]",
    description: "You know how to use innuendo and other forms of irony to effectively communicate hidden messages."
  },
  "intimidate": {
    title: "Intimidate",
    actionType: "Skill Check [Strength or Verve]",
    description: "You have learned how to imply a threat through your body language and how you talk."
  },
  "jump": {
    title: "Jump",
    actionType: "Skill Check [Strength]",
    description: "You can jump up to ¼ of your pace vertically, and thrice that amount horizontally, with a Target Number (TN) equal to the hexes attempted. When jumping down from a height, your Skill Check result is the number of hexes you safely descend; if your roll is less than the height, you suffer fall damage normally. You suffer a -2 dice limit penalty to Jump when wearing medium or heavy armor."
  },
  "lie": {
    title: "Lie",
    actionType: "Skill Check [Verve or Intellect]",
    description: "You have a knack for convincing others that you are telling the truth even when you are not."
  },
  "listen": {
    title: "Listen",
    actionType: "Skill Check [Acuity]",
    description: "You have learned to pay attention to the minutest sounds."
  },
  "new_language": {
    title: "New Language",
    description: "You can read, write, speak, and understand another language. You can take this skill multiple times."
  },
  "professor": {
    title: "Professor",
    description: "+2d bonus to a chosen Lore skill for which you are a scholar."
  },
  "scholar": {
    title: "Scholar",
    description: "+2d bonus to a chosen Lore skill. You may take this skill multiple times."
  },
  "make_rope": {
    title: "Make Rope",
    actionType: "Skill Check [Dexterity or Intellect]",
    description: "You can make use of various resources to craft both professional and improvised rope."
  },
  "mathematics": {
    title: "Mathematics",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of math."
  },
  "medicine": {
    title: "Medicine",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of bodily humors, disease, and best medical practices."
  },
  "orate": {
    title: "Orate",
    actionType: "Skill Check [Acuity or Verve]",
    description: "You are able to communicate effectively with a large audience."
  },
  "performance": {
    title: "Performance",
    actionType: "Skill Check [Verve]",
    description: "You can perform for money or to otherwise impress your audience. You earn £12 per level of success above a given TN per phase."
  },
  "persuade": {
    title: "Persuade",
    actionType: "Skill Check [Verve]",
    description: "You are able to convince others to see things your way."
  },
  "physics": {
    title: "Physics",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of physics."
  },
  "pick_locks": {
    title: "Pick Locks",
    actionType: "Skill Check [Dexterity]",
    description: "You can use a variety of tools to open mechanical locks non-destructively."
  },
  "pneumonology": {
    title: "Pneumonology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of pnuemons."
  },
  "positioning": {
    title: "Positioning",
    actionType: "Move + Skill Check [Acuity]",
    description: "So long as you are aware of your target or targets, you can use this skill to gain or maintain a favorable position against them. It is also the mechanism for changing or maintaining relative Range Bands with an uncooperaive opponent. This skill is confronted by itself."
  },
  "pugil_weapons": {
    title: "Pugil Weapons",
    actionType: "Attack",
    description: "You are proficient with pugil weapons. You can take two pugil strikes for each attack action so long as each strike comes from a different weapon or from a different part of the weapon."
  },
  "research": {
    title: "Research",
    actionType: "Skill Check [Intellect]",
    description: "You know how to efficiently search the great libraries for information."
  },
  "run": {
    title: "Run",
    actionType: "Skill Check [Strength] + Move",
    description: "Gain a number of hexes equal to your Skill Check to run in a relatively straight line. After Health Pulses of running, you gain one level of fatigue and one level of fatigue for each additional Pulse. You suffer a -2 dice limit penalty to Run while wearing medium or heavy armor. Regardless of initiative, all participants of a chase move simultaneously."
  },
  "sail_boat": {
    title: "Sail Boat",
    actionType: "Skill Check [Dexterity or Acuity]",
    description: "You can sail a boat and navigate a course."
  },
  "search": {
    title: "Search",
    actionType: "Skill Check [Acuity or Intellect]",
    description: "You can notice particular things."
  },
  "set_traps": {
    title: "Set Traps",
    actionType: "Skill Check [Dexterity]",
    description: "You can set and improvise traps and know where best to place them."
  },
  "disarm_traps": {
    title: "Disarm Traps",
    actionType: "Skill Check [Dexterity]",
    description: "You can analyze and disarm traps."
  },
  "shield_bash": {
    title: "Shield Bash",
    actionType: "Attack + Attack",
    description: "You can use medium and heavy shields as weapons to create an opening against your foe. If you daze or knock down your target with a Shield Bash, you are granted a free strike with your main hand. Alternatively, in lieu of rolling Avoidance against an attack from a frontal hex, you can choose to use a Shield Bash as your avoidance. If you are hit, only your DR can mitigate the damage. So long as you suffer no damage from the attack, you are granted a free basic strike with your main hand."
  },
  "shrewd_weapons": {
    title: "Shrewd Weapons",
    actionType: "Attack",
    description: "You are proficient with shrewd weapons."
  },
  "accuracy": {
    title: "Accuracy",
    description: "You gain +1d to your attack."
  },
  "shrewd_tactics": {
    title: "Brutal Tactics",
    summary: "Choose one of the following bonuses when attacking with a shrewd weapon.",
    includes: ["calculated_strike", "flurry", "lunge"]
  },
  "calculated_strike": {
    title: "Calculated Strike",
    description: "Using a shrewd weapon, you can change up to your Rank <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, but <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are removed from the roll. When you use this skill, your attack is limited to one strike."
  },
"extra_training_badge": {
        title: "Extra Training",
        includes: ["proficiency", "extra_training"]
    },
"extra_training": {
        title: "Extra Training",
        description: "Reroll Blank Results once for a chosen skill."
    },
"proficiency": {
        title: "Proficiency",
        description: "Change up to Rank <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>."
    },
"arcane_mark": {
        title: "Arcane Mark",
        action_type: "Cast",
        description: "Mark up to Verve objects with your personal sigil. For spell purposes, this can make similar objects effectively identical for one use."
    },
    "transfer_mana": {
        title: "Transfer Mana",
        action_type: "Cast",
        description: "Channel Mana into or from another Mana pool.",
        extras: [{"label": "Surge", "text": "Transfer a desired amount of Mana at once at a cost of two to one."}]
    },
    "dispel_magic": {
        title: "Dispel Magic",
        action_type: "Cast; Skill Check [Verve]",
        description: "Dispel ephemeral, non-temple magical effects or channel the spell to suppress the magic on enchanted objects. This spell is confronted by a Verve Save.",
        extras: [{"label": "Rite [Disenchantment]", "text": "Break permanent magical effects."}, {"label": "Surge", "text": "Your cc is increased by one per six additional Mana spent."}]
    },
    "tongues": {
        title: "Tongues",
        action_type: "Cast",
        description: "Upon being touched, the target can temporarily understand any speaker or written document as if it were in their language for Verve phases."
    },
    "teleport": {
        title: "Teleport",
        action_type: "Cast; Skill Check [Verve]",
        description: "Instantaneously travel to a target hex anywhere within the Crystal Sphere. The more familiar you are to the location, the Lower the TN. For every point you roll below the TN, you are teleported one week’s travel in a random direction from your target.",
        extras: [{"label": "Rite", "text": "Up to your Verve targets may accompany you."}]
    },
  "sleight_of_hand": {
    title: "Sleight Of Hand",
    actionType: "Hidden Check [Dexterity]",
    description: "You can pick pockets and perform tricks. This skill is confronted by Spot."
  },
  "sleuthing": {
    title: "Sleuthing",
    actionType: "Skill Check [Acuity or Intellect]",
    description: "You are able to follow leads and clues to uncover useful information."
  },
  "smell": {
    title: "Smell",
    actionType: "Skill Check [Acuity]",
    description: "You are are fairly good at identifying certain smells."
  },
  "smuggling": {
    title: "Smuggling",
    actionType: "Hidden Check [Acuity]",
    description: "Hide things from close scrutiny. This skill is confronted by Search."
  },
  "sneak": {
    title: "Sneak",
    actionType: "Hidden Check [Dexterity]",
    description: "Conceal yourself and objects and can move without being detected. This skill is confronted by Spot & Listen"
  },
  "spot": {
    title: "Spot",
    actionType: "Skill Check [Acuity]",
    description: "You have keen eyes."
  },
  "street_smarts": {
    title: "Street Smarts",
    actionType: "Skill Check [Intellect]",
    description: "You know who’s who and how to get about in the city, you are considered proficient when rolling for surprise, and you can stabilize characters who are actively dying due to Vitality loss (TN 4)."
  },
  "survival": {
    title: "Survival",
    actionType: "Skill Check [Acuity]",
    description: "You know what’s what and how to get about in nature, you can reroll all Blank Results once when rolling for surprise, and you can stabilize characters who are actively dying due to Vitality loss (TN 4)."
  },
  "swim": {
    title: "Swim",
    actionType: "Skill Check [Strength]",
    description: "You can swim at ¼ of your pace plus a number of hexes equal to your Skill Check result. You swim at disadvantage when wearing medium or heavy armor."
  },
  "taste": {
    title: "Taste",
    actionType: "Skill Check [Acuity]",
    description: "You have a fairly developed palette."
  },
  "theology": {
    title: "Theology",
    actionType: "Skill Check [Intellect]",
    description: "You consult your knowledge of all things religious."
  },
  "torture": {
    title: "Torture",
    actionType: "Skill Check [Strength or Verve]",
    description: "You are proficient in the persuasive application of pain."
  },
  "tracking": {
    title: "Tracking",
    actionType: "Skill Check [Acuity]",
    description: "You are able to follow tracks through nature."
  },
  "trade": {
    title: "Trade",
    actionType: "Skill Check [Dexterity or Intellect]",
    description: "You are able to competently engage in a particular trade. If employed, you may earn up to ₤48 per successful Skill Check."
  },
  "trip": {
    title: "Trip",
    actionType: "Skill Check [Dexterity or Strength]",
    description: "Cause bipedal targets no larger than one size category of yourself to fall. This skill is confronted by Balance."
  },
  "use_rope": {
    title: "Use Rope",
    actionType: "Skill Check [Dexterity or Intellect]",
    description: "You can wrap, frap, whip, knot, and throw rope."
  },
  "vim_vigor_vitality": {
    title: "Vim Vigor Vitality",
    description: "Your Vitality is increased by six, and your Vitality Regen and all Health Saves are increased by 1d."
  },
  "abjuration": {
    title: "Abjuration",
    description: "You can abjure physical and magical harm."
  },
  "arcane_force": {
    title: "Arcane Force",
    description: "You can weave force from the Aether."
  },
  "bewitchment": {
    title: "Bewitchment",
    description: "You can tap into the minds of fellow anthropoids."
  },
  "conjuration": {
    title: "Conjuration",
    description: "You can weave matter from the Aether."
  },
  "divination": {
    title: "Divination",
    description: "You manipulate the Aether to see beyond and discern truth."
  },
  "druidism": {
    title: "Druidism",
    description: "You can communicate and are one with nature."
  },
  "esoteric": {
    title: "Esoteric",
    description: "You are trained in the secret magics of the Guild Esoteric."
  },
  "holy_radiance": {
    title: "Holy Radiance",
    description: "for Verve Pulses, all undead panic at the sight of you. Vivacious undead are permitted a Verve Save to ignore the effect."
  },
  "illusion": {
    title: "Illusion",
    description: "You can weave a false reality from the Aether."
  },
  "innate_sorcery": {
    title: "Innate Sorcery",
    description: "You have become or have always been highly attuned to the Aether, allowing you to control it directly."
  },
  "ki_strike": {
    title: "Ki Strike",
    description: "Throw a fistfull of ki at a target dealing Verve + Rank dice of damage; Crit results daze the target. You may channel this spell for up to a number of pulses equal to your Rank. If you do so, and if the attack hits, retroactively increase the Crit Multiplier by one per pulse channeled."
  },
  "necromancy": {
    title: "Necromancy",
    description: "You have mastered the magics of life and death."
  },
  "summoning": {
    title: "Summoning",
    description: "You can access the Aether and have mastered that which inhabits it: the spirit."
  },
  "temple": {
    title: "Temple",
    description: "You are trained in the rituals of the Temple and are granted power by your patron deity."
  },
  "zoomancy": {
    title: "Zoomancy",
    description: "You can manipulate the Aether to heal or harm living creatures."
  },
  "thaumaturgy": {
    title: "Thaumaturgy",
    description: "You can weave the Aether into ordinary objects."
  },

  // ═══════════════════════════════════════════════════════════════════════
  // PROGRESSIVE CAST MANEUVERS, SPELLS, & TALENTS
  // ═══════════════════════════════════════════════════════════════════════
  "orb_of_darkness": {
    title: "Orb of Darkness",
    actionType: "Cast; Attack",
    description: "Shoot an orb of darkness at a target dealing Verve + Rank dice of darkness damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "dark_mantle": {
    title: "Dark Mantle",
    actionType: "Cast",
    description: "You surround yourself in darkness for Verve Pulses dealing Verve + Rank dice of darkness damage for each Pulse to all those within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "ball_of_darkness": {
    title: "Ball of Darkness",
    actionType: "Cast; Attack",
    description: "You blast a five-hex diameter circle with blinding darkness dealing Verve + Rank dice of darkness damage to all targets within; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "veil_of_darkness": {
    title: "Veil of Darkness",
    actionType: "Cast; Attack",
    description: "You erect a wall of darkness two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of darkness damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "tendril_of_darkness": {
    title: "Tendril of Darkness",
    actionType: "Cast; Skill Check [Verve]",
    description: "You send out a piercing tendril of darkness which passes through all targets up to Verve hexes away in a straight line, dealing Verve + Rank dice of darkness damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "dark_strike": {
    title: "Dark Strike",
    actionType: "Cast",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of darkness damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> induce Panic. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "foreboding_darkness": {
    title: "Foreboding Darkness",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Darkness skills."
  },
  "living_darkness": {
    title: "Living Darkness",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a darkness elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "fire_sting": {
    title: "Fire Sting",
    actionType: "Cast; Attack",
    description: "Throw a fistfull of intense flame at a target dealing Verve + Rank dice of fire damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "fire_corona": {
    title: "Fire Corona",
    actionType: "Cast",
    description: "You surround yourself in flames for Verve Pulses dealing Verve + Rank dice of fire damage for each Pulse to all those within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "fireball": {
    title: "Fireball",
    actionType: "Cast; Attack",
    description: "You hurl a massive ball of fire which explodes upon impact dealing Verve + Rank dice of fire damage to all targets within a five-hex diameter circle; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "fire_wall": {
    title: "Fire Wall",
    actionType: "Cast; Attack",
    description: "You erect a wall of fire two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of fire damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "firebolt": {
    title: "Firebolt",
    actionType: "Cast; Attack",
    description: "You send out an intense jet of flame which passes through all targets up to Verve hexes away in a straight line dealing Verve + Rank dice of fire damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "fire_strike": {
    title: "Fire Strike",
    actionType: "Cast",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of fire damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "intense_flames": {
    title: "Intense Flames",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Fire skills."
  },
  "living_flame": {
    title: "Living Flame",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a fire elemental for Verve phases whose rank equals your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "frostbite": {
    title: "Frostbite",
    actionType: "Cast; Attack",
    description: "Throw a fistfull of intense cold at a target dealing Verve + Rank dice of frost damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "frostshield": {
    title: "Frostshield",
    actionType: "Cast",
    description: "You surround yourself in extreme cold for Verve Pulses dealing Verve + Rank dice of frost damage for each Pulse to all those within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "frost_blast": {
    title: "Frost Blast",
    actionType: "Cast; Attack",
    description: "You blast a five-hex diameter circle with intense cold dealing Verve + Rank dice of frost damage to all targets within; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "frost_wall": {
    title: "Frost Wall",
    actionType: "Cast; Attack",
    description: "You erect a wall of frost two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of frost damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "coldsnap": {
    title: "Coldsnap",
    actionType: "Cast; Attack",
    description: "You send out an intense stream of frost which passes through all targets up to Verve hexes away in a straight line dealing Verve + Rank dice of frost damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "frost_strike": {
    title: "Frost Strike",
    actionType: "Cast",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of frost damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "intense_cold": {
    title: "Intense Cold",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Frost skills."
  },
  "living_frost": {
    title: "Living Frost",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a frost elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "arrow_of_light": {
    title: "Arrow Of Light",
    actionType: "Cast; Attack",
    description: "Shoot an arrow of light at a target dealing Verve + Rank dice of light damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "halo": {
    title: "Halo",
    actionType: "Cast",
    description: "You surround yourself in extreme brightness for Verve Pulses dealing Verve + Rank dice of light damage for each Pulse to all those within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "flashbang": {
    title: "Flashbang",
    actionType: "Cast; Attack",
    description: "You blast a five-hex diameter circle with blinding light dealing Verve + Rank dice of light damage to all targets within; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "wall_of_light": {
    title: "Wall Of Light",
    actionType: "Cast; Attack",
    description: "You erect a wall of light two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of light damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "flash_of_light": {
    title: "Flash Of Light",
    actionType: "Cast; Verve",
    description: "You send out an intense flash of light which passes through all targets within a hemisphere whose radius is Verve hexes dealing Verve + Rank dice of light damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "light_strike": {
    title: "Light Strike",
    actionType: "Cast",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of light damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "searing_light": {
    title: "Searing Light",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Light skills."
  },
  "living_light": {
    title: "Living Light",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a light elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "static_discharge": {
    title: "Static Discharge",
    actionType: "Cast; Attack",
    description: "Throw an arc of lightning at a target dealing Verve + Rank dice of lightning damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "static_aura": {
    title: "Static Aura",
    actionType: "Cast",
    description: "Lightning arcs from your body for Verve Pulses dealing Verve + Rank dice of lightning damage for each Pulse to all those within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "lightning_blast": {
    title: "Lightning Blast",
    actionType: "Cast; Attack",
    description: "You blast a five-hex diameter circle with lightning dealing Verve + Rank dice of lightning damage to all targets within; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "wall_of_lightning": {
    title: "Wall Of Lightning",
    actionType: "Cast; Attack",
    description: "You erect a wall of lightning two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of lightning damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "lightning_bolt": {
    title: "Lightning Bolt",
    actionType: "Cast; Attack",
    description: "You send out an intense arc of lightning which passes through all targets up to Verve hexes away in a straight line dealing Verve + Rank dice of lightning damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "lightning_strike": {
    title: "Lightning Strike",
    actionType: "Cast; Attack",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of lightning damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "high_voltage": {
    title: "High Voltage",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Lightning skills."
  },
  "living_lightning": {
    title: "Living Lightning",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a Lightning elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "transient_noise": {
    title: "Transient Noise",
    actionType: "Cast; Attack",
    description: "Throw a pocket of sound at a target dealing Verve + Rank dice of damage; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "shroud_of_thunder": {
    title: "Shroud Of Thunder",
    actionType: "Cast",
    description: "Thunder pulsates from your body for Verve Pulses dealing Verve + Rank dice of damage for each Pulse to all within one hex of you; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "sonic_boom": {
    title: "Sonic Boom",
    actionType: "Cast; Attack",
    description: "You blast a five-hex diameter circle with thunderous noise dealing Verve + Rank dice of damage to all targets within; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "wall_of_thunder": {
    title: "Wall Of Thunder",
    actionType: "Cast; Attack",
    description: "You erect a wall of thunder two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. This wall deals Verve + Rank dice of damage for each Pulse to all those caught within it or attempting to pass through it; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The wall lasts for Verve phases."},{"label":"Rite","text":"The wall is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "rolling_thunder": {
    title: "Rolling Thunder",
    actionType: "Cast; Attack",
    description: "You send out an intense wave of thunder which passes through all targets up to Verve hexes away dealing Verve + Rank dice of damage to each target; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}],
  },
  "thunder_strike": {
    title: "Thunder Strike",
    actionType: "Cast",
    description: "You enchant a weapon such that it is capable of inflicting Verve dice of thunder damage per strike; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze. The enchantment on the weapon lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The enchantment on the weapon lasts for Verve phases."},{"label":"Rite","text":"The enchantment on the weapon is permanent."},{"label":"Surge","text":"The number of affected weapons increases by one per six additional Mana spent"}]
  },
  "deafening_thunder": {
    title: "Deafening Thunder",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Battle Magic: Thunder skills."
  },
  "living_thunder": {
    title: "Living Thunder",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being Living Thunder for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "charm_person": {
    title: "Charm Person",
    actionType: "Cast; Skill Check [Verve]",
    description: "You insinuate romantic or fraternal feelings towards yourself into the target anthropoid’s mind for Verve Pulses. The target is allowed a Verve Save to resist if asked to do something against their interest.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases. Saves against the effect are rolled twice, and the worse roll is taken."},{"label":"Rite","text":"The effect is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "confusion": {
    title: "Confusion",
    actionType: "Cast; Skill Check [Verve]",
    description: "You confuse the target. This spell either affects one target for a number of Pulses equal to your Verve or Verve targets for one Pulse.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases. Saves against the effect are rolled twice, and the worse roll is taken."},{"label":"Rite","text":"The effect is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "drain_vitality": {
    title: "Drain Vitality",
    actionType: "Cast",
    description: "Through steady, skin-on-skin contact, you are able to steal 1d/Rank Vitality from your target per Pulse that you channel the spell.",
    extras: [{"label":"Word","text":"This spell no longer requires contact."},{"label":"Surge","text":"You drain a desired amount of Vitality at once at a cost of two to one."}]
  },
  "command": {
    title: "Command",
    actionType: "Cast; Skill Check [Verve]",
    description: "You compel a target anthropoid to either “stop” what they are doing, “drop” whatever they are holding, “flee” from your presence, “come” to you, “attack” the nearest person or animal, or whatever else the LM allows so long as the target can hear and understand your command. The command must be easily understood when uttered as a single word. The effect lasts for Verve Pulses, and the target is allowed a Verve Save to ignore any given command.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "sleep": {
    title: "Sleep",
    actionType: "Cast; Skill Check [Verve]",
    description: "You cause up to your Rank designated anthropoids to fall asleep for as long as you channel the spell. Targets must be able to hear your song. Targets can fight the effect each Pulse with a Verve Save and wake the moment the caster quits channeling. Targets that fail but are aware of imminent danger suffer two levels of fatigue instead.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "geas": {
    title: "Geas",
    actionType: "Cast; Skill Check [Verve]",
    extras: [{"label":"Rite","text":"You force the target anthropoid, of whom you must have a blood effigy, to perform some task for you. This task must be possible and mustn’t cause direct harm to the target. The Target suffers a cumulative -6 penalty to their Vitality or Mana for each week that they ignore the task. If this reduces their Vitality or Mana to 0, they die. The target is guided towards what they must do, whether by dream, whispers, or some other mechanism the LM decides, and the effect lasts until the task is complete. There is no range limit for this spell."}]
  },
  "conjured_light": {
    title: "Conjured Light",
    actionType: "Cast",
    description: "Conjure a floating ball of light the size of your fist which will dimly illuminate the area. The ball will follow you or go where you direct it for Verve phases.",
    extras: [{"label":"Encænium","text":"Your conjured light is now as bright as daylight. When you make Search Checks in the affected area, roll twice and take the higher roll."},{"label":"Rite","text":"The effect is permanent. The light can be dimmed and/or suppressed by the caster at will."}]
  },
  "sustenance": {
    title: "Sustenance [Encænium]",
    actionType: "Cast",
    description: "Conjure enough Mana-fruit to sate the appetites and quench the thirst of Verve size B creatures for one day. Whatever is not eaten disappears at the end of ¼ phase. Dining on Mana-fruit is neither pleasant nor otherwise, however, it grants Verve dice of Mana and Vitality regeneration for up to three phases after its consumption."
  },
  "cobweb": {
    title: "Cobweb",
    actionType: "Cast; Skill Check [Verve]",
    description: "You cover a three-hex diameter circle with sticky cobwebs of preternatural strength. Targets caught within the cobwebs are considered bound.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "darkness": {
    title: "Darkness [Encænium]",
    actionType: "Cast; Skill Check [Verve]",
    description: "You conjure darkness to obscure things and cause fear. When a person encounters conjured darkness, they must pass a Verve Save to take any further action regarding it. Once a person looks away from conjured darkness, they must pass an Acuity Save or they forget about it. You can conjure enough darkness to cover Verve hexes.",
    extras: [{"label":"Rite","text":"When a creature Saves against your conjured darkness, they roll twice and take the worse roll."}, {"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "acid_splash": {
    title: "Acid Splash",
    actionType: "Cast; Attack",
    description: "Throw a fistful of conjured acid at a target dealing Verve + Rank dice of acid damage which lingers. Each Pulse, your Acid Splash deals -1d damage until no further damage can be dealt or if the acid is washed away by a substantial amount of water. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap Save negates.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "acid_spray": {
    title: "Acid Spray",
    actionType: "Cast; Attack",
    description: "Spray a caustic fog on all within a nine-hex diamond originating from a hex threatened by you dealing Verve + Rank dice of acid damage which lingers. Each Pulse, your Acid Spray deals -2d damage until no further damage can be dealt or if the acid is washed away by a substantial amount of water. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap save negates.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "acid_rain": {
    title: "Acid Rain",
    actionType: "Cast; Attack",
    description: "Conjure an amount of acid to cover all hexes within a column whose height and diameter is equal to seven-hexes dealing Verve + Rank dice of acid damage—which lingers—to all targets within. Each Pulse, your Acid Rain deals -3d damage until no further damage can be dealt or if the acid is washed away by a substantial amount of water. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap save negates.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "commodity_acid": {
    title: "Commodity: Acid [Encænium]",
    actionType: "Cast",
    description: "Create an amount of commercial acid worth thrice your Verve Laria."
  },
  "bubble": {
    title: "Bubble",
    actionType: "Cast",
    description: "Conjure up to Verve + Rank bubbles of air to allow for breathing in otherwise asphyxiating conditions for ¼ phase per bubble. For ¼ phase of breathing, a size A creature requires one bubble; size B, two; C, three; and D, four.",
    extras: [{"label":"Surge","text":"The number of bubbles doubles per six additional Mana spent."}]
  },
  "down_draft": {
    title: "Down Draft",
    actionType: "Cast",
    description: "Create a column of wind Verve + Rank hexes in diameter, extending upward until it reaches a celing that grounds size A or smaller flying creatures and prevents size B or smaller projectiles from being effective. The column must be channeled to maintain.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."},{"label":"Surge","text":"The size of affected objects and creatures and the channeling cost is increased by one per six additional Mana spent."}]
  },
  "gust_of_wind": {
    title: "Gust Of Wind",
    actionType: "Cast; Skill Check [Verve]",
    description: "You send forth a gust of wind one hex in diameter which knocks over or out of the sky all size B or smaller creatures unless they pass a Balance Confrontation. Their position, prone or supine, is determined by the LM. The gust lasts for one pulse, but can be channeled to maintain.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."},{"label":"Surge","text":"The size of affected objects and creatures and the channeling cost is increased by one per six additional Mana spent."}]
  },
  "wall_of_wind": {
    title: "Wall Of Wind",
    actionType: "Cast; Attack",
    description: "You create a hemisphere of tornadic wind around an area up to Verve + Rank hexes in radius and one hex wide that prevents projectiles from entering and deals Verve + Rank dice of damage for each Pulse to all those caught within or attempting to pass through it. The hemisphere must be channeled to maintain.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}, {"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "living_air": {
    title: "Living Air [Encænium]",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being living air for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "stone_fist": {
    title: "Stone Fist",
    actionType: "Cast; Attack; Skill Check [Verve]",
    description: "A stone fist erupts from the earth dealing Verve + Rank dice of damage to all within a three-hex diameter circle. Targets must pass a Balance Check or fall; their position, prone or supine, is determined by the LM.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "rend_earth": {
    title: "Rend Earth",
    actionType: "Cast; Skill Check [Verve]",
    description: "Cause the earth to split over an area 12 + Verve hexes long and four hexes wide. The chasm is Verve + Rank hexes deep and creatures in the area are entitled to a Dexterity save to avoid falling in. If they save, the side of the chasm they end up on is determined by the LM. This spell cannot affect worked stone.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "stone_wall": {
    title: "Stone Wall",
    actionType: "Cast",
    description: "You erect a wall of dirt, sand, clay, stone, or a mix of any of those that is four hexes tall and 12 + Verve hexes long."
  },
  "living_stone": {
    title: "Living Stone [Encænium]",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being an earth elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "commodity_earth": {
    title: "Commodity: Earth [Encænium]",
    actionType: "Cast",
    description: "Create an amount of commercial earth worth thrice your Verve Laria."
  },
  "icicle": {
    title: "Icicle",
    actionType: "Cast; Attack",
    description: "Throw a frozen spear at a target which deals Verve + Rank dice of damage.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "ice_armor": {
    title: "Ice Armor",
    actionType: "Cast",
    description: "You cover yourself in a frozen suit of armor, increasing your DR by an amount equal to your Verve. Ice Armor lasts until it melts.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "ice_wall": {
    title: "Ice Wall",
    actionType: "Cast",
    description: "You erect a wall of ice that is two hexes tall and 12 + Verve hexes long. Your ice wall lasts until it melts (2-4 weeks).",
    extras: [{"label":"Rite","text":"Your Ice Wall does not melt."}]
  },
  "commodity_ice": {
    title: "Commodity: Ice [Encænium]",
    actionType: "Cast",
    description: "Create an amount of commercial ice worth thrice your Verve Laria."
  },
  "umbral_blade": {
    title: "Umbral Blade",
    actionType: "Cast; Attack(s)",
    description: "Conjure an umbral blade for Verve Pulses with which you can pierce either the shadow of a specific living creature or the creature itself. To pierce their shadow, you must be able to distinguish it; when attacking the creature, the attack of an umbral blade is confronted by an unarmored defense. The umbral blade deals Verve + Rank dice of Vitality and Mana damage. The shadow damage cannot be healed but is erased instantly when the blade expires or is dismissed.",
    extras: [{"label":"Encaenium","text":"The effect lasts for Verve Phases."},{"label":"Rite","text":"The effect is permanent."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "malignant_shade": {
    title: "Malignant Shade",
    actionType: "Cast",
    description: "You conjure a shadow that will bind itself to the shadow of a specific living creature for Verve Pulses. To do so, you must be able to distinguish that creature’s shadow from its surroundings. The creature will suffer a -2d penalty to all actions and saves until the shadow leaves it.",
    extras: [{"label":"Encænium","text":"The penalty is increased to -4d."},{"label":"Rite","text":"The penalty is increased to -4d and the effect is permanent."},{"label":"Surge","text":"The target loses one Vitality and Mana per Pulse per six additional Mana spent."}]
  },
  "umbral_passage": {
    title: "Umbral Passage",
    actionType: "Cast",
    description: "The caster can meld into and reappear anywhere no farther than thrice your Verve hexes away within a contiguous shadow. Distance should be calculated along the surface of the shadow. For example, one hex over and three hexes up a cliff would equal four hexes of distance.",
    extras: [{"label":"Encænium","text":"The range of the spell is increased to one day’s travel."}]
  },
  "living_shadow": {
    title: "Living Shadow",
    actionType: "Cast",
    extras: [{"label":"Encaenium","text":"You bring into being a living shadow for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "commodity_shade": {
    title: "Commodity: Shade",
    actionType: "Cast",
    extras: [{"label":"encænium","text":"Through the use of ritual stones, you can cover a circular area up to thrice your Verve hexes in diameter in conjured shade for ¼ phase. The spell typically pays thrice your Verve Laria."}]
  },
  "jetstream": {
    title: "Jet Stream",
    actionType: "Cast; Attack",
    description: "You conjure a fistful of water which can be shot at high pressure dealing Verve + Rank points of damage to every target in a direct line. It may damage the same target more than once in the case of multi-hex creatures. Each time the jet passes through a hex of a target it loses three points of damage from the initial rolled amount.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "water_shield": {
    title: "Water Shield",
    actionType: "Cast",
    description: "You envelop yourself in a cocoon of rushing water which allows you to change Blank Results to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> and makes you immune to Fire, Acid, and Frost attacks for Verve Pulses.",
    extras: [{"label":"Surge","text":"Change up to one Blank Result to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> instead per six additional Mana spent."}]
  },
  "commodity_water": {
    title: "Commodity: Water",
    actionType: "Cast",
    extras: [{"label":"encænium","text":"Create an amount of potable water worth thrice your Verve Laria."}]
  },
  "living_water": {
    title: "Living Water",
    actionType: "Cast",
    extras: [{"label":"Encænium","text":"You bring into being a water elemental for one phase whose rank cannot exceed your own and who will follow all commands. So long as the effect is active, your Mana is reduced by eight points."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "detect_magic": {
    title: "Detect Magic",
    description: "You see magical emanations as a glow visible only to you from the item or person. You can tell the school of magic through study."
  },
  "detect_thoughts": {
    title: "Detect Thoughts",
    actionType: "Cast; Skill Check [Acuity]",
    description: "You make a Skill Check against an intelligent target. The better the Check, the more you learn.\n\n●Their current mood (TN 1)\n●Isolated, single-word, conscious thoughts (TN 2)\n●Isolated, single-phrase, conscious thoughts (TN 3)\n●Their complete conscious thoughts (TN 4)\n●Subconscious thoughts and desires (TN 5\n●A random memory (TN 6)\n●A memory of your choosing (TN 7)",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "locate": {
    title: "Locate",
    actionType: "Cast; Hidden Check [Acuity]",
    extras: [{"label":"Encænium","text":"This spell uses either the magical Law of Contagion (Once together, always together) or that of Sympathy (extreme similarity) to determine the existence or location of some-body/-thing. You must have in your possession an item (focus) that is somehow intimately related to what you are seeking (target). The weaker the relationship between your focus & your target, the harder it is to find the target. If successful, the LM will tell you in which direction (including up and down) the target is from you and whether it is within one campaign hex—one day’s travel—of you. A small portion of the focus is destroyed by the spell."},{"label":"Rite","text":"You are given the exact distance to your target anywhere in the Crystal Sphere."}]
  },
  "analyze": {
    title: "Analyze",
    actionType: "Cast; Skill Check [Acuity]",
    extras: [{"label":"Encaenium","text":"You make a Skill Check on a single item. The better the Check, the more you learn.\n\n●Number of Virtues (TN 1)\n●School of Magic (TN 2)\n●Virtue Name (TN 3)\n●Effects (TN 4)\n●Command Words (TN 5)\n●Arcane Signature (TN 6)"},{"label":"Rite","text":"You learn the entire history of the object."}]
  },
  "augury": {
    title: "Augury",
    description: "You are occasionally made aware of certain omens such as an animal crossing your path or a particular number recurring."
  },
  "anthropomancy_occult": {
    title: "Anthropomancy [Occult]",
    description: "Discern the answer to a specific question through the vivisection of an anthropoid."
  },
  "astromancy": {
    title: "Astromancy",
    description: "You read the stars to reveal major phenomena or happenings within the Crystal Sphere. This can include things of a mundane nature, such as storms and political upheavals, and things of divine importance, such as a Grand Conjunction."
  },
  "bibliomancy": {
    title: "Bibliomancy",
    description: "Find the answer to a specific question by opening a book and reading a line at random."
  },
  "cartomancy": {
    title: "Cartomancy",
    description: "You reveal one or more tarot cards to provide a target insight and guidance."
  },
  "chiromancy": {
    title: "Chiromancy",
    description: "You read the target’s palm to reveal their future."
  },
  "crystallomancy": {
    title: "Crystallomancy",
    description: "You gaze into your crystal ball or some other transparent surface to discern pertinent information about a specified goal."
  },
  "osteomancy": {
    title: "Osteomancy",
    description: "You cast bones or other curios upon the ground to discern the relative danger of two or more paths."
  },
  "oneiromancy": {
    title: "Oneiromancy",
    description: "You analyze the target’s dreams to reveal something of their past, present, or future."
  },
  "whispering_leaves": {
    title: "Whispering Leaves",
    actionType: "Cast; Skill Check [Verve]",
    description: "By listening to the surrounding plants for several Pulses, you know about springs, caves, villages, etc. within one day’s travel. For specific knowledge, roll against a TN determined by your LM.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "summon_animal": {
    title: "Summon Animal",
    actionType: "Cast; Skill Check [Verve]",
    description: "You call to you an animal of some kind or one of your enthralled animals. For a specific type of animal that is not already enthralled, roll against a TN determined by your LM.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "speak_with_animal": {
    title: "Speak With Animal",
    actionType: "Cast",
    description: "You are able to understand and be understood by the target animal through steady, direct contact. Once contact is lost, the spell is broken.",
    extras: [{"label":"Word","text":"This spell no longer requires contact but must be channeled."},{"label":"Rite","text":"The effect is permanent and no longer requires contact."}]
  },
  "barkskin": {
    title: "Barkskin",
    actionType: "Cast",
    description: "Thick bark covers your body increasing your DR by your Verve for 12 Pulses.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "enthrall_animal": {
    title: "Enthrall Animal",
    actionType: "Cast; Skill Check [Verve]",
    description: "Make a servant of the target animal through steady, direct contact rendering it loyal until death. If the target passes a Verve save, the spell fails and the animal becomes hostile. You can only enthrall up to your Rank creatures, and enthralled creatures cannot be dismissed, only killed.",
    extras: [{"label":"Word [Calm Animal]","text":"So long as the target animal has not been harmed by you or those it may associate with you, you can lessen the animal’s aggression. If the target passes a Verve save, the spell has no effect."}]
  },
  "animal_form": {
    title: "Animal Form",
    actionType: "Cast",
    description: "You transform into your animal form for one phase or until dismissed taking on all physical Aspects of that animal, but retaining your mental Aspects. The form you have, and will have throughout the game, is determined when you acquire this skill. Since casting requires speaking and sometimes gesticulating, the only animal forms capable of casting are those capable of speech, and they are limited to Words only.",
    extras: [{"label":"Encænium","text":"You transform into the dire version of your animal form (max physical Aspects)."}]
  },
  "wall_of_thorns": {
    title: "Wall Of Thorns",
    actionType: "Cast; Attack",
    description: "You call forth the surrounding vegetation to assemble itself into a barrier two-hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. Targets caught within the wall are dealt Verve + Rank dice of damage and are entangled. They are dealt a further Verve + Rank dice of damage each time they attempt to move or escape. The effect lasts for Verve Pulses.",
    extras: [{"label":"Channel","text":"Your wall writhes dealing an additional Verve + Rank dice of damage per Pulse to all targets within and entangles all non-entangled targets inside."},{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "entangle": {
    title: "Entangle",
    actionType: "Cast; Skill Check [Verve]",
    description: "By laying your hands upon the ground and channeling Mana, you cause the surrounding vegetation to rapidly grow hardy and entangle all targets within a three-hex radius circle. Targets must pass a Dexterity save to avoid becoming entangled. If a disentangled combatant is within the affected area, they must save against the entanglement before taking any action.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "bless": {
    title: "Bless",
    actionType: "Cast; Skill Check [Verve]",
    description: "You bestow the blessing of your deity upon one item. The effect of the blessing differs on a case by case basis as determined by the LM. Usually, blessed objects have minor curative properties and are anathema to the undead. Blessed soil prevents undead from trespassing unless they pass a Verve save. Blessings last for a number of Pulses equal to your Rank.",
    extras: [{"label":"Encænium","text":"Saving throws against your blessing are rolled twice and worse roll is taken. Blessings last a number of phases equal to your Rank."},{"label":"Rite","text":"Your blessing is permanent."}]
  },
  "blur": {
    title: "Blur",
    actionType: "Cast; Skill Check [Verve]",
    description: "Your indistinct features and outline make you more difficult to hit, applying disadvantage to all attacks made against you. The effect is only applied if your foe can see you. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "invisibility": {
    title: "Invisibility",
    actionType: "Cast; Skill Check [Verve]",
    description: "Upon touch, the target of this spell becomes completely invisible—though it’s magical emanation is still detectable—for Verve Pulses. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "change_render_image": {
    title: "Change Render Image",
    actionType: "Cast; Skill Check [Verve]",
    description: "Create an illusory image contained within a hemisphere of up to Verve hexes in diameter that either exists on its own or disguises something for Verve Pulses. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "change_render_sound": {
    title: "Change Render Sound",
    actionType: "Cast; Skill Check [Verve]",
    description: "Change, silence, create, or contain noise within an hemisphere of up to Verve hexes in diameter for up to Verve Pulses.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "fearsome_form": {
    title: "Fearsome Form",
    actionType: "Cast; Skill Check [Verve]",
    description: "You appear to all onlookers as the thing they most fear for Verve Pulses. Affected targets must pass a Verve save or become panicked. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "alluring_form": {
    title: "Alluring Form",
    actionType: "Cast; Skill Check [Verve]",
    description: "You appear to all onlookers as the thing they most desire for Verve Pulses. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "impersonate": {
    title: "Impersonate",
    actionType: "Cast; Skill Check [Verve]",
    description: "The target is able to take on the physical features—look, sound, and feel—of another creature within one size category of their own for Verve phases. This spell is confronted by Disbelieve Illusion.",
    extras: [{"label":"Rite","text":"The effect is permanent."}]
  },
  "mandatum_divinum": {
    title: "Mandatum Divinum",
    description: "You invoke sanctuary for you and your party. Fellow worshippers who ignore your Mandatum forfeit the protection of your god and can now be targeted by Temple spells."
  },
  "mirage": {
    title: "Mirage",
    actionType: "Cast; Skill Check [Verve]",
    description: "You make a large area look how you want it to. To prepare this spell, you must enchant several identical items and then use those items to mark the perimeter. The ritual stones of your perimeter must be no farther than Verve hexes from the next nearest one. The ritual stones can neither be moved nor destroyed until the spell is dispelled. This spell is confronted by Disbelieve Illusion."
  },
  "manaburst": {
    title: "Manaburst [Word; Rank I]",
    actionType: "Cast; Attack",
    description: "You send out a shockwave of mana that deals Verve + Rank dice of damage to all targets within one hex of you."
  },
  "mana_sting": {
    title: "Mana Sting [Word; Rank II]",
    actionType: "Cast; Attack",
    description: "You imbue your next melee strike with Verve dice of damage. The effect is lost if not used immediately."
  },
  "mana_bullet": {
    title: "Mana Bullet [Word; Rank III]",
    actionType: "Cast; Attack",
    description: "You imbue your next ranged strike with Verve dice of damage. The effect is lost if not used immediately."
  },
  "manawall": {
    title: "Manawall [Word; Rank IV]",
    actionType: "Cast",
    description: "You create a hemisphere of mana centered on yourself whose radius is Verve hexes. The Manawall lasts for Verve Pulses and moves with you. No creature with Mana or enchanted object can pass through your wall."
  },
  "mounted_attack": {
    title: "Mounted Attack",
    description: "You are able to attack from beastback so long as you are proficient with that weapon."
  },
  "beast_attack": {
    title: "Beast Attack",
    description: "Direct your mount to trample, bite, or gore your foe."
  },
  "equestrian_tactics": {
    title: "Equestrian Tactics",
    summary: "Activate one of the following skills from beastback:",
    includes: ["caracole", "charging_overrun", "volte"]
  },
  "caracole": {
    title: "Caracole",
    actionType: "Move; Attack",
    description: "Direct your mount with your knees, to circle a target while you fire upon it, denying melee access to yourself or your mount."
  },
  "charging_overrun": {
    title: "Charging Overrun",
    actionType: "Move; Attack(s)",
    description: "Run down enemies from beastback. When you declare that you are charging, you targets must pass an immediate Verve Confrontation or become panicked. If they fail, they must attempt a Jump or Run Check confronted by your Equestrianism to escape your trajectory. If they pass, the attack is negated and you ride past them; if they fail, you and your beast are granted a single strike each for which the targets are at disadvantage. If they pass the Verve Confrontation, and regardless of whether they have already acted, they can invoke Total Defense, stand their ground, or otherwise act however they wish."
  },
  "volte": {
    title: "Volte",
    actionType: "Move; Attack",
    description: "Direct your mount to pivot from a standstill such that you and it can attack a foe at your flank."
  },
  "patron_deity": {
    title: "Patron Deity",
    description: "You can pray to your patron deity for strength and guidance. If and how your deity responds is up to the LM, though seldom—if ever—are responses conspicuous. Patron deities include but are not limited to the following: Day, Night, Ver, Aestas, Autumnus, Hiems, The Sea Lord, The Fire God, The Earth Goddess, The Wind Goddess, and The Shadow King."
  },
  "pugil_weapons_proficiency": {
    title: "Pugil Weapons Proficiency",
    actionType: "Attack",
    description: "You are proficient with pugil weapons. You can take two pugil strikes for each attack action so long as each strike comes from a different weapon or from a different part of the weapon."
  },
  "quickness_of_body": {
    title: "Quickness Of Body",
    description: "Reroll all Blank Results once when rolling for initiative and are considered proficient when rolling Dexterity, Health, or Strength saves."
  },
  "opportune_strike": {
    title: "Opportune Strike",
    actionType: "Move",
    description: "By holding your initiative, you can wait for your opponent to mistep before striking. If your opponent misses you, you are granted an attack or Skill Check. For every point your Avoidance exceeded your opponent's strike, add one <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to your roll."
  },
  "improved_sanctum": {
    title: "Improved Sanctum",
    description: "Foes can no longer attempt a Verve save to attack you."
  },
  "indomitable": {
    title: "Indomitable",
    description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to all Verve saves and Confrontations."
  },
  "true_abjuration": {
    title: "True Abjuration",
    description: "Abjure Energy and Abjure Wounds now provide immunity to their respective damage types, and Abjure Death now grants the target an additional <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to all Avoidance rolls."
  },
  "improved_force": {
    title: "Improved Force",
    description: "Change all Blank Results to <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when casting Dispel Magic, Arcane Dart, Arcane Lock, Shockwave, or Arcane Vortex."
  },
  "inexhaustible": {
    title: "Inexhaustible",
    description: "Reroll all Blank Results once on all Acuity saves."
  },
  "true_force": {
    title: "True Force",
    description: "You no longer change <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking with Arcane Dart or Vortex."
  },

  // ── COMPOSITE / MULTI-SKILL PACKAGE MILESTONES ──
  "butcher_grow_crops": {
    title: "Butcher & Grow Crops",
    summary: "You can acquire food for a number of size-B creatures equal to your Skill Check.",
    includes: ["butcher", "grow_crops"]
  },
  "hunt_forage": {
    title: "Hunt & Forage",
    summary: "You can hunt and forage for a number of size-B creatures equal to your Skill Check.",
    includes: ["hunt", "forage"]
  },
  "use_make_rope": {
    title: "Use & Make Rope",
    summary: "You are proficient in all things to do with rope.",
    includes: ["use_rope", "make_rope"]
  },
  "run_charge": {
    title: "Run & Charge",
    summary: "You can cover great distances quickly.",
    includes: ["run", "charge"]
  },
  "balance_climb_jump_swim": {
    title: "Balance, Climb, Jump, & Swim",
    summary: "You are proficient in all things athletic.",
    includes: ["balance", "climb", "jump", "swim"]
  },
  "coerce_intimidate": {
    title: "Coerce & Intimidate",
    summary: "You are able to persuade others through the threat of force.",
    includes: ["coerce", "intimidate"]
  },
  "interrogate_torture": {
    title: "Interrogate & Torture",
    summary: "You know how to get information out of a captive.",
    includes: ["interrogate", "torture"]
  },
  "empathy_discern_lie": {
    title: "Empathy & Discern Lie",
    summary: "Your gut instinct about people is seldom wrong.",
    includes: ["empathy", "discern_lie"]
  },
  "listen_feel_search_spot_smell_taste": {
    title: "Listen, Feel, Search, Spot, Smell, & Taste",
    summary: "You are proficient at noticing things.",
    includes: ["listen", "feel", "search", "spot", "smell", "taste"]
  },
  "hide_sneak": {
    title: "Hide & Sneak",
    summary: "You are proficient in avoiding notice.",
    includes: ["hide", "sneak"]
  },
  "pick_locks_set_disarm_traps": {
    title: "Pick Locks & Set/Disarm Traps",
    summary: "You are proficient in manipulating fine mechanics.",
    includes: ["pick_locks", "set_traps", "disarm_traps"]
  },
  "avoidance_total_defense_positioning_shield_bash": {
    title: "Avoidance, Total Defense, Positioning, & Shield Bash",
    summary: "You are proficient in avoiding harm.",
    includes: ["avoidance", "total_defense", "positioning", "shield_bash"]
  },
  "arcana_new_language": {
    title: "Arcana & New Language",
    summary: "You are an initiate of the Guild Esoteric.",
    includes: ["arcana", "new_language"]
  },
  "theology_patron_deity_mandatum_divinum_bless_new_language": {
    title: "Theology, Patron Deity, Mandatum Divinum, Bless, & New Language",
    summary: "You are an acolyte of the Temple.",
    includes: ["theology", "patron_deity", "mandatum_divinum", "bless", "new_language"]
  },
  "divine_wrath": {
    title: "Divine Wrath",
    summary: "You call upon the power of your patron deity to smite your target.",
    includes: ["blinding_presence", "pall_of_darkness", "true_lightning", "pillar_of_flame", "thunderous_roar", "blizzard", "drown", "immolate", "entomb", "tornado", "enshadow"]
  },
  "wyrdsinger": {
        title: "Wyrdsinger [Incantation]",
        actionType: "Cast; Skill Check [Verve]",
        summary: "Upon making a performance Check, you can activate one or more of the following effects for Verve Pulses. The combined TNs of all effects produced cannot exceed your Skill Check.",
        includes: ["wyrd_control", "luck_is_what_you_make_it", "luck_be_with_you", "lucky_hit", "sucks_to_be_you", "lucky_bastard"]
    },
    "wyrd_control": {
        title: "Wyrd Control",
        description: "TN 1: Targets can change one Blank Result to a <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> or one <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to a Blank Result per roll. This can be activated multiple times."
    },
    "luck_is_what_you_make_it": {
        title: "Luck Is What You Make It",
        description: "TN 2: Targets can change all <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> for free."
    },
    "luck_be_with_you": {
        title: "Luck Be With You",
        description: "TN 3: All targets gain or lose your Rank points of Luck. This can be activated multiple times."
    },
    "lucky_hit": {
        title: "Lucky Hit",
        description: "TN 4: Targets gain a bonus amount of dice equal to their Luck on a single roll."
    },
    "sucks_to_be_you": {
        title: "Sucks to be You!",
        description: "TN 5: Designated targets change all <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>."
    },
    "lucky_bastard": {
        title: "Lucky Bastard",
        description: "TN 6: Targets can change one <img src='images/WyrdencWhite.png' alt='Wyrd' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> for free. This can be activated multiple times."
    },
    "discipline_acid": {
        title: "Discipline [Acid]",
        summary: "You can weave acid from the aether.",
        includes: ["acid_splash", "acid_spray", "acid_rain", "commodity_acid"]
    },
    "discipline_air": {
        title: "Discipline [Air]",
        summary: "You can weave air from the aether.",
        includes: ["bubble", "down_draft", "gust_of_wind", "wall_of_wind", "living_air"]
    },
    "discipline_earth": {
        title: "Discipline [Earth]",
        summary: "You can weave earth from the aether.",
        includes: ["stone_fist", "rend_earth", "stone_wall", "living_stone", "commodity_earth"]
    },
    "discipline_ice": {
        title: "Discipline [Ice]",
        summary: "You can weave ice from the aether.",
        includes: ["icicle", "ice_armor", "ice_wall", "commodity_ice"]
    },
    "discipline_umbra": {
        title: "Discipline [Umbra]",
        summary: "You can weave umbra from the aether.",
        includes: ["umbral_blade", "malignant_shade", "umbral_passage", "commodity_shade", "living_shadow"]
    },
    "discipline_water": {
        title: "Discipline [Water]",
        summary: "You can weave water from the aether.",
        includes: ["jetstream", "water_shield", "commodity_water", "living_water"]
    },
  "clairvoyance": {
    title: "Clairvoyance",
    summary: "Action Type: Skill Check [Acuity]\n\nWhen you acquire this skill, you must choose two of the methods listed below; when practicing clairvoyance, you may use only those two. The occult methodology is available, but it is also outlawed. The insight acquired depends on your methodology, and the quality of the insight depends on your Skill Check.\n\n●Misleading or false (TN 1)\n●Only half relevant (TN 3)\n●Vague and limited (TN 5)\n●Vague & nuanced (TN 7)\n●Specific but limited (TN 9)\n●Specific & nuanced (TN 11)",
    includes: ["augury", "anthropomancy_occult", "astromancy", "bibliomancy", "cartomancy", "chiromancy", "crystallomancy", "osteomancy", "oneiromancy"]
  },
  "manaburst_mana_sting_mana_bullet_manawall": {
    title: "Manaburst, Mana Sting, Mana Bullet, & Manawall",
    summary: "You have become or have always been highly attuned to the Aether, allowing you to control it directly.",
    includes: ["manaburst", "mana_sting", "mana_bullet", "manawall"]
  },
  "spellstorm": {
    title: "Spellstorm",
    summary: "You have mastered the art of mixing your battle magics. All Spellstorms must be channeled and cover a column whose height and diameter is equal to three-hexes. For the purposes of vulnerabilities, immunities, and resistances, each damage type accounts for ½ of the damage.",
    includes: ["cinder_storm", "blackout_blizzard", "eclipse", "voidstorm", "gloomthunder", "hailfire", "solar_tempest", "firestorm", "pyroclasm", "whiteout_blizzard", "froststorm", "avalanche", "fulgent_tempest", "photic_storm", "thunderstorm"]
  },
  "spell_fusion": {
    title: "Spell Fusion",
    actionType: "Cast; Attack",
    summary: "Cast any of the following spells so long as you have the requisite discipline skills.",
    includes: ["caustic_fog", "stonefist_modified", "icicle_modified", "umbral_blade_modified", "jetstream_modified", "sandstorm", "hailstorm", "living_fog", "hurricane", "permafrost", "malignant_shade_modified", "geyser", "black_ice", "slurry", "quagmire"]
  },
  "deific_boon": {
    title: "Deific Boon",
    summary: "You gain a deific boon depending on your patron deity. If your deity is not listed, consult your LM for the details of your boon. Spells granted as deific boon do not require components.",
    includes: ["daylight", "true_darkness", "vernal_warrior", "aestival_warrior", "autumnal_warrior", "brumal_warrior", "salt_sprayed_warrior", "burning_warrior", "stonefist_warrior", "wind_favored_warrior", "umbral_warrior"]
  },
  "curse": {
    title: "Curse",
    actionType: "Cast; Skill Check [Verve]",
    summary: "At the cost of aging yourself, you cause your target to suffer from one of the following effects:",
    includes: ["curse_of_the_evil_eye", "curse_of_wandering", "curse_of_animal_form", "curse_of_sleeping", "curse_of_pain", "curse_of_impairment", "curse_of_infatuation"]
  },

  // ── EPONYMOUS SINGLE-SKILL MILESTONES ──
  "higher_balance_climb_swim_pace": {
    title: "Higher Balance, Climb, & Swim Pace",
    description: "Move ½ pace when balancing, climbing, or swimming."
  },
  "vitality_increase": {
    title: "Vitality Increase",
    description: "Your Vitality is increased by 12 points."
  },
  "regeneration": {
    title: "Regeneration",
    description: "You are considered proficient when rolling for Vitality regeneration."
  },
  "arcane_armor": {
    title: "Arcane Armor",
    actionType: "Cast",
    description: "You are fully enveloped in magical force that adds your Verve to your DR and your Rank to your Crit Count for Verve Pulses.",
    extras: [{"label": "Surge", "text": "Your effective Rank is increased by one per six additional Mana spent."}]
  },
  "picket_line": {
    title: "Picket Line",
    actionType: "Cast",
    description: "You are alerted of hostile creatures of any kind crossing your perimeter. To prepare this spell, you must enchant several ritual stones then use them to create a perimeter such that each stone is within Verve hexes of the next. The ritual stones can neither be moved nor destroyed until the spell is dismissed or dispelled. The effect lasts for Verve phases.",
    extras: [{"label":"Rite","text":"The effect is permanent."}]
  },
  "sanctum": {
    title: "Sanctum",
    actionType: "Cast; Skill Check [Verve]",
    description: "You prevent all foes from attacking you for Verve Pulses unless they pass a Verve save. Directly attacking a foe breaks the effect.",
    extras: [{"label":"Word [Turn Blade]","text":"You can use this skill after you are attacked to automatically avoid. The target must pass a Verve save or suffer Verve + Rank dice of damage."}, {"label": "Surge", "text": "Your cc is increased by one per six additional Mana spent."}]
  },
  "abjure_creature": {
    title: "Abjure Creature",
    actionType: "Cast; Skill Check [Verve]",
    description: "You prevent hostile creatures of any kind from crossing your perimeter unless they pass a Verve save. To prepare this spell, you must enchant several ritual stones then use them to create a perimeter such that each stone is within Verve hexes of the next. The ritual stones can neither be moved nor destroyed until the spell is dismissed or dispelled. The effect lasts for Verve phases.",
    extras: [{"label":"Rite","text":"The effect is permanent."}]
  },
  "abjure_energy": {
    title: "Abjure Energy",
    actionType: "Cast",
    description: "Your target, who must be within thrice your Verve hexes of you, gains resistance (½ damage) to a specified battle magic energy type for Verve Pulses. You can cast this spell multiple times per target, but a new energy type must be chosen.",
    extras: [{"label":"Encænium","text":"Your spell affects Verve targets and lasts for one phase."}, {"label": "Surge", "text": "The conferred Resistance is increased to Immunity for one Pulse per six additional Mana spent."}]
  },
  "abjure_wound": {
    title: "Abjure Wound",
    actionType: "Cast",
    description: "Your target, who must be within thrice your Verve hexes of you, gains resistance (½ damage) to physical damage for Verve Pulses.",
    extras: [{"label":"Encænium","text":"Your spell affects Verve targets and lasts for one phase."}, {"label": "Surge", "text": "The conferred Resistance is increased to Immunity for one Pulse per six additional Mana spent."}]
  },
  "arcane_seal": {
    title: "Arcane Seal",
    actionType: "Cast; Skill Check [Verve]",
    description: "Your target, who must be within thrice your Verve hexes of you, cannot spend any mana. The target is entitled to a Verve save each Pulse to negate.",
    extras: [{"label": "Surge", "text": "Your cc is increased by one per each six additional Mana spent."}]
  },
  "abjure_death": {
    title: "Abjure Death",
    actionType: "Cast",
    description: "For Verve Pulses, if your target suffers mortal damage, they are instead stabilized at Rank points away from death. This happens only once.",
    extras: [{"label": "Rite", "text": "You enchant a Manastone such that if worn, it will stabilize the wearer and heal them an amount of Vitality equal to its stored Mana upon them suffering damage that would have killed them. After taking effect, roll a Hap save, TN 1 per three Mana spent; if you fail, the Manastone explodes."}, {"label": "Surge", "text": "Your effective Rank is double per six additional Mana spent."}]
  },
  "arcane_dart": {
    title: "Arcane Dart",
    actionType: "Cast; Attack",
    description: "Throw a fistfull of arcane force at a target dealing Verve + Rank dice of damage; change all rolled <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>. Only Avoidance dice granted by Arcane Armor can reduce this damage; set each other Avoidance die to a Blank Result.",
    extras: [{"label": "Surge", "text": "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> per each six additional Mana spent."}]
  },
  "arcane_lock": {
    title: "Arcane Lock",
    actionType: "Cast; Skill Check [Verve]",
    description: "You magically affix one touched surface to another.",
    extras: [{"label":"Encænium & Rite","text":"By virtue of being an Encænium or Rite, your Arcane Lock is harder to dispel."}]
  },
  "shockwave": {
    title: "Shockwave",
    actionType: "Cast; Skill Check [Verve]",
    description: "You shove all size C or smaller targets within Verve hexes directly away from you to the point that they are no closer than Verve hexes from you. Any damage suffered because of this spell is considered a calamity. Targets who fail a Dexterity Save are knocked down, whether prone or supine is determined by the LM.",
    extras: [{"label": "Surge", "text": "Targets suffer Verve + Rank dice of damage per six additional Mana spent."}]
  },
  "arcane_wall": {
    title: "Arcane Wall",
    actionType: "Cast",
    description: "An Arcane Wall is an impenetrable force field two hexes tall and 12 + Verve hexes long whose furthest point is no further than thrice your Verve hexes away from you. It takes 12 hexes of wall to completely enclose a seven-hex cluster. The wall lasts for Verve Pulses.",
    extras: [{"label":"Encænium","text":"Your Arcane Wall lasts for Verve phases."},{"label":"Rite","text":"Your Arcane Wall is permanent."}]
  },
  "arcane_vortex": {
    title: "Arcane Vortex",
    actionType: "Cast; Attack",
    description: "You create a three-hex radius maelstrom of arcane force centered on you that deals Verve + Rank dice of damage to all creatures except the caster within for each Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are changed to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>. Only Avoidance dice granted by Arcane Armor can reduce this damage; set each other Avoidance die to a Blank Result. This spell lasts for one Pulse but can be channeled.",
    extras: [{"label": "Surge", "text": "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> per each six additional Mana spent."}]
  },
  "dismiss_undead": {
    title: "Dismiss Undead",
    actionType: "Cast",
    description: "All undead within thrice your Verve hexes suffer from the divine power you hurl at them. Only vivacious undead can attempt a Verve save to negate. Affected undead suffer a number of dice equal to your Verve + Rank of Vitality and Mana damage each Pulse. This spell must be channeled to stay in effect."
  },
  "wraithstrike": {
    title: "Wraithstrike",
    actionType: "Cast",
    description: "You bless your weapon such that it is capable of damaging the target’s Mana. This effect lasts Verve Pulses.",
    extras: [{"label":"Encænium","text":"The effect lasts for one phase."},{"label":"Rite","text":"The effect is permanent."}]
  },
  "divine_judgement": {
    title: "Divine Judgement",
    actionType: "Cast",
    description: "The target gains or loses your Rank number of dice on all Saves for Verve Pulses.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases instead."},{"label":"Rite","text":"The effect is permanent."}]
  },
"blinding_presence": {
    title: "Blinding Presence",
    actionType: "Cast",
    description: "You emit light from your person, blinding all valid targets within a 5-hex radius circle centered on you for as long as you channel the spell.",
    extras: [{"label":"Bonus Spells","text":"Arrow of Light"}]
  },
  "pall_of_darkness": {
    title: "Pall of Darkness",
    actionType: "Cast",
    description: "A darkness falls upon the eyes of your target, rendering him blind and panicked for as long as you channel the spell.",
    extras: [{"label":"Bonus Spells","text":"Malignant Shade; Umbral Blade"}]
  },
  "true_lightning": {
    title: "True Lightning",
    actionType: "Cast; Attack",
    description: "A bolt of lightning from the open sky strikes your target, dealing Verve + Rank dice of Lightning damage. <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are discarded, and <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are changed to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, which inflict Weakness.",
    extras: [{"label":"Bonus Spells","text":"Static Discharge; Static Aura"}]
  },
  "pillar_of_flame": {
    title: "Pillar of Flame",
    actionType: "Cast; Attack",
    description: "You summon a pillar of flame, 3-hexes  in diameter and thrice your Verve hexes tall that lasts for as long as you channel the spell. You can move the pillar up to Verve hexes each Pulse or have it track a valid target.",
    extras: [{"label":"Bonus Spells","text":"Fire Sting; Fire Corona"}]
  },
  "thunderous_roar": {
    title: "Thunderous Roar",
    actionType: "Cast; Attack",
    description: "You let forth a thunderous roar, dazing all valid targets within Verve hexes. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{"label":"Bonus Spells","text":"Transient Noise; Shroud of Thunder"}]
  },
  "blizzard": {
    title: "Blizzard",
    actionType: "Cast; Attack",
    description: "A blizzard swirls around you, numbing all valid targets within a 5-hex radius circle centered on you for as long as you channel the spell.",
    extras: [{"label":"Bonus Spells","text":"Frostbite; Frostshield; Ice Armor; Icicle"}]
  },
  "drown": {
    title: "Drown",
    actionType: "Cast",
    description: "Your target’s lungs are filled with salt water, causing Asphyxiation and Panic for as long as you channel the spell.",
    extras: [{"label":"Bonus Spells","text":"Jet Stream; Water Shield"}]
  },
  "immolate": {
    title: "Immolate",
    actionType: "Cast; Attack",
    description: "Your target bursts into flame, suffering Verve + Rank dice of Fire damage for as long as you channel the spell. <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are discarded, and <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> are changed to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, which inflict Pain, TN Rank, for an amount of Pulses equal to the damage dealt.",
    extras: [{"label":"Bonus Spells","text":"Fire Sting; Fire Corona"}]
  },
  "entomb": {
    title: "Entomb",
    actionType: "Cast",
    description: "The ground opens beneath your size A or B target and closes upon them, causing them to asphyxiate for as long as you channel the spell. One the spell is dismissed, the target is released to the surface. At Rank 3+, you can Entomb size C targets as well.",
    extras: [{"label":"Bonus Spells","text":"Rend Earth; Stone Fist"}]
  },
  "tornado": {
    title: "Tornado",
    actionType: "Cast; Attack",
    description: "A 5-hex radius tornado, centered on you and not affecting the hex you are in, spawns causing the following to occur:\nPulse one: the wind begins to pick up;\nPulse two: all valid targets within a 10-hex diameter circle must pass a TN Rank Balance Check or fall;\nPulse three: targets within the affected area must pass a TN Rank Hap save each Pulse or they are struck with debris, dealing Verve + Rank dice of Bashing, Slashing, or Thrusting damage;\nPulse four: affected targets are lifted from the ground and spun about;\nPulse five: affected targets are thrown Verve hexes in a random direction;\nFor each additional Pulse the spell is channeled, valid targets within thrice your Verve hexes of yourself are assailed with debris; targets must pass a TN Rank Hap save or suffer Verve + Rank dice of Slashing, Bashing, or Thrusting damage.",
    extras: [{"label":"Bonus Spells","text":"Down Draft; Gust of Wind"}]
  },
  "enshadow": {
    title: "Enshadow",
    actionType: "Cast; Attack",
    description: "You enshadow a 5-hex diameter area centered on you for as long as you channel the spell, blinding all valid targets within.",
    extras: [{"label":"Bonus Spells","text":"Malignant Shade; Umbral Blade"}]
  },
"commune": {
    title: "Commune [Rite]",
    actionType: "Cast",
    description: "Ask up to Verve yes-or-no questions of your patron deity. While the LM will answer truthfully, he will also answer literally. Questions that do not fit the format are not answered but still count against the total."
  },
  "mana_shield": {
    title: "Mana Shield",
    description: "You suffer only ½ damage from a single incoming spell or magical effect.",
    extras: [{"label":"Surge","text":"You suffer no damage from incoming spells for one Pulse per six additional Mana spent."}]
  },
  "sense_mana": {
    title: "Sense Mana",
    description: "You can feel the presence of mana and magic. The closer it is, the stronger it feels. No other information is provided."
  },
  "rend_mana": {
    title: "Rend Mana",
    actionType: "Cast; Skill Check [Verve]; Attack",
    description: "You inflict Verve + Rank dice of Mana damage to a target. The target is entitled to a Verve save to negate. Alternatively, you can use this skill to remove a single virtue by removing an amount of Mana equal to its cost.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "private_hallway": {
    title: "Private Hallway",
    actionType: "Cast",
    description: "Create a hallway one hex long through anything except lead, gold, or the Crystal Sphere by laying hands upon it. This hallway can go in any direction and stays open for Verve Pulses or until the spell is dismissed. Only you can pass through the hallway. If caught within the hallway when it is collapsed, targets suffer Verve + Rank points of Vitality damage and are ejected from whichever open side they’re nearest.",
    extras: [{"label":"Surge","text":"The length is increased by one hex per six additional Mana spent."}]
  },
  "private_chest": {
    title: "Private Chest",
    actionType: "Cast",
    description: "Summon your private chest which can be accessed for ¼ phase or until dismissed. Your private chest is 3’x2’x1’ and capable of storing a number of small inanimate items equal to the Adjust Value."
  },
  "summon_spirit": {
    title: "Summon Spirit",
    actionType: "Cast; Skill Check [Verve]",
    description: "You must first create a summoning circle that prevents the passage of spirits unless they pass a Verve save. Then, you call forth a spirit. What responds to your call–ghost, wraith, or banshee–is determined by the LM. For a specific type of spirit, roll against a TN determined by the LM.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "trap_soul": {
    title: "Trap Soul",
    actionType: "Cast; Skill Check [Verve]",
    description: "You enchant a soul stone to react to your command word. After an enemy has been slain or rendered unconscious—not sleeping—uttering this command word while the enemy and the soul stone are within one hex of each other traps the soul within the stone. The target is entitled to a Verve save to resist.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "summon_pneumon": {
    title: "Summon Pneumon",
    actionType: "Cast; Skill Check [Verve]",
    description: "You must first create a circle that prevents the passage of a specific type of pneumon unless they pass a Verve save. Then, you call forth a pneumon of no higher rank than your own. What type responds to your call is determined by the LM. For a specific type and rank of pneumon, roll against a TN determined by the LM.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "bind_pneumon_spirit": {
    title: "Bind Pneumon/Spirit",
    actionType: "Cast; Skill Check [Verve]",
    description: "You command a pneumon or spirit to serve you for Verve phases. The target is entitled to a Verve save to resist.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "possess_other": {
    title: "Possess Other",
    actionType: "Cast; Skill Check [Verve]",
    description: "You send your mind and part of your spirit into a living target so as to take control of their body for Verve Pulses. You only take with you half of your Mana. Once in control, you may move beyond the range restriction of spells. Your body is considered unconscious for the duration of the spell. The target is entitled to a Verve save each Pulse to expel your spirit.",
    extras: [{"label":"Encænium","text":"The effect lasts for Verve phases and Verve saves are only made once per phase."}, {"label":"Rite","text":"Your entire mind and spirit enters your target’s body. The target’s mind and spirit are forced out and will enter your former body."}, {"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "private_sanctum": {
    title: "Private Sanctum",
    actionType: "Cast",
    description: "Summon a doorway to your private sanctum. Only you can enter your private sanctum, and nothing not originally belonging to your private sanctum can be stored there. Likewise, nothing belonging to your private sanctum can be removed. Your private sanctum is primarily used for uninterrupted rest, doubling the amount of dice you roll for Mana regeneration. Your private sanctum is dismissed the moment you leave it."
  },
  "phantom_steed": {
    title: "Phantom Steed",
    actionType: "Cast",
    description: "You create a phantom steed for three phases that only you can ride upon. This steed moves at a pace of 60 and is not slowed by difficult terrain. Your phantom steed cannot attack. So long as the steed is in effect, your Mana is reduced by eight points.",
    extras: [{"label":"Rite","text":"The effect is permanent."}, {"label":"Surge","text":"You summon an additional mount which can be ridden by others per six additional Mana spent."}]
  },
  "cooperative_casting": {
    title: "Cooperative Casting",
    actionType: "Cast",
    description: "So long as all casters involved have both this skill and the cast skill being performed, you can cast it cooperatively. When two or more mages cast cooperatively, their Verve are added and the Mana cost is divided equally. What other effects and consequences there are for any individual cast skill is determined by the LM."
  },
  "throw_weapon": {
    title: "Throw Weapon",
    actionType: "Cast; Attack",
    description: "Telepathically launch Rank number of weapons or one large object whose Height x Surface Area is no larger than your Rank hexes at one or more targets, using your Verve as the Governing Aspect of the Attack; Large, non-weapon objects have a Bonus of 6 x Hex of material. Weapons will continue to attack the targets from all directions for Verve Pulses rerolling <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> instead of modifying them.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "etch_rune": {
    title: "Etch Rune",
    actionType: "Cast; Attack",
    description: "You create a rune and charge it with a spell you know by channeling Mana into it. You must channel into it three times the Mana it will output. When you create the rune, you must also scribe into it the triggering condition: command, destruction, manipulation, or proximity. The range that the rune can detect and affect is six times your Verve hexes from itself, and attacks issuing from the rune reroll <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> instead of modifying them..",
    extras: [{"label":"Rite","text":"The rune recharges over the course of three days."}, {"label":"Surge","text":"Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Attacks and Checks issued by the rune per 18 additional Mana spent."}]
  },
  "levitate": {
    title: "Levitate",
    actionType: "Cast",
    description: "You cause yourself to float above the ground. You can raise or lower up to Verve hexes per Move action for 12 Pulses.",
    extras: [{"label":"Surge","text":"Your Levitate Pace is increased by Verve per six additional Mana spent."}]
  },
  "alter_speed": {
    title: "Alter Speed",
    actionType: "Cast",
    description: "You either inflict Disadvantage or grant Advantage to your target's Run Checks for 12 Pulses, adjusting their Charge bonus by Rank points.",
    extras: [{"label":"Surge","text":"Double your effective Rank per six additional Mana spent."}]
  },
  "force_choke": {
    title: "Force Choke",
    actionType: "Cast; Skill Check [Verve]",
    description: "You telekinetically choke a target, dealing Asphyxiation damage (as defined in the Creature Compendium) and prevent the target from moving unless he passes a Strength save, which only allows him to move up to ¼ pace. This skill must be channeled.",
    extras: [{"label":"Surge","text":"Your cc and channel cost are increased by one per six additional Mana spent."}]
  },
  "stabilize": {
    title: "Stabilize",
    actionType: "Cast",
    description: "Through steady, skin-on-skin contact, you stabilize actively dying characters.",
    extras: [{"label":"Word","text":"This spell no longer requires contact."}, {"label":"Encænium","text":"You prevent the body of someone or something from rotting for one day."}]
  },
  "heal_wounds": {
    title: "Heal Wounds",
    actionType: "Cast",
    description: "Target recovers Verve + Rank points of Vitality.",
    extras: [{"label":"Encænium","text":"Heal Verve targets at once so long as they are no farther than thrice your Verve hexes from you."}, {"label":"Rite","text":"The target of your spell recovers one lost Aspect point or one body part."}, {"label":"Surge","text":"Make a Verve Save, TN8 minus two per six additional Mana spent beyond the first Surge, to purify your target in addition to healing them."}]
  },
  "inflict_wounds": {
    title: "Inflict Wounds",
    actionType: "Cast; Skill Check [Verve]; Attack",
    description: "Inflict Verve + Rank dice of damage to a target’s Vitality. This spell is confronted by a Health save.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "purify": {
    title: "Purify",
    actionType: "Cast; Skill Check [Verve]",
    extras: [{"label":"Encænium","text":"You cure a single disease or toxin. Your familiarity with the disease/toxin determines the TN."}]
  },
  "resurrection": {
    title: "Resurrection",
    actionType: "Cast; Skill Check [Verve]",
    description: "You bring a dead thing back to life contingent upon a Verve Save who's TN is equal to the amount of damage beyond death their body suffered. Each phase of rot, the TN is increased by one.",
    extras: [{"label":"Surge","text":"Your cc is increased by one per six additional Mana spent."}]
  },
  "improved_sanctum": {
    title: "Improved Sanctum",
    description: "Foes can no longer attempt a Verve save to attack you."
  },
  "true_abjuration": {
    title: "True Abjuration",
    description: "Abjure Energy and Abjure Wounds now provide immunity to their respective damage types, and Abjure Death now grants the target an additional <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to all Avoidance rolls."
  },
  "improved_force": {
    title: "Improved Force",
    description: "You no longer change <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking with Arcane Dart or Vortex."
  },
  "inexhaustible": {
    title: "Inexhaustible",
    description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Mana Regen and all Acuity Saves to stay conscious."
  },
  "true_force": {
    title: "True Force",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking with Arcane Dart or Vortex."
  },
"cinder_storm": {
        title: "Cinder Storm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of darkness/fire damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Pain, TN Rank, for an amount of Pulses equal to the damage dealt and induce Panic.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
"blackout_blizzard": {
        title: "Blackout Blizzard",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of darkness/frost damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> numb the target and induce Panic.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
"eclipse": {
        title: "Eclipse",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of darkness/light damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target and induce Panic.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
"voidstorm": {
        title: "Voidstorm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of darkness/lightning damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> weaken the target and induce Panic.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
"gloomthunder": {
        title: "Gloomthunder",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of darkness/thunder damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> daze the target and induce Panic.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
"hailfire": {
        title: "Hailfire",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of fire/frost damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt and numb the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "solar_tempest": {
        title: "Solar Tempest",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of fire/light damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt and blind the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "firestorm": {
        title: "Firestorm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of fire/lightning damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt and weaken the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "pyroclasm": {
        title: "Pyroclasm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of fire/thunder damage per Pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict pain, TN Rank, for an amount of Pulses equal to the damage dealt and inflict Daze.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "whiteout_blizzard": {
        title: "Whiteout Blizzard",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of frost/light damage per Pulse; Crits numb and blind the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "froststorm": {
        title: "Froststorm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of frost/lightning damage per Pulse; Crits numb and weaken the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "avalanche": {
        title: "Avalanche",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of frost/thunder damage per Pulse; Crits inflict Numb and Daze.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "fulgent_tempest": {
        title: "Fulgent Tempest",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of light/lightning damage per Pulse; Crits blind and weaken the target.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "photic_storm": {
        title: "Photic Storm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of light/thunder damage per Pulse; Crits inflict Blind and Daze.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "thunderstorm": {
        title: "Thunderstorm",
        action_type: "Cast",
        description: "All within suffer Verve + Rank dice of lightning/thunder damage per Pulse; Crits inflict Weakness and Daze.",
        extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
  "larger_effect": {
    title: "Larger Effect",
    description: "The diameter and height of your spellstorm increases to five-hexes."
  },
  "largest_effect": {
    title: "Largest Effect",
    description: "The diameter and height of your spellstorm increases to seven-hexes."
  },
  "transmutation": {
    title: "Transmutation",
    actionType: "Cast",
    description: "Change up to your Rank pounds of non-living and non-magical matter into the matter of one of your Disciplines.",
    extras: [{ label: "Rite", text: "You affect up to your Rank Hexes of matter." }]
  },
   "caustic_fog": {
    title: "Caustic Fog",
    description: "Conjure and atomize enough acid to cover all hexes within a column whose height and diameter is equal to seven-hexes dealing Verve + Rank dice of acid damage—which lingers—to all targets within. Each Pulse, your Caustic Fog deals -4d damage until no further damage can be dealt. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap Save negates.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "stonefist_modified": {
    title: "Stonefist [Modified]",
    description: "Your Stonefist spell melts into a pool of acid after knocking foes over. All targets within the affected area suffer Verve + Rank dice of acid damage per pulse or half that much if they are standing. The pool of acid neutralizes in Verve Pulses. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap Save negates."
  },
  "icicle_modified": {
    title: "Icicle [Modified]",
    description: "Your Icicle spell is now frozen acid which rapidly melts after being thrown, dealing an additional Verve + Rank dice of acid damage. This secondary damage cannot be avoided."
  },
  "umbral_blade_modified": {
    title: "Umbral Blade [Modified]",
    description: "The damage of your Umbral Blade now lingers. Each Pulse, the lingering effect deals -1d damage until no further damage can be dealt."
  },
  "jetstream_modified": {
    title: "Jetstream [Modified]",
    description: "Your Jetstream now deals lingering acid damage. Each Pulse, your Jetstream deals -3d damage until no further damage can be dealt. Each time acid damage is applied, all weapons and gear held or worn by the target are damaged; TN 1 Hap Save negates."
  },
  "sandstorm": {
    title: "Sandstorm",
    description: "Cover a column whose diameter and height is equal to seven-hexes with a violent sandstorm which lasts for Verve Pulses. All creatures caught within suffer Verve + Rank dice of damage per pulse unless they hunker down. When making a move action, the target must choose a random direction and can only traverse one hex. Each subsequent move action, the target must pass a TN Rank Direction Sense Check or randomly choose their direction again.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "hailstorm": {
    title: "Hailstorm",
    description: "Cover a column whose diameter and height is equal to seven-hexes with a violent hailstorm which lasts for Verve Pulses. All creatures caught within suffer Verve + Rank dice of damage per pulse; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> inflict Daze.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "living_fog": {
    title: "Living Fog",
    description: "Cover a column whose diameter and height is equal to seven-hexes with a thick, swirling fog for Verve Pulses preventing all within from seeing beyond the hex they occupy. Inside of the fog is a number of living fog equal to your Rank whose Rank cannot exceed your own. They are undetectable so long as they remain inside of the fog. Targets fleeing the fog must pass a Direction Sense Check, TN Rank, to do so and exit from a random point unless their Check is greater than the caster’s Verve.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your effective Rank is increased by one per six additional Mana spent."}]
  },
  "hurricane": {
    title: "Hurricane",
    description: "Cover a column whose diameter and height is equal to seven-hexes with a raging hurricane for Verve Pulses. Inside of the hurricane, flying debris and pelting rain deals Verve + Rank dice of damage per Pulse to all targets therewithin. Hunkering down reduces the damage by ½. Targets must pass a Strength Save to remain afoot and a Balance Save to move; TN Rank for both.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "permafrost": {
    title: "Permafrost",
    description: "You rapidly cover a circular area whose diameter is equal to seven-hexes with enough permafrost to cover the feet of all size C or smaller creatures within. As a Move Action, targets caught are permitted a Strength Save, TN Rank, to break free.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your effective Rank is increased by one per six additional Mana spent."}]
  },
  "malignant_shade_modified": {
    title: "Malignant Shade [Modified]",
    description: "Your Malignant Shade tethers the target to the earth, preventing flight and reducing its pace to one hex."
  },
   "geyser": {
    title: "Geyser",
    description: "A geyser of boiling water erupts from the earth knocking over all targets within a three-hex diameter circle dealing Verve + Rank dice of damage. The target’s position, prone or supine, is determined by the LM. Soaked targets continue to burn suffering 2d damage per pulse for Verve pulses which cannot be avoided.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Burn damage is increased by one per six additional Mana spent."}]
  },
  "black_ice": {
    title: "Black Ice",
    description: "Cover a circular area whose diameter is equal to seven-hexes with effectively invisible ice causing all who trod upon it to pass a Balance Save, TN Rank, or fall—whether supine or prone is determined by the LM. The ice will last until it melts.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your effective Rank is increased by one per six additional Mana spent."}]
  },
  "slurry": {
    title: "Slurry",
    description: "Spray a frozen slurry at all targets in a nine-hex diamond dealing Verve + Rank dice of frost damage and freezing them, rendering them incapable of action. Frozen targets suffer an additional Verve + Rank dice of damage per pulse but are immune to all attacks. Targets are freed after their icy shell is dealt thrice your Verve points of damage or half that amount of bashing or fire damage, or after the occupant passes a Strength Save, TN Rank. Once freed, targets suffer two levels of fatigue until they warm up. All affected hexes remain visibly frozen and slick until the ice melts away. Traversing it at a pace faster than one hex requires a TN Rank Balance Check.",
    extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "quagmire": {
    title: "Quagmire",
    description: "Cover a column whose diameter and height is equal to seven-hexes with an umbral bog for ¼ Phase. Targets can hold their breath for Health Pulses and then must pass a TN 3 Health Save each Pulse or drown, falling unconscious and suffering asphyixation damage each Pulse until rescued. To escape, the target must pass a TN Rank Direction Sense Check each Pulse to swim one hex closer to the edge. Failure places the target in the center of the bog.",
    extras: [{ label: "Rite", text: "The effect is permanent." },{ label: "Surge", text: "Your effective Rank is increased by one per six additional Mana spent."}]
  },
    "daylight": {
        title: "Daylight",
        actionType: "Cast; Skill Check [Verve]",
        description: "You call forth a sphere of daylight and may take one of the following actions:\n\n● Hold: So long as you are holding the sphere, no creature from without can see into the affected area nor can creatures within see out of it. This light impairs all Darkfolk, shadow pnuemons, and all creatures with Darkvision as their primary method of espying by Verve number of dice.\n● Attack: The sphere can be thrown and will explode, dealing Verve + Rank dice of light damage to all creatures within a three-hex radius; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> blind the target.\n● Set: By being thrown upward, the ball will provide daylight for a circular surface area whose radius is equal to thrice your Verve x Rank hexes for Verve phases or until dismissed.",
        extras: [{label: "Rite", text: "Permanently affix the sphere to a location. This provides permanent daylight for a circular surface area whose radius is equal to thrice your Verve x Rank hexes."},{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "true_darkness": {
        title: "True Darkness",
        actionType: "Cast; Skill Check [Verve]",
        description: "You call forth a sphere of darkness and may take one of the following actions:\n\n● Hold: So long as you are holding the sphere, no creature from without can see into the affected area nor can creatures within see out of it. This darkness impairs all non-Darkfolk, all pnuemons Save shadow pnuemons, and all creatures without Darkvision as their primary method of espying by Verve dice.\n● Throw: The sphere can be thrown and will explode, dealing Verve + Rank dice of darkness damage to all creatures within a three-hex radius; <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> cause the target to panic.\n● Set: By being thrown upward, it will provide darkness for a circular surface area whose radius is equal to thrice your Verve x Rank hexes for Verve phases or until dismissed.",
        extras: [{"label": "Rite", "text": "Permanently affix the sphere to a location. This provides permanent darkness for a circular surface area whose radius is equal to thrice your Verve x Rank hexes."},{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
    },
    "vernal_warrior": {
        title: "Vernal Warrior",
        description: "You are granted a bonus amount of dice equal to your Rank with any attack that inflicts lightning damage. Weapons blessed in the name of Ver and enchanted to deal lightning damage allow you to add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking. Also, your Dismiss Undead skill can be used to heal all allies within range 2/Pulse points of Vitality."
    },
    "aestival_warrior": {
        title: "Æstival Warrior",
        description: "You are granted a bonus amount of dice equal to your Rank with any attack that inflicts fire damage. Weapons blessed in the name of Aestas and enchanted to deal fire damage allow you to add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking. Also, vivacious undead that resist your Dismiss Undead skill still take half damage."
    },
    "autumnal_warrior": {
        title: "Autumnal Warrior",
        description: "You are granted a bonus amount of dice equal to your Rank with any attack that inflicts thunder damage. Weapons blessed in the name of Autumnus and enchanted to deal thunder damage allow you to add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking. Also, double your Verve when using your Dismiss Undead skill."
    },
    "brumal_warrior": {
        title: "Brumal Warrior",
        description: "You are granted a bonus amount of dice equal to your Rank with any attack that inflicts frost damage. Weapons blessed in the name of Hiems and enchanted to deal frost damage allow you to add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when attacking. Also, your Dismiss Undead skill can be used to Command or Charm undead instead (per their Bewitchment descriptions)."
    },
    "salt_sprayed_warrior": {
        title: "Salt-sprayed Warrior",
        description: "Your Arcane Armor allows you to breathe, fight, and move underwater without penalty and at full pace—swimming or walking (medium and heavy armor still prohibit swimming per normal). <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> from any weapon blessed in the name of the Sea Lord inflict the sensation of drowning upon your target, sending them into a panic."
    },
    "burning_warrior": {
        title: "Burning Warrior",
        description: "Your Arcane Armor makes you immune to fire attacks. <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> from any weapon blessed in the name of the Fire God immolate the target, inflicting pain, TN Rank, for an amount of Pulses equal to the damage dealt."
    },
    "stonefist_warrior": {
        title: "Stonefist Warrior",
        description: "Your Arcane Armor bonus is doubled and the Daze critical effect inflicted by any pugil strike or bashing weapon blessed in the name of the Earth Goddess has its TN increased by one."
    },
    "wind_favored_warrior": {
        title: "Wind-favored Warrior",
        description: "Your Arcane Armor makes you immune to physical projectile attacks. Your dice limit is increased by one for all attacks with any ranged weapon blessed in the name of the Wind Goddess."
    },
    "umbral_warrior": {
        title: "Umbral Warrior",
        description: "Your Blur spell makes you completely invisible and inaudible while in shadows. You can change all Blank Results to <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all attacks while you are undetected and wielding a weapon blessed in the name of the Shadow King."
    },
  "break_curse": {
    title: "Break Curse",
    actionType: "Cast; Skill Check [Verve]",
    description: "You call upon the power of your god to break a curse. This skill is confronted by a Verve Save.",
    extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "beast_whisperer": {
    title: "Beast Whisperer",
    description: "You spells that formerly only affected animals now affect beasts."
  },
  "improved_animal_form": {
    title: "Improved Animal Form",
    description: "Turn into any variety of your animal form (giant, fire, frost, ect.)"
  },
  "beast_form": {
    title: "Beast Form",
    actionType: "Cast",
    description: "You transform into your beast form for one phase or until dismissed taking on all physical Aspects of that beast, but retaining your mental Aspects. The form you have, and will have throughout the game, is determined when you acquire this skill. Since casting requires speaking and sometimes gesticulating, the only beast forms capable of casting are those capable of speech, and they are limited to Words only."
  },
  "telepathy": {
    title: "Telepathy",
    actionType: "Cast",
    description: "Insinuate your thoughts into the target’s mind for anumber of Pulses equal to your VER.",
    extras: [{"label": "Encænium", "text": "The effect lasts for Verve phases."}, {"label": "Rite", "text": "The effect is permanent."},{ label: "Surge", text: "You inflict Verve + Rank points of Mana damage to the target."}]
  },
  "keen": {
    title: "Keen",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Acuity Checks. Additionally, when detecting magic, you can immediately identify the school of magic."
  },
  "dual_wield_tactics": {
    title: "Dual-Wield Tactics",
    summary: "Activate one of the following skills:",
    includes: ["bind_blade", "dervish", "wheel_of_blades"]
  },
  "fencer": {
    title: "Fencer",
    description: "Add one strike to all attacks while dual-wielding."
  },
  "ambidexter": {
    title: "Ambidexter",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to strikes while dual wielding."
  },
  "dervish": {
    title: "Dervish",
    description: "Spin and strike each foe engaged with you."
  },
  "bind_blade": {
    title: "Bind Blade",
    description: "Catch an enemy's blade with one of your weapon's quillions by rolling that weapon's strike in lieu of your Avoidance. If the attack misses, roll a DEX confrontation to maintain control each Pulse to prevent your target from using that weapon. If the attack hits, only your DR can mitigate the damage."
   },
  "wheel_of_blades": {
    title: "Wheel of Blades",
    extras: [{"label": "Dual longblades only", "text": "You alternatingly weave figure-eight shaped cuts, covering your three frontal hexes. Enemies attempting to attack through it roll against your Attack instead of your Avoidance. If you are hit, only your DR can mitigate the damage. As you march forward, you attack all enemies you press into. Wheel of Blades can be maintained for DEX Pulses."}]
   },
  "obscuration": {
    title: "Obscuration",
    actionType: "Cast; Skill Check [Verve]",
    description: "You make a person, object, or spell immune to Divination for Verve Pulses. When your target is looked away from, the onlooker must pass an Acuity Save or forget ever seeing your target.",
    extras: [{"label": "Encænium", "text": "The effect lasts for Verve phases."}, {"label": "Rite", "text": "The effect is permanent."},{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "obscured_casting": {
    title: "Obscured Casting",
    description: "All spells you cast are obscured for their duration. Additionally, your normally visible spell effects can be made invisible; this effect is confronted by Disbelieve Illusion"
  },
  "illusory_spell": {
    title: "Illusory Spell",
    actionType: "Cast; Skill Check [Verve]",
    description: "Cast an illusory version of any spell you have seen. The spell behaves exactly as the spell it is copying, excepting that it cannot permanently affect reality. Affected targets act as though the spell is real, and will even go so far as to lay on the ground as if they were dead. This spell is confronted by Disbelieve Illusion.",
    extras: [{ label: "Surge", text: "Your illusory cc is increased by one per six additional Mana spent."}]
  },
  "multi_shot": {
    title: "Multi-shot",
    description: "Loose up to four arrows at up to an equal number of hexes per arc-bow attack."
  },
  "ghost_arrow": {
    title: "Ghost Arrow",
    actionType: "Cast; Attack",
    description: "Fire an arrow made of arcane force from your bow. This attack cannot be avoided; the defender must change all <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, and <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Blank Results after his initial Avoidance roll, and only magical effects can modify the dice afterwards.",
    extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "burst_shot": {
    title: "Burst Shot",
    description: "Your Rapid Shot bonus is increased to two."
  },
  "martial_prowess": {
    title: "Martial Prowess",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to a <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> while using Trip and Grapple."
  },
  "viper_strike": {
    title: "Viper Strike",
    description: "Add one strike to all Pugil Attacks."
  },
  "dazzle_em": {
    title: "Dazzle 'Em",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> when making non-cast Acuity, Intellect, or Verve based Checks."
  },
  "baffle_em": {
    title: "Baffle 'Em",
    description: "When you fail a non-cast Acuity, Intellect, or Verve based Check, you can attempt the apposite Save. If you succeed, you can make up an answer and be more or less correct."
  },
  "polyglot": {
    title: "Polyglot",
    description: "You can speak enough of all known languages to roughly communicate."
  },
  "shield_tactics": {
    title: "Shield Tactics",
    summary: "Activate one of the following skills while wielding a one-handed weapon and a shield.",
    includes: ["knock_down", "drive_back", "bind_weapon"]
  },
  "knock_down": {
    title: "Knock Down",
    description: "After you Shield Bash a bipedal opponent of your size or smaller, he must pass a Balance Check or be knocked down."
  },
  "drive_back": {
    title: "Drive Back",
    actionType: "Move + Attack(s)",
    description: "Make up to your STR number of Shield Bashes to drive an opponent back a number of hexes equal to the number of hits they suffer."
   },
  "bind_weapon": {
    title: "Bind Weapon",
    description: "Catch an enemy's strike with you shield in an attempt to control their weapon by rolling your Shield Bash in lieu of your Avoidance. If the attack misses, roll a DEX confrontation to control longblades and a STR confrontation to control heavy or hafted weapons each Pulse to prevent your target from using that weapon. If the attack hits, only your DR can mitigate the damage."
   },
  "spatial_awareness": {
    title: "Spatial Awareness",
    description: "So long as you are not surprised and are wielding a shield, add a number of dice equal to your ACT to your Avoidance."
   },
  "shield_mastery": {
    title: "Shield Mastery",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> while rolling Avoidance wielding a shield."
  },
  "two_hander_tactics": {
    title: "Two-hander Tactics",
    summary: "Activate one of the following skills depending on your weapon.",
    includes: ["wall_of_steel", "molinetto", "sweep_attack"]
  },
  "wall_of_steel": {
    title: "Wall of Steel",
   extras: [{"label": "Zweihänder & Odachi only", "text": "You continuously weave a figure-eight shaped wall of steel, covering your three frontal hexes. Enemies attempting to attack through it roll against your Attack instead of your Avoidance. If you are hit, only your DR can mitigate the damage. As you march forward, you attack all enemies you press into. Wall of Steel can be maintained for STR Pulses."}]
},
  "molinetto": {
    title: "Molinetto",
   extras: [{"label": "Long-haft Weapons", "text": "You continuously spin your weapon creating a figure-eight shaped wall, covering your three frontal hexes. Enemies attempting to attack through it roll against your Attack instead of your Avoidance. If you are hit, only your DR can mitigate the damage. As you march forward, you attack all enemies you press into. Molinetto can be maintained for DEX Pulses."}]
},
  "sweep_attack": {
    title: "Sweep Attack",
   extras: [{"label": "Two-handed Weapons", "text": "You control your three frontal hexes out to close range with a massive sweeping attack. All targets roll avoidance at once. Those who avoid are pushed backwards outside of your range if possible. If one or more enemies fail to avoid, retroactively change up to your Rank <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> before adding your Bonus, and split the damage between the affected targets however you wish."}]
},
  "skill_mastery_badge": {
    title: "Skill Mastery",
    includes: ["proficiency", "extra_training", "skill_mastery"]
  },
  "skill_mastery": {
    title: "Skill Mastery",
    description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to a chosen skill."
  },
  "improved_possess_other": {
    title: "Improved Possess Other",
    description: "You retain your full Mana while in control of another’s body."
  },
  "improved_summoning": {
    title: "Improved Summoning",
    description: "Your summons—including summons from other skill trees—no longer reduce your Mana."
  },
  "improved_levitation": {
    title: "Improved Levitation",
    description: "You can now move your target in any direction."
  },
  "glyph": {
    title: "Glyph",
    description: "You can cast all word spells as glyphs. A glyph is a magically inscribed Draconic symbol that glows faintly to the naked eye. You can place a glyph no farther than six times your Verve hexes from you, and it is triggered the moment a target occupies its hex."
  },
  "haste": {
    title: "Haste",
    actionType: "Cast",
    description: "Your target may move and/or attack during the third pulse of combat.",
    extras: [{ label: "Surge", text: "The number of affected targets is increased by one per six additional Mana spent."}]
  },
  "quick_strike": {
    title: "Quick Strike",
    description: "Add one strike to all attacks with two-handed melee weapons."
  },
  "fortitudinous": {
    title: "Fortitudinous",
    description: "Add one <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Vitality Regen and all Health Saves to stay conscious."
  },
  "mana_sickness": {
    title: "Mana Sickness",
    description: "Upon acquisition of this skill, and every week thereafter unless treated, deduct one point each from Dexterity, Health, Strength, and Intellect, and gain that many points of Verve. When your Strength, Dexterity, Health, or Intellect reaches zero, lose that aspect; when all four reach zero, you become a Manathrall."
  },
  "animate_dead": {
    title: "Animate Dead",
    actionType: "Cast",
    extras: [{"label": "Encænium", "text": "Animate the dead by channeling an amount of Mana into one or more corpses. You decide how to distribute a number of Aspect Points equal to the Mana channeled between the Dexterity, Strength, and Acuity Aspects of the animated dead. The undead you raise understand your simple commands and are loyal to you until they are destroyed. You can control a number of undead no greater than your Rank at any given time."}]
  },
  "enthrall_undead": {
    title: "Enthrall Undead",
    actionType: "Cast; Skill Check [Verve]",
    description: "Make a servant of the target corporeal undead, rendering it loyal until death. If the target passes a Verve Save, the spell fails and the undead becomes hostile. You can control a number of undead no greater than your Rank at any given time.",
    extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "rend_life": {
    title: "Rend Life",
    actionType: "Cast; Skill Check [Verve]",
    description: "Sever the animating spirit from a living or undead body effectively killing the creature. The creature is entitled to a Verve Save to negate the effect.",
    extras: [{ label: "Surge", text: "Your cc is increased by one per six additional Mana spent."}]
  },
  "rend_soul": {
    title: "Rend Soul",
    actionType: "Cast",
    extras: [{"label": "Rite", "text": "Split your soul and prevent the disembodied half from returning by trapping it in the soulstone then binding it to the animated corpse. Then, upon the release of your soul from your body, you will awaken in control of your new vessel. The caster retains his three spiritual Aspects but takes on the Strength and Dexterity of his new form."}]
  },
  "beguiling": {
    title: "Beguiling",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all Bewitchment and Verve based social Checks."
  },
"curse_of_the_evil_eye": {
    title: "Curse of the Evil Eye [Word]",
    description: "The target’s Hap is reduced to one until the curse is broken. Though this is listed as a word, it is non-verbal."
  },
  "curse_of_wandering": {
    title: "Curse of Wandering",
    description: "The target falls prone or supine as determined by the LM.",
    extras: [{ label: "Encænium", text: "The target’s next journey is severely impeded." },{ label: "Rite", text: "The target can never get to where they are going until the curse is broken." }]
  },
  "curse_of_animal_form": {
    title: "Curse of Animal Form",
    description: "the target is transformed into their animal form for Verve Pulses.",
    extras: [{ label: "Rite", text: "The curse lasts until it is broken." }]
  },
  "curse_of_sleeping": {
    title: "Curse of Sleeping",
    description: "The target falls into a deep slumber—a near facsimile to death—for Verve Pulses.",
    extras: [{ label: "Rite", text: "The curse lasts until it is broken." }]
  },
  "curse_of_pain": {
    title: "Curse of Pain",
    description: "The target is pained, TN Rank, for Verve Pulses.",
    extras: [{ label: "Rite", text: "The curse lasts until it is broken." }]
  },
  "curse_of_impairment": {
    title: "Curse of Impairment",
    description: "The target suffers Rank levels of impairment for Verve Pulses.",
    extras: [{ label: "Rite", text: "The curse lasts until it is broken." }]
  },
  "curse_of_infatuation": {
    title: "Curse of Infatuation [Rite]",
    description: "The target falls obsessively in love with another target of your choice until the curse is broken. This rite requires something intimate from both targets."
  },
  "undying": {
    title: "Undying",
    description: "Reverse the effects of aging by eating children."
  },
  "arcane_assault": {
    title: "Arcane Assault",
    description: "Change all <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on the burst effect of Battle Magic infused strikes and shots."
  },
  "arcane_defense": {
    title: "Arcane Defense",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all magically improved Avoidance Checks."
  },
  "arcane_surge": {
    title: "Arcane Surge [Word]",
    actionType: "Cast; Attack",
    description: "Spend all of your remaining Mana (down to thrice your Acuity below 0) to roll an Attack equal to one die per point of Mana spent. This attack cannot be avoided; the defender must change all <img src='images/HitencWhite.png' alt='Hit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>, and <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to Blank Results after his initial Avoidance roll, and only magical effects can modify the dice afterwards."
  },
  "improved_stealth": {
    title: "Improved Stealth",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on Stealth Checks."
  },
  "trained_assassin": {
    title: "Trained Assassin",
    description: "While using the Backstab skill, change all Blank Results to <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'>."
  },
  "sniper": {
    title: "Sniper",
    description: "You can backstab with ranged weapons."
  },
  "buk_jutsu": {
    title: "Bukūjutsu",
    actionType: "Cast",
    description: "Channel Mana to fly at a pace of thrice your Verve hexes."
  },
  "wu_xiang": {
    title: "Wu Xiang",
    actionType: "Cast",
    summary: "Activate a sympathetic state for VER Pulses. Only one state can be active at a time.",
    includes: ["one_with_the_earth", "one_with_the_fire", "one_with_the_water", "one_with_the_wind", "one_with_the_void"]
  },
  "one_with_the_earth": {
    title: "One With the Earth",
    description: "You gain physical Damage Immunity but cannot move."
  },
  "one_with_the_fire": {
    title: "One With the Fire",
    description: "You gain +2 strikes per Pugil Attack but cannot disengage."
  },
  "one_with_the_water": {
    title: "One With the Water",
    description: "You gain Advantage on all Avoidance Checks but Vulnerability to physical damage."
  },
  "one_with_the_wind": {
    title: "One With the Wind",
    description: "Your paces are trippled, granting an additional +12 to your Charge Bonus, but you cannot stop moving, you cannot make sharp turns, and you are thrice Exhausted when the effect ends."
  },
  "one_with_the_void": {
    title: "One With the Void",
    description: "You become one with the Aether and cannot affect or be affected by the material world."
  },
  "martial_training": {
    title: "Martial Training",
    description: "Change one <img src='images/SkillencWhite.png' alt='Skill' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> to <img src='images/CritencWhite.png' alt='Crit' style='height: 1.3em; width: auto; vertical-align: middle; display: inline-block;'> on all non-cast attacks."
  },
  "meditative_healing": {
    title: "Meditative Healing",
    actionType: "Cast",
    description: "Channel Mana to heal your Vitality point for point.",
    extras: [{ label: "Surge", text: "Heal the desired amount of Vitality at once at a cost of two to one."}]
  },
  "killing_machine": {
    title: "Killing Machine",
    description: "You gain a +1cc bonus with all weapons."
  },
  "holy_strike": {
    title: "Holy Strike",
    actionType: "Cast",
    description: "You gain a bonus equal to Verve + Rank on your next successful strike."
  },
  "wraithguard": {
    title: "Wraithguard",
    actionType: "Cast",
    description: "You bless your weapon such that it is capable of damaging the target’s Mana and your armor and shield such that you can roll your Avoidance against the Ghost Touch of incorporeal undead. This effect lasts Verve Pulses."
  },
  "obedience": {
    title: "Obedience",
    description: "All evocati undergo a rite of servitude rendering them inexorably loyal to the legion. This makes them immune to all other charms, commands, and geasa."
  },
  "supreme_training": {
    title: "Supreme Training",
    summary: "Evocati gain all of the following combat skills:",
    includes: ["fortitudinous", "killing_machine", "martial_training", "spatial_awareness", "wraithguard"],
  },
  "dissever": {
    title: "Dissever",
    actionType: "Cast",
    description: "Prevent the target from spending Mana for Verve phases. The target is still capable of losing Mana through other means and regenerating Mana through rest.",
    extras: [{"label": "Rite", "text": "The effect is permanent."}]
  }
};
