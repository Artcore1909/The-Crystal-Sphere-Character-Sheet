/* =========================================================================
   combat-map/asset-manifest.js
   Add filenames placed inside combat-map/backgrounds/ and combat-map/hex-art/
   ========================================================================= */
window.COMBAT_MAP_ASSETS = {
    backgrounds: [
       { name: "Cavern", file: "Cavern.jpg" },
       { name: "Cavern 2", file: "Cavern2.jpg" },
       { name: "Desert", file: "Desert.jpg" },
       { name: "Desert 2", file: "Desert2.jpg" },
       { name: "Desert 3", file: "Desert3.jpg" },
       { name: "Desert 4", file: "Desert4.jpg" },
       { name: "Desert 5", file: "Desert5.jpg" },
       { name: "Frozen Lake", file: "FrozenLake.jpg" },
       { name: "Grasslands", file: "Grasslands.jpg" },
       { name: "Grassy Field", file: "GrassyField.jpg" },
       { name: "Grassy Field 2", file: "GrassyField2.jpg" },
       { name: "River", file: "River.jpg" },
       { name: "Roadside Camp", file: "RoadsideCamp.jpg" },
       { name: "Snowscape", file: "Snowscape.jpg" },
       { name: "Wastelands", file: "Wastelands.jpg" }
    ],
    hexArt: [
       { name: "Badgerknight", file: "Badgerknight.png" },
       { name: "Bear", file: "Bear.png" },
       { name: "Boar", file: "Boar.png" },
       { name: "Knight", file: "Knight.png" },
       { name: "Glow Bear", file: "GlowBear.png" },
       { name: "Glow Boar", file: "GlowBoar.png" },
       { name: "Glow Granas", file: "GlowGranas.png" },
       { name: "Glow Lion", file: "GlowLion.png" },
       { name: "Glow Quadricorn", file: "GlowQuadricorn.png" },
       { name: "Glow Wolf", file: "GlowWolf.png" },
       { name: "Gnole", file: "GnoleWarrior.png" },
       { name: "Goblin", file: "GoblinSpear.png" },
       { name: "Granas", file: "Granas.png" },
       { name: "Horse", file: "Horse.png" },
       { name: "Kappa", file: "Kappa.png" },
       { name: "Lion", file: "Lion.png" },
       { name: "Living Air", file: "LivingAir.png" },
       { name: "Living Flame", file: "LivingFlame.png" },
       { name: "Living Fog", file: "LivingFog.png" },
       { name: "Living Frost", file: "LivingFrost.png" },
       { name: "Living Light", file: "LivingLight.png" },
       { name: "Living Lightning", file: "LivingLightning.png" },
       { name: "Living Shadow", file: "LivingShadow.png" },
       { name: "Living Stone", file: "LivingStone.png" },
       { name: "Living Thunder", file: "LivingThunder.png" },
       { name: "Living Water", file: "LivingWater.png" },
       { name: "Lizardfolk", file: "Lizardfolk.png" },
       { name: "Ogre", file: "Ogre.png" },
       { name: "Oldra", file: "OldraWarrior.png" },
       { name: "Oni-hiryū", file: "WyvernMount.png" },
       { name: "Giant Spider", file: "GiantSpider.png" },
       { name: "Quadricorn", file: "Quadricorn.png" },
       { name: "Wolf", file: "Wolf.png" }
    ],
creatureArt: {
        // Examples for future creatures:
        // "Bear, Sun": { file: "SunBear.png", scale: 1.1, x: 0, y: 0, rotDeg: 0 },
        // "Horse": { parts: ["Horse_Front.png", "Horse_Rear.png"] }
       "Badgerknight": { file: "Badgerknight.png", overflow: true },
       "Bear": { file: "Bear.png", overflow: true },
       "Bear, Glow": { file: "GlowBear.png", overflow: true },
       "Boar": { file: "Boar.png", overflow: true },
       "Boar, Glow": { file: "GlowBoar.png", overflow: true },
       "Granas": { file: "Granas.png", overflow: true },
       "Granas, Glow": { file: "GlowGranas.png", overflow: true },
       "Lion": { file: "Lion.png", overflow: true },
       "Lion, Glow": { file: "GlowLion.png", overflow: true },
       "Quadricorn": { file: "Quadricorn.png", overflow: true },
       "Quadricorn, Glow": { file: "GlowQuadricorn.png", overflow: true },
       "Spider, Giant": { file: "GiantSpider.png", scale: 0.4, overflow: true },
       "Wolf": { file: "Wolf.png", overflow: true },
       "Wolf, Glow": { file: "GlowWolf.png", overflow: true }
    }
};
