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
       { name: "Knight", file: "Knight.png" },
       { name: "Gnole", file: "GnoleWarrior.png" },
       { name: "Goblin", file: "GoblinSpear.png" },
       { name: "Horse", file: "Horse.png" },
       { name: "Kappa", file: "Kappa.png" },
       { name: "Lizardfolk", file: "Lizardfolk.png" },
       { name: "Ogre", file: "Ogre.png" },
       { name: "Oldra", file: "OldraWarrior.png" },
       { name: "Oni-hiryū", file: "WyvernMount.png" },
       { name: "Giant Spider", file: "GiantSpider.png" }
    ],
creatureArt: {
        // Examples for future creatures:
        // "Bear, Sun": { file: "SunBear.png", scale: 1.1, x: 0, y: 0, rotDeg: 0 },
        // "Horse": { parts: ["Horse_Front.png", "Horse_Rear.png"] }
       "Spider, Giant": { file: "GiantSpider.png", scale: 0.4 }
    }
};
