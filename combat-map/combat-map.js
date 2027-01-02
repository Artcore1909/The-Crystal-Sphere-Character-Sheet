/* =========================================================================
   combat-map/combat-map.js
   Scalable, Rotatable Flat-Top Hex Combat Map for The Crystal Sphere
   ========================================================================= */
(function () {
    "use strict";

    const SQRT3 = Math.sqrt(3);
    const TARGET_PX_PER_YARD = 72; // 1" flat-to-flat = 72px = 1 yard
    const BASE_R = TARGET_PX_PER_YARD / SQRT3;
    const BUST_FIT_SCALE = 1.85;
    const STORAGE_SCENES_KEY = "cscs_combat_map_scenes_v1";
    const STORAGE_ACTIVE_KEY = "cscs_combat_map_active_v1";
    const SIZE_MULT = { A: 0.5, B: 1, C: 2, D: 3 };

    const isPopoutWindow = new URLSearchParams(window.location.search).get("combatMapPopout") === "1";
    const localChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("cscs_combat_map_v1") : null;
    const tabInstanceId = `win_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    const imageCache = new Map();
    let canvas, ctx, stageWrapper, overlayLayer, rulerPill;
    let activeSetTool = null;

    let uiState = {
        tool: "select",
        drawSize: "B",
        drawMode: "line",
        lastDrawMode: "line",
        drawCreature: null,
        serpentineBend: false,
        hoverWorld: null,
        selectedIds: [],
        activeId: null,
        editingFreeNoteVisId: null,
        dragState: null,
        rulerStart: null,
        rulerEnd: null,
        viewW: 800,
        viewH: 640,
        objectBorderOpacity: 1,
        maximized: isPopoutWindow,
        openPopover: null // "selected" | "spawn" | "background" | null
    };

    function createDefaultScene(name = "Scene 1") {
        return {
            id: `scene_${Date.now()}`,
            name,
            camera: { x: 0, y: 0, zoom: 1, viewRotDeg: 0 },
            grid: {
                visible: true,
                snapToGrid: true,
                color: "#d3c4a8",
                opacity: 0.45
            },
            background: {
                src: "",
                x: 0,
                y: 0,
                scale: 1,
                rotDeg: 0,
                opacity: 1,
                pxPerYard: 72,
                compressionRatio: 1
            },
            objects: [],
            groups: {},
            freeNotes: []
        };
    }

    let scene = createDefaultScene();

    // ---------------------------------------------------------------------
    // Sheet & Party Bridges (also reads live from window.opener in Pop-Out)
    // ---------------------------------------------------------------------
    function getSheetBridge() {
        try {
            if (isPopoutWindow && window.opener && !window.opener.closed && window.opener.CSCSBridge) {
                return window.opener.CSCSBridge;
            }
        } catch (_) {}
        return window.CSCSBridge || null;
    }

    function getSheetDocument() {
        try {
            if (isPopoutWindow && window.opener && !window.opener.closed && window.opener.document) {
                return window.opener.document;
            }
        } catch (_) {}
        return document;
    }

    function getPartyContext() {
        const bridge = (() => {
            if (window.CSCSPartyBridge) return window.CSCSPartyBridge;
            try {
                if (isPopoutWindow && window.opener && !window.opener.closed) return window.opener.CSCSPartyBridge;
            } catch (_) {}
            return null;
        })();

        if (bridge && typeof bridge.getContext === "function") {
            const ctxData = bridge.getContext();
            return {
                currentUid: ctxData.currentUid || "local_user",
                currentName: ctxData.currentName || "Player",
                inParty: !!ctxData.inParty,
                isLoreMaster: ctxData.isLoreMaster !== undefined ? !!ctxData.isLoreMaster : true,
                members: Array.isArray(ctxData.members) ? ctxData.members : []
            };
        }
        return { currentUid: "local_user", currentName: "Player", inParty: false, isLoreMaster: true, members: [] };
    }

    function canEditHexObject(obj) {
        if (!obj) return false;
        const { currentUid, isLoreMaster } = getPartyContext();
        if (isLoreMaster) return true;
        if (!obj.ownerUid) return false;
        return obj.ownerUid === currentUid;
    }

    function canMoveOrBreakGroup(groupId, clickedObj) {
        const { isLoreMaster } = getPartyContext();
        if (isLoreMaster) return true;
        if (clickedObj && canEditHexObject(clickedObj)) return true;
        return scene.objects.filter(o => o.groupId === groupId).some(canEditHexObject);
    }

    function canEditGroupMetadata(groupId) {
        const { isLoreMaster } = getPartyContext();
        if (isLoreMaster) return true;
        const members = scene.objects.filter(o => o.groupId === groupId);
        return members.length > 0 && members.every(canEditHexObject);
    }

   function canToggleObjectVisibility(obj) {
        if (!obj) return false;
        const { currentUid, isLoreMaster } = getPartyContext();
        if (!isLoreMaster) return false;
        return !obj.ownerUid || obj.ownerUid === currentUid;
    }

    function isObjectVisibleToCurrentUser(obj) {
        if (!obj || !obj.hidden) return true;
        const { currentUid, isLoreMaster } = getPartyContext();
        if (obj.ownerUid && obj.ownerUid === currentUid) return true;
        if (!obj.ownerUid && isLoreMaster) return true;
        return false;
    }

    function getUserArtPrefsKey() {
        const { currentUid } = getPartyContext();
        return `cscs_cm_art_prefs_v1_${currentUid || "local_user"}`;
    }

    function getUserArtPrefs() {
        try {
            const raw = localStorage.getItem(getUserArtPrefsKey());
            const parsed = raw ? JSON.parse(raw) : {};
            return {
                importedArt: Array.isArray(parsed.importedArt) ? parsed.importedArt : [],
                importedBackgrounds: Array.isArray(parsed.importedBackgrounds) ? parsed.importedBackgrounds : [],
                character: parsed.character && typeof parsed.character === "object" ? parsed.character : {},
                mount: parsed.mount && typeof parsed.mount === "object" ? parsed.mount : {},
                pets: parsed.pets && typeof parsed.pets === "object" ? parsed.pets : {}
            };
        } catch {
            return { importedArt: [], importedBackgrounds: [], character: {}, mount: {}, pets: {} };
        }
    }

    function saveUserArtPrefs(prefs) {
        try {
            localStorage.setItem(getUserArtPrefsKey(), JSON.stringify(prefs));
        } catch (_) {}
    }

    function getObjectBorderOpacityKey() {
        const { currentUid } = getPartyContext();
        return `cscs_cm_obj_border_opacity_v1_${currentUid || "local_user"}`;
    }

    function loadObjectBorderOpacity() {
        try {
            const raw = localStorage.getItem(getObjectBorderOpacityKey());
            if (raw === null) return 1;
            const parsed = parseFloat(raw);
            return isNaN(parsed) ? 1 : Math.max(0, Math.min(1, parsed));
        } catch {
            return 1;
        }
    }

    function saveObjectBorderOpacity(val) {
        const clamped = Math.max(0, Math.min(1, Number(val)));
        uiState.objectBorderOpacity = isNaN(clamped) ? 1 : clamped;
        try {
            localStorage.setItem(getObjectBorderOpacityKey(), String(uiState.objectBorderOpacity));
        } catch (_) {}
    }
   
    function addPersonalImportedArt(name, dataUrl) {
        const prefs = getUserArtPrefs();
        if (!prefs.importedArt.some(a => a.src === dataUrl)) {
            prefs.importedArt.push({
                id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
                name,
                src: dataUrl
            });
            saveUserArtPrefs(prefs);
        }
    }

    function addPersonalImportedBackground(name, dataUrl) {
        const prefs = getUserArtPrefs();
        if (!prefs.importedBackgrounds.some(b => b.src === dataUrl)) {
            prefs.importedBackgrounds.push({
                id: `bg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
                name,
                src: dataUrl
            });
            saveUserArtPrefs(prefs);
        }
    }

    function rememberObjectArtChoice(obj, isGroupSpan = false) {
        if (!obj || !obj.spawnMeta) return;
        const meta = obj.spawnMeta;
        const prefs = getUserArtPrefs();
        const targetMap = meta.role === "character"
            ? prefs.character
            : (meta.role === "mount" ? prefs.mount : (meta.role === "pet" ? prefs.pets : null));
        if (!targetMap) return;

        if (!targetMap[meta.key]) targetMap[meta.key] = { parts: [], groupArt: null };

        if (isGroupSpan) {
            const grp = obj.groupId ? scene.groups[obj.groupId] : null;
            targetMap[meta.key].groupArt = grp && grp.artSrc ? {
                src: grp.artSrc,
                scale: grp.artScale || 1,
                x: grp.artX || 0,
                y: grp.artY || 0,
                rotDeg: grp.artRotDeg || 0,
                ...(typeof grp.artOverflow === "boolean" ? { overflow: grp.artOverflow } : {})
            } : null;
        } else {
            targetMap[meta.key].parts[meta.partIndex || 0] = obj.artSrc ? {
                src: obj.artSrc,
                scale: obj.artScale || 1,
                x: obj.artX || 0,
                y: obj.artY || 0,
                rotDeg: obj.artRotDeg || 0,
                ...(typeof obj.artOverflow === "boolean" ? { overflow: obj.artOverflow } : {})
            } : null;
        }
        saveUserArtPrefs(prefs);
    }

    function normalizeAssetPath(folder, fileVal) {
        if (!fileVal) return "";
        const prefix = `combat-map/${folder}/`;
        return fileVal.startsWith(prefix) ? fileVal : `${prefix}${fileVal}`;
    }

    function extractAssetFilename(fileVal) {
        return String(fileVal || "").split("/").pop();
    }

    function normalizeCreatureArtKey(str) {
        return String(str || "")
            .replace(/\.[^.]+$/, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "");
    }

    const VARIANT_EXCLUDED_TOKENS = new Set([
        "head", "headed", "body", "tentacle", "severed", "mount"
    ]);

    function tokenizeCreatureWords(str) {
        return String(str || "")
            .replace(/\.[^.]+$/, "")
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/([a-zA-Z])(\d)/g, "$1 $2")
            .replace(/(\d)([a-zA-Z])/g, "$1 $2")
            .toLowerCase()
            .split(/[^a-z0-9]+/)
            .filter(Boolean);
    }

    function matchesCreatureVariant(candidateStr, seedName) {
        const targetTokens = tokenizeCreatureWords(seedName);
        const candTokens = tokenizeCreatureWords(candidateStr);
        if (targetTokens.length === 0 || candTokens.length < 1) return false;

        let extraTokens = null;
        if (
            candTokens.length >= targetTokens.length &&
            targetTokens.every((t, i) => candTokens[i] === t)
        ) {
            extraTokens = candTokens.slice(targetTokens.length);
        } else {
            const targetJoined = targetTokens.join("");
            for (let k = 1; k <= candTokens.length; k++) {
                if (candTokens.slice(0, k).join("") === targetJoined) {
                    extraTokens = candTokens.slice(k);
                    break;
                }
            }
        }

        if (!extraTokens) return false;
        return !extraTokens.some(t => VARIANT_EXCLUDED_TOKENS.has(t) && !targetTokens.includes(t));
    }

    function resolveSingleCreatureCfg(rawEntry, defaults = {}) {
        if (!rawEntry) return null;
        const cfg = typeof rawEntry === "string" ? { file: rawEntry } : rawEntry;

        const topHex = cfg.hex ?? defaults.hex;
        if (cfg.serpentine && typeof cfg.serpentine === "object") {
            const s = cfg.serpentine;
            const serpHex = s.hex ?? topHex;
            return {
                parts: [],
                groupArt: null,
                ...(serpHex ? { hex: String(serpHex).trim() } : {}),
                serpentine: {
                    head: s.head ? normalizeAssetPath("hex-art", s.head) : "",
                    bodyStraight: s.bodyStraight ? normalizeAssetPath("hex-art", s.bodyStraight) : "",
                    bodyLeft: s.bodyLeft ? normalizeAssetPath("hex-art", s.bodyLeft) : "",
                    bodyRight: s.bodyRight ? normalizeAssetPath("hex-art", s.bodyRight) : "",
                    tail: s.tail ? normalizeAssetPath("hex-art", s.tail) : "",
                    scale: s.scale ?? defaults.scale ?? 1,
                    ...(s.overflow !== undefined
                        ? { overflow: !!s.overflow }
                        : (defaults.overflow !== undefined ? { overflow: !!defaults.overflow } : {}))
                }
            };
        }

        if (Array.isArray(cfg.parts)) {
            return {
                ...(topHex ? { hex: String(topHex).trim() } : {}),
                parts: cfg.parts.map(p => {
                    const pObj = typeof p === "string" ? { file: p } : p;
                    const ov = pObj.overflow !== undefined ? !!pObj.overflow : defaults.overflow;
                    const pHex = pObj.hex ?? topHex;
                    return {
                        src: pObj.file ? normalizeAssetPath("hex-art", pObj.file) : (pObj.src || ""),
                        scale: pObj.scale ?? defaults.scale ?? 1,
                        x: pObj.x ?? defaults.x ?? 0,
                        y: pObj.y ?? defaults.y ?? 0,
                        rotDeg: pObj.rotDeg ?? defaults.rotDeg ?? 0,
                        ...(ov !== undefined ? { overflow: !!ov } : {}),
                        ...(pHex ? { hex: String(pHex).trim() } : {})
                    };
                }),
                groupArt: null
            };
        }

        const src = cfg.src || (cfg.file ? normalizeAssetPath("hex-art", cfg.file) : "");
        if (!src) return null;
        const hexMeta = (window.COMBAT_MAP_ASSETS?.hexArt || []).find(a =>
            a?.file && extractAssetFilename(a.file).toLowerCase() === extractAssetFilename(src).toLowerCase()
        );
        const ov = cfg.overflow !== undefined
            ? !!cfg.overflow
            : (defaults.overflow !== undefined ? !!defaults.overflow : (hexMeta?.overflow !== undefined ? !!hexMeta.overflow : undefined));
        const hexOverride = cfg.hex ?? defaults.hex ?? hexMeta?.hex;
        return {
            parts: [],
            groupArt: {
                src,
                scale: cfg.scale ?? defaults.scale ?? hexMeta?.scale ?? 1,
                x: cfg.x ?? defaults.x ?? hexMeta?.x ?? 0,
                y: cfg.y ?? defaults.y ?? hexMeta?.y ?? 0,
                rotDeg: cfg.rotDeg ?? defaults.rotDeg ?? hexMeta?.rotDeg ?? 0,
                ...(ov !== undefined ? { overflow: !!ov } : {}),
                ...(hexOverride ? { hex: String(hexOverride).trim() } : {})
            }
        };
    }

    function collectUploadedVariantPool(seedNames, defaults = {}) {
        const assets = window.COMBAT_MAP_ASSETS || {};
        const hexArtList = assets.hexArt || [];
        const importedArtList = getUserArtPrefs().importedArt || [];
        const seeds = seedNames.filter(Boolean);
        const seenSrc = new Set();
        const pool = [];

        const tryPush = (item, src) => {
            if (!src || seenSrc.has(src)) return;
            seenSrc.add(src);
            const ov = item.overflow !== undefined ? !!item.overflow : defaults.overflow;
            const hexOverride = item.hex ?? defaults.hex;
            pool.push({
                src,
                scale: item.scale ?? defaults.scale ?? 1,
                x: item.x ?? defaults.x ?? 0,
                y: item.y ?? defaults.y ?? 0,
                rotDeg: item.rotDeg ?? defaults.rotDeg ?? 0,
                ...(ov !== undefined ? { overflow: !!ov } : {}),
                ...(hexOverride ? { hex: String(hexOverride).trim() } : {})
            });
        };
        hexArtList.forEach(a => {
            if (!a || !a.file) return;
            const fname = extractAssetFilename(a.file);
            if (seeds.some(s => matchesCreatureVariant(a.name, s) || matchesCreatureVariant(fname, s))) {
                tryPush(a, normalizeAssetPath("hex-art", a.file));
            }
        });

        importedArtList.forEach(a => {
            if (!a || !a.src) return;
            if (seeds.some(s => matchesCreatureVariant(a.name, s))) {
                tryPush(a, a.src);
            }
        });

        return pool;
    }

    function resolveCreatureArtConfig(...candidateNames) {
        const lastArg = candidateNames[candidateNames.length - 1];
        const cfgOpts = (lastArg && typeof lastArg === "object" && !Array.isArray(lastArg))
            ? candidateNames.pop()
            : {};
        const assets = window.COMBAT_MAP_ASSETS || {};
        const creatureMap = assets.creatureArt || {};
        const hexArtList = assets.hexArt || [];
        const importedArtList = getUserArtPrefs().importedArt || [];
        const globalRandomAll = Boolean(assets.randomVariantsForAll);
        const cleanNames = candidateNames.filter(Boolean);
        const normNames = cleanNames.map(normalizeCreatureArtKey).filter(Boolean);

        for (const name of cleanNames) {
            const normTarget = normalizeCreatureArtKey(name);
            const rawCfg = creatureMap[name] || Object.entries(creatureMap).find(
                ([k]) => normalizeCreatureArtKey(k) === normTarget
            )?.[1];

            if (!rawCfg) continue;

            if (Array.isArray(rawCfg)) {
                const resolvedList = rawCfg.map(item => resolveSingleCreatureCfg(item)).filter(Boolean);
                if (resolvedList.length > 0) {
                    return resolvedList[Math.floor(Math.random() * resolvedList.length)];
                }
                continue;
            }

            const cfg = typeof rawCfg === "string" ? { file: rawCfg } : rawCfg;
            if (cfg.serpentine && typeof cfg.serpentine === "object" && !Array.isArray(cfg.variants)) {
                const resolved = resolveSingleCreatureCfg(cfg);
                if (resolved) return resolved;
            }

            const defaults = {
                scale: cfg.scale,
                x: cfg.x,
                y: cfg.y,
                rotDeg: cfg.rotDeg,
                overflow: cfg.overflow,
                hex: cfg.hex
            };
            const useRandom = cfg.randomVariants !== undefined ? !!cfg.randomVariants : globalRandomAll;
            const pool = [];
            const seenSrc = new Set();

            const pushResolved = (resolved) => {
                if (!resolved) return;
                const key = resolved.groupArt?.src;
                if (key) {
                    if (seenSrc.has(key)) return;
                    seenSrc.add(key);
                }
                pool.push(resolved);
            };

            if (Array.isArray(cfg.variants)) {
                cfg.variants.forEach(v => pushResolved(resolveSingleCreatureCfg(v, defaults)));
            }
            if (cfg.file || cfg.src || Array.isArray(cfg.parts)) {
                pushResolved(resolveSingleCreatureCfg(cfg));
            }
            if (useRandom) {
                const seeds = typeof cfg.randomVariants === "string"
                    ? [cfg.randomVariants]
                    : (Array.isArray(cfg.randomVariants)
                        ? cfg.randomVariants
                        : [name, ...(cfg.file ? [extractAssetFilename(cfg.file)] : [])]);
                collectUploadedVariantPool(seeds, defaults).forEach(item => {
                    pushResolved(resolveSingleCreatureCfg(item, defaults));
                });
            }

            if (pool.length > 0) {
                return pool[Math.floor(Math.random() * pool.length)];
            }
        }

        const hasGenderTag = (a, gender) => {
            const re = new RegExp(`\\b${gender}\\b`, "i");
            const spacedFile = extractAssetFilename(a.file).replace(/\.[^.]+$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");
            return re.test(String(a.name || "")) || re.test(spacedFile);
        };
        const stripGenderKey = (str) => normalizeCreatureArtKey(
            String(str || "").replace(/\s*(?:\((?:female|male)\)|(?:female|male))\s*$/i, "")
        );

        for (let i = 0; i < cleanNames.length; i++) {
            const rawName = cleanNames[i];
            const norm = normNames[i];
            if (!norm) continue;

            if (globalRandomAll || cfgOpts.allowRandomVariants) {
                const variantPool = collectUploadedVariantPool([rawName]);
                if (variantPool.length > 0) {
                    const picked = variantPool[Math.floor(Math.random() * variantPool.length)];
                    return resolveSingleCreatureCfg(picked);
                }
            }

            let match = hexArtList.find(a =>
                normalizeCreatureArtKey(a.name) === norm ||
                normalizeCreatureArtKey(extractAssetFilename(a.file)) === norm
            );
            if (!match) {
                const impMatch = importedArtList.find(a => normalizeCreatureArtKey(a.name) === norm);
                if (impMatch?.src) return resolveSingleCreatureCfg(impMatch);
            }
            if (!match && cfgOpts.allowGenderPick) {
                const matchesBase = (a) => {
                    const nameBase = stripGenderKey(a.name);
                    const fileBase = stripGenderKey(extractAssetFilename(a.file).replace(/\.[^.]+$/, ""));
                    return nameBase === norm || fileBase === norm;
                };
                const femaleMatches = hexArtList.filter(a => hasGenderTag(a, "female") && matchesBase(a));
                const maleMatches = hexArtList.filter(a => hasGenderTag(a, "male") && matchesBase(a));
                if (femaleMatches.length > 0 && maleMatches.length > 0) {
                    const pickedPool = Math.random() < 0.5 ? femaleMatches : maleMatches;
                    match = pickedPool[Math.floor(Math.random() * pickedPool.length)];
                } else if (femaleMatches.length > 0 || maleMatches.length > 0) {
                    const singlePool = femaleMatches.length > 0 ? femaleMatches : maleMatches;
                    match = singlePool[Math.floor(Math.random() * singlePool.length)];
                }
            }
            if (match && match.file) {
                return resolveSingleCreatureCfg(match);
            }
        }

        return null;
    }

    function isManifestOverflowArt(src) {
        if (!src) return false;
        const assets = window.COMBAT_MAP_ASSETS || {};
        const targetFile = extractAssetFilename(src).toLowerCase();
        if (!targetFile) return false;

        if (Array.isArray(assets.hexArt)) {
            const match = assets.hexArt.find(a =>
                a && a.file && extractAssetFilename(a.file).toLowerCase() === targetFile
            );
            if (match && match.overflow) return true;
        }

        const creatureMap = assets.creatureArt || {};
        for (const rawCfg of Object.values(creatureMap)) {
            if (!rawCfg || typeof rawCfg !== "object") continue;
            if (Array.isArray(rawCfg)) {
                if (rawCfg.some(v => v && v.file && extractAssetFilename(v.file).toLowerCase() === targetFile && v.overflow)) {
                    return true;
                }
                continue;
            }
            if (rawCfg.file && extractAssetFilename(rawCfg.file).toLowerCase() === targetFile && rawCfg.overflow) {
                return true;
            }
            if (Array.isArray(rawCfg.variants)) {
                if (rawCfg.variants.some(v => {
                    const f = typeof v === "string" ? v : v?.file;
                    const ov = typeof v === "object" && v?.overflow !== undefined ? v.overflow : rawCfg.overflow;
                    return f && extractAssetFilename(f).toLowerCase() === targetFile && ov;
                })) {
                    return true;
                }
            }
            if (Array.isArray(rawCfg.parts)) {
                for (const p of rawCfg.parts) {
                    if (p && typeof p === "object" && p.file && extractAssetFilename(p.file).toLowerCase() === targetFile && p.overflow) {
                        return true;
                    }
                }
            }
            if (rawCfg.serpentine && typeof rawCfg.serpentine === "object" && rawCfg.serpentine.overflow) {
                const s = rawCfg.serpentine;
                if ([s.head, s.bodyStraight, s.bodyLeft, s.bodyRight, s.tail].some(f => f && extractAssetFilename(f).toLowerCase() === targetFile)) {
                    return true;
                }
            }
        }
        const prefs = getUserArtPrefs();
        const uploadedMatch = (prefs.importedArt || []).find(a => a && a.src === src);
        if (uploadedMatch && uploadedMatch.overflow) return true;

        return false;
    }

    function isHexArtOverflow(obj) {
        if (!obj) return false;
        if (typeof obj.artOverflow === "boolean") return obj.artOverflow;
        return isManifestOverflowArt(obj.artSrc);
    }

    function isGroupArtOverflow(grp) {
        if (!grp) return false;
        if (typeof grp.artOverflow === "boolean") return grp.artOverflow;
        return isManifestOverflowArt(grp.artSrc);
    }

    // ---------------------------------------------------------------------
    // Image Loading & Compression
    // ---------------------------------------------------------------------
    function computeHeadOffsetRatio(img) {
        try {
            const s = 64;
            const off = document.createElement("canvas");
            off.width = s;
            off.height = s;
            const octx = off.getContext("2d");
            octx.drawImage(img, 0, 0, s, s);
            const data = octx.getImageData(0, 0, s, s).data;

            let minX = s, maxX = -1, transparentCount = 0;
            const topRows = Math.floor(s * 0.35);
            for (let y = 0; y < topRows; y++) {
                for (let x = 0; x < s; x++) {
                    const a = data[(y * s + x) * 4 + 3];
                    if (a < 25) transparentCount++;
                    else {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                    }
                }
            }
            if (transparentCount === 0 || maxX < minX) return 0;
            const headCenterNorm = ((minX + maxX) / 2 + 0.5) / s;
            return 0.5 - headCenterNorm;
        } catch (_) {
            return 0;
        }
    }

    function getImageEntry(src) {
        if (!src) return null;
        if (imageCache.has(src)) {
            const entry = imageCache.get(src);
            return entry.loaded ? entry : null;
        }
        const img = new Image();
        const entry = { img, loaded: false, headOffsetRatio: 0 };
        imageCache.set(src, entry);
        img.onload = () => {
            entry.loaded = true;
            entry.headOffsetRatio = computeHeadOffsetRatio(img);
            requestRender();
        };
        img.src = src;
        return null;
    }

    function getImage(src) {
        const entry = getImageEntry(src);
        return entry ? entry.img : null;
    }

    function compressImageFile(file, maxDim, quality = 0.80) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = reject;
            reader.onload = () => {
                const img = new Image();
                img.onerror = reject;
                img.onload = () => {
                    const maxDataUrlBytes = maxDim >= 1000 ? 520000 : 120000;
                    let curMaxDim = maxDim;
                    let curQuality = quality;
                    let best = null;

                    for (let attempt = 0; attempt < 5; attempt++) {
                        let w = img.width;
                        let h = img.height;
                        if (w > curMaxDim || h > curMaxDim) {
                            const scale = Math.min(curMaxDim / w, curMaxDim / h);
                            w = Math.max(1, Math.round(w * scale));
                            h = Math.max(1, Math.round(h * scale));
                        }
                        const off = document.createElement("canvas");
                        off.width = w;
                        off.height = h;
                        const octx = off.getContext("2d");
                        octx.drawImage(img, 0, 0, w, h);
                        let dataUrl = off.toDataURL("image/webp", curQuality);
                        if (!dataUrl.startsWith("data:image/webp")) {
                            dataUrl = off.toDataURL("image/png");
                        }
                        best = { dataUrl, origWidth: img.width, origHeight: img.height, outWidth: w, outHeight: h };
                        if (dataUrl.length <= maxDataUrlBytes) break;

                        curQuality = Math.max(0.55, +(curQuality - 0.1).toFixed(2));
                        curMaxDim = Math.round(curMaxDim * 0.78);
                    }
                    resolve(best);
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // ---------------------------------------------------------------------
    // Flat-Top Hex Math & Camera Transforms
    // ---------------------------------------------------------------------
    function axialToWorld(q, r) {
        return {
            x: BASE_R * 1.5 * q,
            y: BASE_R * SQRT3 * (r + q / 2)
        };
    }

    function worldToAxialFrac(wx, wy) {
        const q = ((2 / 3) * wx) / BASE_R;
        const r = ((-1 / 3) * wx + (SQRT3 / 3) * wy) / BASE_R;
        return { q, r };
    }

    function axialRound(qf, rf) {
        const sf = -qf - rf;
        let q = Math.round(qf);
        let r = Math.round(rf);
        let s = Math.round(sf);
        const dq = Math.abs(q - qf);
        const dr = Math.abs(r - rf);
        const ds = Math.abs(s - sf);
        if (dq > dr && dq > ds) q = -r - s;
        else if (dr > ds) r = -q - s;
        return { q, r };
    }

    function hexDistanceWorld(x1, y1, x2, y2) {
        const f1 = worldToAxialFrac(x1, y1);
        const f2 = worldToAxialFrac(x2, y2);
        const a1 = axialRound(f1.q, f1.r);
        const a2 = axialRound(f2.q, f2.r);
        const dq = a1.q - a2.q;
        const dr = a1.r - a2.r;
        const ds = (-a1.q - a1.r) - (-a2.q - a2.r);
        return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
    }

    function getSnapCandidatesForHex(wx, wy) {
        const frac = worldToAxialFrac(wx, wy);
        const { q, r } = axialRound(frac.q, frac.r);
        const center = axialToWorld(q, r);
        const vertices = [];
        const interiorAngles = [];
        const edgeMidpoints = [];

        for (let i = 0; i < 6; i++) {
            const cornerRad = (i * Math.PI) / 3;
            const edgeRad = ((i * 2 + 1) * Math.PI) / 6;

            vertices.push({
                x: center.x + BASE_R * Math.cos(cornerRad),
                y: center.y + BASE_R * Math.sin(cornerRad)
            });
            interiorAngles.push({
                x: center.x + 0.5 * BASE_R * Math.cos(cornerRad),
                y: center.y + 0.5 * BASE_R * Math.sin(cornerRad)
            });
            edgeMidpoints.push({
                x: center.x + (SQRT3 / 2) * BASE_R * Math.cos(edgeRad),
                y: center.y + (SQRT3 / 2) * BASE_R * Math.sin(edgeRad)
            });
        }
        return { center, vertices, interiorAngles, edgeMidpoints };
    }

    function snapWorldPoint(wx, wy, size) {
        if (!scene.grid.snapToGrid) return { x: wx, y: wy };
        const { center, vertices, interiorAngles, edgeMidpoints } = getSnapCandidatesForHex(wx, wy);
        const closest = (pts) => {
            let best = pts[0];
            let bestD = Infinity;
            for (const p of pts) {
                const d = (p.x - wx) ** 2 + (p.y - wy) ** 2;
                if (d < bestD) { bestD = d; best = p; }
            }
            return best;
        };
        if (size === "A") return closest([center, ...interiorAngles, ...edgeMidpoints, ...vertices]);
        if (size === "C") return closest(vertices);
        return center;
    }

    function worldToScreen(wx, wy) {
        const cam = scene.camera;
        const rad = (cam.viewRotDeg * Math.PI) / 180;
        const dx = (wx - cam.x) * cam.zoom;
        const dy = (wy - cam.y) * cam.zoom;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        return {
            x: uiState.viewW / 2 + dx * cos - dy * sin,
            y: uiState.viewH / 2 + dx * sin + dy * cos
        };
    }

    function screenToWorld(sx, sy) {
        const cam = scene.camera;
        const rad = (-cam.viewRotDeg * Math.PI) / 180;
        const dx = sx - uiState.viewW / 2;
        const dy = sy - uiState.viewH / 2;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const rx = dx * cos - dy * sin;
        const ry = dx * sin + dy * cos;
        return {
            x: rx / cam.zoom + cam.x,
            y: ry / cam.zoom + cam.y
        };
    }

    function pointInHexObject(wx, wy, obj) {
        const r = BASE_R * (SIZE_MULT[obj.size] || 1);
        const rad = (-(obj.rotDeg || 0) * Math.PI) / 180;
        const dx = wx - obj.x;
        const dy = wy - obj.y;
        const lx = Math.abs(dx * Math.cos(rad) - dy * Math.sin(rad));
        const ly = Math.abs(dx * Math.sin(rad) + dy * Math.cos(rad));
        const maxY = (SQRT3 / 2) * r;
        if (ly > maxY) return false;
        return (SQRT3 / 2) * lx + 0.5 * ly <= maxY;
    }

    function getSelectionMembers(primaryId) {
        const primary = scene.objects.find(o => o.id === primaryId);
        if (!primary) return [];
        if (primary.mountGroupId || primary.groupId) {
            return scene.objects.filter(o =>
                (primary.mountGroupId && o.mountGroupId === primary.mountGroupId) ||
                (primary.groupId && o.groupId === primary.groupId)
            );
        }
        return [primary];
    }

    function getActiveMoveSet() {
        const set = new Set();
        uiState.selectedIds.forEach(id => {
            getSelectionMembers(id).forEach(o => set.add(o));
        });
        return Array.from(set);
    }

   function computeHexLinePoints(startW, endW, size) {
        if (!startW || !endW) return [];
        if (size === "B" && scene.grid.snapToGrid) {
            const f0 = worldToAxialFrac(startW.x, startW.y);
            const f1 = worldToAxialFrac(endW.x, endW.y);
            const a0 = axialRound(f0.q, f0.r);
            const a1 = axialRound(f1.q, f1.r);
            const dq = a1.q - a0.q;
            const dr = a1.r - a0.r;
            const ds = (-a1.q - a1.r) - (-a0.q - a0.r);
            const n = Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
            if (n === 0) return [axialToWorld(a0.q, a0.r)];

            const pts = [];
            const seen = new Set();
            for (let i = 0; i <= n; i++) {
                const t = i / n;
                const rd = axialRound(a0.q + dq * t + 1e-6, a0.r + dr * t + 1e-6);
                const key = `${rd.q},${rd.r}`;
                if (!seen.has(key)) {
                    seen.add(key);
                    pts.push(axialToWorld(rd.q, rd.r));
                }
            }
            return pts;
        }

        const stepDist = BASE_R * SQRT3 * (SIZE_MULT[size] || 1);
        const p0 = snapWorldPoint(startW.x, startW.y, size);
        const p1 = snapWorldPoint(endW.x, endW.y, size);
        const dx = p1.x - p0.x;
        const dy = p1.y - p0.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1) return [p0];

        if (!scene.grid.snapToGrid) {
            const count = Math.floor(dist / stepDist);
            const ux = dx / dist;
            const uy = dy / dist;
            const pts = [];
            for (let i = 0; i <= count; i++) {
                pts.push({ x: p0.x + ux * i * stepDist, y: p0.y + uy * i * stepDist });
            }
            return pts;
        }

        const sampleStep = Math.max(4, stepDist / 6);
        const numSamples = Math.max(1, Math.ceil(dist / sampleStep));
        const pts = [p0];
        const minSpacing = stepDist * 0.96;
        for (let i = 1; i <= numSamples; i++) {
            const t = i / numSamples;
            const cand = snapWorldPoint(p0.x + dx * t, p0.y + dy * t, size);
            if (!pts.some(p => Math.hypot(p.x - cand.x, p.y - cand.y) < minSpacing)) {
                pts.push(cand);
            }
        }
        return pts;
    }

    function segmentIntersectsRect(x1, y1, x2, y2, minX, maxX, minY, maxY) {
        let t0 = 0, t1 = 1;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const checks = [[-dx, x1 - minX], [dx, maxX - x1], [-dy, y1 - minY], [dy, maxY - y1]];
        for (const [p, q] of checks) {
            if (Math.abs(p) < 1e-9) {
                if (q < 0) return false;
            } else {
                const r = q / p;
                if (p < 0) {
                    if (r > t1) return false;
                    if (r > t0) t0 = r;
                } else {
                    if (r < t0) return false;
                    if (r < t1) t1 = r;
                }
            }
        }
        return t0 <= t1;
    }

    function hexIntersectsScreenRect(obj, minSx, maxSx, minSy, maxSy) {
        const r = BASE_R * (SIZE_MULT[obj.size] || 1);
        const rotRad = ((obj.rotDeg || 0) * Math.PI) / 180;
        const verts = [];
        let hMinX = Infinity, hMaxX = -Infinity, hMinY = Infinity, hMaxY = -Infinity;

        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + rotRad;
            const sp = worldToScreen(obj.x + r * Math.cos(a), obj.y + r * Math.sin(a));
            verts.push(sp);
            if (sp.x < hMinX) hMinX = sp.x;
            if (sp.x > hMaxX) hMaxX = sp.x;
            if (sp.y < hMinY) hMinY = sp.y;
            if (sp.y > hMaxY) hMaxY = sp.y;
        }

        if (hMaxX < minSx || hMinX > maxSx || hMaxY < minSy || hMinY > maxSy) return false;

        if (verts.some(p => p.x >= minSx && p.x <= maxSx && p.y >= minSy && p.y <= maxSy)) {
            return true;
        }

        const corners = [
            { x: minSx, y: minSy },
            { x: maxSx, y: minSy },
            { x: maxSx, y: maxSy },
            { x: minSx, y: maxSy }
        ];
        for (const c of corners) {
            const w = screenToWorld(c.x, c.y);
            if (pointInHexObject(w.x, w.y, obj)) return true;
        }

        for (let i = 0; i < 6; i++) {
            const p1 = verts[i];
            const p2 = verts[(i + 1) % 6];
            if (segmentIntersectsRect(p1.x, p1.y, p2.x, p2.y, minSx, maxSx, minSy, maxSy)) {
                return true;
            }
        }
        return false;
    }

// ---------------------------------------------------------------------
    // Per-User Delta Undo / Redo History
    // ---------------------------------------------------------------------
    const MAX_HISTORY = 80;
    let undoStack = [];
    let redoStack = [];
    let activeSpawnBatch = null;
    const pendingCoalescedMap = new Map();

    function cloneJson(v) {
        return v === undefined || v === null ? null : JSON.parse(JSON.stringify(v));
    }

    function captureMetaSnapshot() {
        return {
            grid: cloneJson({
                visible: !!scene.grid.visible,
                color: scene.grid.color || "#d3c4a8",
                opacity: scene.grid.opacity ?? 0.45
            }),
            background: cloneJson(scene.background)
        };
    }

    function buildDeltaEntry(label, beforeSnap, afterSnap) {
        const bObjs = new Map((beforeSnap?.objects || []).map(o => [o.id, o]));
        const aObjs = new Map((afterSnap?.objects || []).map(o => [o.id, o]));
        const objIds = new Set([...bObjs.keys(), ...aObjs.keys()]);
        const objects = [];
        objIds.forEach(id => {
            const b = bObjs.get(id) ?? null;
            const a = aObjs.get(id) ?? null;
            if (JSON.stringify(b) !== JSON.stringify(a)) {
                objects.push({ id, before: cloneJson(b), after: cloneJson(a) });
            }
        });

        const bGrps = new Map((beforeSnap?.groups || []).map(g => [g.id, g.data]));
        const aGrps = new Map((afterSnap?.groups || []).map(g => [g.id, g.data]));
        const grpIds = new Set([...bGrps.keys(), ...aGrps.keys()]);
        const groups = [];
        grpIds.forEach(id => {
            const b = bGrps.get(id) ?? null;
            const a = aGrps.get(id) ?? null;
            if (JSON.stringify(b) !== JSON.stringify(a)) {
                groups.push({ id, before: cloneJson(b), after: cloneJson(a) });
            }
        });

        const bNotes = new Map((beforeSnap?.notes || []).map(n => [n.id, n]));
        const aNotes = new Map((afterSnap?.notes || []).map(n => [n.id, n]));
        const noteIds = new Set([...bNotes.keys(), ...aNotes.keys()]);
        const notes = [];
        noteIds.forEach(id => {
            const b = bNotes.get(id) ?? null;
            const a = aNotes.get(id) ?? null;
            if (JSON.stringify(b) !== JSON.stringify(a)) {
                notes.push({ id, before: cloneJson(b), after: cloneJson(a) });
            }
        });

        let meta = null;
        if (beforeSnap?.meta || afterSnap?.meta) {
            const bm = beforeSnap?.meta || null;
            const am = afterSnap?.meta || null;
            if (JSON.stringify(bm) !== JSON.stringify(am)) {
                meta = { before: cloneJson(bm), after: cloneJson(am) };
            }
        }

        if (objects.length === 0 && groups.length === 0 && notes.length === 0 && !meta) {
            return null;
        }
        return { sceneId: scene.id, label, objects, groups, notes, meta };
    }

    function updateUndoRedoButtonsUI() {
        const undoBtn = document.getElementById("cm-btn-undo");
        const redoBtn = document.getElementById("cm-btn-redo");
        const pendingCount = pendingCoalescedMap.size;
        if (undoBtn) {
            const top = undoStack[undoStack.length - 1];
            undoBtn.disabled = undoStack.length === 0 && pendingCount === 0;
            undoBtn.title = top ? `Undo: ${top.label} (Ctrl+Z)` : "Undo (Ctrl+Z)";
        }
        if (redoBtn) {
            const top = redoStack[redoStack.length - 1];
            redoBtn.disabled = redoStack.length === 0;
            redoBtn.title = top ? `Redo: ${top.label} (Ctrl+Y / Ctrl+Shift+Z)` : "Redo (Ctrl+Y / Ctrl+Shift+Z)";
        }
    }

    function pushUndoEntry(entry) {
        if (!entry) return;
        const hasAny =
            (entry.objects && entry.objects.length > 0) ||
            (entry.groups && entry.groups.length > 0) ||
            (entry.notes && entry.notes.length > 0) ||
            Boolean(entry.meta);
        if (!hasAny) return;

        entry.sceneId = entry.sceneId || scene.id;
        undoStack.push(entry);
        if (undoStack.length > MAX_HISTORY) undoStack.shift();
        redoStack.length = 0;
        updateUndoRedoButtonsUI();
    }

    function commitCoalescedUndo(key) {
        const rec = pendingCoalescedMap.get(key);
        if (!rec) return;
        clearTimeout(rec.timer);
        pendingCoalescedMap.delete(key);

        const after = rec.captureAfterFn();
        const entry = buildDeltaEntry(rec.label, rec.before, after);
        if (entry) pushUndoEntry(entry);
        else updateUndoRedoButtonsUI();
    }

    function flushAllCoalescedUndo() {
        Array.from(pendingCoalescedMap.keys()).forEach(k => commitCoalescedUndo(k));
    }

    function recordCoalescedUndo(key, label, captureBeforeFn, captureAfterFn) {
        if (!pendingCoalescedMap.has(key)) {
            flushAllCoalescedUndo();
            pendingCoalescedMap.set(key, {
                key,
                label,
                before: captureBeforeFn(),
                captureAfterFn,
                timer: null
            });
            updateUndoRedoButtonsUI();
        }
        const rec = pendingCoalescedMap.get(key);
        clearTimeout(rec.timer);
        rec.timer = setTimeout(() => commitCoalescedUndo(key), 450);
    }

    function clearMapHistory() {
        pendingCoalescedMap.forEach(r => clearTimeout(r.timer));
        pendingCoalescedMap.clear();
        undoStack = [];
        redoStack = [];
        updateUndoRedoButtonsUI();
    }

    function applyHistoryEntry(entry, direction) {
        if (!entry || (entry.sceneId && entry.sceneId !== scene.id)) return false;
        const isUndo = direction === "undo";
        const { currentUid, isLoreMaster } = getPartyContext();

        const objUpserts = [];
        const objDeletes = [];
        const grpUpserts = [];
        const grpDeletes = [];
        const noteUpserts = [];
        const noteDeletes = [];
        let metaChanged = false;

        (entry.objects || []).forEach(({ id, before, after }) => {
            const target = isUndo ? before : after;
            const expected = isUndo ? after : before;
            const curIdx = scene.objects.findIndex(o => o.id === id);
            const curObj = curIdx !== -1 ? scene.objects[curIdx] : null;

            if (target && !canEditHexObject(target)) return;
            if (curObj && !canEditHexObject(curObj)) return;

            // Never clobber an object owned by another user if they changed or deleted it after our action
            if (expected && expected.ownerUid && expected.ownerUid !== currentUid) {
                if (!curObj || JSON.stringify(curObj) !== JSON.stringify(expected)) return;
            }

            if (target === null) {
                if (curIdx !== -1) {
                    scene.objects.splice(curIdx, 1);
                    objDeletes.push(id);
                }
            } else {
                const restored = cloneJson(target);
                if (curIdx !== -1) scene.objects[curIdx] = restored;
                else scene.objects.push(restored);
                objUpserts.push(restored);
            }
        });

        (entry.groups || []).forEach(({ id, before, after }) => {
            const target = isUndo ? before : after;
            if (target === null) {
                if (scene.groups[id] && !scene.objects.some(o => o.groupId === id)) {
                    delete scene.groups[id];
                    grpDeletes.push(id);
                }
            } else {
                scene.groups[id] = cloneJson(target);
                grpUpserts.push(id);
            }
        });

        const canTouchNote = (n) => !n || isLoreMaster || !n.ownerUid || n.ownerUid === currentUid;
        (entry.notes || []).forEach(({ id, before, after }) => {
            const target = isUndo ? before : after;
            const curIdx = scene.freeNotes.findIndex(n => n.id === id);
            const curNote = curIdx !== -1 ? scene.freeNotes[curIdx] : null;
            if (!canTouchNote(curNote) || !canTouchNote(target)) return;

            if (target === null) {
                if (curIdx !== -1) {
                    scene.freeNotes.splice(curIdx, 1);
                    noteDeletes.push(id);
                }
            } else {
                const restored = cloneJson(target);
                if (curIdx !== -1) scene.freeNotes[curIdx] = restored;
                else scene.freeNotes.push(restored);
                noteUpserts.push(restored);
            }
        });

        if (entry.meta && isLoreMaster) {
            const targetMeta = isUndo ? entry.meta.before : entry.meta.after;
            if (targetMeta) {
                const keepSnap = scene.grid.snapToGrid;
                if (targetMeta.grid) scene.grid = { ...cloneJson(targetMeta.grid), snapToGrid: keepSnap };
                if (targetMeta.background) scene.background = cloneJson(targetMeta.background);
                metaChanged = true;
            }
        }

        const visibleIds = new Set(scene.objects.filter(isObjectVisibleToCurrentUser).map(o => o.id));
        if (objUpserts.length > 0) {
            const restoredVisible = objUpserts.filter(o => visibleIds.has(o.id));
            if (restoredVisible.length > 0) {
                uiState.selectedIds = restoredVisible.map(o => o.id);
                uiState.activeId = restoredVisible[0].id;
            }
        } else {
            uiState.selectedIds = uiState.selectedIds.filter(id => visibleIds.has(id));
            if (!visibleIds.has(uiState.activeId)) uiState.activeId = uiState.selectedIds[0] || null;
        }

        if (objUpserts.length > 0) emitObjectsChanged(objUpserts);
        if (objDeletes.length > 0) emitDeleteObjects(objDeletes);
        grpUpserts.forEach(gid => emitGroupChanged(gid));
        grpDeletes.forEach(gid => emitDeleteGroup(gid));
        noteUpserts.forEach(n => emitNoteChanged(n));
        noteDeletes.forEach(nid => emitDeleteNote(nid));
        if (metaChanged) emitMetaChanged();

        renderToolbarControls();
        renderSidebar();
        renderFreeNotesOverlay();
        requestRender();
        return true;
    }

    function undoMapAction() {
        flushAllCoalescedUndo();
        if (undoStack.length === 0) return;
        const entry = undoStack.pop();
        if (applyHistoryEntry(entry, "undo")) {
            redoStack.push(entry);
        }
        updateUndoRedoButtonsUI();
    }

    function redoMapAction() {
        flushAllCoalescedUndo();
        if (redoStack.length === 0) return;
        const entry = redoStack.pop();
        if (applyHistoryEntry(entry, "redo")) {
            undoStack.push(entry);
        }
        updateUndoRedoButtonsUI();
    }
   
    // ---------------------------------------------------------------------
    // Rendering
    // ---------------------------------------------------------------------
    let renderPending = false;
    function requestRender() {
        if (renderPending) return;
        renderPending = true;
        requestAnimationFrame(() => {
            renderPending = false;
            drawScene();
            syncPerHexNotesOverlay();
        });
    }

    function drawHexPath(targetCtx, cx, cy, r) {
        targetCtx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = cx + r * Math.cos(a);
            const py = cy + r * Math.sin(a);
            if (i === 0) targetCtx.moveTo(px, py);
            else targetCtx.lineTo(px, py);
        }
        targetCtx.closePath();
    }

    function drawGroupSpannedArt(groupId) {
        const grp = scene.groups?.[groupId];
        if (!grp || !grp.artSrc) return;
        const artImg = getImage(grp.artSrc);
        if (!artImg) return;

        const members = scene.objects.filter(o => o.groupId === groupId && isObjectVisibleToCurrentUser(o));
        if (members.length === 0) return;
        const anyGroupHidden = members.some(m => m.hidden);

        const anchor = members.find(m => m.id === grp.anchorId) || members[0];
        const aRad = ((anchor.rotDeg || 0) * Math.PI) / 180;
        const cosInv = Math.cos(-aRad);
        const sinInv = Math.sin(-aRad);

        const toAnchorLocal = (wx, wy) => {
            const dx = wx - anchor.x;
            const dy = wy - anchor.y;
            return {
                x: dx * cosInv - dy * sinInv,
                y: dx * sinInv + dy * cosInv
            };
        };

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        const localClusters = clusterLinkedHexes(members).map(cluster => {
            const worldPoly = cluster.length >= 2
                ? getClusterConvexHull(cluster)
                : getHexWorldVertices(cluster[0]);
            const localPoly = worldPoly.map(p => {
                const lp = toAnchorLocal(p.x, p.y);
                if (lp.x < minX) minX = lp.x;
                if (lp.x > maxX) maxX = lp.x;
                if (lp.y < minY) minY = lp.y;
                if (lp.y > maxY) maxY = lp.y;
                return lp;
            });
            const fillCol = cluster.find(m => m.color && m.color !== "transparent")?.color || null;
            return { localPoly, fillCol };
        });

        const bw = maxX - minX;
        const bh = maxY - minY;
        if (bw <= 0 || bh <= 0) return;

        ctx.save();
        ctx.translate(anchor.x, anchor.y);
        ctx.rotate(aRad);
        ctx.globalAlpha = (anchor.opacity ?? 1) * (anyGroupHidden ? 0.42 : 1);

        if (!isGroupArtOverflow(grp)) {
            ctx.beginPath();
            localClusters.forEach(({ localPoly }) => {
                localPoly.forEach((p, idx) => {
                    if (idx === 0) ctx.moveTo(p.x, p.y);
                    else ctx.lineTo(p.x, p.y);
                });
                ctx.closePath();
            });
            ctx.clip();
        }

        localClusters.forEach(({ localPoly, fillCol }) => {
            if (fillCol) {
                ctx.save();
                tracePolygonPath(ctx, localPoly);
                ctx.fillStyle = fillCol;
                ctx.fill();
                ctx.restore();
            }
        });

        const artScale = grp.artScale || 1;
        const fit = (bh / artImg.height) * artScale;
        const dw = artImg.width * fit;
        const dh = artImg.height * fit;
        const cx = (minX + maxX) / 2 + (grp.artX || 0);
        const cy = (minY + maxY) / 2 + (grp.artY || 0);
        ctx.translate(cx, cy);
        ctx.rotate(((grp.artRotDeg || 0) * Math.PI) / 180);
        ctx.drawImage(artImg, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
    }

    function getHexWorldVertices(obj) {
        const r = BASE_R * (SIZE_MULT[obj.size] || 1);
        const rad = ((obj.rotDeg || 0) * Math.PI) / 180;
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + rad;
            pts.push({
                x: obj.x + r * Math.cos(a),
                y: obj.y + r * Math.sin(a)
            });
        }
        return pts;
    }

    function computeConvexHull(points) {
        if (!points || points.length < 3) return points || [];
        const sorted = [...points].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
        const unique = [];
        for (const p of sorted) {
            const last = unique[unique.length - 1];
            if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 0.5) {
                unique.push(p);
            }
        }
        if (unique.length < 3) return unique;

        const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

        const lower = [];
        for (const p of unique) {
            while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 1e-3) {
                lower.pop();
            }
            lower.push(p);
        }

        const upper = [];
        for (let i = unique.length - 1; i >= 0; i--) {
            const p = unique[i];
            while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 1e-3) {
                upper.pop();
            }
            upper.push(p);
        }

        lower.pop();
        upper.pop();
        return lower.concat(upper);
    }

    function clusterLinkedHexes(members) {
        const visited = new Set();
        const clusters = [];
        for (const start of members) {
            if (visited.has(start.id)) continue;
            const queue = [start];
            const cluster = [];
            visited.add(start.id);
            while (queue.length > 0) {
                const cur = queue.shift();
                cluster.push(cur);
                const r1 = BASE_R * (SIZE_MULT[cur.size] || 1);
                for (const other of members) {
                    if (visited.has(other.id)) continue;
                    const r2 = BASE_R * (SIZE_MULT[other.size] || 1);
                    const dist = Math.hypot(other.x - cur.x, other.y - cur.y);
                    if (dist <= (r1 + r2) * 1.02 + 2) {
                        visited.add(other.id);
                        queue.push(other);
                    }
                }
            }
            clusters.push(cluster);
        }
        return clusters;
    }

    function getClusterConvexHull(cluster) {
        const allVerts = [];
        cluster.forEach(m => {
            allVerts.push(...getHexWorldVertices(m));
        });
        return computeConvexHull(allVerts);
    }

    function tracePolygonPath(targetCtx, pts) {
        if (!pts || pts.length < 3) return;
        targetCtx.beginPath();
        pts.forEach((p, idx) => {
            if (idx === 0) targetCtx.moveTo(p.x, p.y);
            else targetCtx.lineTo(p.x, p.y);
        });
        targetCtx.closePath();
    }

    function pointInPolygon(px, py, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i].x, yi = poly[i].y;
            const xj = poly[j].x, yj = poly[j].y;
            const intersect = ((yi > py) !== (yj > py)) &&
                (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-12) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }

    function findHitHexObject(wx, wy) {
        const sortedDesc = [...scene.objects].filter(isObjectVisibleToCurrentUser).sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0));
        const directHit = sortedDesc.find(o => pointInHexObject(wx, wy, o));
        if (directHit) return directHit;

        const groupMap = new Map();
        sortedDesc.forEach(o => {
            if (!o.groupId || scene.groups?.[o.groupId]?.serpentine) return;
            if (!groupMap.has(o.groupId)) groupMap.set(o.groupId, []);
            groupMap.get(o.groupId).push(o);
        });
        for (const members of groupMap.values()) {
            if (members.length < 2) continue;
            for (const cluster of clusterLinkedHexes(members)) {
                if (cluster.length < 2) continue;
                const hull = getClusterConvexHull(cluster);
                if (pointInPolygon(wx, wy, hull)) {
                    return cluster[0];
                }
            }
        }
        return null;
    }
   
    function drawScene() {
        if (!canvas || !ctx) return;
        const dpr = window.devicePixelRatio || 1;
        const w = uiState.viewW;
        const h = uiState.viewH;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cam = scene.camera;
        ctx.translate(w / 2, h / 2);
        ctx.rotate((cam.viewRotDeg * Math.PI) / 180);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-cam.x, -cam.y);

        // 1. Background Image
        const bg = scene.background;
        const loadedBgImg = bg.src ? getImage(bg.src) : null;
        if (loadedBgImg) {
            ctx.save();
            ctx.globalAlpha = bg.opacity ?? 1;
            ctx.translate(bg.x || 0, bg.y || 0);
            ctx.rotate(((bg.rotDeg || 0) * Math.PI) / 180);
            const sc = bg.scale || 1;
            ctx.scale(sc, sc);
            ctx.drawImage(loadedBgImg, -loadedBgImg.width / 2, -loadedBgImg.height / 2);
            ctx.restore();
        }

        // 2. Hex Grid (clipped & bounded to background image if present)
        if (scene.grid.visible) {
            const viewCorners = [
                screenToWorld(0, 0),
                screenToWorld(w, 0),
                screenToWorld(w, h),
                screenToWorld(0, h)
            ];

            let minX = Math.min(...viewCorners.map(c => c.x)) - BASE_R * 2;
            let maxX = Math.max(...viewCorners.map(c => c.x)) + BASE_R * 2;
            let minY = Math.min(...viewCorners.map(c => c.y)) - BASE_R * 2;
            let maxY = Math.max(...viewCorners.map(c => c.y)) + BASE_R * 2;

            ctx.save();

            if (loadedBgImg) {
                const bx = bg.x || 0;
                const by = bg.y || 0;
                const sc = bg.scale || 1;
                const rad = ((bg.rotDeg || 0) * Math.PI) / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                const hw = (loadedBgImg.width * sc) / 2;
                const hh = (loadedBgImg.height * sc) / 2;

                const imgCorners = [
                    { x: -hw, y: -hh },
                    { x: hw, y: -hh },
                    { x: hw, y: hh },
                    { x: -hw, y: hh }
                ].map(p => ({
                    x: bx + p.x * cos - p.y * sin,
                    y: by + p.x * sin + p.y * cos
                }));

                minX = Math.max(minX, Math.min(...imgCorners.map(c => c.x)) - BASE_R * 2);
                maxX = Math.min(maxX, Math.max(...imgCorners.map(c => c.x)) + BASE_R * 2);
                minY = Math.max(minY, Math.min(...imgCorners.map(c => c.y)) - BASE_R * 2);
                maxY = Math.min(maxY, Math.max(...imgCorners.map(c => c.y)) + BASE_R * 2);

                ctx.save();
                ctx.translate(bx, by);
                ctx.rotate(rad);
                ctx.scale(sc, sc);
                ctx.beginPath();
                ctx.rect(-loadedBgImg.width / 2, -loadedBgImg.height / 2, loadedBgImg.width, loadedBgImg.height);
                ctx.restore();
                ctx.clip();
            }

            const qMin = Math.floor(minX / (BASE_R * 1.5)) - 1;
            const qMax = Math.ceil(maxX / (BASE_R * 1.5)) + 1;

            ctx.strokeStyle = scene.grid.color || "#d3c4a8";
            ctx.globalAlpha = scene.grid.opacity ?? 0.45;
            ctx.lineWidth = Math.max(0.75, 1 / cam.zoom);

            const halfR = BASE_R * 0.5;
            const halfH = (SQRT3 / 2) * BASE_R;
            ctx.beginPath();
            if (qMax - qMin <= 360) {
                for (let q = qMin; q <= qMax; q++) {
                    const rMin = Math.floor(minY / (BASE_R * SQRT3) - q / 2) - 1;
                    const rMax = Math.ceil(maxY / (BASE_R * SQRT3) - q / 2) + 1;
                    if (rMax - rMin > 360) continue;
                    for (let r = rMin; r <= rMax; r++) {
                        const c = axialToWorld(q, r);
                        ctx.moveTo(c.x - halfR, c.y - halfH);
                        ctx.lineTo(c.x + halfR, c.y - halfH);
                        ctx.lineTo(c.x + BASE_R, c.y);
                        ctx.lineTo(c.x + halfR, c.y + halfH);
                    }
                }
                ctx.stroke();
            }
            ctx.restore();
        }

        // 3. Linked group connector lines
        const drawnGroups = new Map();
        scene.objects.forEach(o => {
            if (!o.groupId || scene.groups?.[o.groupId]?.serpentine || !isObjectVisibleToCurrentUser(o)) return;
            if (!drawnGroups.has(o.groupId)) drawnGroups.set(o.groupId, []);
            drawnGroups.get(o.groupId).push(o);
        });
        drawnGroups.forEach(members => {
            if (members.length < 2) return;
            ctx.save();
            ctx.strokeStyle = "#d97706";
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = Math.max(1.5, 2 / cam.zoom);
            ctx.setLineDash([6 / cam.zoom, 4 / cam.zoom]);
            for (let i = 1; i < members.length; i++) {
                ctx.beginPath();
                ctx.moveTo(members[0].x, members[0].y);
                ctx.lineTo(members[i].x, members[i].y);
                ctx.stroke();
            }
            ctx.restore();
        });

        // 4. Hex Objects sorted by zIndex
        const sorted = scene.objects.filter(isObjectVisibleToCurrentUser).sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
        const activeObj = scene.objects.find(o => o.id === uiState.activeId && isObjectVisibleToCurrentUser(o));
        const activeGroupId = activeObj?.groupId || null;
        const activeMountGroupId = activeObj?.mountGroupId || null;
        const groupSpannedRendered = new Set();
        const boundaryOpacity = uiState.objectBorderOpacity ?? 1;
        const groupBuckets = new Map();
        sorted.forEach(obj => {
            if (!obj.groupId || scene.groups?.[obj.groupId]?.serpentine) return;
            const bucketKey = `${obj.groupId}::${obj.hidden ? 1 : 0}`;
            if (!groupBuckets.has(bucketKey)) groupBuckets.set(bucketKey, []);
            groupBuckets.get(bucketKey).push(obj);
        });

        const objClusterMap = new Map();
        const drawnClusterFills = new Set();
        groupBuckets.forEach((members, bucketKey) => {
            if (members.length < 2) return;
            clusterLinkedHexes(members).forEach((cluster, cIdx) => {
                if (cluster.length < 2) return;
                const hull = getClusterConvexHull(cluster);
                const info = {
                    key: `${bucketKey}::${cIdx}`,
                    groupId: cluster[0].groupId,
                    cluster,
                    hull,
                    hidden: !!cluster[0].hidden
                };
                cluster.forEach(m => objClusterMap.set(m.id, info));
            });
        });

        sorted.forEach(obj => {
            const clusterInfo = objClusterMap.get(obj.id) || null;
            const r = BASE_R * (SIZE_MULT[obj.size] || 1);
            const isSelected = uiState.selectedIds.includes(obj.id);
            const isGroupPeer = Boolean(
                (activeGroupId && obj.groupId === activeGroupId) ||
                (activeMountGroupId && obj.mountGroupId === activeMountGroupId)
            );
            const grp = obj.groupId ? scene.groups?.[obj.groupId] : null;
            const hasGroupArt = Boolean(grp && grp.artSrc);

            ctx.save();
            ctx.translate(obj.x, obj.y);
            ctx.rotate(((obj.rotDeg || 0) * Math.PI) / 180);
            ctx.globalAlpha = (obj.opacity ?? 1) * (obj.hidden ? 0.42 : 1);

            if (!hasGroupArt) {
                if (clusterInfo && !drawnClusterFills.has(clusterInfo.key)) {
                    drawnClusterFills.add(clusterInfo.key);
                    const uniformColor = clusterInfo.cluster[0].color;
                    if (uniformColor && uniformColor !== "transparent" && clusterInfo.cluster.every(m => m.color === uniformColor)) {
                        ctx.save();
                        ctx.globalAlpha = (clusterInfo.cluster[0].opacity ?? 1) * (clusterInfo.hidden ? 0.42 : 1);
                        tracePolygonPath(ctx, clusterInfo.hull);
                        ctx.fillStyle = uniformColor;
                        ctx.fill();
                        ctx.restore();
                    }
                }
                const overflowArt = isHexArtOverflow(obj);
                ctx.save();
                if (!overflowArt) {
                    drawHexPath(ctx, 0, 0, r);
                    ctx.clip();
                }
                if (!clusterInfo && obj.color && obj.color !== "transparent") {
                    drawHexPath(ctx, 0, 0, r);
                    ctx.fillStyle = obj.color;
                    ctx.fill();
                } else if (clusterInfo && obj.color && obj.color !== "transparent" && !clusterInfo.cluster.every(m => m.color === obj.color)) {
                    drawHexPath(ctx, 0, 0, r);
                    ctx.fillStyle = obj.color;
                    ctx.fill();
                }
                if (obj.artSrc) {
                    const artEntry = getImageEntry(obj.artSrc);
                    if (artEntry) {
                        const artImg = artEntry.img;
                        const artScale = obj.artScale || 1;
                        const hexH = r * SQRT3;
                        if (obj.artFitMode === "tile") {
                            const baseFit = hexH / artImg.height;
                            const dw = artImg.width * baseFit * artScale;
                            const dh = artImg.height * baseFit * artScale;
                            ctx.translate(obj.artX || 0, obj.artY || 0);
                            ctx.rotate(((obj.artRotDeg || 0) * Math.PI) / 180);
                            if (obj.artFlipX) ctx.scale(-1, 1);
                            ctx.drawImage(artImg, -dw / 2, -dh / 2, dw, dh);
                        } else {
                            const baseFit = (hexH / artImg.height) * BUST_FIT_SCALE;
                            const dw = artImg.width * baseFit * artScale;
                            const dh = artImg.height * baseFit * artScale;
                            const cx = (artEntry.headOffsetRatio || 0) * dw + (obj.artX || 0);
                            const cy = Math.max(0, (dh - hexH) / 2) + (obj.artY || 0);
                            ctx.translate(cx, cy);
                            ctx.rotate(((obj.artRotDeg || 0) * Math.PI) / 180);
                            if (obj.artFlipX) ctx.scale(-1, 1);
                            ctx.drawImage(artImg, -dw / 2, -dh / 2, dw, dh);
                        }
                    }
                }
                ctx.restore();
            }
            ctx.restore();

            if (hasGroupArt && !groupSpannedRendered.has(obj.groupId)) {
                groupSpannedRendered.add(obj.groupId);
                drawGroupSpannedArt(obj.groupId);
            }

            if (clusterInfo) {
                const lastMemberInSorted = sorted.filter(m => objClusterMap.get(m.id) === clusterInfo).pop();
                if (obj === lastMemberInSorted) {
                    const anySelected = clusterInfo.cluster.some(m => uiState.selectedIds.includes(m.id));
                    const anyGroupPeer = Boolean(
                        (activeGroupId && clusterInfo.groupId === activeGroupId) ||
                        (activeMountGroupId && clusterInfo.cluster.some(m => m.mountGroupId === activeMountGroupId))
                    );
                    const grpAnchor = clusterInfo.cluster.find(m => m.id === scene.groups?.[clusterInfo.groupId]?.anchorId) || clusterInfo.cluster[0];
                    const maxOpacity = Math.max(...clusterInfo.cluster.map(m => m.opacity ?? 1));

                    const borderAlpha = maxOpacity * (clusterInfo.hidden ? 0.65 : 1) * ((anySelected || anyGroupPeer) ? 1 : boundaryOpacity);
                    if (borderAlpha > 0) {
                        ctx.save();
                        ctx.globalAlpha = borderAlpha;
                        ctx.lineJoin = "round";
                        ctx.lineCap = "round";
                        tracePolygonPath(ctx, clusterInfo.hull);

                        if (anySelected) {
                            ctx.strokeStyle = "#f59e0b";
                            ctx.lineWidth = Math.max(2.5, 3 / cam.zoom);
                        } else if (anyGroupPeer) {
                            ctx.strokeStyle = "#38bdf8";
                            ctx.lineWidth = Math.max(2, 2.2 / cam.zoom);
                        } else if (clusterInfo.hidden) {
                            ctx.strokeStyle = "#cbd5e1";
                            ctx.setLineDash([5 / cam.zoom, 4 / cam.zoom]);
                            ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                        } else {
                            ctx.strokeStyle = grpAnchor.borderColor || "#2c251e";
                            ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                        }
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            } else if (grp?.serpentine) {
                const borderAlpha = (obj.opacity ?? 1) * (obj.hidden ? 0.65 : 1) * ((isSelected || isGroupPeer) ? 1 : boundaryOpacity);
                if (borderAlpha > 0) {
                    const peers = scene.objects.filter(o => o.groupId === obj.groupId && isObjectVisibleToCurrentUser(o));
                    const step = r * SQRT3;
                    const rotRad = ((obj.rotDeg || 0) * Math.PI) / 180;
                    ctx.save();
                    ctx.globalAlpha = borderAlpha;
                    if (isSelected) {
                        ctx.strokeStyle = "#f59e0b";
                        ctx.lineWidth = Math.max(2.5, 3 / cam.zoom);
                    } else if (isGroupPeer) {
                        ctx.strokeStyle = "#38bdf8";
                        ctx.lineWidth = Math.max(2, 2.2 / cam.zoom);
                    } else if (obj.hidden) {
                        ctx.strokeStyle = "#cbd5e1";
                        ctx.setLineDash([5 / cam.zoom, 4 / cam.zoom]);
                        ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                    } else {
                        ctx.strokeStyle = obj.borderColor || "#2c251e";
                        ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                    }
                    ctx.beginPath();
                    for (let k = 0; k < 6; k++) {
                        const edgeNorm = (k * Math.PI) / 3 + Math.PI / 6 + rotRad;
                        const nx = obj.x + step * Math.cos(edgeNorm);
                        const ny = obj.y + step * Math.sin(edgeNorm);
                        const hasNeighbor = peers.some(p => p.id !== obj.id && Math.hypot(p.x - nx, p.y - ny) < step * 0.35);
                        if (!hasNeighbor) {
                            const a1 = (k * Math.PI) / 3 + rotRad;
                            const a2 = ((k + 1) * Math.PI) / 3 + rotRad;
                            ctx.moveTo(obj.x + r * Math.cos(a1), obj.y + r * Math.sin(a1));
                            ctx.lineTo(obj.x + r * Math.cos(a2), obj.y + r * Math.sin(a2));
                        }
                    }
                    ctx.stroke();
                    ctx.restore();
                }
            } else {
                const borderAlpha = (obj.opacity ?? 1) * (obj.hidden ? 0.65 : 1) * ((isSelected || isGroupPeer) ? 1 : boundaryOpacity);
                if (borderAlpha > 0) {
                    ctx.save();
                    ctx.translate(obj.x, obj.y);
                    ctx.rotate(((obj.rotDeg || 0) * Math.PI) / 180);
                    ctx.globalAlpha = borderAlpha;

                    drawHexPath(ctx, 0, 0, r);
                    if (isSelected) {
                        ctx.strokeStyle = "#f59e0b";
                        ctx.lineWidth = Math.max(2.5, 3 / cam.zoom);
                    } else if (isGroupPeer) {
                        ctx.strokeStyle = "#38bdf8";
                        ctx.lineWidth = Math.max(2, 2.2 / cam.zoom);
                    } else if (obj.hidden) {
                        ctx.strokeStyle = "#cbd5e1";
                        ctx.setLineDash([5 / cam.zoom, 4 / cam.zoom]);
                        ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                    } else {
                        ctx.strokeStyle = obj.borderColor || "#2c251e";
                        ctx.lineWidth = Math.max(1.5, 1.8 / cam.zoom);
                    }
                    ctx.stroke();
                    ctx.restore();
                }
            }

            if (obj.hidden) {
                const badgeScale = Math.max(0.65, Math.min(1.5, SIZE_MULT[obj.size] || 1));
                ctx.save();
                ctx.translate(obj.x, obj.y);
                ctx.rotate((-(cam.viewRotDeg || 0) * Math.PI) / 180);
                ctx.scale(badgeScale, badgeScale);
                ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
                ctx.strokeStyle = "#cbd5e1";
                ctx.lineWidth = 1;
                ctx.fillRect(-16, -6, 32, 12);
                ctx.strokeRect(-16, -6, 32, 12);
                ctx.fillStyle = "#f8fafc";
                ctx.font = "bold 7.5px sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText("HIDDEN", 0, 0.5);
                ctx.restore();
            }
        });

        // 5. Rotation handle for active editable object (outside hex edge only)
        if (uiState.tool !== "draw" && activeObj && canEditHexObject(activeObj) && !activeObj.locked) {
            const r = BASE_R * (SIZE_MULT[activeObj.size] || 1);
            const rad = (((activeObj.rotDeg || 0) - 90) * Math.PI) / 180;
            const edgeDist = (SQRT3 / 2) * r;
            const sx = activeObj.x + edgeDist * Math.cos(rad);
            const sy = activeObj.y + edgeDist * Math.sin(rad);
            const hx = activeObj.x + (r + 18) * Math.cos(rad);
            const hy = activeObj.y + (r + 18) * Math.sin(rad);

            ctx.save();
            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 1.5 / cam.zoom;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(hx, hy);
            ctx.stroke();

            ctx.fillStyle = "#f59e0b";
            ctx.beginPath();
            ctx.arc(hx, hy, 6 / cam.zoom, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // 5.5 Draw Hex Preview (hover cursor or line drag)
        if (uiState.tool === "draw") {
            let previewPts = [];
            let previewSize = uiState.drawSize || "B";
            const previewCreature = uiState.dragState?.type === "draw_line"
                ? uiState.dragState.creatureName
                : (!uiState.dragState ? uiState.drawCreature : null);
            const cInfo = previewCreature ? findCompendiumCreatureByName(previewCreature) : null;
            const cParsed = cInfo ? parseSheetSizeCode(cInfo.found.size || "B") : { count: 1, baseSize: previewSize };
            if (cInfo) previewSize = cParsed.baseSize;

            if (uiState.dragState?.type === "draw_line") {
                previewSize = uiState.dragState.size;
                previewPts = computeHexLinePoints(uiState.dragState.startWorld, uiState.dragState.endWorld, previewSize);
            } else if (!uiState.dragState && uiState.hoverWorld) {
                previewPts = [snapWorldPoint(uiState.hoverWorld.x, uiState.hoverWorld.y, previewSize)];
            }

            if (previewPts.length > 0) {
                const pr = BASE_R * (SIZE_MULT[previewSize] || 1);
                const groupStep = pr * SQRT3;
                const previewHexes = [];
                ctx.save();
                ctx.fillStyle = "rgba(245, 158, 11, 0.22)";
                ctx.strokeStyle = "#f59e0b";
                ctx.lineWidth = 2 / cam.zoom;
                ctx.setLineDash([5 / cam.zoom, 4 / cam.zoom]);
                previewPts.forEach(pt => {
                    const stack = Array.from({ length: cParsed.count }, (_, i) => ({ x: pt.x, y: pt.y + i * groupStep }));
                    if (cParsed.count > 1 && previewHexes.some(h => stack.some(s => Math.hypot(h.x - s.x, h.y - s.y) < groupStep * 0.5))) {
                        return;
                    }
                    stack.forEach(s => {
                        previewHexes.push(s);
                        drawHexPath(ctx, s.x, s.y, pr);
                        ctx.fill();
                        ctx.stroke();
                    });
                });
                ctx.restore();
            }
        }

        // 6. Hex Ruler & Draw Line Pill
        if (uiState.tool === "ruler" && uiState.rulerStart && uiState.rulerEnd) {
            const p1 = uiState.rulerStart;
            const p2 = uiState.rulerEnd;
            ctx.save();
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 2.5 / cam.zoom;
            ctx.setLineDash([6 / cam.zoom, 4 / cam.zoom]);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(p1.x, p1.y, 4 / cam.zoom, 0, Math.PI * 2);
            ctx.arc(p2.x, p2.y, 4 / cam.zoom, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (rulerPill) {
                const hexes = hexDistanceWorld(p1.x, p1.y, p2.x, p2.y);
                rulerPill.textContent = `Distance: ${hexes} hex${hexes === 1 ? "" : "es"}`;
                rulerPill.style.display = "block";
            }
        } else if (uiState.dragState?.type === "draw_line" && rulerPill) {
            const count = computeHexLinePoints(uiState.dragState.startWorld, uiState.dragState.endWorld, uiState.dragState.size).length;
            rulerPill.textContent = uiState.dragState.creatureName
                ? `Draw ${uiState.dragState.creatureName}: ${count}`
                : `Draw Size ${uiState.dragState.size}: ${count} hex${count === 1 ? "" : "es"}`;
            rulerPill.style.display = "block";
        } else if (rulerPill && !rulerPill.dataset.tempToast) {
            rulerPill.style.display = "none";
        }
        ctx.restore();

        // 7. Screen-space Box Select Marquee
        if (uiState.dragState?.type === "boxselect" && uiState.dragState.hasDragged) {
            const ds = uiState.dragState;
            const rx = Math.min(ds.startSx, ds.curSx);
            const ry = Math.min(ds.startSy, ds.curSy);
            const rw = Math.abs(ds.curSx - ds.startSx);
            const rh = Math.abs(ds.curSy - ds.startSy);

            ctx.save();
            ctx.scale(dpr, dpr);
            ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 1.5;
            ctx.setLineDash([5, 4]);
            ctx.fillRect(rx, ry, rw, rh);
            ctx.strokeRect(rx, ry, rw, rh);
            ctx.restore();
        }
    }

    // ---------------------------------------------------------------------
    // Per-Hex Toggleable Movable Text Areas
    // ---------------------------------------------------------------------
    function syncPerHexNotesOverlay() {
        if (!overlayLayer) return;
        const activeIds = new Set();

        scene.objects.forEach(obj => {
            if (!obj.showText || !isObjectVisibleToCurrentUser(obj)) return;
            activeIds.add(obj.id);
            const editable = canEditHexObject(obj);

            let card = overlayLayer.querySelector(`.cm-hex-note-card[data-obj-id="${obj.id}"]`);
            if (!card) {
                card = document.createElement("div");
                card.className = "cm-hex-note-card";
                card.dataset.objId = obj.id;
                card.innerHTML = `
                    <div class="cm-hex-note-header">
                        <span class="cm-hex-note-badge">Size ${obj.size}</span>
                        <button type="button" class="cm-btn cm-mini-btn" title="Hide text box">&times;</button>
                    </div>
                    <div class="cm-hex-note-body">
                        <input type="text" class="cm-hn-name" placeholder="Hex Name...">
                        <textarea class="cm-hn-notes" placeholder="Notes..."></textarea>
                    </div>
                `;
                const hdr = card.querySelector(".cm-hex-note-header");
                const closeBtn = card.querySelector("button");
                const nameIn = card.querySelector(".cm-hn-name");
                const notesIn = card.querySelector(".cm-hn-notes");

                closeBtn.onclick = (e) => {
                    e.stopPropagation();
                    if (!canEditHexObject(obj)) return;
                    flushAllCoalescedUndo();
                    const beforeObj = cloneJson(obj);
                    obj.showText = false;
                    pushUndoEntry(buildDeltaEntry("Hide hex text", { objects: [beforeObj] }, { objects: [cloneJson(obj)] }));
                    syncPerHexNotesOverlay();
                    requestRender();
                    renderSidebar();
                    emitObjectsChanged([obj]);
                };
                nameIn.oninput = () => {
                    if (!canEditHexObject(obj)) return;
                    recordCoalescedUndo(
                        `obj_${obj.id}`,
                        "Edit hex name",
                        () => ({ objects: [cloneJson(obj)] }),
                        () => {
                            const cur = scene.objects.find(o => o.id === obj.id);
                            return { objects: cur ? [cloneJson(cur)] : [] };
                        }
                    );
                    obj.name = nameIn.value;
                    scheduleObjectsChanged([obj]);
                };
                notesIn.oninput = () => {
                    if (!canEditHexObject(obj)) return;
                    recordCoalescedUndo(
                        `obj_${obj.id}`,
                        "Edit hex notes",
                        () => ({ objects: [cloneJson(obj)] }),
                        () => {
                            const cur = scene.objects.find(o => o.id === obj.id);
                            return { objects: cur ? [cloneJson(cur)] : [] };
                        }
                    );
                    obj.notes = notesIn.value;
                    scheduleObjectsChanged([obj]);
                };
                hdr.onpointerdown = (e) => {
                    if (e.target.tagName === "BUTTON") return;
                    e.stopPropagation();
                    flushAllCoalescedUndo();
                    const startX = e.clientX;
                    const startY = e.clientY;
                    const origOx = obj.textOffsetX ?? 24;
                    const origOy = obj.textOffsetY ?? -24;
                    const beforeObj = canEditHexObject(obj) ? cloneJson(obj) : null;
                    const onMove = (ev) => {
                        obj.textOffsetX = origOx + (ev.clientX - startX);
                        obj.textOffsetY = origOy + (ev.clientY - startY);
                        syncPerHexNotesOverlay();
                    };
                    const onUp = () => {
                        window.removeEventListener("pointermove", onMove);
                        window.removeEventListener("pointerup", onUp);
                        if (canEditHexObject(obj)) {
                            if (beforeObj) {
                                pushUndoEntry(buildDeltaEntry("Move hex note", { objects: [beforeObj] }, { objects: [cloneJson(obj)] }));
                            }
                            emitObjectsChanged([obj]);
                        }
                    };
                    window.addEventListener("pointermove", onMove);
                    window.addEventListener("pointerup", onUp);
                };
                overlayLayer.appendChild(card);
            }

            const pos = worldToScreen(obj.x, obj.y);
            const ox = obj.textOffsetX ?? 24;
            const oy = obj.textOffsetY ?? -24;
            card.style.left = `${Math.round(pos.x + ox)}px`;
            card.style.top = `${Math.round(pos.y + oy)}px`;

            const nameIn = card.querySelector(".cm-hn-name");
            const notesIn = card.querySelector(".cm-hn-notes");
            const closeBtn = card.querySelector("button");
            nameIn.readOnly = !editable;
            notesIn.readOnly = !editable;
            closeBtn.style.display = editable ? "inline-block" : "none";

            if (document.activeElement !== nameIn) nameIn.value = obj.name || "";
            if (document.activeElement !== notesIn) notesIn.value = obj.notes || "";
            card.querySelector(".cm-hex-note-badge").textContent = obj.groupId
                ? `Size ${obj.size} (Linked)`
                : (obj.mountGroupId ? `Size ${obj.size} (Mounted)` : `Size ${obj.size}`);
        });

        overlayLayer.querySelectorAll(".cm-hex-note-card").forEach(el => {
            if (!activeIds.has(el.dataset.objId)) el.remove();
        });
    }

    // ---------------------------------------------------------------------
    // Object-Free Floating Text Areas (Initiative, etc.) + Party Visibility
    // ---------------------------------------------------------------------
    function canCurrentUserViewFreeNote(note) {
        const vis = note.visibility || { mode: "all", allowedUids: [] };
        if (vis.mode === "all") return true;
        const { currentUid, isLoreMaster } = getPartyContext();
        if (!currentUid) return true;
        if (note.ownerUid && note.ownerUid === currentUid) return true;
        if (isLoreMaster && vis.mode !== "private") return true;
        if (vis.mode === "private") return false;
        if (vis.mode === "custom") {
            return Array.isArray(vis.allowedUids) && vis.allowedUids.includes(currentUid);
        }
        return true;
    }

    function renderFreeNotesOverlay() {
        if (!overlayLayer) return;
        overlayLayer.querySelectorAll(".cm-free-note").forEach(el => el.remove());

        const { currentUid, members } = getPartyContext();

        (scene.freeNotes || []).forEach(note => {
            if (!canCurrentUserViewFreeNote(note)) return;

            const box = document.createElement("div");
            box.className = `cm-free-note ${note.minimized ? "minimized" : ""}`;
            box.dataset.noteId = note.id;
            box.style.left = `${note.x ?? 20}px`;
            box.style.top = `${note.y ?? 50}px`;
            box.style.width = `${note.width ?? 230}px`;
            if (!note.minimized) box.style.height = `${note.height ?? 180}px`;
            box.style.transform = `rotate(${note.rotDeg || 0}deg)`;

            const vis = note.visibility || { mode: "all", allowedUids: [] };
            const showVisPanel = uiState.editingFreeNoteVisId === note.id;

            const memberChecks = members.length > 0
                ? members.map(m => {
                    const checked = (vis.allowedUids || []).includes(m.uid) ? "checked" : "";
                    return `<label style="display:flex;align-items:center;gap:4px;margin:0;cursor:pointer;">
                        <input type="checkbox" class="cm-fn-member-cb" value="${m.uid}" ${checked}>
                        <span>${escapeHtml(m.name || m.email || m.uid)}</span>
                    </label>`;
                }).join("")
                : `<div class="hint">Join a party to subselect members.</div>`;

            box.innerHTML = `
                <div class="cm-free-note-header">
                    <input type="text" class="cm-free-note-title" value="${escapeHtml(note.title || "Note")}" placeholder="Title...">
                    <button type="button" class="cm-btn cm-mini-btn cm-fn-min" title="${note.minimized ? "Expand" : "Minimize"}">${note.minimized ? "+" : "—"}</button>
                    <button type="button" class="cm-btn cm-mini-btn cm-fn-del" title="Delete">&times;</button>
                </div>
                ${note.minimized ? "" : `
                <div class="cm-free-note-body">
                    <textarea class="cm-free-note-textarea" placeholder="Initiative order, round notes...">${escapeHtml(note.text || "")}</textarea>
                    <div class="cm-free-note-controls">
                        <div style="display:flex;align-items:center;gap:3px;">
                            <button type="button" class="cm-btn cm-mini-btn cm-fn-rotl" title="Rotate -15°">↺</button>
                            <span style="min-width:26px;text-align:center;">${note.rotDeg || 0}°</span>
                            <button type="button" class="cm-btn cm-mini-btn cm-fn-rotr" title="Rotate +15°">↻</button>
                        </div>
                        <select class="cm-select cm-fn-vis-mode" style="font-size:0.68rem;padding:2px;width:auto;">
                            <option value="all" ${vis.mode === "all" ? "selected" : ""}>All Party</option>
                            <option value="private" ${vis.mode === "private" ? "selected" : ""}>Only Me</option>
                            <option value="custom" ${vis.mode === "custom" ? "selected" : ""}>Subselect...</option>
                        </select>
                    </div>
                    ${(vis.mode === "custom" || showVisPanel) ? `<div class="cm-free-note-vis-box">${memberChecks}</div>` : ""}
                </div>
                <div class="cm-free-note-resize" title="Resize"></div>
                `}
            `;

            const hdr = box.querySelector(".cm-free-note-header");
            const titleIn = box.querySelector(".cm-free-note-title");
            titleIn.oninput = () => {
                recordCoalescedUndo(
                    `note_${note.id}`,
                    "Edit note title",
                    () => ({ notes: [cloneJson(note)] }),
                    () => {
                        const cur = scene.freeNotes.find(n => n.id === note.id);
                        return { notes: cur ? [cloneJson(cur)] : [] };
                    }
                );
                note.title = titleIn.value;
                scheduleNoteChanged(note);
            };

            box.querySelector(".cm-fn-min").onclick = (e) => {
                e.stopPropagation();
                flushAllCoalescedUndo();
                const beforeN = cloneJson(note);
                note.minimized = !note.minimized;
                pushUndoEntry(buildDeltaEntry("Toggle note", { notes: [beforeN] }, { notes: [cloneJson(note)] }));
                renderFreeNotesOverlay();
                emitNoteChanged(note);
            };
            box.querySelector(".cm-fn-del").onclick = (e) => {
                e.stopPropagation();
                if (!confirm(`Delete note "${note.title || "Note"}"?`)) return;
                flushAllCoalescedUndo();
                const beforeN = cloneJson(note);
                scene.freeNotes = scene.freeNotes.filter(n => n.id !== note.id);
                pushUndoEntry(buildDeltaEntry("Delete note", { notes: [beforeN] }, { notes: [] }));
                renderFreeNotesOverlay();
                emitDeleteNote(note.id);
            };

            hdr.onpointerdown = (e) => {
                if (["INPUT", "BUTTON", "SELECT"].includes(e.target.tagName)) return;
                e.stopPropagation();
                flushAllCoalescedUndo();
                const sx = e.clientX;
                const sy = e.clientY;
                const ox = note.x ?? 20;
                const oy = note.y ?? 50;
                const beforeN = cloneJson(note);
                const onMove = (ev) => {
                    note.x = ox + (ev.clientX - sx);
                    note.y = oy + (ev.clientY - sy);
                    box.style.left = `${note.x}px`;
                    box.style.top = `${note.y}px`;
                };
                const onUp = () => {
                    window.removeEventListener("pointermove", onMove);
                    window.removeEventListener("pointerup", onUp);
                    const entry = buildDeltaEntry("Move note", { notes: [beforeN] }, { notes: [cloneJson(note)] });
                    if (entry) {
                        pushUndoEntry(entry);
                        emitNoteChanged(note);
                    }
                };
                window.addEventListener("pointermove", onMove);
                window.addEventListener("pointerup", onUp);
            };

            if (!note.minimized) {
                const ta = box.querySelector(".cm-free-note-textarea");
                ta.oninput = () => {
                    recordCoalescedUndo(
                        `note_${note.id}`,
                        "Edit note",
                        () => ({ notes: [cloneJson(note)] }),
                        () => {
                            const cur = scene.freeNotes.find(n => n.id === note.id);
                            return { notes: cur ? [cloneJson(cur)] : [] };
                        }
                    );
                    note.text = ta.value;
                    scheduleNoteChanged(note);
                };

                box.querySelector(".cm-fn-rotl").onclick = () => {
                    flushAllCoalescedUndo();
                    const beforeN = cloneJson(note);
                    note.rotDeg = ((note.rotDeg || 0) - 15) % 360;
                    pushUndoEntry(buildDeltaEntry("Rotate note", { notes: [beforeN] }, { notes: [cloneJson(note)] }));
                    renderFreeNotesOverlay();
                    emitNoteChanged(note);
                };
                box.querySelector(".cm-fn-rotr").onclick = () => {
                    flushAllCoalescedUndo();
                    const beforeN = cloneJson(note);
                    note.rotDeg = ((note.rotDeg || 0) + 15) % 360;
                    pushUndoEntry(buildDeltaEntry("Rotate note", { notes: [beforeN] }, { notes: [cloneJson(note)] }));
                    renderFreeNotesOverlay();
                    emitNoteChanged(note);
                };

                const visSel = box.querySelector(".cm-fn-vis-mode");
                visSel.onchange = () => {
                    flushAllCoalescedUndo();
                    const beforeN = cloneJson(note);
                    if (!note.visibility) note.visibility = { mode: "all", allowedUids: [] };
                    note.visibility.mode = visSel.value;
                    if (!note.ownerUid) note.ownerUid = currentUid;
                    uiState.editingFreeNoteVisId = visSel.value === "custom" ? note.id : null;
                    pushUndoEntry(buildDeltaEntry("Change note visibility", { notes: [beforeN] }, { notes: [cloneJson(note)] }));
                    renderFreeNotesOverlay();
                    emitNoteChanged(note);
                };

                box.querySelectorAll(".cm-fn-member-cb").forEach(cb => {
                    cb.onchange = () => {
                        flushAllCoalescedUndo();
                        const beforeN = cloneJson(note);
                        if (!note.visibility) note.visibility = { mode: "custom", allowedUids: [] };
                        const set = new Set(note.visibility.allowedUids || []);
                        if (cb.checked) set.add(cb.value);
                        else set.delete(cb.value);
                        note.visibility.allowedUids = Array.from(set);
                        pushUndoEntry(buildDeltaEntry("Change note visibility", { notes: [beforeN] }, { notes: [cloneJson(note)] }));
                        emitNoteChanged(note);
                    };
                });

                const resizer = box.querySelector(".cm-free-note-resize");
                resizer.onpointerdown = (e) => {
                    e.stopPropagation();
                    flushAllCoalescedUndo();
                    const sx = e.clientX;
                    const sy = e.clientY;
                    const ow = note.width ?? 230;
                    const oh = note.height ?? 180;
                    const beforeN = cloneJson(note);
                    const onMove = (ev) => {
                        note.width = Math.max(170, ow + (ev.clientX - sx));
                        note.height = Math.max(120, oh + (ev.clientY - sy));
                        box.style.width = `${note.width}px`;
                        box.style.height = `${note.height}px`;
                    };
                    const onUp = () => {
                        window.removeEventListener("pointermove", onMove);
                        window.removeEventListener("pointerup", onUp);
                        const entry = buildDeltaEntry("Resize note", { notes: [beforeN] }, { notes: [cloneJson(note)] });
                        if (entry) {
                            pushUndoEntry(entry);
                            emitNoteChanged(note);
                        }
                    };
                    window.addEventListener("pointermove", onMove);
                    window.addEventListener("pointerup", onUp);
                };
            }

            overlayLayer.appendChild(box);
        });
    }

    // ---------------------------------------------------------------------
    // Canvas Pointer, Wheel & Keyboard Interaction
    // ---------------------------------------------------------------------
    function getCanvasPoint(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function placeBrushPoint(pt, ds) {
        const stepDist = BASE_R * SQRT3 * (SIZE_MULT[ds.size] || 1);
        const minSpacing = scene.grid.snapToGrid ? stepDist * 0.96 : stepDist * 0.95;

        if (ds.placedPoints.some(p => Math.hypot(p.x - pt.x, p.y - pt.y) < minSpacing)) return;

        if (ds.creatureName) {
            const info = findCompendiumCreatureByName(ds.creatureName);
            const { count, baseSize } = parseSheetSizeCode(info?.found?.size || ds.size);
            const groupStep = BASE_R * (SIZE_MULT[baseSize] || 1) * SQRT3;
            const newPositions = Array.from({ length: count }, (_, i) => ({ x: pt.x, y: pt.y + i * groupStep }));
            if (ds.placedHexes?.some(h => newPositions.some(np => Math.hypot(h.x - np.x, h.y - np.y) < groupStep * 0.5))) return;
            if (scene.objects.some(o => o.size === baseSize && newPositions.some(np => Math.hypot(o.x - np.x, o.y - np.y) < 2))) return;

            const prevBatch = activeSpawnBatch;
            activeSpawnBatch = { objects: [], groups: [] };
            let spawned = [];
            try {
                spawned = spawnCompendiumCreature(ds.creatureName, { x: pt.x, y: pt.y, skipSelect: true, skipEmit: true }) || [];
            } finally {
                if (activeSpawnBatch.groups.length > 0) ds.createdGroups.push(...activeSpawnBatch.groups);
                activeSpawnBatch = prevBatch;
            }
            if (spawned.length > 0) {
                ds.placedPoints.push({ x: pt.x, y: pt.y });
                spawned.forEach(o => {
                    ds.placedHexes.push({ x: o.x, y: o.y });
                    ds.createdObjs.push(o);
                });
            }
            return;
        }

        if (scene.objects.some(o => o.size === ds.size && Math.hypot(o.x - pt.x, o.y - pt.y) < 2)) return;

        const created = addHexObject({ size: ds.size, x: pt.x, y: pt.y, skipSelect: true });
        ds.placedPoints.push({ x: created.x, y: created.y });
        ds.createdObjs.push(created);
    }

    function onCanvasPointerDown(e) {
        const pt = getCanvasPoint(e);
        const wpt = screenToWorld(pt.x, pt.y);
        canvas.focus({ preventScroll: true });

        if (e.button === 1 || uiState.tool === "pan") {
            uiState.dragState = {
                type: "pan",
                startSx: pt.x,
                startSy: pt.y,
                origCamX: scene.camera.x,
                origCamY: scene.camera.y
            };
            canvas.setPointerCapture(e.pointerId);
            return;
        }

        if (e.button !== 0) return;

        if (uiState.tool === "ruler") {
            uiState.rulerStart = wpt;
            uiState.rulerEnd = wpt;
            uiState.dragState = { type: "ruler" };
            canvas.setPointerCapture(e.pointerId);
            requestRender();
            return;
        }

        if (uiState.tool === "draw") {
            const cInfo = uiState.drawCreature ? findCompendiumCreatureByName(uiState.drawCreature) : null;
            const size = cInfo ? parseSheetSizeCode(cInfo.found.size || "B").baseSize : (uiState.drawSize || "B");
            const startSnapped = snapWorldPoint(wpt.x, wpt.y, size);
            if (uiState.drawMode === "brush") {
                flushAllCoalescedUndo();
                const ds = {
                    type: "draw_brush",
                    size,
                    creatureName: cInfo ? cInfo.found.name : null,
                    lastWorld: startSnapped,
                    placedPoints: [],
                    placedHexes: [],
                    createdObjs: [],
                    createdGroups: []
                };
                uiState.dragState = ds;
                placeBrushPoint(startSnapped, ds);
            } else {
                uiState.dragState = {
                    type: "draw_line",
                    size,
                    creatureName: cInfo ? cInfo.found.name : null,
                    startWorld: startSnapped,
                    endWorld: startSnapped
                };
            }
            canvas.setPointerCapture(e.pointerId);
            requestRender();
            return;
        }

        const hit = findHitHexObject(wpt.x, wpt.y);

        if (uiState.tool === "boxselect" || (uiState.tool === "select" && e.shiftKey)) {
            uiState.dragState = {
                type: "boxselect",
                startSx: pt.x,
                startSy: pt.y,
                curSx: pt.x,
                curSy: pt.y,
                additive: e.shiftKey,
                hitOnDown: hit || null,
                hasDragged: false
            };
            canvas.setPointerCapture(e.pointerId);
            requestRender();
            return;
        }

        const activeObj = scene.objects.find(o => o.id === uiState.activeId);
        if (activeObj && canEditHexObject(activeObj) && !activeObj.locked) {
            const r = BASE_R * (SIZE_MULT[activeObj.size] || 1);
            const rad = (((activeObj.rotDeg || 0) - 90) * Math.PI) / 180;
            const hx = activeObj.x + (r + 18) * Math.cos(rad);
            const hy = activeObj.y + (r + 18) * Math.sin(rad);
            if (Math.hypot(wpt.x - hx, wpt.y - hy) <= 10 / scene.camera.zoom) {
                const members = getActiveMoveSet().filter(canEditHexObject);
                if (members.length > 0 && (!activeObj.groupId || canMoveOrBreakGroup(activeObj.groupId, activeObj))) {
                    flushAllCoalescedUndo();
                    uiState.dragState = {
                        type: "rotate",
                        pivot: activeObj,
                        startAngle: Math.atan2(wpt.y - activeObj.y, wpt.x - activeObj.x),
                        hasMoved: false,
                        origStates: members.map(m => ({ obj: m, x: m.x, y: m.y, rotDeg: m.rotDeg || 0, before: cloneJson(m) }))
                    };
                    canvas.setPointerCapture(e.pointerId);
                    return;
                }
            }
        }

        if (hit) {
            const collapseOnClick = uiState.selectedIds.includes(hit.id) && uiState.selectedIds.length > 1;
            if (!collapseOnClick) {
                uiState.selectedIds = [hit.id];
            }
            uiState.activeId = hit.id;

            if (canEditHexObject(hit) && !hit.locked) {
                const moveObjs = getActiveMoveSet().filter(o =>
                    (canEditHexObject(o) ||
                        (hit.groupId && o.groupId === hit.groupId) ||
                        (hit.mountGroupId && o.mountGroupId === hit.mountGroupId)) &&
                    !o.locked
                );
                if (moveObjs.length > 0) {
                    flushAllCoalescedUndo();
                    const serpOrder = hit.groupId ? scene.groups?.[hit.groupId]?.serpentine?.order : null;
                    const isLeadEnd = Array.isArray(serpOrder) && serpOrder.length >= 2 &&
                        (hit.id === serpOrder[0] || hit.id === serpOrder[serpOrder.length - 1]);
                    uiState.dragState = {
                        type: "move",
                        anchor: hit,
                        startWx: wpt.x,
                        startWy: wpt.y,
                        origAnchorX: hit.x,
                        origAnchorY: hit.y,
                        hasMoved: false,
                        collapseOnClick,
                        serpentineChain: (isLeadEnd && (uiState.serpentineBend || e.altKey))
                            ? { groupId: hit.groupId, fromHead: hit.id === serpOrder[0] }
                            : null,
                        origPositions: moveObjs.map(o => ({ obj: o, x: o.x, y: o.y, before: cloneJson(o) }))
                    };
                }
            }
            canvas.setPointerCapture(e.pointerId);
            renderSidebar();
            requestRender();
            return;
        }

        uiState.selectedIds = [];
        uiState.activeId = null;
        renderSidebar();
        uiState.dragState = {
            type: "pan",
            startSx: pt.x,
            startSy: pt.y,
            origCamX: scene.camera.x,
            origCamY: scene.camera.y
        };
        canvas.setPointerCapture(e.pointerId);
        requestRender();
    }

    function onCanvasPointerMove(e) {
        const ds = uiState.dragState;
        const pt = getCanvasPoint(e);

        if (!ds) {
            if (uiState.tool === "draw") {
                uiState.hoverWorld = screenToWorld(pt.x, pt.y);
                requestRender();
            }
            return;
        }

        if (ds.type === "pan") {
            const rad = (-scene.camera.viewRotDeg * Math.PI) / 180;
            const dx = (pt.x - ds.startSx) / scene.camera.zoom;
            const dy = (pt.y - ds.startSy) / scene.camera.zoom;
            scene.camera.x = ds.origCamX - (dx * Math.cos(rad) - dy * Math.sin(rad));
            scene.camera.y = ds.origCamY - (dx * Math.sin(rad) + dy * Math.cos(rad));
            requestRender();
            return;
        }

        if (ds.type === "boxselect") {
            ds.curSx = pt.x;
            ds.curSy = pt.y;
            if (Math.hypot(ds.curSx - ds.startSx, ds.curSy - ds.startSy) > 5) {
                ds.hasDragged = true;
            }
            requestRender();
            return;
        }

        const wpt = screenToWorld(pt.x, pt.y);

        if (ds.type === "ruler") {
            uiState.rulerEnd = wpt;
            requestRender();
            return;
        }

        if (ds.type === "draw_line") {
            ds.endWorld = snapWorldPoint(wpt.x, wpt.y, ds.size);
            requestRender();
            return;
        }

        if (ds.type === "draw_brush") {
            const cand = snapWorldPoint(wpt.x, wpt.y, ds.size);
            if (ds.size === "B" && scene.grid.snapToGrid && ds.lastWorld) {
                const linePts = computeHexLinePoints(ds.lastWorld, cand, "B");
                linePts.forEach(lp => placeBrushPoint(lp, ds));
            } else {
                placeBrushPoint(cand, ds);
            }
            ds.lastWorld = cand;
            requestRender();
            return;
        }

        if (ds.type === "move") {
            if (ds.serpentineChain) {
                if (stepSerpentineChainToward(ds.serpentineChain.groupId, ds.serpentineChain.fromHead, wpt.x, wpt.y)) {
                    ds.hasMoved = true;
                    requestRender();
                }
                return;
            }
            const rawX = ds.origAnchorX + (wpt.x - ds.startWx);
            const rawY = ds.origAnchorY + (wpt.y - ds.startWy);
            const snapped = snapWorldPoint(rawX, rawY, ds.anchor.size);
            const dx = snapped.x - ds.origAnchorX;
            const dy = snapped.y - ds.origAnchorY;
            if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) ds.hasMoved = true;
            ds.origPositions.forEach(item => {
                item.obj.x = item.x + dx;
                item.obj.y = item.y + dy;
            });
            requestRender();
            return;
        }

        if (ds.type === "rotate") {
            const curAngle = Math.atan2(wpt.y - ds.pivot.y, wpt.x - ds.pivot.x);
            let deltaDeg = ((curAngle - ds.startAngle) * 180) / Math.PI;
            if (scene.grid.snapToGrid) {
                deltaDeg = Math.round(deltaDeg / 60) * 60;
            }
            if (Math.abs(deltaDeg) > 0.01) ds.hasMoved = true;
            const rad = (deltaDeg * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            ds.origStates.forEach(st => {
                const ox = st.x - ds.pivot.x;
                const oy = st.y - ds.pivot.y;
                st.obj.x = ds.pivot.x + ox * cos - oy * sin;
                st.obj.y = ds.pivot.y + ox * sin + oy * cos;
                st.obj.rotDeg = ((st.rotDeg + deltaDeg) % 360 + 360) % 360;
            });
            requestRender();
        }
    }

    function onCanvasPointerUp(e) {
        const ds = uiState.dragState;
        uiState.dragState = null;
        if (!ds) return;
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

        if (ds.type === "draw_line") {
            flushAllCoalescedUndo();
            const pts = computeHexLinePoints(ds.startWorld, ds.endWorld, ds.size);
            if (ds.creatureName) {
                const info = findCompendiumCreatureByName(ds.creatureName);
                const { count, baseSize } = parseSheetSizeCode(info?.found?.size || ds.size);
                const groupStep = BASE_R * (SIZE_MULT[baseSize] || 1) * SQRT3;
                const placedHexes = [];
                const created = [];
                const createdGroups = [];
                const prevBatch = activeSpawnBatch;
                activeSpawnBatch = { objects: [], groups: [] };
                try {
                    pts.forEach(p => {
                        const newPositions = Array.from({ length: count }, (_, i) => ({ x: p.x, y: p.y + i * groupStep }));
                        if (placedHexes.some(h => newPositions.some(np => Math.hypot(h.x - np.x, h.y - np.y) < groupStep * 0.5))) return;
                        if (scene.objects.some(o => o.size === baseSize && newPositions.some(np => Math.hypot(o.x - np.x, o.y - np.y) < 2))) return;
                        const spawned = spawnCompendiumCreature(ds.creatureName, { x: p.x, y: p.y, skipSelect: true, skipEmit: true }) || [];
                        spawned.forEach(o => {
                            placedHexes.push({ x: o.x, y: o.y });
                            created.push(o);
                        });
                    });
                    createdGroups.push(...activeSpawnBatch.groups);
                } finally {
                    activeSpawnBatch = prevBatch;
                }
                if (created.length > 0) {
                    uiState.selectedIds = created.map(o => o.id);
                    uiState.activeId = created[0].id;
                    pushUndoEntry({
                        label: `Draw ${ds.creatureName}`,
                        objects: created.map(o => ({ id: o.id, before: null, after: cloneJson(o) })),
                        groups: createdGroups,
                        notes: [], meta: null
                    });
                    renderSidebar();
                    createdGroups.forEach(g => emitGroupChanged(g.id));
                    emitObjectsChanged(created);
                }
                requestRender();
                return;
            }

            const created = [];
            pts.forEach(p => {
                if (scene.objects.some(o => o.size === ds.size && Math.hypot(o.x - p.x, o.y - p.y) < 2)) return;
                created.push(addHexObject({ size: ds.size, x: p.x, y: p.y, skipSelect: true }));
            });
            if (created.length > 0) {
                uiState.selectedIds = created.map(o => o.id);
                uiState.activeId = created[0].id;
                pushUndoEntry({
                    label: `Draw ${created.length} hex${created.length === 1 ? "" : "es"}`,
                    objects: created.map(o => ({ id: o.id, before: null, after: cloneJson(o) })),
                    groups: [], notes: [], meta: null
                });
                renderSidebar();
                emitObjectsChanged(created);
            }
            requestRender();
            return;
        }

        if (ds.type === "draw_brush") {
            flushAllCoalescedUndo();
            if (ds.createdObjs.length > 0) {
                uiState.selectedIds = ds.createdObjs.map(o => o.id);
                uiState.activeId = ds.createdObjs[0].id;
                pushUndoEntry({
                    label: ds.creatureName
                        ? `Draw ${ds.creatureName}`
                        : `Draw ${ds.createdObjs.length} hex${ds.createdObjs.length === 1 ? "" : "es"}`,
                    objects: ds.createdObjs.map(o => ({ id: o.id, before: null, after: cloneJson(o) })),
                    groups: ds.createdGroups || [],
                    notes: [], meta: null
                });
                renderSidebar();
                (ds.createdGroups || []).forEach(g => emitGroupChanged(g.id));
                emitObjectsChanged(ds.createdObjs);
            }
            requestRender();
            return;
        }
        if (ds.type === "boxselect") {
            if (ds.hasDragged) {
                const minSx = Math.min(ds.startSx, ds.curSx);
                const maxSx = Math.max(ds.startSx, ds.curSx);
                const minSy = Math.min(ds.startSy, ds.curSy);
                const maxSy = Math.max(ds.startSy, ds.curSy);
                const hits = scene.objects.filter(obj => isObjectVisibleToCurrentUser(obj) && hexIntersectsScreenRect(obj, minSx, maxSx, minSy, maxSy));
                const hitIds = hits.map(o => o.id);

                if (ds.additive) {
                    uiState.selectedIds = Array.from(new Set([...uiState.selectedIds, ...hitIds]));
                } else {
                    uiState.selectedIds = hitIds;
                }

                const activeExisting = scene.objects.find(o => o.id === uiState.activeId);
                if (!activeExisting || !uiState.selectedIds.includes(activeExisting.id)) {
                    const selectedObjs = uiState.selectedIds
                        .map(id => scene.objects.find(o => o.id === id))
                        .filter(Boolean);
                    const preferred = selectedObjs.find(canEditHexObject) || selectedObjs[0];
                    uiState.activeId = preferred ? preferred.id : null;
                }
            } else if (ds.hitOnDown) {
                if (ds.additive) {
                    if (uiState.selectedIds.includes(ds.hitOnDown.id)) {
                        uiState.selectedIds = uiState.selectedIds.filter(id => id !== ds.hitOnDown.id);
                    } else {
                        uiState.selectedIds.push(ds.hitOnDown.id);
                    }
                    uiState.activeId = uiState.selectedIds.includes(ds.hitOnDown.id)
                        ? ds.hitOnDown.id
                        : (uiState.selectedIds[0] || null);
                } else {
                    uiState.selectedIds = [ds.hitOnDown.id];
                    uiState.activeId = ds.hitOnDown.id;
                }
            } else if (!ds.additive) {
                uiState.selectedIds = [];
                uiState.activeId = null;
            }
            renderSidebar();
            requestRender();
            return;
        }

        if (ds.type === "move" && !ds.hasMoved && ds.collapseOnClick) {
            uiState.selectedIds = [ds.anchor.id];
            uiState.activeId = ds.anchor.id;
            renderSidebar();
            requestRender();
            return;
        }

        if ((ds.type === "move" || ds.type === "rotate") && ds.hasMoved) {
            const movedPairs = ds.type === "move" ? ds.origPositions : ds.origStates;
            const movedObjs = movedPairs.map(p => p.obj);
            pushUndoEntry(buildDeltaEntry(
                ds.type === "move" ? "Move hexes" : "Rotate hexes",
                { objects: movedPairs.map(p => p.before) },
                { objects: movedObjs.map(cloneJson) }
            ));
            renderSidebar();
            emitObjectsChanged(movedObjs);
        }
    }

    let wheelGestureMode = null;
    let lastWheelTime = 0;

    function classifyWheelEvent(e) {
        if (e.ctrlKey) return "zoom";
        if (e.deltaMode !== 0) return "zoom";
        if (Math.abs(e.deltaX) > 0) return "pan";

        const now = performance.now();
        if (wheelGestureMode && (now - lastWheelTime) < 180) {
            return wheelGestureMode;
        }

        const absY = Math.abs(e.deltaY);
        const hasWheelDelta = typeof e.wheelDeltaY === "number" && e.wheelDeltaY !== 0;
        const isWheelStep120 = !hasWheelDelta || (Math.abs(e.wheelDeltaY) % 120 === 0);

        return (absY >= 50 && isWheelStep120) ? "zoom" : "pan";
    }

    function onCanvasWheel(e) {
        e.preventDefault();
        const mode = classifyWheelEvent(e);
        if (!e.ctrlKey) {
            wheelGestureMode = mode;
            lastWheelTime = performance.now();
        }

        if (mode === "pan") {
            const rad = (-scene.camera.viewRotDeg * Math.PI) / 180;
            const dx = e.deltaX / scene.camera.zoom;
            const dy = e.deltaY / scene.camera.zoom;
            scene.camera.x += dx * Math.cos(rad) - dy * Math.sin(rad);
            scene.camera.y += dx * Math.sin(rad) + dy * Math.cos(rad);
            requestRender();
            return;
        }

        let factor;
        if (e.ctrlKey && e.deltaMode === 0 && Math.abs(e.deltaY) < 48) {
            factor = Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.008);
        } else {
            factor = e.deltaY < 0 ? 1.1 : 0.9;
        }

        scene.camera.zoom = Math.max(0.05, Math.min(4, +(scene.camera.zoom * factor).toFixed(3)));
        const zoomLbl = document.getElementById("cm-zoom-readout");
        if (zoomLbl) zoomLbl.textContent = `${Math.round(scene.camera.zoom * 100)}%`;
        requestRender();
    }

function snapDegToHexEdge(rad) {
        const deg = (rad * 180) / Math.PI;
        const snapped = Math.round((deg - 30) / 60) * 60 + 30;
        return ((snapped % 360) + 360) % 360;
    }

    function normalizeDeltaDeg180(deg) {
        let d = ((deg % 360) + 360) % 360;
        if (d > 180) d -= 360;
        return d;
    }

    function updateSerpentineGroupParts(groupId) {
        const grp = scene.groups?.[groupId];
        const serp = grp?.serpentine;
        if (!serp || !Array.isArray(serp.order) || serp.order.length < 2) return;

        const segs = serp.order.map(id => scene.objects.find(o => o.id === id)).filter(Boolean);
        if (segs.length < 2) return;

        const n = segs.length;
        for (let i = 0; i < n; i++) {
            const cur = segs[i];
            cur.artFitMode = "tile";
            if (typeof serp.overflow === "boolean") cur.artOverflow = serp.overflow;
            if (serp.scale && !cur.artScale) cur.artScale = serp.scale;

            if (i === 0) {
                const rear = segs[1];
                const inDeg = snapDegToHexEdge(Math.atan2(cur.y - rear.y, cur.x - rear.x));
                cur.rotDeg = (inDeg + 90) % 360;
                cur.artSrc = serp.head || cur.artSrc;
                cur.artFlipX = false;
            } else if (i === n - 1) {
                const front = segs[n - 2];
                const inDeg = snapDegToHexEdge(Math.atan2(front.y - cur.y, front.x - cur.x));
                cur.rotDeg = (inDeg + 90) % 360;
                cur.artSrc = serp.tail || cur.artSrc;
                cur.artFlipX = false;
            } else {
                const front = segs[i - 1];
                const rear = segs[i + 1];
                const inDeg = snapDegToHexEdge(Math.atan2(cur.y - rear.y, cur.x - rear.x));
                const outDeg = snapDegToHexEdge(Math.atan2(front.y - cur.y, front.x - cur.x));
                const turn = normalizeDeltaDeg180(outDeg - inDeg);
                cur.rotDeg = (inDeg + 90) % 360;

                if (Math.abs(turn) < 30) {
                    cur.artSrc = serp.bodyStraight || cur.artSrc;
                    cur.artFlipX = false;
                } else if (turn < 0) {
                    cur.artSrc = serp.bodyLeft || serp.bodyStraight || cur.artSrc;
                    cur.artFlipX = false;
                } else {
                    if (serp.bodyRight) {
                        cur.artSrc = serp.bodyRight;
                        cur.artFlipX = false;
                    } else {
                        cur.artSrc = serp.bodyLeft || serp.bodyStraight || cur.artSrc;
                        cur.artFlipX = true;
                    }
                }
            }
        }
    }

    function stepSerpentineChainToward(groupId, fromHead, targetWx, targetWy) {
        const grp = scene.groups?.[groupId];
        const serp = grp?.serpentine;
        if (!serp || !Array.isArray(serp.order) || serp.order.length < 2) return false;

        const segs = serp.order.map(id => scene.objects.find(o => o.id === id)).filter(Boolean);
        if (segs.length < 2) return false;

        const leadList = fromHead ? segs : [...segs].reverse();
        const lead = leadList[0];
        const neck = leadList[1];
        const step = BASE_R * SQRT3 * (SIZE_MULT[lead.size] || 1);
        let movedAny = false;

        for (let iter = 0; iter < 6; iter++) {
            const curAng = Math.atan2(lead.y - neck.y, lead.x - neck.x);
            const curDist = Math.hypot(targetWx - lead.x, targetWy - lead.y);
            if (curDist < step * 0.55) break;

            let bestCand = null;
            let bestDist = curDist - step * 0.15;

            for (const delta of [0, -Math.PI / 3, Math.PI / 3]) {
                const a = curAng + delta;
                const cand = snapWorldPoint(lead.x + step * Math.cos(a), lead.y + step * Math.sin(a), lead.size);
                const hitsBody = leadList.slice(0, -1).some(s => Math.hypot(s.x - cand.x, s.y - cand.y) < step * 0.45);
                if (hitsBody) continue;
                const d = Math.hypot(targetWx - cand.x, targetWy - cand.y);
                if (d < bestDist) {
                    bestDist = d;
                    bestCand = cand;
                }
            }

            if (!bestCand) break;
            for (let k = leadList.length - 1; k >= 1; k--) {
                leadList[k].x = leadList[k - 1].x;
                leadList[k].y = leadList[k - 1].y;
            }
            lead.x = bestCand.x;
            lead.y = bestCand.y;
            movedAny = true;
        }

        if (movedAny) updateSerpentineGroupParts(groupId);
        return movedAny;
    }
   
    // ---------------------------------------------------------------------
    // Actions: Create, Link/Unlink, Rotate, Layering, Spawn from Sheet
    // ---------------------------------------------------------------------
    function getNextZ() {
        return scene.objects.reduce((m, o) => Math.max(m, o.zIndex || 0), 0) + 1;
    }

    function addHexObject(opts = {}) {
        const { currentUid, currentName } = getPartyContext();
        const size = opts.size || "B";
        const snapped = snapWorldPoint(
            opts.x !== undefined ? opts.x : scene.camera.x,
            opts.y !== undefined ? opts.y : scene.camera.y,
            size
        );
        const obj = {
            id: `hex_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: opts.name || `Hex ${scene.objects.length + 1}`,
            notes: opts.notes || "",
            size,
            x: snapped.x,
            y: snapped.y,
            rotDeg: opts.rotDeg || 0,
            color: opts.color !== undefined ? opts.color : "transparent",
            borderColor: opts.borderColor || "#d3c4a8",
            opacity: opts.opacity ?? 1,
            artSrc: opts.artSrc || "",
            artScale: opts.artScale || 1,
            artX: opts.artX || 0,
            artY: opts.artY || 0,
            artRotDeg: opts.artRotDeg || 0,
            ...(typeof opts.artOverflow === "boolean" ? { artOverflow: opts.artOverflow } : {}),
            zIndex: opts.zIndex ?? getNextZ(),
            groupId: opts.groupId || null,
            mountGroupId: opts.mountGroupId || null,
            showText: !!opts.showText,
            textOffsetX: 24,
            textOffsetY: -24,
            locked: !!opts.locked,
            hidden: !!opts.hidden,
            ownerUid: opts.ownerUid || currentUid,
            ownerName: opts.ownerName || currentName,
            ...(opts.hexOverriddenFrom ? { hexOverriddenFrom: opts.hexOverriddenFrom } : {}),
            creatureCategory: opts.creatureCategory || null,
            spawnMeta: opts.spawnMeta || null
        };
        scene.objects.push(obj);
        if (!opts.skipSelect) {
            uiState.selectedIds = [obj.id];
            uiState.activeId = obj.id;
            renderSidebar();
            requestRender();
            emitObjectsChanged([obj]);
        }
        return obj;
    }

    function parseSheetSizeCode(rawSize) {
        const match = String(rawSize || "B").trim().toUpperCase().match(/^(\d*)([ABCD])$/);
        if (!match) return { count: 1, baseSize: "B" };
        return {
            count: Math.max(1, parseInt(match[1], 10) || 1),
            baseSize: match[2]
        };
    }

    function getSpawnPartLabel(name, idx, count) {
        if (count === 1) return name;
        if (count === 2) return idx === 0 ? `${name} (Front)` : `${name} (Rear)`;
        return `${name} (${idx + 1}/${count})`;
    }

    function spawnCreatureGroup(name, rawSize, notes, color, opts = {}) {
        const prefs = getUserArtPrefs();
        let savedPref = null;
        if (opts.role === "character") savedPref = prefs.character[opts.prefKey];
        else if (opts.role === "mount") savedPref = prefs.mount[opts.prefKey];
        else if (opts.role === "pet") savedPref = prefs.pets[opts.prefKey];

        const savedParts = Array.isArray(savedPref?.parts) ? savedPref.parts : [];
        const savedGroupArt = savedPref?.groupArt || (savedPref?.groupArtSrc ? { src: savedPref.groupArtSrc, scale: 1, x: 0, y: 0, rotDeg: 0 } : null);

        const hasPersonalArt = Boolean(
            savedGroupArt?.src || savedParts.some(p => (typeof p === "string" ? p : p?.src))
        );
        const allowGenderPick = opts.role !== "character";
        const fallbackArt = !hasPersonalArt
            ? resolveCreatureArtConfig(...(opts.artCandidates || [name]), { allowGenderPick })
            : null;

        const effectiveParts = opts.artOverride ? [] : (hasPersonalArt ? savedParts : (fallbackArt?.parts || []));
        const effectiveGroupArt = opts.artOverride || (hasPersonalArt ? savedGroupArt : (fallbackArt?.groupArt || null));

        const artHexOverride = effectiveGroupArt?.hex || fallbackArt?.hex || effectiveParts.find(p => p && typeof p === "object" && p.hex)?.hex || null;
        const effectiveRawSize = artHexOverride || rawSize;
        const { count, baseSize } = parseSheetSizeCode(effectiveRawSize);
        const step = BASE_R * (SIZE_MULT[baseSize] || 1) * SQRT3;
        const groupId = count > 1 ? `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}` : null;

        const singleHexFallback = (count === 1 && !effectiveParts[0] && effectiveGroupArt)
            ? effectiveGroupArt
            : null;
        const offsetX = opts.offsetX || 0;
        const offsetY = opts.offsetY || 0;
        const catLower = String(opts.creatureCategory || "").toLowerCase();
        const isAnimalOrBeast = catLower === "animal" || catLower === "beast" || opts.role === "mount";
        const span = fallbackArt?.serpentine ? count : 1;
        let baseZ = getNextZ();

        if (isAnimalOrBeast) {
            const anthropoidZs = scene.objects
                .filter(o => o.creatureCategory === "Anthropoid" || o.spawnMeta?.role === "character")
                .map(o => o.zIndex || 0);
            if (anthropoidZs.length > 0) {
                const minAnthroZ = Math.min(...anthropoidZs);
                if (baseZ + span - 1 >= minAnthroZ) {
                    baseZ = minAnthroZ - span;
                }
            }
        }

        const createdObjs = [];

        for (let i = 0; i < count; i++) {
            const pEntry = effectiveParts[i] || (i === 0 ? singleHexFallback : null);
            const partSrc = typeof pEntry === "string" ? pEntry : (pEntry?.src || "");
            const obj = addHexObject({
                name: getSpawnPartLabel(name, i, count),
                notes: i === 0 ? (notes || "") : "",
                size: baseSize,
                x: scene.camera.x + offsetX,
                y: scene.camera.y + offsetY + i * step,
                color,
                artSrc: partSrc,
                artScale: typeof pEntry === "object" && pEntry ? (pEntry.scale || 1) : 1,
                artX: typeof pEntry === "object" && pEntry ? (pEntry.x || 0) : 0,
                artY: typeof pEntry === "object" && pEntry ? (pEntry.y || 0) : 0,
                artRotDeg: typeof pEntry === "object" && pEntry ? (pEntry.rotDeg || 0) : 0,
                zIndex: fallbackArt?.serpentine ? baseZ + (count - 1 - i) : baseZ,
                ...(fallbackArt?.serpentine ? { artFitMode: "tile", artScale: fallbackArt.serpentine.scale ?? 1 } : {}),
                ...(typeof pEntry === "object" && pEntry && typeof pEntry.overflow === "boolean" ? { artOverflow: pEntry.overflow } : {}),
                groupId,
                ...(artHexOverride ? { hexOverriddenFrom: rawSize || "B" } : {}),
                creatureCategory: opts.creatureCategory || null,
                spawnMeta: opts.role ? { role: opts.role, key: opts.prefKey, partIndex: i } : null,
                skipSelect: true
            });
            createdObjs.push(obj);
        }

        if (groupId) {
            scene.groups[groupId] = {
                name,
                notes: notes || "",
                artSrc: effectiveGroupArt?.src || "",
                artScale: effectiveGroupArt?.scale || 1,
                artX: effectiveGroupArt?.x || 0,
                artY: effectiveGroupArt?.y || 0,
                artRotDeg: effectiveGroupArt?.rotDeg || 0,
                ...(typeof effectiveGroupArt?.overflow === "boolean" ? { artOverflow: effectiveGroupArt.overflow } : {}),
                ...(fallbackArt?.serpentine ? { serpentine: { ...fallbackArt.serpentine, order: createdObjs.map(o => o.id) } } : {}),
                anchorId: createdObjs[0]?.id || null
            };
            if (scene.groups[groupId].serpentine) {
                updateSerpentineGroupParts(groupId);
            }
            if (!opts.skipEmit) emitGroupChanged(groupId);
        }

        if (activeSpawnBatch) {
            createdObjs.forEach(o => activeSpawnBatch.objects.push({ id: o.id, before: null, after: cloneJson(o) }));
            if (groupId) activeSpawnBatch.groups.push({ id: groupId, before: null, after: cloneJson(scene.groups[groupId]) });
        } else {
            flushAllCoalescedUndo();
            pushUndoEntry({
                label: `Spawn ${name}`,
                objects: createdObjs.map(o => ({ id: o.id, before: null, after: cloneJson(o) })),
                groups: groupId ? [{ id: groupId, before: null, after: cloneJson(scene.groups[groupId]) }] : [],
                notes: [], meta: null
            });
        }

        if (!opts.skipSelect) {
            uiState.selectedIds = createdObjs.map(o => o.id);
            uiState.activeId = createdObjs[0]?.id || null;
            renderSidebar();
            requestRender();
        }
        if (!opts.skipEmit) emitObjectsChanged(createdObjs);
        return createdObjs;
    }
    function spawnActiveCharacter() {
        const sDoc = getSheetDocument();
        const sBridge = getSheetBridge();
        const name = sDoc.getElementById("char-name")?.value.trim() || "Character";
        const race = sDoc.getElementById("char-race")?.value || "Human";
        const rSize = (typeof racialData !== "undefined" && racialData[race]?.size) ? racialData[race].size : "B";
        const vitMax = sDoc.getElementById("stat-vitality")?.innerText || "—";
        const vitLost = sDoc.getElementById("tracker-vitality-current")?.value || "0";
        const pace = sDoc.getElementById("pnp-oct-pace")?.innerText || "8";
        const avoid = sDoc.getElementById("stat-avoidance-calc")?.innerText || "—";
        const dr = sDoc.getElementById("stat-armor-calc")?.innerText || "0";
        const notes = `VIT: ${vitMax} (Lost: ${vitLost}) | Pace: ${pace} | Avoid: ${avoid} | DR: ${dr}`;
        const charKey = name.toLowerCase();
        spawnCreatureGroup(name, rSize, notes, "transparent", {
            role: "character",
            prefKey: charKey,
            creatureCategory: "Anthropoid"
        });
    }

    function findCompendiumCategory(...candidateNames) {
        const comp = getSheetBridge()?.compendium || {};
        const targets = candidateNames.filter(Boolean).map(n => String(n).trim().toLowerCase());
        for (const [cat, arr] of Object.entries(comp)) {
            if (Array.isArray(arr) && arr.some(c => targets.includes(String(c.name || "").trim().toLowerCase()))) {
                return cat;
            }
        }
        return "";
    }

function findMyCharacterHexes() {
        const { currentUid } = getPartyContext();
        const sDoc = getSheetDocument();
        const charName = (sDoc.getElementById("char-name")?.value || "").trim().toLowerCase();
        const visible = scene.objects.filter(isObjectVisibleToCurrentUser);
        const isMine = (o) => !o.ownerUid || o.ownerUid === currentUid;

        // 1. Owned character token matching active sheet name
        let matches = visible.filter(o =>
            isMine(o) &&
            o.spawnMeta?.role === "character" &&
            (!charName || o.spawnMeta.key === charName || (o.name || "").toLowerCase().startsWith(charName))
        );

        // 2. Fallback: any owned token spawned as a character
        if (matches.length === 0) {
            matches = visible.filter(o => isMine(o) && o.spawnMeta?.role === "character");
        }

        // 3. Fallback: owned hex manually named after the character
        if (matches.length === 0 && charName) {
            matches = visible.filter(o => isMine(o) && (o.name || "").trim().toLowerCase() === charName);
        }

        if (matches.length === 0) return [];

        const selectedMatch = matches.find(m => uiState.selectedIds.includes(m.id));
        const primary = selectedMatch || matches[matches.length - 1];
        if (primary.groupId) {
            return matches.filter(m => m.groupId === primary.groupId);
        }
        return [primary];
    }

    function centerOnCharacter() {
        const targets = findMyCharacterHexes();
        if (targets.length === 0) {
            if (rulerPill) {
                rulerPill.dataset.tempToast = "1";
                rulerPill.textContent = "No character token on map";
                rulerPill.style.display = "block";
                clearTimeout(rulerPill._msgTimer);
                rulerPill._msgTimer = setTimeout(() => {
                    if (rulerPill) {
                        delete rulerPill.dataset.tempToast;
                        if (uiState.tool !== "ruler" && uiState.dragState?.type !== "draw_line") {
                            rulerPill.style.display = "none";
                        }
                    }
                }, 2000);
            }
            return;
        }

        const cx = targets.reduce((sum, o) => sum + o.x, 0) / targets.length;
        const cy = targets.reduce((sum, o) => sum + o.y, 0) / targets.length;
        scene.camera.x = cx;
        scene.camera.y = cy;
        requestRender();
    }
   
    function spawnMountFromSheet() {
        const m = getSheetBridge()?.getState?.()?.mount;
        if (!m || !m.isConfigured) {
            alert("No mount is configured on the Combat tab.");
            return;
        }
        const mName = m.name || "Mount";
        const notes = `VIT: ${m.vitalityMax} (Lost: ${m.vitalityLost}) | Pace: ${m.pace} | Avoid: ${m.avoidance}`;
        spawnCreatureGroup(mName, m.size || "2B", notes, "transparent", {
            role: "mount",
            prefKey: (m.catalogName || mName).toLowerCase(),
            creatureCategory: findCompendiumCategory(m.catalogName, mName) || "Beast",
            artCandidates: [mName, m.catalogName]
        });
    }

    function spawnPetFromSheet(idx, offsetX = 0) {
        const pets = getSheetBridge()?.getState?.()?.pets || [];
        const p = pets[idx];
        if (!p) return;
        const pName = p.name || `Pet ${idx + 1}`;
        const notes = `VIT: ${p.vitalityMax} (Lost: ${p.vitalityLost}) | Pace: ${p.pace} | Avoid: ${p.avoidance}`;
        spawnCreatureGroup(pName, p.size || "A", notes, "transparent", {
            role: "pet",
            prefKey: `pet_${idx + 1}`,
            offsetX,
            creatureCategory: findCompendiumCategory(p.catalogName, pName) || "Beast",
            artCandidates: [pName, p.catalogName]
        });
    }

    function spawnAllPetsFromSheet() {
        const pets = getSheetBridge()?.getState?.()?.pets || [];
        if (pets.length === 0) {
            alert("No pets or thralls configured on the Combat tab.");
            return;
        }
        flushAllCoalescedUndo();
        activeSpawnBatch = { objects: [], groups: [] };
        try {
            let cursorX = 0;
            pets.forEach((p, idx) => {
                const { baseSize } = parseSheetSizeCode(p.size || "A");
                const r = BASE_R * (SIZE_MULT[baseSize] || 1);
                spawnPetFromSheet(idx, cursorX);
                cursorX += Math.max(BASE_R * 1.5, r * 2.2);
            });
            pushUndoEntry({
                label: "Spawn all pets",
                objects: activeSpawnBatch.objects,
                groups: activeSpawnBatch.groups,
                notes: [], meta: null
            });
        } finally {
            activeSpawnBatch = null;
        }
    }

    const HYDRA_ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const HYDRA_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    function numberToHydraWord(n) {
        if (n >= 1 && n < 20) return HYDRA_ONES[n];
        if (n >= 20 && n < 100) return `${HYDRA_TENS[Math.floor(n / 10)]}${HYDRA_ONES[n % 10]}`;
        return String(n);
    }

    function findExistingHydraArtSrc(numIndex) {
        const wordKey = normalizeCreatureArtKey(`Hydra${numberToHydraWord(numIndex)}`);
        const numKey = normalizeCreatureArtKey(`Hydra${numIndex}`);
        const matchesKey = (str) => {
            const k = normalizeCreatureArtKey(str);
            return k === wordKey || k === numKey;
        };

        const hexArtList = window.COMBAT_MAP_ASSETS?.hexArt || [];
        const folderMatch = hexArtList.find(a => matchesKey(a.name) || matchesKey(extractAssetFilename(a.file)));
        if (folderMatch?.file) return normalizeAssetPath("hex-art", folderMatch.file);

        const imported = getUserArtPrefs().importedArt || [];
        const uploadedMatch = imported.find(a => matchesKey(a.name));
        if (uploadedMatch?.src) return uploadedMatch.src;

        return null;
    }

    function getHydraTokenArt(numIndex, overflow = true, scale = 1, y = 0) {
        const n = Math.max(1, Math.round(numIndex));
        for (let k = n; k >= 1; k--) {
            const existingSrc = findExistingHydraArtSrc(k);
            if (existingSrc) {
                return { src: existingSrc, scale, x: 0, y, rotDeg: 0, overflow };
            }
            if (k <= 12) {
                const src = normalizeAssetPath("hex-art", `Hydra${numberToHydraWord(k)}.png`);
                return { src, scale, x: 0, y, rotDeg: 0, overflow };
            }
        }
        return { src: normalizeAssetPath("hex-art", "HydraOne.png"), scale, x: 0, y, rotDeg: 0, overflow };
    }

    function isHydraHeadCreature(...names) {
        return names.some(n => {
            const s = String(n || "").toLowerCase();
            return s.includes("hydra") && s.includes("head");
        });
    }

    function isHydraBodyCreature(...names) {
        return names.some(n => {
            const s = String(n || "")
                .replace(/^(?:(?:dire|grim|wise|zombie|skeletal|spectral|vampiric|revenant)\s+)+/i, "")
                .replace(/\[body\]/gi, "")
                .trim()
                .toLowerCase();
            return /^hydra\b/i.test(s) && !isHydraHeadCreature(n);
        });
    }

    function resolveHydraArtOverride(candidateNames, inspectorSlots = null) {
        if (isHydraHeadCreature(...candidateNames)) {
            return getHydraTokenArt(1, false, 2.3, 90);
        }
        if (isHydraBodyCreature(...candidateNames)) {
            if (Array.isArray(inspectorSlots)) {
                const headCount = inspectorSlots
                    .filter(s => isHydraHeadCreature(s.creature?.name, s.rawName))
                    .reduce((sum, s) => sum + (s.instances?.length || 0), 0);
                if (headCount >= 1) {
                    return getHydraTokenArt(headCount, true);
                }
            }
            let maxAvail = 12;
            while (maxAvail < 99 && findExistingHydraArtSrc(maxAvail + 1)) {
                maxAvail++;
            }
            const randIdx = Math.floor(Math.random() * maxAvail) + 1;
            return getHydraTokenArt(randIdx, true);
        }
        return null;
    }

   function isMultiHeadPart(...names) {
        return names.some(n => /\[[^\]]*head\]/i.test(String(n || "")));
    }

    function isKrakenTentacleCreature(...names) {
        return names.some(n => {
            const s = String(n || "").toLowerCase();
            return s.includes("kraken") && s.includes("tentacle");
        });
    }

    function getAvailableKrakenTentacleSources() {
        const sources = [];
        const hexArtList = window.COMBAT_MAP_ASSETS?.hexArt || [];
        hexArtList.forEach(a => {
            if (!a?.file) return;
            const k = normalizeCreatureArtKey(extractAssetFilename(a.file));
            const nk = normalizeCreatureArtKey(a.name);
            if (/^krakententacle\d+$/.test(k) || /^krakententacle\d+$/.test(nk)) {
                const path = normalizeAssetPath("hex-art", a.file);
                if (!sources.includes(path)) sources.push(path);
            }
        });
        if (sources.length === 0) {
            for (let i = 1; i <= 10; i++) {
                sources.push(normalizeAssetPath("hex-art", `KrakenTentacle${i}.png`));
            }
        }
        return sources;
    }

    function resolveKrakenTentacleArtOverride(candidateNames) {
        if (!isKrakenTentacleCreature(...candidateNames)) return null;
        const pool = getAvailableKrakenTentacleSources();
        const usageCounts = new Map(pool.map(src => [src, 0]));
        const countedGroups = new Set();

        scene.objects.forEach(o => {
            let src = o.artSrc;
            if (!src && o.groupId && !countedGroups.has(o.groupId)) {
                countedGroups.add(o.groupId);
                src = scene.groups?.[o.groupId]?.artSrc || "";
            }
            if (src && usageCounts.has(src)) {
                usageCounts.set(src, usageCounts.get(src) + 1);
            }
        });

        const minCount = Math.min(...usageCounts.values());
        const leastUsed = pool.filter(src => usageCounts.get(src) === minCount);
        const chosen = leastUsed[Math.floor(Math.random() * leastUsed.length)];
        return { src: chosen, scale: 1, x: 0, y: 0, rotDeg: 0, overflow: true };
    }

    function findCompendiumCreatureByName(creatureName) {
        if (!creatureName || creatureName === "None") return null;
        const comp = getSheetBridge()?.compendium || {};
        for (const [cat, arr] of Object.entries(comp)) {
            if (Array.isArray(arr)) {
                const match = arr.find(c => c.name === creatureName);
                if (match) return { found: match, foundCat: cat };
            }
        }
        return null;
    }

    function spawnCompendiumCreature(creatureName, spawnOpts = {}) {
        const info = findCompendiumCreatureByName(creatureName);
        if (!info) return [];
        const { found, foundCat } = info;
        const notes = `VIT: ${found.vit} | Mana: ${found.mana} | Pace: ${found.pace} | Avoid: ${found.avoid}`;
        const artOverride = resolveHydraArtOverride([found.name]) || resolveKrakenTentacleArtOverride([found.name]);
        return spawnCreatureGroup(found.name, found.size || "B", notes, "transparent", {
            creatureCategory: foundCat,
            artCandidates: [found.name],
            ...(spawnOpts.x !== undefined ? { offsetX: spawnOpts.x - scene.camera.x } : {}),
            ...(spawnOpts.y !== undefined ? { offsetY: spawnOpts.y - scene.camera.y } : {}),
            ...(spawnOpts.skipSelect ? { skipSelect: true } : {}),
            ...(spawnOpts.skipEmit ? { skipEmit: true } : {}),
            ...(artOverride ? { artOverride } : {})
        });
    }

    function getInspectorEffectiveSlots() {
        const sState = getSheetBridge()?.getState?.();
        const cards = sState?.compendiumInspectorCards || [];
        const fn = (() => {
            try {
                if (isPopoutWindow && window.opener && !window.opener.closed && window.opener.getInspectorEffectiveCreature) {
                    return window.opener.getInspectorEffectiveCreature;
                }
            } catch (_) {}
            return window.getInspectorEffectiveCreature;
        })();

        const slots = [];
        cards.forEach((card, cardIdx) => {
            const creature = typeof fn === "function" ? fn(cardIdx) : null;
            if (!creature) return;
            const instances = Array.isArray(card.instances) && card.instances.length > 0
                ? card.instances
                : [{ num: 1, lostVit: 0, lostMana: 0, notes: "" }];
            slots.push({ cardIdx, creature, instances, rawName: card.selectedCreatureName });
        });
        return slots;
    }

    function spawnInspectorInstance(cardIdx, instIdx, offsetX = 0) {
        const slots = getInspectorEffectiveSlots();
        const slot = slots.find(s => s.cardIdx === cardIdx);
        if (!slot) return;
        const inst = slot.instances[instIdx];
        if (!inst) return;
        const c = slot.creature;
        const instNum = inst.num ?? (instIdx + 1);
        const label = slot.instances.length > 1 ? `${c.name} #${instNum}` : c.name;
        const parts = [
            `VIT: ${c.vit ?? "—"} (Lost: ${inst.lostVit || 0})`,
            `Mana: ${c.mana ?? "—"} (Lost: ${inst.lostMana || 0})`,
            `Pace: ${c.pace || "8"}`,
            `Avoid: ${c.avoid || "—"}`
        ];
        if (inst.notes && inst.notes.trim()) parts.push(`Notes: ${inst.notes.trim()}`);
        const artOverride = resolveHydraArtOverride([c.name, slot.rawName], slots) || resolveKrakenTentacleArtOverride([c.name, slot.rawName]);
        spawnCreatureGroup(label, c.size || "B", parts.join(" | "), "transparent", {
            offsetX,
            creatureCategory: c.category || findCompendiumCategory(slot.rawName, c.name) || "",
            artCandidates: [c.name, slot.rawName],
            ...(artOverride ? { artOverride } : {})
        });
    }

    function spawnAllInspectorCreatures() {
        const slots = getInspectorEffectiveSlots();
        if (slots.length === 0) {
            alert("No creatures are currently loaded in the Creature Quick Inspector.");
            return;
        }
        flushAllCoalescedUndo();
        activeSpawnBatch = { objects: [], groups: [] };
        try {
            const hasHydraBody = slots.some(s => isHydraBodyCreature(s.creature?.name, s.rawName));
            const slotsToSpawn = slots.filter(s => {
                if (isMultiHeadPart(s.creature?.name, s.rawName) || s.creature?.isHeadPart) return false;
                if (hasHydraBody && isHydraHeadCreature(s.creature?.name, s.rawName)) return false;
                return true;
            });

            let cursorX = 0;
            slotsToSpawn.forEach(slot => {
                const { baseSize } = parseSheetSizeCode(slot.creature.size || "B");
                const r = BASE_R * (SIZE_MULT[baseSize] || 1);
                slot.instances.forEach((_, instIdx) => {
                    spawnInspectorInstance(slot.cardIdx, instIdx, cursorX);
                    cursorX += Math.max(BASE_R * 2, r * 2.2);
                });
            });
            pushUndoEntry({
                label: "Spawn inspector creatures",
                objects: activeSpawnBatch.objects,
                groups: activeSpawnBatch.groups,
                notes: [], meta: null
            });
        } finally {
            activeSpawnBatch = null;
        }
    }
    function bakeGroupArtToMembers(groupId, targetMembers) {
        const grp = scene.groups?.[groupId];
        if (!grp || !grp.artSrc) return;
        const allMembers = scene.objects.filter(o => o.groupId === groupId);
        if (allMembers.length === 0) return;

        const artImg = getImage(grp.artSrc);
        if (!artImg) {
            targetMembers.forEach(m => { m.artSrc = grp.artSrc; });
            return;
        }

        const anchor = allMembers.find(m => m.id === grp.anchorId) || allMembers[0];
        const aRad = ((anchor.rotDeg || 0) * Math.PI) / 180;
        const cosInv = Math.cos(-aRad);
        const sinInv = Math.sin(-aRad);

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        const localMap = new Map();

        allMembers.forEach(m => {
            const dx = m.x - anchor.x;
            const dy = m.y - anchor.y;
            const lx = dx * cosInv - dy * sinInv;
            const ly = dx * sinInv + dy * cosInv;
            const lRotDeg = (m.rotDeg || 0) - (anchor.rotDeg || 0);
            const lRotRad = (lRotDeg * Math.PI) / 180;
            const r = BASE_R * (SIZE_MULT[m.size] || 1);
            for (let k = 0; k < 6; k++) {
                const va = (k * Math.PI) / 3 + lRotRad;
                const vx = lx + r * Math.cos(va);
                const vy = ly + r * Math.sin(va);
                if (vx < minX) minX = vx;
                if (vx > maxX) maxX = vx;
                if (vy < minY) minY = vy;
                if (vy > maxY) maxY = vy;
            }
            localMap.set(m.id, { lx, ly, lRotDeg, r });
        });

        const bh = maxY - minY;
        const grpScale = grp.artScale || 1;
        const fit = (bh / artImg.height) * grpScale;
        const gx = (minX + maxX) / 2 + (grp.artX || 0);
        const gy = (minY + maxY) / 2 + (grp.artY || 0);
        const artEntry = getImageEntry(grp.artSrc);
        const headRatio = artEntry ? (artEntry.headOffsetRatio || 0) : 0;

        targetMembers.forEach(m => {
            const loc = localMap.get(m.id);
            if (!loc) return;
            const hexH = SQRT3 * loc.r;
            const baseFitM = (hexH / artImg.height) * BUST_FIT_SCALE;
            const newScale = +(fit / baseFitM).toFixed(4);
            const dwM = artImg.width * baseFitM * newScale;
            const dhM = artImg.height * baseFitM * newScale;
            const cx0M = headRatio * dwM;
            const cy0M = Math.max(0, (dhM - hexH) / 2);

            const vx = gx - loc.lx;
            const vy = gy - loc.ly;
            const negRot = (-loc.lRotDeg * Math.PI) / 180;
            const targetX = vx * Math.cos(negRot) - vy * Math.sin(negRot);
            const targetY = vx * Math.sin(negRot) + vy * Math.cos(negRot);

            m.artSrc = grp.artSrc;
            m.artScale = newScale;
            m.artX = +(targetX - cx0M).toFixed(2);
            m.artY = +(targetY - cy0M).toFixed(2);
            m.artRotDeg = +(((grp.artRotDeg || 0) - loc.lRotDeg) % 360).toFixed(2);
            if (typeof grp.artOverflow === "boolean") m.artOverflow = grp.artOverflow;
            else delete m.artOverflow;
        });
    }

    function countDistinctArtSources(objs) {
        let count = 0;
        let hasGroupArt = false;
        const countedGroups = new Set();
        for (const o of objs) {
            if (o.groupId && scene.groups?.[o.groupId]?.artSrc) {
                hasGroupArt = true;
                if (!countedGroups.has(o.groupId)) {
                    countedGroups.add(o.groupId);
                    count++;
                }
                continue;
            }
            if (o.artSrc) count++;
        }
        return { count, hasGroupArt };
    }

    function linkSelectedHexes() {
        const objs = getActiveMoveSet();
        if (objs.length < 2) {
            alert("Shift+Click or Box Select at least 2 hexes to link them together.");
            return;
        }
        const { isLoreMaster } = getPartyContext();
        if (!isLoreMaster && !objs.every(canEditHexObject)) {
            alert("Players can only link hexes they own (the Lore Master can link across owners).");
            return;
        }
        flushAllCoalescedUndo();
        const beforeObjs = objs.map(cloneJson);

        const { count: artCount, hasGroupArt } = countDistinctArtSources(objs);
        if (artCount > 1 || hasGroupArt) {
            const mountGroupId = `mnt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
            objs.forEach(o => { o.mountGroupId = mountGroupId; });
            pushUndoEntry(buildDeltaEntry(
                "Link mounted objects",
                { objects: beforeObjs },
                { objects: objs.map(cloneJson) }
            ));
            renderSidebar();
            requestRender();
            emitObjectsChanged(objs);
            return;
        }

        const groupId = `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
        const anchor = objs[0];
        scene.groups[groupId] = {
            name: anchor.name || "Linked Shape",
            notes: anchor.notes || "",
            artSrc: "",
            artScale: 1,
            artX: 0,
            artY: 0,
            artRotDeg: 0,
            anchorId: anchor.id
        };
        objs.forEach(o => { o.groupId = groupId; });
        pushUndoEntry(buildDeltaEntry(
            "Link hexes",
            { objects: beforeObjs, groups: [] },
            { objects: objs.map(cloneJson), groups: [{ id: groupId, data: cloneJson(scene.groups[groupId]) }] }
        ));
        renderSidebar();
        requestRender();
        emitGroupChanged(groupId);
        emitObjectsChanged(objs);
    }

    function unlinkSelectedHexes() {
        const active = scene.objects.find(o => o.id === uiState.activeId);
        if (!active) return;
        const { isLoreMaster } = getPartyContext();

        if (active.mountGroupId) {
            const mid = active.mountGroupId;
            const members = scene.objects.filter(o => o.mountGroupId === mid);
            if (!isLoreMaster && !members.some(canEditHexObject)) {
                alert("You can only break links on groups containing your own hexes.");
                return;
            }
            flushAllCoalescedUndo();
            const beforeObjs = members.map(cloneJson);

            if (isLoreMaster || members.every(canEditHexObject)) {
                members.forEach(o => { o.mountGroupId = null; });
            } else {
                const toDetach = members.filter(canEditHexObject);
                const remaining = members.filter(o => !canEditHexObject(o));
                toDetach.forEach(o => { o.mountGroupId = null; });
                if (remaining.length <= 1) {
                    remaining.forEach(o => { o.mountGroupId = null; });
                }
            }

            pushUndoEntry(buildDeltaEntry(
                "Unlink mounted objects",
                { objects: beforeObjs },
                { objects: members.map(cloneJson) }
            ));
            uiState.selectedIds = [active.id];
            renderSidebar();
            requestRender();
            emitObjectsChanged(members);
            return;
        }

        if (!active.groupId) return;
        const gid = active.groupId;
        const members = scene.objects.filter(o => o.groupId === gid);

        if (!isLoreMaster && !members.some(canEditHexObject)) {
            alert("You can only break links on groups containing your own hexes.");
            return;
        }

        flushAllCoalescedUndo();
        const beforeObjs = members.map(cloneJson);
        const beforeGrp = scene.groups[gid] ? [{ id: gid, data: cloneJson(scene.groups[gid]) }] : [];

        if (isLoreMaster || members.every(canEditHexObject)) {
            bakeGroupArtToMembers(gid, members);
            members.forEach(o => { o.groupId = null; });
            delete scene.groups[gid];
            emitDeleteGroup(gid);
        } else {
            const toDetach = members.filter(canEditHexObject);
            const remaining = members.filter(o => !canEditHexObject(o));
            bakeGroupArtToMembers(gid, remaining.length <= 1 ? members : toDetach);
            toDetach.forEach(o => { o.groupId = null; });
            if (remaining.length <= 1) {
                remaining.forEach(o => { o.groupId = null; });
                delete scene.groups[gid];
                emitDeleteGroup(gid);
            } else if (scene.groups[gid] && !remaining.some(o => o.id === scene.groups[gid].anchorId)) {
                scene.groups[gid].anchorId = remaining[0].id;
                emitGroupChanged(gid);
            }
        }

        const afterGrp = scene.groups[gid] ? [{ id: gid, data: cloneJson(scene.groups[gid]) }] : [];
        pushUndoEntry(buildDeltaEntry(
            "Unlink group",
            { objects: beforeObjs, groups: beforeGrp },
            { objects: members.map(cloneJson), groups: afterGrp }
        ));

        uiState.selectedIds = [active.id];
        renderSidebar();
        requestRender();
        emitObjectsChanged(members);
    }

    function rotateActiveObjects(deltaDeg) {
        const active = scene.objects.find(o => o.id === uiState.activeId);
        const members = getActiveMoveSet().filter(canEditHexObject);
        if (members.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = members.map(cloneJson);
        const pivot = (active && canEditHexObject(active)) ? active : members[0];

        const step = scene.grid.snapToGrid ? (deltaDeg >= 0 ? 60 : -60) : deltaDeg;
        const rad = (step * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        members.forEach(m => {
            const ox = m.x - pivot.x;
            const oy = m.y - pivot.y;
            m.x = pivot.x + ox * cos - oy * sin;
            m.y = pivot.y + ox * sin + oy * cos;
            let nextRot = ((m.rotDeg || 0) + step) % 360;
            if (nextRot < 0) nextRot += 360;
            if (scene.grid.snapToGrid) nextRot = Math.round(nextRot / 60) * 60 % 360;
            m.rotDeg = nextRot;
        });
        pushUndoEntry(buildDeltaEntry("Rotate hexes", { objects: beforeObjs }, { objects: members.map(cloneJson) }));
        renderSidebar();
        requestRender();
        emitObjectsChanged(members);
    }

    function reorderActiveObjects(direction) {
        const targets = getActiveMoveSet().filter(canEditHexObject);
        if (targets.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = targets.map(cloneJson);
        const allZs = scene.objects.map(o => o.zIndex || 0);
        const minZ = Math.min(...allZs);
        const maxZ = Math.max(...allZs);

        targets.forEach(o => {
            if (direction === "front") o.zIndex = maxZ + 1;
            else if (direction === "back") o.zIndex = minZ - 1;
            else if (direction === "up") o.zIndex = (o.zIndex || 0) + 1;
            else if (direction === "down") o.zIndex = (o.zIndex || 0) - 1;
        });
        pushUndoEntry(buildDeltaEntry("Reorder layers", { objects: beforeObjs }, { objects: targets.map(cloneJson) }));
        requestRender();
        emitObjectsChanged(targets);
    }

    function deleteSelectedObjects() {
        const targets = getActiveMoveSet().filter(canEditHexObject);
        if (targets.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = targets.map(cloneJson);
        const targetIds = targets.map(t => t.id);
        const idSet = new Set(targetIds);
        scene.objects = scene.objects.filter(o => !idSet.has(o.id));
        uiState.selectedIds = uiState.selectedIds.filter(id => !idSet.has(id));
        if (idSet.has(uiState.activeId)) {
            uiState.activeId = uiState.selectedIds[0] || null;
        }
        pushUndoEntry(buildDeltaEntry("Delete hexes", { objects: beforeObjs }, { objects: [] }));
        renderSidebar();
        requestRender();
        emitDeleteObjects(targetIds);
    }

    function toggleSelectedVisibility() {
        const targets = getActiveMoveSet().filter(canToggleObjectVisibility);
        if (targets.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = targets.map(cloneJson);
        const nextHidden = targets.some(o => !o.hidden);
        targets.forEach(o => { o.hidden = nextHidden; });
        pushUndoEntry(buildDeltaEntry(
            nextHidden ? "Hide hexes" : "Show hexes",
            { objects: beforeObjs },
            { objects: targets.map(cloneJson) }
        ));
        renderToolbarControls();
        renderSidebar();
        requestRender();
        emitObjectsChanged(targets);
    }

    function makeSelectedVisible() {
        const targets = getActiveMoveSet().filter(o => o.hidden && canToggleObjectVisibility(o));
        if (targets.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = targets.map(cloneJson);
        targets.forEach(o => { o.hidden = false; });
        pushUndoEntry(buildDeltaEntry("Make selected visible", { objects: beforeObjs }, { objects: targets.map(cloneJson) }));
        renderToolbarControls();
        renderSidebar();
        requestRender();
        emitObjectsChanged(targets);
    }

    function makeAllVisible() {
        if (!getPartyContext().isLoreMaster) return;
        const targets = scene.objects.filter(o => o.hidden && canToggleObjectVisibility(o));
        if (targets.length === 0) return;
        flushAllCoalescedUndo();
        const beforeObjs = targets.map(cloneJson);
        targets.forEach(o => { o.hidden = false; });
        pushUndoEntry(buildDeltaEntry("Make all visible", { objects: beforeObjs }, { objects: targets.map(cloneJson) }));
        renderToolbarControls();
        renderSidebar();
        requestRender();
        emitObjectsChanged(targets);
    }

    function moveSelectedByVector(sDirX, sDirY, strictCone = false) {
        const anchor = scene.objects.find(o => o.id === uiState.activeId);
        if (!anchor || !canEditHexObject(anchor) || anchor.locked) return;

        const moveObjs = getActiveMoveSet().filter(o =>
            (canEditHexObject(o) || (anchor.groupId && o.groupId === anchor.groupId)) && !o.locked
        );
        if (moveObjs.length === 0) return;

        const rad = (-scene.camera.viewRotDeg * Math.PI) / 180;
        const dirX = sDirX * Math.cos(rad) - sDirY * Math.sin(rad);
        const dirY = sDirX * Math.sin(rad) + sDirY * Math.cos(rad);

        let dx = 0;
        let dy = 0;

        if (!scene.grid.snapToGrid) {
            const step = 10 / Math.max(0.25, scene.camera.zoom || 1);
            dx = dirX * step;
            dy = dirY * step;
        } else {
            const frac = worldToAxialFrac(anchor.x, anchor.y);
            const base = axialRound(frac.q, frac.r);
            const candidates = [];

            for (let dq = -1; dq <= 1; dq++) {
                for (let dr = -1; dr <= 1; dr++) {
                    const c = axialToWorld(base.q + dq, base.r + dr);
                    const info = getSnapCandidatesForHex(c.x, c.y);
                    if (anchor.size === "A") {
                        candidates.push(info.center, ...info.interiorAngles, ...info.edgeMidpoints, ...info.vertices);
                    } else if (anchor.size === "C") {
                        candidates.push(...info.vertices);
                    } else {
                        candidates.push(info.center);
                    }
                }
            }

            let best = null;
            let bestScore = Infinity;
            const minCos = strictCone ? 0.85 : 0.45;
            for (const cand of candidates) {
                const vx = cand.x - anchor.x;
                const vy = cand.y - anchor.y;
                const dist = Math.hypot(vx, vy);
                if (dist < 1) continue;
                const forward = vx * dirX + vy * dirY;
                if (forward <= dist * minCos) continue;
                const perp = Math.abs(vx * -dirY + vy * dirX);
                const score = dist + perp * 1.2;
                if (score < bestScore) {
                    bestScore = score;
                    best = cand;
                }
            }

            if (!best) return;
            dx = best.x - anchor.x;
            dy = best.y - anchor.y;
        }

        flushAllCoalescedUndo();
        const beforeObjs = moveObjs.map(cloneJson);
        moveObjs.forEach(o => {
            o.x += dx;
            o.y += dy;
        });
        pushUndoEntry(buildDeltaEntry("Move hexes", { objects: beforeObjs }, { objects: moveObjs.map(cloneJson) }));
        requestRender();
        emitObjectsChanged(moveObjs);
    }

    function onMapKeyDown(e) {
        const tab = document.getElementById("tab-combat-map");
        if (!tab || !tab.classList.contains("active")) return;

        const anyModalOpen = Array.from(document.querySelectorAll(".modal-overlay, .cm-modal-overlay"))
            .some(m => m.style.display === "flex");
        if (anyModalOpen) return;
        if (typeof e.key !== "string") return;

        const ae = document.activeElement;
        if (ae && (["INPUT", "TEXTAREA", "SELECT"].includes(ae.tagName) || ae.isContentEditable)) {
            if (e.key === "Escape" && tab.contains(ae)) {
                e.preventDefault();
                ae.blur();
            }
            return;
        }

        if (e.ctrlKey || e.metaKey) {
            const k = e.key.toLowerCase();
            if (k === "z" && !e.shiftKey) {
                e.preventDefault();
                undoMapAction();
            } else if (k === "y" || (k === "z" && e.shiftKey)) {
                e.preventDefault();
                redoMapAction();
            } else if (k === "a") {
                e.preventDefault();
                const allVisible = scene.objects.filter(isObjectVisibleToCurrentUser);
                uiState.selectedIds = allVisible.map(o => o.id);
                uiState.activeId = (allVisible.find(canEditHexObject) || allVisible[0])?.id || null;
                renderSidebar();
                requestRender();
            }
            return;
        }

        if ((e.code === "Space" || e.key === " ") && !e.altKey) {
            if (ae && ae !== document.body && !tab.contains(ae)) return;
            e.preventDefault();
            if (e.repeat) return;
            if (ae && ae.tagName === "BUTTON") ae.blur();
            centerOnCharacter();
            return;
        }

        if (e.key === "Escape") {
            const visMenu = document.getElementById("cm-vis-menu");
            if (visMenu && visMenu.style.display === "flex") {
                visMenu.style.display = "none";
                return;
            }
            if (uiState.dragState) {
                uiState.dragState = null;
                requestRender();
                return;
            }
            if (uiState.openPopover) {
                uiState.openPopover = null;
                renderSidebar();
                return;
            }
            if (uiState.tool !== "select") {
                if (typeof activeSetTool === "function") activeSetTool("select");
                return;
            }
            if (uiState.selectedIds.length > 0) {
                uiState.selectedIds = [];
                uiState.activeId = null;
                renderSidebar();
                requestRender();
            }
            return;
        }

        const keyLower = e.key.toLowerCase();
        if (!e.altKey && !e.shiftKey) {
            if (keyLower === "v") { e.preventDefault(); if (typeof activeSetTool === "function") activeSetTool("select"); return; }
            if (keyLower === "m") { e.preventDefault(); if (typeof activeSetTool === "function") activeSetTool("boxselect"); return; }
            if (keyLower === "h") { e.preventDefault(); if (typeof activeSetTool === "function") activeSetTool("pan"); return; }
            if (keyLower === "r") { e.preventDefault(); if (typeof activeSetTool === "function") activeSetTool("ruler"); return; }
            if (keyLower === "l") {
                e.preventDefault();
                uiState.drawMode = "line";
                uiState.lastDrawMode = "line";
                if (typeof activeSetTool === "function") activeSetTool("draw");
                return;
            }
            if (keyLower === "b") {
                e.preventDefault();
                uiState.drawMode = "brush";
                uiState.lastDrawMode = "brush";
                if (typeof activeSetTool === "function") activeSetTool("draw");
                return;
            }
            if (keyLower === "g") { e.preventDefault(); document.getElementById("cm-chk-grid")?.click(); return; }
            if (e.key === "=" || e.key === "+") { e.preventDefault(); document.getElementById("cm-zoom-in")?.click(); return; }
            if (e.key === "-" || e.key === "_") { e.preventDefault(); document.getElementById("cm-zoom-out")?.click(); return; }
            if (e.key === "0") { e.preventDefault(); document.getElementById("cm-view-reset")?.click(); return; }
        }

        if (uiState.selectedIds.length === 0) return;
        if (e.key === "Delete" || e.key === "Backspace") {
            e.preventDefault();
            deleteSelectedObjects();
            return;
        }

        // Exact 6-way flat-top hex unit vectors
        const HEX_N = { x: 0, y: -1 };
        const HEX_S = { x: 0, y: 1 };
        const HEX_NE = { x: SQRT3 / 2, y: -0.5 };
        const HEX_SE = { x: SQRT3 / 2, y: 0.5 };
        const HEX_NW = { x: -SQRT3 / 2, y: -0.5 };
        const HEX_SW = { x: -SQRT3 / 2, y: 0.5 };

        if (e.code === "Numpad8" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
            e.preventDefault();
            moveSelectedByVector(HEX_N.x, HEX_N.y, true);
        } else if (e.code === "Numpad2" || e.key === "s" || e.key === "S" || e.key === "ArrowDown") {
            e.preventDefault();
            moveSelectedByVector(HEX_S.x, HEX_S.y, true);
        } else if (e.code === "Numpad9" || e.key === "e" || e.key === "E") {
            e.preventDefault();
            moveSelectedByVector(HEX_NE.x, HEX_NE.y, true);
        } else if (e.code === "Numpad3" || e.key === "d" || e.key === "D") {
            e.preventDefault();
            moveSelectedByVector(HEX_SE.x, HEX_SE.y, true);
        } else if (e.code === "Numpad7" || e.key === "q" || e.key === "Q") {
            e.preventDefault();
            moveSelectedByVector(HEX_NW.x, HEX_NW.y, true);
        } else if (e.code === "Numpad1" || e.key === "a" || e.key === "A") {
            e.preventDefault();
            moveSelectedByVector(HEX_SW.x, HEX_SW.y, true);
        } else if (e.code === "Numpad4") {
            e.preventDefault();
            moveSelectedByVector(-1, 0, false);
        } else if (e.code === "Numpad6") {
            e.preventDefault();
            moveSelectedByVector(1, 0, false);
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            const dir = e.shiftKey ? HEX_SE : HEX_NE;
            moveSelectedByVector(dir.x, dir.y, true);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            const dir = e.shiftKey ? HEX_SW : HEX_NW;
            moveSelectedByVector(dir.x, dir.y, true);
        } else if (e.key === "z" || e.key === "Z") {
            e.preventDefault();
            rotateActiveObjects(-15);
        } else if (e.key === "c" || e.key === "C") {
            e.preventDefault();
            rotateActiveObjects(15);
        }
    }

    function addFreeTextNote() {
        const { currentUid } = getPartyContext();
        const note = {
            id: `fn_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            title: "Initiative",
            text: "",
            x: 24 + (scene.freeNotes.length * 18) % 140,
            y: 48 + (scene.freeNotes.length * 18) % 140,
            width: 230,
            height: 175,
            rotDeg: 0,
            minimized: false,
            ownerUid: currentUid,
            visibility: { mode: "all", allowedUids: [] }
        };
        flushAllCoalescedUndo();
        scene.freeNotes.push(note);
        pushUndoEntry(buildDeltaEntry("Add note", { notes: [] }, { notes: [cloneJson(note)] }));
        renderFreeNotesOverlay();
        emitNoteChanged(note);
    }

    // ---------------------------------------------------------------------
    // Pop-Out & Semi-Full Screen Modes
    // ---------------------------------------------------------------------
    function toggleMaximizeMap(forceState) {
        uiState.maximized = typeof forceState === "boolean" ? forceState : !uiState.maximized;
        document.body.classList.toggle("cm-maximized", uiState.maximized);
        const btn = document.getElementById("cm-btn-maximize");
        if (btn) btn.textContent = uiState.maximized ? "Restore Size" : "Expand Map";
        setTimeout(() => {
            if (stageWrapper) {
                const r = stageWrapper.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) {
                    uiState.viewW = r.width;
                    uiState.viewH = r.height;
                    requestRender();
                }
            }
        }, 0);
    }

    function openPopoutMapWindow() {
        persistLocalSceneOnly();
        const url = new URL(window.location.href);
        url.searchParams.set("combatMapPopout", "1");
        const pop = window.open(url.toString(), "CSCSCombatMapPopout", "width=1280,height=840,resizable=yes");
        if (!pop) {
            alert("Pop-out was blocked by your browser. Please allow pop-ups for this site.");
        }
    }

    // ---------------------------------------------------------------------
    // Scene Persistence, Local BroadcastChannel & Granular Sync Dispatchers
    // ---------------------------------------------------------------------
    function persistLocalSceneOnly() {
        try {
            localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(scene));
        } catch (_) {}
    }

    function broadcastLocalDelta(type, payload) {
        persistLocalSceneOnly();
        if (localChannel) {
            try {
                localChannel.postMessage({ sender: tabInstanceId, type, payload });
            } catch (_) {}
        }
    }

    const pendingObjectEmitMap = new Map();
    let pendingMetaTimer = null;
    const pendingNoteEmitMap = new Map();

    function emitMetaChanged() {
        clearTimeout(pendingMetaTimer);
        pendingMetaTimer = null;
        const metaPayload = {
            id: scene.id,
            name: scene.name,
            grid: JSON.parse(JSON.stringify(scene.grid)),
            background: JSON.parse(JSON.stringify(scene.background))
        };
        broadcastLocalDelta("meta", metaPayload);
        window.CombatMapSync?.pushMeta?.(metaPayload);
    }

    function scheduleMetaChanged() {
        clearTimeout(pendingMetaTimer);
        pendingMetaTimer = setTimeout(emitMetaChanged, 250);
    }

    function emitObjectsChanged(objs) {
        const list = (objs || []).filter(Boolean).map(o => JSON.parse(JSON.stringify(o)));
        if (list.length === 0) return;
        list.forEach(o => {
            if (pendingObjectEmitMap.has(o.id)) {
                clearTimeout(pendingObjectEmitMap.get(o.id).timer);
                pendingObjectEmitMap.delete(o.id);
            }
        });
        broadcastLocalDelta("upsert_objects", list);
        window.CombatMapSync?.upsertObjects?.(list);
    }

    function scheduleObjectsChanged(objs) {
        (objs || []).filter(Boolean).forEach(o => {
            const existing = pendingObjectEmitMap.get(o.id);
            if (existing) clearTimeout(existing.timer);
            const timer = setTimeout(() => {
                pendingObjectEmitMap.delete(o.id);
                const latest = scene.objects.find(x => x.id === o.id);
                if (latest) emitObjectsChanged([latest]);
            }, 220);
            pendingObjectEmitMap.set(o.id, { timer });
        });
    }

    function emitDeleteObjects(ids) {
        if (!ids || ids.length === 0) return;
        broadcastLocalDelta("delete_objects", ids);
        window.CombatMapSync?.deleteObjects?.(ids);
    }

    function emitGroupChanged(groupId) {
        const grp = scene.groups?.[groupId];
        if (!grp) return;
        const payload = { id: groupId, ...JSON.parse(JSON.stringify(grp)) };
        broadcastLocalDelta("upsert_group", payload);
        window.CombatMapSync?.upsertGroup?.(groupId, payload);
    }

    function emitDeleteGroup(groupId) {
        broadcastLocalDelta("delete_group", groupId);
        window.CombatMapSync?.deleteGroup?.(groupId);
    }

    function emitNoteChanged(note) {
        if (!note) return;
        if (pendingNoteEmitMap.has(note.id)) {
            clearTimeout(pendingNoteEmitMap.get(note.id));
            pendingNoteEmitMap.delete(note.id);
        }
        const payload = JSON.parse(JSON.stringify(note));
        broadcastLocalDelta("upsert_note", payload);
        window.CombatMapSync?.upsertNote?.(payload);
    }

    function scheduleNoteChanged(note) {
        if (!note) return;
        if (pendingNoteEmitMap.has(note.id)) clearTimeout(pendingNoteEmitMap.get(note.id));
        const timer = setTimeout(() => {
            pendingNoteEmitMap.delete(note.id);
            const latest = scene.freeNotes.find(n => n.id === note.id);
            if (latest) emitNoteChanged(latest);
        }, 220);
        pendingNoteEmitMap.set(note.id, timer);
    }

    function emitDeleteNote(noteId) {
        broadcastLocalDelta("delete_note", noteId);
        window.CombatMapSync?.deleteNote?.(noteId);
    }

    function emitFullSceneReplace() {
        const clean = JSON.parse(JSON.stringify(scene));
        broadcastLocalDelta("replace_scene", clean);
        window.CombatMapSync?.replaceScene?.(clean);
    }

    // Listen to local popout <-> main window sync via BroadcastChannel
    if (localChannel) {
        localChannel.onmessage = (ev) => {
            const msg = ev.data;
            if (!msg || msg.sender === tabInstanceId) return;
            if (msg.type === "meta") window.CombatMapAPI?.applyRemoteMeta(msg.payload);
            else if (msg.type === "upsert_objects") (msg.payload || []).forEach(o => window.CombatMapAPI?.upsertRemoteObject(o));
            else if (msg.type === "delete_objects") (msg.payload || []).forEach(id => window.CombatMapAPI?.removeRemoteObject(id));
            else if (msg.type === "upsert_group") window.CombatMapAPI?.upsertRemoteGroup(msg.payload.id, msg.payload);
            else if (msg.type === "delete_group") window.CombatMapAPI?.removeRemoteGroup(msg.payload);
            else if (msg.type === "upsert_note") window.CombatMapAPI?.upsertRemoteNote(msg.payload);
            else if (msg.type === "delete_note") window.CombatMapAPI?.removeRemoteNote(msg.payload);
            else if (msg.type === "replace_scene") applySceneState(msg.payload);
        };
    }

    function getSavedScenes() {
        try {
            const raw = localStorage.getItem(STORAGE_SCENES_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch { return []; }
    }

    function saveScenesList(list) {
        try {
            localStorage.setItem(STORAGE_SCENES_KEY, JSON.stringify(list));
        } catch {
            alert("Could not save locally (storage may be full). Try smaller uploaded images or export JSON.");
        }
    }

    function saveCurrentScene(asNew = false) {
        if (!getPartyContext().isLoreMaster) return;

        const nameInput = document.getElementById("cm-scene-name-input");
        const sceneName = (nameInput?.value.trim()) || scene.name || "Untitled Scene";
        scene.name = sceneName;

        const list = getSavedScenes();
        if (asNew) scene.id = `scene_${Date.now()}`;
        const idx = list.findIndex(s => s.id === scene.id || s.name === sceneName);
        const clone = JSON.parse(JSON.stringify(scene));
        clone.updatedAt = Date.now();

        if (idx !== -1 && !asNew) list[idx] = clone;
        else list.push(clone);

        saveScenesList(list);
        persistLocalSceneOnly();
        renderSidebar();
        emitMetaChanged();
    }

    function loadSavedScene(sceneId) {
        if (!getPartyContext().isLoreMaster) return;
        const list = getSavedScenes();
        const found = list.find(s => s.id === sceneId);
        if (!found) return;
        applySceneState(found);
        emitFullSceneReplace();
    }

    function deleteSavedScene(sceneId) {
        if (!getPartyContext().isLoreMaster) return;
        if (!confirm("Delete this saved scene?")) return;
        const list = getSavedScenes().filter(s => s.id !== sceneId);
        saveScenesList(list);
        renderSidebar();
    }

    function exportSceneJSON() {
        const blob = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(scene, null, 2));
        const a = document.createElement("a");
        a.href = blob;
        a.download = `${(scene.name || "combat-scene").replace(/[^a-z0-9_-]+/gi, "_")}.json`;
        a.click();
    }

    function importSceneJSON(file) {
        if (!file || !getPartyContext().isLoreMaster) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                applySceneState(parsed);
                emitFullSceneReplace();
            } catch {
                alert("Invalid scene JSON file.");
            }
        };
        reader.readAsText(file);
    }

    function openAssetsManagerModal(activeSection = "hex_art") {
        let modal = document.getElementById("cm-assets-modal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "cm-assets-modal";
            modal.className = "cm-modal-overlay";
            modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
            document.body.appendChild(modal);
        }

        const renderModal = (section) => {
            const { isLoreMaster } = getPartyContext();
            const prefs = getUserArtPrefs();
            const scenes = getSavedScenes();

            const tabsHtml = `
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="cm-btn ${section === "hex_art" ? "active" : ""}" data-sec="hex_art">Uploaded Hex Art (${prefs.importedArt.length})</button>
                    ${isLoreMaster ? `<button type="button" class="cm-btn ${section === "backgrounds" ? "active" : ""}" data-sec="backgrounds">Uploaded Backgrounds (${prefs.importedBackgrounds.length})</button>` : ""}
                    <button type="button" class="cm-btn ${section === "scenes" ? "active" : ""}" data-sec="scenes">${isLoreMaster ? `Saved Scenes (${scenes.length})` : "Scene Export"}</button>
                </div>
            `;

            let listHtml = "";
            if (section === "hex_art") {
                listHtml = prefs.importedArt.length === 0
                    ? `<div class="hint">No custom Hex Art uploaded yet.</div>`
                    : prefs.importedArt.map((a, idx) => `
                        <div class="cm-asset-row">
                            <img src="${a.src}" class="cm-asset-thumb" alt="">
                            <input type="text" class="cm-input cm-am-name" data-idx="${idx}" value="${escapeHtml(a.name)}" style="flex:1;">
                            <label style="display:inline-flex;align-items:center;gap:4px;font-size:0.75rem;margin:0;cursor:pointer;white-space:nowrap;" title="Allow this uploaded art to overflow hex borders by default">
                                <input type="checkbox" class="cm-am-overflow" data-idx="${idx}" ${a.overflow ? "checked" : ""}> Overflow
                            </label>
                            <button type="button" class="cm-btn cm-am-save" data-idx="${idx}">Rename</button>
                            <button type="button" class="cm-btn cm-btn-danger cm-am-del" data-idx="${idx}">Delete</button>
                        </div>
                    `).join("");
            } else if (section === "backgrounds") {
                listHtml = prefs.importedBackgrounds.length === 0
                    ? `<div class="hint">No custom Background Art uploaded yet.</div>`
                    : prefs.importedBackgrounds.map((b, idx) => `
                        <div class="cm-asset-row">
                            <img src="${b.src}" class="cm-asset-thumb" alt="">
                            <input type="text" class="cm-input cm-am-name" data-idx="${idx}" value="${escapeHtml(b.name)}" style="flex:1;">
                            <button type="button" class="cm-btn cm-am-use-bg" data-idx="${idx}">Use</button>
                            <button type="button" class="cm-btn cm-am-save" data-idx="${idx}">Rename</button>
                            <button type="button" class="cm-btn cm-btn-danger cm-am-del" data-idx="${idx}">Delete</button>
                        </div>
                    `).join("");
            } else {
                const topActionsHtml = isLoreMaster ? `
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid var(--theme-border,#d3c4a8);">
                        <input type="text" id="cm-scene-name-input" class="cm-input" value="${escapeHtml(scene.name || "Scene 1")}" style="flex:1;min-width:160px;" placeholder="Scene name...">
                        <button type="button" class="cm-btn" id="cm-scene-save">Save</button>
                        <button type="button" class="cm-btn" id="cm-scene-save-new">Save As</button>
                        <button type="button" class="cm-btn" id="cm-scene-export">Export</button>
                        <button type="button" class="cm-btn" id="cm-scene-import-btn">Import</button>
                        <input type="file" id="cm-scene-import-file" accept=".json" style="display:none;">
                    </div>
                ` : `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid var(--theme-border,#d3c4a8);">
                        <span class="hint">Active Scene: <strong>${escapeHtml(scene.name || "Scene 1")}</strong> (Managed by LM)</span>
                        <button type="button" class="cm-btn" id="cm-scene-export">Export Scene JSON</button>
                    </div>
                `;
                const rowsHtml = !isLoreMaster ? "" : (scenes.length === 0
                    ? `<div class="hint">No saved scenes yet.</div>`
                    : scenes.map((s, idx) => `
                        <div class="cm-asset-row">
                            <input type="text" class="cm-input cm-am-name" data-idx="${idx}" value="${escapeHtml(s.name)}" style="flex:1;">
                            <button type="button" class="cm-btn cm-am-load-sc" data-sid="${s.id}">Load</button>
                            <button type="button" class="cm-btn cm-am-save" data-idx="${idx}">Rename</button>
                            <button type="button" class="cm-btn cm-btn-danger cm-am-del" data-idx="${idx}">Delete</button>
                        </div>
                    `).join(""));
                listHtml = `${topActionsHtml}${rowsHtml}`;
            }

            modal.innerHTML = `
                <div class="cm-modal-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--theme-border,#d3c4a8);padding-bottom:8px;">
                        <strong style="font-size:1rem;color:var(--theme-accent,#5c1d1d);">Manage Uploaded Art &amp; Scenes</strong>
                        <button type="button" class="cm-btn" id="cm-am-close">&times;</button>
                    </div>
                    ${tabsHtml}
                    <div style="max-height:360px;overflow-y:auto;">${listHtml}</div>
                    <div class="hint" style="font-size:0.74rem;">Tip: Open <strong>Library</strong> in the top bar to publish or import Combat Map Scenes, Hex Art, and Backgrounds with the community.</div>
                </div>
            `;

            modal.querySelector("#cm-am-close").onclick = () => { modal.style.display = "none"; };
            modal.querySelectorAll("[data-sec]").forEach(b => {
                b.onclick = () => renderModal(b.dataset.sec);
            });

            modal.querySelectorAll(".cm-am-overflow").forEach(cb => {
                cb.onchange = () => {
                    const idx = parseInt(cb.dataset.idx, 10);
                    if (prefs.importedArt[idx]) {
                        prefs.importedArt[idx].overflow = cb.checked;
                        saveUserArtPrefs(prefs);
                        renderSidebar();
                        requestRender();
                    }
                };
            });
           
            modal.querySelectorAll(".cm-am-save").forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.dataset.idx, 10);
                    const newName = modal.querySelector(`.cm-am-name[data-idx="${idx}"]`)?.value.trim();
                    if (!newName) return;
                    if (section === "hex_art") {
                        prefs.importedArt[idx].name = newName;
                        saveUserArtPrefs(prefs);
                    } else if (section === "backgrounds") {
                        prefs.importedBackgrounds[idx].name = newName;
                        saveUserArtPrefs(prefs);
                    } else {
                        scenes[idx].name = newName;
                        saveScenesList(scenes);
                    }
                    renderSidebar();
                    renderModal(section);
                };
            });

            modal.querySelectorAll(".cm-am-del").forEach(btn => {
                btn.onclick = () => {
                    const idx = parseInt(btn.dataset.idx, 10);
                    if (!confirm("Delete this entry?")) return;
                    if (section === "hex_art") {
                        prefs.importedArt.splice(idx, 1);
                        saveUserArtPrefs(prefs);
                    } else if (section === "backgrounds") {
                        prefs.importedBackgrounds.splice(idx, 1);
                        saveUserArtPrefs(prefs);
                    } else {
                        scenes.splice(idx, 1);
                        saveScenesList(scenes);
                    }
                    renderSidebar();
                    renderModal(section);
                };
            });

            modal.querySelectorAll(".cm-am-use-bg").forEach(btn => {
                btn.onclick = () => {
                    const bgItem = prefs.importedBackgrounds[parseInt(btn.dataset.idx, 10)];
                    if (!bgItem) return;
                    flushAllCoalescedUndo();
                    const beforeMeta = captureMetaSnapshot();
                    scene.background.src = bgItem.src;
                    pushUndoEntry(buildDeltaEntry("Change background", { meta: beforeMeta }, { meta: captureMetaSnapshot() }));
                    renderSidebar();
                    requestRender();
                    emitMetaChanged();
                    modal.style.display = "none";
                };
            });
            const saveBtn = modal.querySelector("#cm-scene-save");
            if (saveBtn) saveBtn.onclick = () => { saveCurrentScene(false); renderModal("scenes"); };
            const saveNewBtn = modal.querySelector("#cm-scene-save-new");
            if (saveNewBtn) saveNewBtn.onclick = () => { saveCurrentScene(true); renderModal("scenes"); };
            const expBtn = modal.querySelector("#cm-scene-export");
            if (expBtn) expBtn.onclick = exportSceneJSON;
            const impBtn = modal.querySelector("#cm-scene-import-btn");
            const impFile = modal.querySelector("#cm-scene-import-file");
            if (impBtn && impFile) {
                impBtn.onclick = () => impFile.click();
                impFile.onchange = (e) => {
                    importSceneJSON(e.target.files[0]);
                    e.target.value = "";
                    modal.style.display = "none";
                };
            }
            modal.querySelectorAll(".cm-am-load-sc").forEach(btn => {
                btn.onclick = () => {
                    loadSavedScene(btn.dataset.sid);
                    modal.style.display = "none";
                };
            });
        };

        renderModal(activeSection);
        modal.style.display = "flex";
    }

    function applySceneState(newScene) {
        if (!newScene || typeof newScene !== "object") return;
        const sameScene = scene && scene.id && newScene.id === scene.id;
        const preservedCam = sameScene
            ? { ...scene.camera }
            : { x: 0, y: 0, zoom: 1, viewRotDeg: 0, ...(newScene.camera || {}) };

        scene = {
            ...createDefaultScene(newScene.name || "Scene"),
            ...JSON.parse(JSON.stringify(newScene)),
            camera: preservedCam,
            grid: { visible: true, snapToGrid: true, color: "#d3c4a8", opacity: 0.45, ...(newScene.grid || {}) },
            background: { src: "", x: 0, y: 0, scale: 1, rotDeg: 0, opacity: 1, pxPerYard: 72, compressionRatio: 1, ...(newScene.background || {}) },
            objects: Array.isArray(newScene.objects) ? newScene.objects : [],
            groups: newScene.groups || {},
            freeNotes: Array.isArray(newScene.freeNotes) ? newScene.freeNotes : []
        };

        if (sameScene) {
            const visibleIds = new Set(scene.objects.filter(isObjectVisibleToCurrentUser).map(o => o.id));
            uiState.selectedIds = uiState.selectedIds.filter(id => visibleIds.has(id));
            if (!visibleIds.has(uiState.activeId)) {
                uiState.activeId = uiState.selectedIds[0] || null;
            }
        } else {
            uiState.selectedIds = [];
            uiState.activeId = null;
            clearMapHistory();
        }
        persistLocalSceneOnly();
        renderToolbarControls();
        renderSidebar();
        renderFreeNotesOverlay();
        requestRender();
    }

    // ---------------------------------------------------------------------
    // UI Mounting & Sidebar Inspector
    // ---------------------------------------------------------------------
    function escapeHtml(s) {
        return String(s || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function mountUI() {
        const tab = document.getElementById("tab-combat-map");
        if (!tab) return;

        if (isPopoutWindow) {
            document.body.classList.add("cm-popout", "cm-maximized");
            document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
            tab.classList.add("active");
            document.title = "The Crystal Sphere — Combat Map";
        }

        tab.innerHTML = `
            <div class="cm-root">
                <div class="cm-topbar">
                    <div class="cm-toolbar-group">
                        <span style="font-size:0.75rem;font-weight:bold;">Tool:</span>
                        <select id="cm-tool-select-menu" class="cm-select" style="width:auto;max-width:118px;" title="Select active map tool">
                            <option value="select" selected>Select / Move</option>
                            <option value="boxselect">⬚ Select</option>
                            <option value="pan">Pan</option>
                            <option value="ruler">Hex Ruler</option>
                            <option value="draw:line">Line</option>
                            <option value="draw:brush">Brush</option>
                        </select>
                        <span style="opacity:0.35;">|</span>
                        <button type="button" id="cm-btn-undo" class="cm-btn" title="Undo (Ctrl+Z)" disabled>↶ Undo</button>
                        <button type="button" id="cm-btn-redo" class="cm-btn" title="Redo (Ctrl+Y / Ctrl+Shift+Z)" disabled>↷ Redo</button>
                        <span style="opacity:0.35;">|</span>
                        <label style="display:flex;align-items:center;gap:4px;font-size:0.78rem;margin:0;cursor:pointer;">
                            <input type="checkbox" id="cm-chk-snap" checked> Snap
                        </label>
                        <label style="display:flex;align-items:center;gap:4px;font-size:0.78rem;margin:0;cursor:pointer;">
                            <input type="checkbox" id="cm-chk-grid" checked> Grid
                        </label>
                    </div>

                    <div class="cm-toolbar-group">
                        <label for="cm-view-rot-input" style="font-size:0.74rem;font-weight:bold;margin:0;white-space:nowrap;">Rot. View:</label>
                        <input type="number" id="cm-view-rot-input" class="cm-input" value="0" style="width:42px;text-align:center;" title="View Angle (°)">
                        <button type="button" id="cm-zoom-out" class="cm-btn">−</button>
                        <span id="cm-zoom-readout" style="font-size:0.74rem;min-width:34px;text-align:center;font-weight:bold;">100%</span>
                        <button type="button" id="cm-zoom-in" class="cm-btn">+</button>
                        <button type="button" id="cm-view-reset" class="cm-btn">Reset View</button>
                        <span style="opacity:0.35;">|</span>
                        <button type="button" id="cm-btn-maximize" class="cm-btn">${uiState.maximized ? "Restore Size" : "Expand Map"}</button>
                        ${!isPopoutWindow ? `<button type="button" id="cm-btn-popout" class="cm-btn" title="Open Combat Map in a second window">Pop Out</button>` : ""}
                    </div>
                </div>

                <div class="cm-topbar">
                    <div class="cm-toolbar-group">
                        <span style="font-size:0.75rem;font-weight:bold;">Stamp:</span>
                        <select id="cm-toolbar-comp-sel" class="cm-select" style="width:auto;max-width:210px;">
                            <optgroup label="Objects">
                                <option value="__hex__:A">Empty Hex (Size A)</option>
                                <option value="__hex__:B" selected>Empty Hex (Size B)</option>
                                <option value="__hex__:C">Empty Hex (Size C)</option>
                                <option value="__hex__:D">Empty Hex (Size D)</option>
                            </optgroup>
                        </select>
                        <span style="opacity:0.35;">|</span>
                        <button type="button" id="cm-add-freenote" class="cm-btn">+ Text</button>
                    </div>
                    <div class="cm-toolbar-group">
                        <span id="cm-lm-vis-group" style="display:none;align-items:center;gap:6px;">
                            <div class="cm-vis-dropdown-wrap">
                                <button type="button" id="cm-vis-menu-btn" class="cm-btn">Visibility ▾</button>
                                <div id="cm-vis-menu" class="cm-vis-dropdown-menu">
                                    <button type="button" id="cm-vis-toggle-sel" class="cm-btn" title="Hide or reveal selected objects not owned by other users">Toggle Visibility</button>
                                    <button type="button" id="cm-vis-selected" class="cm-btn" title="Make selected hidden objects visible to all users">Make Selected Visible</button>
                                    <button type="button" id="cm-vis-all" class="cm-btn" title="Make all hidden objects not owned by other users visible to all users">Make All Visible</button>
                                </div>
                            </div>
                            <span style="opacity:0.35;">|</span>
                        </span>
                        <button type="button" id="cm-pop-btn-selected" class="cm-btn">Selected</button>
                        <button type="button" id="cm-pop-btn-spawn" class="cm-btn">Spawn from Sheet</button>
                        <button type="button" id="cm-pop-btn-background" class="cm-btn">View &amp; Grid</button>
                        <span style="opacity:0.35;">|</span>
                        <button type="button" id="cm-manage-art-btn" class="cm-btn">Manage Art &amp; Scenes</button>
                        <button type="button" id="cm-link-toggle-btn" class="cm-btn" title="Link selected hexes or unlink the selected group">Link / Unlink</button>
                    </div>
                </div>

<div class="cm-workspace">
                    <div class="cm-stage-wrapper" id="cm-stage-wrapper">
                        <canvas id="cm-canvas" tabindex="0"></canvas>
                        <div class="cm-ruler-pill" id="cm-ruler-pill">Distance: 0 hexes</div>
                        <div class="cm-overlay-layer" id="cm-overlay-layer"></div>
                    </div>

                    <div class="cm-sidebar" id="cm-sidebar"></div>
                </div>

                <div class="cm-shortcut-hint">
                    <strong style="color:var(--theme-text,inherit);">Shortcuts:</strong>
                    <span class="cm-kh-item"><kbd>V</kbd> Move</span>
                    <span class="cm-kh-item"><kbd>M</kbd> Select</span>
                    <span class="cm-kh-item"><kbd>H</kbd> Pan</span>
                    <span class="cm-kh-item"><kbd>R</kbd> Ruler</span>
                    <span class="cm-kh-item"><kbd>L</kbd>/<kbd>B</kbd> Line / Brush</span>
                    <span class="cm-kh-item"><kbd>G</kbd> Grid</span>
                    <span class="cm-kh-item"><kbd>+</kbd>/<kbd>−</kbd> Zoom</span>
                    <span class="cm-kh-item"><kbd>0</kbd> Reset View</span>
                    <span class="cm-kh-item"><kbd>QWE</kbd>/<kbd>ASD</kbd> or Arrows: Hex Move</span>
                    <span class="cm-kh-item"><kbd>Z</kbd>/<kbd>C</kbd> Rotate</span>
                    <span class="cm-kh-item"><kbd>Del</kbd> Delete</span>
                    <span class="cm-kh-item"><kbd>Ctrl+A</kbd> Select All</span>
                    <span class="cm-kh-item"><kbd>Ctrl+Z</kbd>/<kbd>Y</kbd> Undo / Redo</span>
                    <span class="cm-kh-item"><kbd>Space</kbd> Center</span>
                    <span class="cm-kh-item"><kbd>Esc</kbd> Back / Cancel</span>
                </div>
            </div>
        `;

        canvas = document.getElementById("cm-canvas");
        ctx = canvas.getContext("2d");
        stageWrapper = document.getElementById("cm-stage-wrapper");
        overlayLayer = document.getElementById("cm-overlay-layer");
        rulerPill = document.getElementById("cm-ruler-pill");

        canvas.addEventListener("pointerdown", onCanvasPointerDown);
        canvas.addEventListener("pointermove", onCanvasPointerMove);
        canvas.addEventListener("pointerup", onCanvasPointerUp);
        canvas.addEventListener("pointerleave", () => {
            if (uiState.hoverWorld) {
                uiState.hoverWorld = null;
                requestRender();
            }
        });
        canvas.addEventListener("wheel", onCanvasWheel, { passive: false });

        if (!window._cmKeyBound) {
            window._cmKeyBound = true;
            document.addEventListener("keydown", onMapKeyDown);
        }

        const ro = new ResizeObserver(() => {
            if (!stageWrapper) return;
            const r = stageWrapper.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
                uiState.viewW = r.width;
                uiState.viewH = r.height;
                requestRender();
            }
        });
        ro.observe(stageWrapper);

        const tabObserver = new MutationObserver(() => {
            if (tab.classList.contains("active")) {
                renderToolbarControls();
                renderSidebar();
                renderFreeNotesOverlay();
                requestRender();
            }
        });
        tabObserver.observe(tab, { attributes: true, attributeFilter: ["class"] });

        bindTopbarEvents();
        loadInitialData();
    }

    function bindTopbarEvents() {
        const applyStampSelection = (val) => {
            if (!val || val.startsWith("__hex__:")) {
                uiState.drawCreature = null;
                uiState.drawSize = (val && val.split(":")[1]) || "B";
            } else {
                uiState.drawCreature = val;
                const info = findCompendiumCreatureByName(val);
                uiState.drawSize = info ? parseSheetSizeCode(info.found.size || "B").baseSize : "B";
            }
        };

        const setTool = (tool) => {
            uiState.tool = tool;
            uiState.dragState = null;
            const toolSel = document.getElementById("cm-tool-select-menu");
            if (toolSel) {
                toolSel.value = tool === "draw" ? `draw:${uiState.drawMode || "line"}` : tool;
                toolSel.classList.toggle("active", tool !== "select");
            }
            if (tool === "draw") {
                const stampVal = document.getElementById("cm-toolbar-comp-sel")?.value || "__hex__:B";
                applyStampSelection(stampVal);
            }
            if (tool !== "ruler") {
                uiState.rulerStart = null;
                uiState.rulerEnd = null;
            }
            if (tool !== "draw") {
                uiState.hoverWorld = null;
            }
            if (canvas) {
                canvas.style.cursor = (tool === "draw" || tool === "ruler" || tool === "boxselect")
                    ? "crosshair"
                    : (tool === "pan" ? "grab" : "default");
            }
            requestRender();
        };
        activeSetTool = setTool;

        const toolSelMenu = document.getElementById("cm-tool-select-menu");
        if (toolSelMenu) {
            toolSelMenu.onchange = () => {
                const val = toolSelMenu.value;
                if (val.startsWith("draw:")) {
                    const mode = val.split(":")[1] || "line";
                    uiState.drawMode = mode;
                    uiState.lastDrawMode = mode;
                    setTool("draw");
                } else {
                    setTool(val);
                }
            };
        }
        document.getElementById("cm-btn-undo").onclick = undoMapAction;
        document.getElementById("cm-btn-redo").onclick = redoMapAction;
        updateUndoRedoButtonsUI();

        document.getElementById("cm-chk-snap").onchange = (e) => {
            scene.grid.snapToGrid = e.target.checked;
            emitMetaChanged();
        };
        document.getElementById("cm-chk-grid").onchange = (e) => {
            if (!getPartyContext().isLoreMaster) { e.target.checked = !!scene.grid.visible; return; }
            flushAllCoalescedUndo();
            const beforeMeta = captureMetaSnapshot();
            scene.grid.visible = e.target.checked;
            pushUndoEntry(buildDeltaEntry("Toggle grid", { meta: beforeMeta }, { meta: captureMetaSnapshot() }));
            requestRender();
            emitMetaChanged();
        };

        const setViewRot = (deg) => {
            scene.camera.viewRotDeg = ((deg % 360) + 360) % 360;
            const inp = document.getElementById("cm-view-rot-input");
            if (inp) inp.value = Math.round(scene.camera.viewRotDeg);
            requestRender();
        };
        document.getElementById("cm-view-rot-input").oninput = (e) => setViewRot(parseFloat(e.target.value) || 0);

        document.getElementById("cm-zoom-in").onclick = () => {
            scene.camera.zoom = Math.min(4, +(scene.camera.zoom * 1.15).toFixed(2));
            renderToolbarControls();
            requestRender();
        };
        document.getElementById("cm-zoom-out").onclick = () => {
            scene.camera.zoom = Math.max(0.05, +(scene.camera.zoom * 0.85).toFixed(2));
            renderToolbarControls();
            requestRender();
        };
        document.getElementById("cm-view-reset").onclick = () => {
            scene.camera = { x: 0, y: 0, zoom: 1, viewRotDeg: 0 };
            renderToolbarControls();
            requestRender();
        };

        document.getElementById("cm-btn-maximize").onclick = () => toggleMaximizeMap();
        const popBtn = document.getElementById("cm-btn-popout");
        if (popBtn) popBtn.onclick = openPopoutMapWindow;

        const tbCompSel = document.getElementById("cm-toolbar-comp-sel");
        if (tbCompSel) {
            tbCompSel.onchange = () => {
                applyStampSelection(tbCompSel.value);
                if (uiState.tool !== "draw") {
                    uiState.drawMode = uiState.lastDrawMode || "line";
                    setTool("draw");
                } else {
                    requestRender();
                }
            };
        }
        document.getElementById("cm-add-freenote").onclick = addFreeTextNote;

        const visMenuBtn = document.getElementById("cm-vis-menu-btn");
        const visMenu = document.getElementById("cm-vis-menu");
        if (visMenuBtn && visMenu) {
            visMenuBtn.onclick = (e) => {
                e.stopPropagation();
                visMenu.style.display = visMenu.style.display === "flex" ? "none" : "flex";
            };
            if (!window._cmVisClickBound) {
                window._cmVisClickBound = true;
                document.addEventListener("click", (e) => {
                    const m = document.getElementById("cm-vis-menu");
                    if (m && m.style.display === "flex" && !e.target.closest(".cm-vis-dropdown-wrap")) {
                        m.style.display = "none";
                    }
                });
            }
        }
        const closeVisMenu = () => {
            const m = document.getElementById("cm-vis-menu");
            if (m) m.style.display = "none";
        };
        document.getElementById("cm-vis-toggle-sel").onclick = () => { toggleSelectedVisibility(); closeVisMenu(); };
        document.getElementById("cm-vis-selected").onclick = () => { makeSelectedVisible(); closeVisMenu(); };
        document.getElementById("cm-vis-all").onclick = () => { makeAllVisible(); closeVisMenu(); };

        const togglePopover = (key) => {
            uiState.openPopover = uiState.openPopover === key ? null : key;
            renderSidebar();
        };
        document.getElementById("cm-pop-btn-selected").onclick = () => togglePopover("selected");
        document.getElementById("cm-pop-btn-spawn").onclick = () => togglePopover("spawn");
        document.getElementById("cm-pop-btn-background").onclick = () => togglePopover("background");
        document.getElementById("cm-manage-art-btn").onclick = () => openAssetsManagerModal("hex_art");
        document.getElementById("cm-link-toggle-btn").onclick = () => {
            const mode = getLinkActionMode();
            if (mode === "unlink") unlinkSelectedHexes();
            else if (mode === "link") linkSelectedHexes();
        };
    }

    function updateVisibilityButtonsState() {
        const { isLoreMaster } = getPartyContext();
        const groupEl = document.getElementById("cm-lm-vis-group");
        if (!groupEl) return;

        groupEl.style.display = isLoreMaster ? "inline-flex" : "none";
        if (!isLoreMaster) return;

        const toggleBtn = document.getElementById("cm-vis-toggle-sel");
        const selVisBtn = document.getElementById("cm-vis-selected");
        const allVisBtn = document.getElementById("cm-vis-all");

        const selectedEligible = getActiveMoveSet().filter(canToggleObjectVisibility);
        const selectedHiddenCount = selectedEligible.filter(o => o.hidden).length;
        const allHiddenCount = scene.objects.filter(o => o.hidden && canToggleObjectVisibility(o)).length;

        if (toggleBtn) toggleBtn.disabled = selectedEligible.length === 0;
        if (selVisBtn) {
            selVisBtn.disabled = selectedHiddenCount === 0;
            selVisBtn.textContent = selectedHiddenCount > 0
                ? `Make Selected Visible (${selectedHiddenCount})`
                : "Make Selected Visible";
        }
        if (allVisBtn) {
            allVisBtn.disabled = allHiddenCount === 0;
            allVisBtn.textContent = allHiddenCount > 0
                ? `Make All Visible (${allHiddenCount})`
                : "Make All Visible";
        }
        const visMenuBtn = document.getElementById("cm-vis-menu-btn");
        if (visMenuBtn) {
            visMenuBtn.textContent = allHiddenCount > 0
                ? `Visibility (${allHiddenCount}) ▾`
                : "Visibility ▾";
        }
    }

    function renderToolbarControls() {
        const { isLoreMaster } = getPartyContext();
        const snapEl = document.getElementById("cm-chk-snap");
        const gridEl = document.getElementById("cm-chk-grid");
        const rotEl = document.getElementById("cm-view-rot-input");
        const zoomEl = document.getElementById("cm-zoom-readout");
        if (snapEl) snapEl.checked = !!scene.grid.snapToGrid;
        if (gridEl) { gridEl.checked = !!scene.grid.visible; gridEl.disabled = !isLoreMaster; }
        if (rotEl) rotEl.value = Math.round(scene.camera.viewRotDeg || 0);
        if (zoomEl) zoomEl.textContent = `${Math.round((scene.camera.zoom || 1) * 100)}%`;

        const tbCompSel = document.getElementById("cm-toolbar-comp-sel");
        if (tbCompSel) {
            const prev = tbCompSel.value || "__hex__:B";
            const comp = getSheetBridge()?.compendium || {};
            const groupsHtml = Object.entries(comp)
                .filter(([, arr]) => Array.isArray(arr) && arr.length > 0)
                .sort(([aCat], [bCat]) => aCat.localeCompare(bCat, undefined, { sensitivity: "base" }))
                .map(([cat, arr]) => {
                    const sorted = [...arr].sort((a, b) => (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" }));
                    return `<optgroup label="${escapeHtml(cat)}">${sorted.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("")}</optgroup>`;
                })
                .join("");
            const emptyHexOpts = ["A", "B", "C", "D"]
                .map(sz => `<option value="__hex__:${sz}">Empty Hex (Size ${sz})</option>`)
                .join("");
            tbCompSel.innerHTML = `<optgroup label="Objects">${emptyHexOpts}</optgroup>${groupsHtml}`;
            if (prev && Array.from(tbCompSel.options).some(o => o.value === prev)) {
                tbCompSel.value = prev;
            } else {
                tbCompSel.value = "__hex__:B";
            }
        }
        const toolSel = document.getElementById("cm-tool-select-menu");
        if (toolSel) {
            toolSel.value = uiState.tool === "draw" ? `draw:${uiState.drawMode || "line"}` : (uiState.tool || "select");
            toolSel.classList.toggle("active", uiState.tool !== "select");
        }
        updateVisibilityButtonsState();
    }

    function getLinkActionMode() {
        const activeObj = scene.objects.find(o => o.id === uiState.activeId);
        const selected = getActiveMoveSet();
        if (selected.length === 0) return "none";

        const uniqueGroups = new Set(selected.map(o => o.groupId).filter(Boolean));
        const uniqueMounts = new Set(selected.map(o => o.mountGroupId).filter(Boolean));
        const hasUnlinked = selected.some(o => !o.groupId && !o.mountGroupId);

        if (uniqueMounts.size === 1 && !hasUnlinked && selected.every(o => o.mountGroupId === [...uniqueMounts][0])) {
            return "unlink";
        }
        if (uniqueGroups.size === 1 && !hasUnlinked && uniqueMounts.size === 0 && selected.every(o => o.groupId === [...uniqueGroups][0])) {
            return "unlink";
        }
        if (selected.length >= 2) return "link";
        if (activeObj && (activeObj.groupId || activeObj.mountGroupId)) return "unlink";
        return "none";
    }

    function updatePopoverToolbarButtons() {
        ["selected", "spawn", "background"].forEach(k => {
            document.getElementById(`cm-pop-btn-${k}`)?.classList.toggle("active", uiState.openPopover === k);
        });
        const linkBtn = document.getElementById("cm-link-toggle-btn");
        if (linkBtn) {
            const mode = getLinkActionMode();
            linkBtn.disabled = mode === "none";
            linkBtn.classList.toggle("active", mode === "unlink");
        }
    }
    function renderSidebar() {
        updateVisibilityButtonsState();
        updatePopoverToolbarButtons();
        const sb = document.getElementById("cm-sidebar");
        if (!sb) return;

        if (!uiState.openPopover) {
            sb.style.display = "none";
            sb.innerHTML = "";
            return;
        }
        sb.style.display = "flex";

        const { isLoreMaster } = getPartyContext();
        const userPrefs = getUserArtPrefs();
        const activeObj = scene.objects.find(o => o.id === uiState.activeId);
        const assets = window.COMBAT_MAP_ASSETS || { backgrounds: [], hexArt: [] };

        const seenBgFiles = new Set();
        const folderBgOpts = (assets.backgrounds || []).map(b => {
            const path = normalizeAssetPath("backgrounds", b.file);
            const fname = extractAssetFilename(b.file);
            if (seenBgFiles.has(fname)) return "";
            seenBgFiles.add(fname);
            return `<option value="${escapeHtml(path)}" ${scene.background.src === path ? "selected" : ""}>${escapeHtml(b.name)}</option>`;
        }).join("");

        const uploadedBgOpts = userPrefs.importedBackgrounds.map(b =>
            `<option value="${escapeHtml(b.src)}" ${scene.background.src === b.src ? "selected" : ""}>${escapeHtml(b.name)} (Uploaded)</option>`
        ).join("");
        const bgOpts = `<option value="">None</option>${folderBgOpts}${uploadedBgOpts}`;

        const compForArt = getSheetBridge()?.compendium || {};
        const anthroNames = new Set();
        ["Anthropoid", "Lycanthrope"].forEach(cat => {
            if (Array.isArray(compForArt[cat])) {
                compForArt[cat].forEach(c => {
                    if (c?.name) anthroNames.add(normalizeCreatureArtKey(c.name));
                });
            }
        });
        if (typeof racialData !== "undefined") {
            Object.keys(racialData).forEach(r => anthroNames.add(normalizeCreatureArtKey(r)));
        }
        const anthroRoleRe = /\b(knight|warrior|archer|mage|wizard|sorcerer|paladin|cleric|priest|acolyte|thief|rogue|assassin|soldier|guard|bandit|monk|fighter|ranger|bard|witch|necromancer|cultist|villager|merchant|noble|peasant|human|elf|dwarf|halfling|gnome|orc|oldra|kappa|goblin|gnole|lizardfolk|ogre|derro|minotaur|goritaur|antaeon|vampire)\b/i;

        const isAnthropoidHexArt = (a) => {
            if (a.category) return String(a.category).toLowerCase() === "anthropoid";
            const cleanName = String(a.name || "").trim();
            const cleanFile = extractAssetFilename(a.file).replace(/\.[^.]+$/, "");
            if (anthroNames.has(normalizeCreatureArtKey(cleanName)) || anthroNames.has(normalizeCreatureArtKey(cleanFile))) {
                return true;
            }
            const spacedFile = cleanFile.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ");
            return anthroRoleRe.test(cleanName) || anthroRoleRe.test(spacedFile);
        };

        const seenArtFiles = new Set();
        const anthroArtList = [];
        const otherArtList = [];
        (assets.hexArt || []).forEach(a => {
            const path = normalizeAssetPath("hex-art", a.file);
            const fname = extractAssetFilename(a.file);
            if (seenArtFiles.has(fname)) return;
            seenArtFiles.add(fname);
            const item = { name: a.name || fname, value: path };
            if (isAnthropoidHexArt(a)) anthroArtList.push(item);
            else otherArtList.push(item);
        });

        const byArtName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
        anthroArtList.sort(byArtName);
        otherArtList.sort(byArtName);
        const customArtList = [...userPrefs.importedArt]
            .map(a => ({ name: a.name || "Custom Art", value: a.src }))
            .sort(byArtName);

        const buildArtGroup = (label, list) => list.length > 0
            ? `<optgroup label="${label}">${list.map(it => `<option value="${escapeHtml(it.value)}">${escapeHtml(it.name)}</option>`).join("")}</optgroup>`
            : "";

        const artOpts = `<option value="">None</option>` +
            buildArtGroup("Anthropoid Art", anthroArtList) +
            buildArtGroup("Other Art", otherArtList) +
            buildArtGroup("Custom Art", customArtList);
       
        const pets = getSheetBridge()?.getState?.()?.pets || [];

        const inspectorSlots = isLoreMaster ? getInspectorEffectiveSlots() : [];
        const inspectorOpts = inspectorSlots.flatMap(slot => {
            const c = slot.creature;
            if (slot.instances.length === 1) {
                return [`<option value="${slot.cardIdx}:0">${escapeHtml(c.name)}</option>`];
            }
            return [
                `<option value="${slot.cardIdx}:all">${escapeHtml(c.name)} (All ${slot.instances.length})</option>`,
                ...slot.instances.map((inst, idx) =>
                    `<option value="${slot.cardIdx}:${idx}">${escapeHtml(c.name)} #${inst.num ?? (idx + 1)}</option>`
                )
            ];
        }).join("");

        const wrapPanel = (panelKey, headerHtml, bodyHtml) => `
            <div class="cm-panel" data-panel="${panelKey}">
                <div class="cm-panel-header">
                    <h4>${headerHtml}</h4>
                    <button type="button" class="cm-btn cm-mini-btn" id="cm-popover-close" title="Close">&times;</button>
                </div>
                <div class="cm-panel-body" style="display:flex;">
                    ${bodyHtml}
                </div>
            </div>
        `;

        let selectedPanelHtml = wrapPanel(
            "selected",
            "Selected Hex",
            `<div class="hint">Click a hex to inspect or edit, or Shift+Click multiple hexes you own to link.</div>`
        );

        if (activeObj) {
            const allSelected = getActiveMoveSet();
            const editableSelected = allSelected.filter(canEditHexObject);
            const canEditObj = canEditHexObject(activeObj);
            const canEditAny = editableSelected.length > 0;
            const canEditGrpMeta = !activeObj.groupId || canEditGroupMetadata(activeObj.groupId);
            const groupData = activeObj.groupId ? (scene.groups[activeObj.groupId] || { name: "", notes: "" }) : null;
            const dis = canEditObj ? "" : "disabled";
            const useGrpTransform = Boolean(groupData && groupData.artSrc);
            const tObj = useGrpTransform ? groupData : activeObj;
            const curArtOverflow = useGrpTransform ? isGroupArtOverflow(groupData) : isHexArtOverflow(activeObj);
            const ownerNote = activeObj.ownerName
                ? `<div class="hint" style="font-size:0.7rem;">Owner: <strong>${escapeHtml(activeObj.ownerName)}</strong>${canEditObj ? "" : " (Read-Only)"}</div>`
                : "";
            const selLabel = allSelected.length > 1
                ? `Selected: ${allSelected.length} hexes`
                : `Selected: Size ${activeObj.size}`;

            selectedPanelHtml = wrapPanel(
                "selected",
                `<span>${selLabel}</span>
                 ${canEditAny ? `<button type="button" class="cm-btn cm-mini-btn cm-btn-danger" id="cm-del-obj">Delete</button>` : ""}`,
                `
                    ${ownerNote}
                    <div class="cm-field-row">
                        <label>Hex Name</label>
                        <input type="text" id="cm-obj-name" class="cm-input" value="${escapeHtml(activeObj.name || "")}" ${dis}>
                    </div>
                    <div class="cm-field-row">
                        <label>Hex Notes</label>
                        <textarea id="cm-obj-notes" class="cm-input" rows="2" ${dis}>${escapeHtml(activeObj.notes || "")}</textarea>
                    </div>

                    <div class="cm-grid-2">
                        <button type="button" class="cm-btn" id="cm-toggle-hex-text" ${dis}>${activeObj.showText ? "Hide" : "Show"} Hex Text Box</button>
                        <select id="cm-obj-size" class="cm-select" ${dis}>
                            ${["A", "B", "C", "D"].map(s => `<option value="${s}" ${activeObj.size === s ? "selected" : ""}>Size ${s}</option>`).join("")}
                        </select>
                    </div>

                    <div class="cm-grid-2">
                        <div class="cm-field-row">
                            <label>Fill Color</label>
                            <div style="display:flex;gap:4px;align-items:center;">
                                <input type="color" id="cm-obj-color" value="${activeObj.color && activeObj.color.startsWith("#") ? activeObj.color : "#5c1d1d"}" style="flex:1;height:26px;padding:1px;" ${dis}>
                                <button type="button" class="cm-btn cm-mini-btn" id="cm-obj-color-clear" title="Transparent Fill" ${dis}>None</button>
                            </div>
                        </div>
                        <div class="cm-field-row">
                            <label>Opacity (${Math.round((activeObj.opacity ?? 1) * 100)}%)</label>
                            <input type="range" id="cm-obj-opacity" min="0.05" max="1" step="0.01" value="${activeObj.opacity ?? 1}" ${dis}>
                        </div>
                    </div>

                    <div class="cm-field-row">
                        <label>Rotation (${Math.round(activeObj.rotDeg || 0)}°)</label>
                        <div class="cm-rot-row">
                            <button type="button" class="cm-btn" id="cm-obj-rotl" ${dis}>${scene.grid.snapToGrid ? "-60°" : "-15°"}</button>
                            <input type="number" id="cm-obj-rot-val" class="cm-input" value="${Math.round(activeObj.rotDeg || 0)}" style="text-align:center;" ${dis}>
                            <button type="button" class="cm-btn" id="cm-obj-rotr" ${dis}>${scene.grid.snapToGrid ? "+60°" : "+15°"}</button>
                        </div>
                    </div>

                    <div class="cm-field-row">
                        <label>Layer / Elevation</label>
                        <div class="cm-grid-2">
                            <button type="button" class="cm-btn" id="cm-obj-back" ${dis}>To Back</button>
                            <button type="button" class="cm-btn" id="cm-obj-front" ${dis}>To Front</button>
                            <button type="button" class="cm-btn" id="cm-obj-down" ${dis}>Backward</button>
                            <button type="button" class="cm-btn" id="cm-obj-up" ${dis}>Forward</button>
                        </div>
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <label style="display:flex;align-items:center;gap:4px;font-size:0.74rem;margin:0;">
                            <input type="checkbox" id="cm-obj-locked" ${activeObj.locked ? "checked" : ""} ${dis}> Locked
                        </label>
                        ${allSelected.some(canToggleObjectVisibility) ? `
                        <label style="display:flex;align-items:center;gap:4px;font-size:0.74rem;margin:0;cursor:pointer;" title="Hide from other players (Lore Master only)">
                            <input type="checkbox" id="cm-obj-hidden" ${allSelected.filter(canToggleObjectVisibility).every(o => !!o.hidden) ? "checked" : ""}> Hidden from Players
                        </label>
                        ` : ""}
                    </div>

                    <div class="cm-field-row">
                        <label>Hex Art (Remembers Defaults)</label>
                        <select id="cm-obj-art-select" class="cm-select" ${dis}>${artOpts}</select>
                        <div class="cm-grid-3" style="margin-top:4px;">
                            <button type="button" class="cm-btn" id="cm-obj-art-upload" ${dis}>Import</button>
                            <button type="button" class="cm-btn" id="cm-obj-art-clear" ${dis}>Clear</button>
                            <button type="button" class="cm-btn" id="cm-obj-art-reset" ${dis}>Reset Fit</button>
                        </div>
                        ${groupData?.serpentine ? `<button type="button" class="cm-btn ${uiState.serpentineBend ? "active" : ""}" id="cm-serp-bend-toggle" style="margin-top:4px;" title="Drag Head or Tail to bend up to 60° per hex (or hold Alt+Drag)">Bend / Slither (Head/Tail)</button>` : ""}
                        ${groupData && !groupData.serpentine ? `<button type="button" class="cm-btn" id="cm-grp-art-span" style="margin-top:4px;" ${canEditGrpMeta ? "" : "disabled"}>Span Across Linked Group</button>` : ""}
                        <label style="display:flex;align-items:center;gap:4px;font-size:0.74rem;margin:4px 0 0 0;cursor:pointer;" title="Allow artwork to extend outside the hex border">
                            <input type="checkbox" id="cm-obj-art-overflow" ${curArtOverflow ? "checked" : ""} ${useGrpTransform && !canEditGrpMeta ? "disabled" : dis}> Overflow Hex
                        </label>
                        <input type="file" id="cm-obj-art-file" accept="image/*" style="display:none;">
                    </div>
                    <div class="cm-field-row">
                        <label>${useGrpTransform ? "Group " : ""}Art Scale (${Math.round((tObj.artScale || 1) * 100)}%)</label>
                        <input type="range" id="cm-obj-art-scale" min="0.2" max="4" step="0.01" value="${tObj.artScale || 1}" ${dis}>
                    </div>
                    <div class="cm-grid-3">
                        <div class="cm-field-row">
                            <label>Art X</label>
                            <input type="number" id="cm-obj-art-x" class="cm-input" value="${tObj.artX || 0}" ${dis}>
                        </div>
                        <div class="cm-field-row">
                            <label>Art Y</label>
                            <input type="number" id="cm-obj-art-y" class="cm-input" value="${tObj.artY || 0}" ${dis}>
                        </div>
                        <div class="cm-field-row">
                            <label>Art Rot°</label>
                            <input type="number" id="cm-obj-art-rot" class="cm-input" value="${tObj.artRotDeg || 0}" ${dis}>
                        </div>
                    </div>

                    ${activeObj.spawnMeta ? `
                        <div class="hint" style="font-size:0.68rem;">
                            Art auto-saved as default for: <strong>${escapeHtml(activeObj.spawnMeta.role)}${activeObj.spawnMeta.role !== "character" ? ` (${activeObj.spawnMeta.key}, part ${activeObj.spawnMeta.partIndex + 1})` : ""}</strong>
                        </div>
                    ` : ""}
                `
            );
        }

        const spawnPanelHtml = wrapPanel(
            "spawn",
            "Spawn from Sheet",
            `
                <div class="cm-grid-2">
                    <button type="button" class="cm-btn" id="cm-spawn-char">+ Character</button>
                    <button type="button" class="cm-btn" id="cm-spawn-mount">+ Mount</button>
                </div>
                <div class="cm-field-row">
                    <label>Pets &amp; Thralls (${pets.length})</label>
                    ${pets.length > 0 ? `
                        <button type="button" class="cm-btn" id="cm-spawn-all-pets">+ Spawn All Pets / Thralls</button>
                        <div style="display:flex;gap:4px;margin-top:4px;">
                            <select id="cm-spawn-pet-sel" class="cm-select" style="flex:1;">
                                ${pets.map((p, idx) => `<option value="${idx}">${escapeHtml(p.name || `Pet ${idx + 1}`)}</option>`).join("")}
                            </select>
                            <button type="button" class="cm-btn" id="cm-spawn-pet-btn" style="flex-shrink:0;">Add</button>
                        </div>
                    ` : `<div class="hint">No pets/thralls on Combat tab yet.</div>`}
                </div>
                
                ${isLoreMaster ? `
                    <div class="cm-field-row">
                        <label>Creature Inspector (LM)</label>
                        ${inspectorSlots.length > 0 ? `
                            <button type="button" class="cm-btn" id="cm-spawn-insp-all">+ Import Inspector</button>
                            <div style="display:flex;gap:4px;margin-top:4px;">
                                <select id="cm-spawn-insp-sel" class="cm-select" style="flex:1;">
                                    ${inspectorOpts}
                                </select>
                                <button type="button" class="cm-btn" id="cm-spawn-insp-btn" style="flex-shrink:0;">Add</button>
                            </div>
                        ` : `<div class="hint">Select creatures in the Creature Quick Inspector first.</div>`}
                    </div>
                ` : ""}
            `
        );

        const objBorderOp = uiState.objectBorderOpacity ?? 1;
        const userBorderSliderHtml = `
            <div class="cm-field-row">
                <label>Object Boundary Opacity (${Math.round(objBorderOp * 100)}%)</label>
                <input type="range" id="cm-obj-border-opacity" min="0" max="1" step="0.01" value="${objBorderOp}">
            </div>
        `;

        const bgPanelHtml = wrapPanel(
            "background",
            "Background &amp; Grid",
            userBorderSliderHtml + (isLoreMaster ? `
                <div class="cm-field-row">
                    <select id="cm-bg-select" class="cm-select">${bgOpts}</select>
                    <div class="cm-grid-3" style="margin-top:4px;">
                        <button type="button" class="cm-btn" id="cm-bg-upload-btn">Import</button>
                        <button type="button" class="cm-btn" id="cm-bg-clear-btn">Clear</button>
                        <button type="button" class="cm-btn" id="cm-bg-manage-btn">Manage</button>
                    </div>
                    <input type="file" id="cm-bg-file" accept="image/*" style="display:none;">
                </div>
                <div class="hint" style="font-size:0.7rem;line-height:1.3;">
                    <strong>Scale:</strong> 1 Hex = 1&quot; (flat-to-flat) = 1 Yard.<br>
                    <strong>Target Image:</strong> 72 px/hex. Uploads auto-fit under ~520 KB for party sync.
                </div>
                <div class="cm-grid-2">
                    <div class="cm-field-row">
                        <label>PX / Hex</label>
                        <input type="number" id="cm-bg-px-yd" class="cm-input" min="10" max="500" value="${scene.background.pxPerYard || 72}">
                    </div>
                    <div class="cm-field-row">
                        <label>BG Opacity (${Math.round((scene.background.opacity ?? 1) * 100)}%)</label>
                        <input type="range" id="cm-bg-opacity" min="0.05" max="1" step="0.01" value="${scene.background.opacity ?? 1}">
                    </div>
                </div>
                <div class="cm-field-row">
                    <label>BG Scale (${Math.round((scene.background.scale || 1) * 100)}%)</label>
                    <input type="range" id="cm-bg-scale" min="0.2" max="4" step="0.01" value="${scene.background.scale || 1}">
                </div>
                <div class="cm-grid-3">
                    <div class="cm-field-row">
                        <label>BG X</label>
                        <input type="number" id="cm-bg-x" class="cm-input" value="${scene.background.x || 0}">
                    </div>
                    <div class="cm-field-row">
                        <label>BG Y</label>
                        <input type="number" id="cm-bg-y" class="cm-input" value="${scene.background.y || 0}">
                    </div>
                    <div class="cm-field-row">
                        <label>BG Rot°</label>
                        <input type="number" id="cm-bg-rot" class="cm-input" value="${scene.background.rotDeg || 0}">
                    </div>
                </div>
                <div class="cm-grid-2">
                    <div class="cm-field-row">
                        <label>Grid Color</label>
                        <input type="color" id="cm-grid-color" value="${scene.grid.color || "#d3c4a8"}" style="width:100%;height:26px;padding:1px;">
                    </div>
                    <div class="cm-field-row">
                        <label>Grid Opacity</label>
                        <input type="range" id="cm-grid-opacity" min="0.05" max="1" step="0.01" value="${scene.grid.opacity ?? 0.45}">
                    </div>
                </div>
            ` : `<div class="hint">Background &amp; Grid are controlled by the Lore Master.</div>`)
        );

        if (uiState.openPopover === "selected") sb.innerHTML = selectedPanelHtml;
        else if (uiState.openPopover === "spawn") sb.innerHTML = spawnPanelHtml;
        else if (uiState.openPopover === "background") sb.innerHTML = bgPanelHtml;

        const closePopBtn = document.getElementById("cm-popover-close");
        if (closePopBtn) {
            closePopBtn.onclick = () => {
                uiState.openPopover = null;
                renderSidebar();
            };
        }

        bindSidebarEvents(activeObj);
    }

    function bindSidebarEvents(activeObj) {
        const { isLoreMaster } = getPartyContext();

        const members = getActiveMoveSet().filter(canEditHexObject);
        if (activeObj && members.length > 0) {
            const canEditPrimary = canEditHexObject(activeObj);
            const memberIds = members.map(m => m.id);
            const captureMembersSnap = () => ({
                objects: memberIds.map(id => scene.objects.find(o => o.id === id)).filter(Boolean).map(cloneJson)
            });

            const delBtn = document.getElementById("cm-del-obj");
            if (delBtn) delBtn.onclick = deleteSelectedObjects;

            if (canEditPrimary) {
                document.getElementById("cm-obj-name").oninput = (e) => {
                    recordCoalescedUndo(
                        `obj_${activeObj.id}`,
                        "Edit hex name",
                        () => ({ objects: [cloneJson(activeObj)] }),
                        () => {
                            const cur = scene.objects.find(o => o.id === activeObj.id);
                            return { objects: cur ? [cloneJson(cur)] : [] };
                        }
                    );
                    activeObj.name = e.target.value;
                    requestRender();
                    scheduleObjectsChanged([activeObj]);
                };
                document.getElementById("cm-obj-notes").oninput = (e) => {
                    recordCoalescedUndo(
                        `obj_${activeObj.id}`,
                        "Edit hex notes",
                        () => ({ objects: [cloneJson(activeObj)] }),
                        () => {
                            const cur = scene.objects.find(o => o.id === activeObj.id);
                            return { objects: cur ? [cloneJson(cur)] : [] };
                        }
                    );
                    activeObj.notes = e.target.value;
                    syncPerHexNotesOverlay();
                    scheduleObjectsChanged([activeObj]);
                };
                document.getElementById("cm-toggle-hex-text").onclick = () => {
                    flushAllCoalescedUndo();
                    const beforeObj = cloneJson(activeObj);
                    activeObj.showText = !activeObj.showText;
                    pushUndoEntry(buildDeltaEntry("Toggle hex text", { objects: [beforeObj] }, { objects: [cloneJson(activeObj)] }));
                    renderSidebar();
                    requestRender();
                    emitObjectsChanged([activeObj]);
                };
            }

            document.getElementById("cm-obj-size").onchange = (e) => {
                flushAllCoalescedUndo();
                const beforeSnap = captureMembersSnap();
                const nextSize = e.target.value;
                members.forEach(m => {
                    m.size = nextSize;
                    const snapped = snapWorldPoint(m.x, m.y, m.size);
                    m.x = snapped.x;
                    m.y = snapped.y;
                });
                pushUndoEntry(buildDeltaEntry("Resize hexes", beforeSnap, captureMembersSnap()));
                renderSidebar();
                requestRender();
                emitObjectsChanged(members);
            };
            document.getElementById("cm-obj-color").oninput = (e) => {
                recordCoalescedUndo(
                    `members_color_${memberIds.join(",")}`,
                    "Change hex color",
                    captureMembersSnap,
                    captureMembersSnap
                );
                members.forEach(m => { m.color = e.target.value; });
                requestRender();
                scheduleObjectsChanged(members);
            };
            document.getElementById("cm-obj-color-clear").onclick = () => {
                flushAllCoalescedUndo();
                const beforeSnap = captureMembersSnap();
                members.forEach(m => { m.color = "transparent"; });
                pushUndoEntry(buildDeltaEntry("Clear hex color", beforeSnap, captureMembersSnap()));
                requestRender();
                emitObjectsChanged(members);
            };
            document.getElementById("cm-obj-opacity").oninput = (e) => {
                recordCoalescedUndo(
                    `members_opacity_${memberIds.join(",")}`,
                    "Change hex transparency",
                    captureMembersSnap,
                    captureMembersSnap
                );
                const op = parseFloat(e.target.value);
                members.forEach(m => { m.opacity = op; });
                const lbl = e.target.previousElementSibling;
                if (lbl) lbl.textContent = `Transparency (${Math.round(op * 100)}%)`;
                requestRender();
                scheduleObjectsChanged(members);
            };
            document.getElementById("cm-obj-rotl").onclick = () => rotateActiveObjects(-15);
            document.getElementById("cm-obj-rotr").onclick = () => rotateActiveObjects(15);
            document.getElementById("cm-obj-rot-val").onchange = (e) => {
                const targetDeg = parseFloat(e.target.value) || 0;
                rotateActiveObjects(targetDeg - (activeObj.rotDeg || 0));
            };
            document.getElementById("cm-obj-back").onclick = () => reorderActiveObjects("back");
            document.getElementById("cm-obj-front").onclick = () => reorderActiveObjects("front");
            document.getElementById("cm-obj-down").onclick = () => reorderActiveObjects("down");
            document.getElementById("cm-obj-up").onclick = () => reorderActiveObjects("up");

            document.getElementById("cm-obj-locked").onchange = (e) => {
                flushAllCoalescedUndo();
                const beforeSnap = captureMembersSnap();
                members.forEach(m => { m.locked = e.target.checked; });
                pushUndoEntry(buildDeltaEntry("Lock/unlock hexes", beforeSnap, captureMembersSnap()));
                requestRender();
                emitObjectsChanged(members);
            };

            const hiddenChk = document.getElementById("cm-obj-hidden");
            if (hiddenChk) {
                const toggleTargets = getActiveMoveSet().filter(canToggleObjectVisibility);
                const allH = toggleTargets.length > 0 && toggleTargets.every(o => !!o.hidden);
                const someH = toggleTargets.some(o => !!o.hidden);
                hiddenChk.indeterminate = someH && !allH;
                hiddenChk.onchange = (e) => {
                    flushAllCoalescedUndo();
                    const beforeObjs = toggleTargets.map(cloneJson);
                    const nextHidden = e.target.checked;
                    toggleTargets.forEach(o => { o.hidden = nextHidden; });
                    pushUndoEntry(buildDeltaEntry(
                        nextHidden ? "Hide hexes" : "Show hexes",
                        { objects: beforeObjs },
                        { objects: toggleTargets.map(cloneJson) }
                    ));
                    renderToolbarControls();
                    renderSidebar();
                    requestRender();
                    emitObjectsChanged(toggleTargets);
                };
            }

            const grpObj = activeObj.groupId ? scene.groups[activeObj.groupId] : null;
            const useGrpTransform = Boolean(grpObj && grpObj.artSrc);
            const tTarget = useGrpTransform ? grpObj : activeObj;

            const trackedObjIds = new Set(
                activeObj.groupId
                    ? scene.objects.filter(o => o.groupId === activeObj.groupId).map(o => o.id)
                    : [activeObj.id]
            );
            const trackedGroupIds = new Set(activeObj.groupId ? [activeObj.groupId] : []);

            const captureArtSnap = () => {
                if (activeObj.groupId) {
                    trackedGroupIds.add(activeObj.groupId);
                    scene.objects.filter(o => o.groupId === activeObj.groupId).forEach(o => trackedObjIds.add(o.id));
                }
                return {
                    objects: Array.from(trackedObjIds).map(id => scene.objects.find(o => o.id === id)).filter(Boolean).map(cloneJson),
                    groups: Array.from(trackedGroupIds).map(gid => scene.groups[gid] ? { id: gid, data: cloneJson(scene.groups[gid]) } : null).filter(Boolean)
                };
            };

            const artSel = document.getElementById("cm-obj-art-select");
            if (useGrpTransform && grpObj.artSrc && Array.from(artSel.options).some(o => o.value === grpObj.artSrc)) {
                artSel.value = grpObj.artSrc;
            } else if (activeObj.artSrc && Array.from(artSel.options).some(o => o.value === activeObj.artSrc)) {
                artSel.value = activeObj.artSrc;
            }

            const findHexArtMeta = (src) => {
                if (!src) return null;
                const targetFile = extractAssetFilename(src).toLowerCase();
                const assets = window.COMBAT_MAP_ASSETS || {};
                const hexMatch = (assets.hexArt || []).find(a =>
                    a && a.file && extractAssetFilename(a.file).toLowerCase() === targetFile
                );
                let creatureMatch = null;
                for (const rawCfg of Object.values(assets.creatureArt || {})) {
                    if (!rawCfg || typeof rawCfg !== "object") continue;
                    if (Array.isArray(rawCfg)) {
                        const m = rawCfg.find(v => v?.file && extractAssetFilename(v.file).toLowerCase() === targetFile);
                        if (m) { creatureMatch = m; break; }
                    } else if (rawCfg.file && extractAssetFilename(rawCfg.file).toLowerCase() === targetFile) {
                        creatureMatch = rawCfg;
                        break;
                    } else if (Array.isArray(rawCfg.variants)) {
                        const m = rawCfg.variants.find(v => {
                            const f = typeof v === "string" ? v : v?.file;
                            return f && extractAssetFilename(f).toLowerCase() === targetFile;
                        });
                        if (m) {
                            creatureMatch = typeof m === "object" ? { ...rawCfg, ...m } : rawCfg;
                            break;
                        }
                    }
                }
                if (!hexMatch && !creatureMatch) return null;
                return {
                    scale: creatureMatch?.scale ?? hexMatch?.scale,
                    x: creatureMatch?.x ?? hexMatch?.x,
                    y: creatureMatch?.y ?? hexMatch?.y,
                    rotDeg: creatureMatch?.rotDeg ?? hexMatch?.rotDeg,
                    overflow: creatureMatch?.overflow !== undefined ? creatureMatch.overflow : hexMatch?.overflow,
                    hex: creatureMatch?.hex ?? hexMatch?.hex
                };
            };

            const applyHexConstructionOverride = (nextHexRaw) => {
                const targetRaw = nextHexRaw ? String(nextHexRaw).trim() : activeObj.hexOverriddenFrom;
                if (!targetRaw) return;
                if (activeObj.groupId && !canEditGroupMetadata(activeObj.groupId)) return;

                const curMembers = activeObj.groupId
                    ? scene.objects.filter(o => o.groupId === activeObj.groupId)
                    : [activeObj];
                if (curMembers.length === 0) return;

                const origRaw = activeObj.hexOverriddenFrom || (curMembers.length > 1 ? `${curMembers.length}${activeObj.size}` : activeObj.size);
                const { count, baseSize } = parseSheetSizeCode(targetRaw);

                if (curMembers.length === count && curMembers.every(m => m.size === baseSize)) {
                    curMembers.forEach(m => {
                        if (nextHexRaw) m.hexOverriddenFrom = origRaw;
                        else delete m.hexOverriddenFrom;
                    });
                    return;
                }

                const oldGid = activeObj.groupId;
                const oldGrp = oldGid ? scene.groups[oldGid] : null;
                const baseName = (oldGrp?.name || activeObj.name || "Hex").replace(/\s*\((?:Front|Rear|\d+\/\d+)\)$/i, "");
                const snapped = snapWorldPoint(activeObj.x, activeObj.y, baseSize);
                const step = BASE_R * (SIZE_MULT[baseSize] || 1) * SQRT3;

                if (count === 1) {
                    activeObj.size = baseSize;
                    activeObj.x = snapped.x;
                    activeObj.y = snapped.y;
                    activeObj.name = baseName;
                    activeObj.groupId = null;
                    delete activeObj.hexOverriddenFrom;

                    const removedIds = curMembers.filter(m => m.id !== activeObj.id).map(m => m.id);
                    if (removedIds.length > 0) {
                        const remSet = new Set(removedIds);
                        scene.objects = scene.objects.filter(o => !remSet.has(o.id));
                        emitDeleteObjects(removedIds);
                    }
                    if (oldGid && scene.groups[oldGid]) {
                        delete scene.groups[oldGid];
                        emitDeleteGroup(oldGid);
                    }
                    uiState.selectedIds = [activeObj.id];
                    uiState.activeId = activeObj.id;
                    emitObjectsChanged([activeObj]);
                } else {
                    const gid = oldGid || `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
                    trackedGroupIds.add(gid);
                    const ordered = [activeObj, ...curMembers.filter(m => m.id !== activeObj.id)];
                    const finalMembers = [];

                    for (let i = 0; i < count; i++) {
                        let m = ordered[i];
                        if (!m) {
                            m = addHexObject({
                                name: getSpawnPartLabel(baseName, i, count),
                                size: baseSize,
                                x: snapped.x,
                                y: snapped.y + i * step,
                                color: activeObj.color,
                                zIndex: activeObj.zIndex,
                                groupId: gid,
                                creatureCategory: activeObj.creatureCategory,
                                skipSelect: true
                            });
                            trackedObjIds.add(m.id);
                        } else {
                            m.name = getSpawnPartLabel(baseName, i, count);
                            m.size = baseSize;
                            m.x = snapped.x;
                            m.y = snapped.y + i * step;
                            m.groupId = gid;
                        }
                        if (nextHexRaw) m.hexOverriddenFrom = origRaw;
                        else delete m.hexOverriddenFrom;
                        finalMembers.push(m);
                    }

                    const removedIds = ordered.slice(count).map(m => m.id);
                    if (removedIds.length > 0) {
                        const remSet = new Set(removedIds);
                        scene.objects = scene.objects.filter(o => !remSet.has(o.id));
                        emitDeleteObjects(removedIds);
                    }

                    scene.groups[gid] = {
                        ...(oldGrp || {}),
                        name: baseName,
                        notes: oldGrp?.notes ?? activeObj.notes ?? "",
                        anchorId: activeObj.id
                    };
                    activeObj.artSrc = "";
                    uiState.selectedIds = finalMembers.map(o => o.id);
                    uiState.activeId = activeObj.id;
                    emitObjectsChanged(finalMembers);
                    emitGroupChanged(gid);
                }
            };

            const applyChosenArt = (src) => {
                const uploadedItem = getUserArtPrefs().importedArt.find(a => a && a.src === src);
                const hexAsset = findHexArtMeta(src);
                applyHexConstructionOverride(hexAsset?.hex || null);

                const defScale = hexAsset?.scale ?? 1;
                const defX = hexAsset?.x ?? 0;
                const defY = hexAsset?.y ?? 0;
                const defRot = hexAsset?.rotDeg ?? 0;
                const defOverflow = uploadedItem
                    ? !!uploadedItem.overflow
                    : (hexAsset?.overflow !== undefined ? !!hexAsset.overflow : undefined);

                if (activeObj.groupId && canEditGroupMetadata(activeObj.groupId)) {
                    if (!scene.groups[activeObj.groupId]) scene.groups[activeObj.groupId] = {};
                    const grp = scene.groups[activeObj.groupId];
                    grp.artSrc = src;
                    grp.artScale = defScale;
                    grp.artX = defX;
                    grp.artY = defY;
                    grp.artRotDeg = defRot;
                    if (defOverflow !== undefined) grp.artOverflow = defOverflow;
                    else delete grp.artOverflow;
                    grp.anchorId = grp.anchorId || activeObj.id;
                    rememberObjectArtChoice(activeObj, true);
                    emitGroupChanged(activeObj.groupId);
                } else {
                    activeObj.artSrc = src;
                    activeObj.artScale = defScale;
                    activeObj.artX = defX;
                    activeObj.artY = defY;
                    activeObj.artRotDeg = defRot;
                    if (defOverflow !== undefined) activeObj.artOverflow = defOverflow;
                    else delete activeObj.artOverflow;
                    rememberObjectArtChoice(activeObj, false);
                    emitObjectsChanged([activeObj]);
                }
            };

            const overflowChk = document.getElementById("cm-obj-art-overflow");
            if (overflowChk) {
                overflowChk.onchange = (e) => {
                    flushAllCoalescedUndo();
                    const beforeSnap = captureArtSnap();
                    tTarget.artOverflow = e.target.checked;
                    rememberObjectArtChoice(activeObj, useGrpTransform);
                    pushUndoEntry(buildDeltaEntry("Toggle art overflow", beforeSnap, captureArtSnap()));
                    if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                    else emitObjectsChanged([activeObj]);
                    requestRender();
                };
            }

            artSel.onchange = () => {
                flushAllCoalescedUndo();
                const beforeSnap = captureArtSnap();
                applyChosenArt(artSel.value);
                pushUndoEntry(buildDeltaEntry("Change hex art", beforeSnap, captureArtSnap()));
                renderSidebar();
                requestRender();
            };
            document.getElementById("cm-obj-art-clear").onclick = () => {
                flushAllCoalescedUndo();
                const beforeSnap = captureArtSnap();
                applyHexConstructionOverride(null);
                if (activeObj.groupId && scene.groups[activeObj.groupId] && canEditGroupMetadata(activeObj.groupId)) {
                    scene.groups[activeObj.groupId].artSrc = "";
                    scene.groups[activeObj.groupId].artScale = 1;
                    scene.groups[activeObj.groupId].artX = 0;
                    scene.groups[activeObj.groupId].artY = 0;
                    scene.groups[activeObj.groupId].artRotDeg = 0;
                    delete scene.groups[activeObj.groupId].artOverflow;
                    rememberObjectArtChoice(activeObj, true);
                    emitGroupChanged(activeObj.groupId);
                }
                activeObj.artSrc = "";
                activeObj.artScale = 1;
                activeObj.artX = 0;
                activeObj.artY = 0;
                activeObj.artRotDeg = 0;
                delete activeObj.artOverflow;
                rememberObjectArtChoice(activeObj, false);
                pushUndoEntry(buildDeltaEntry("Clear hex art", beforeSnap, captureArtSnap()));
                emitObjectsChanged([activeObj]);
                renderSidebar();
                requestRender();
            };
            document.getElementById("cm-obj-art-reset").onclick = () => {
                flushAllCoalescedUndo();
                const beforeSnap = captureArtSnap();
                const hexAsset = findHexArtMeta(tTarget.artSrc);
                tTarget.artScale = hexAsset?.scale ?? 1;
                tTarget.artX = hexAsset?.x ?? 0;
                tTarget.artY = hexAsset?.y ?? 0;
                tTarget.artRotDeg = hexAsset?.rotDeg ?? 0;
                rememberObjectArtChoice(activeObj, useGrpTransform);
                pushUndoEntry(buildDeltaEntry("Reset art fit", beforeSnap, captureArtSnap()));
                if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                else emitObjectsChanged([activeObj]);
                renderSidebar();
                requestRender();
            };
            document.getElementById("cm-obj-art-upload").onclick = () => document.getElementById("cm-obj-art-file").click();
            document.getElementById("cm-obj-art-file").onchange = async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const maxD = activeObj.groupId ? 512 : 256;
                const { dataUrl } = await compressImageFile(file, maxD, 0.80);
                addPersonalImportedArt(file.name.replace(/\.[^.]+$/, ""), dataUrl);
                flushAllCoalescedUndo();
                const beforeSnap = captureArtSnap();
                applyChosenArt(dataUrl);
                pushUndoEntry(buildDeltaEntry("Import hex art", beforeSnap, captureArtSnap()));
                renderSidebar();
                requestRender();
            };
            document.getElementById("cm-obj-art-scale").oninput = (e) => {
                recordCoalescedUndo(`art_${activeObj.id}`, "Transform hex art", captureArtSnap, captureArtSnap);
                const val = parseFloat(e.target.value) || 1;
                tTarget.artScale = val;
                const lbl = e.target.previousElementSibling;
                if (lbl) lbl.textContent = `${useGrpTransform ? "Group " : ""}Art Scale (${Math.round(val * 100)}%)`;
                rememberObjectArtChoice(activeObj, useGrpTransform);
                requestRender();
                if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                else scheduleObjectsChanged([activeObj]);
            };
            document.getElementById("cm-obj-art-x").oninput = (e) => {
                recordCoalescedUndo(`art_${activeObj.id}`, "Transform hex art", captureArtSnap, captureArtSnap);
                tTarget.artX = parseFloat(e.target.value) || 0;
                rememberObjectArtChoice(activeObj, useGrpTransform);
                requestRender();
                if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                else scheduleObjectsChanged([activeObj]);
            };
            document.getElementById("cm-obj-art-y").oninput = (e) => {
                recordCoalescedUndo(`art_${activeObj.id}`, "Transform hex art", captureArtSnap, captureArtSnap);
                tTarget.artY = parseFloat(e.target.value) || 0;
                rememberObjectArtChoice(activeObj, useGrpTransform);
                requestRender();
                if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                else scheduleObjectsChanged([activeObj]);
            };
            document.getElementById("cm-obj-art-rot").oninput = (e) => {
                recordCoalescedUndo(`art_${activeObj.id}`, "Transform hex art", captureArtSnap, captureArtSnap);
                tTarget.artRotDeg = parseFloat(e.target.value) || 0;
                rememberObjectArtChoice(activeObj, useGrpTransform);
                requestRender();
                if (useGrpTransform) emitGroupChanged(activeObj.groupId);
                else scheduleObjectsChanged([activeObj]);
            };

            const serpBendBtn = document.getElementById("cm-serp-bend-toggle");
            if (serpBendBtn) {
                serpBendBtn.onclick = () => {
                    uiState.serpentineBend = !uiState.serpentineBend;
                    renderSidebar();
                };
            }

            const grpSpanBtn = document.getElementById("cm-grp-art-span");
            if (grpSpanBtn && activeObj.groupId && canEditGroupMetadata(activeObj.groupId)) {
                grpSpanBtn.onclick = () => {
                    const chosenSrc = artSel.value || activeObj.artSrc || "";
                    if (!chosenSrc) {
                        alert("Select or import an image in Hex Art first, then click 'Span Across Linked Group'.");
                        return;
                    }
                    flushAllCoalescedUndo();
                    const beforeSnap = captureArtSnap();
                    if (!scene.groups[activeObj.groupId]) scene.groups[activeObj.groupId] = {};
                    scene.groups[activeObj.groupId].artSrc = chosenSrc;
                    if (typeof activeObj.artOverflow === "boolean") {
                        scene.groups[activeObj.groupId].artOverflow = activeObj.artOverflow;
                    } else if (getUserArtPrefs().importedArt.some(a => a && a.src === chosenSrc && a.overflow)) {
                        scene.groups[activeObj.groupId].artOverflow = true;
                    }
                    scene.groups[activeObj.groupId].anchorId = scene.groups[activeObj.groupId].anchorId || activeObj.id;
                    rememberObjectArtChoice(activeObj, true);
                    pushUndoEntry(buildDeltaEntry("Span group art", beforeSnap, captureArtSnap()));
                    emitGroupChanged(activeObj.groupId);
                    renderSidebar();
                    requestRender();
                };
            }
        }

        // Spawn from Sheet
        if (uiState.openPopover === "spawn") {
        document.getElementById("cm-spawn-char").onclick = spawnActiveCharacter;
        document.getElementById("cm-spawn-mount").onclick = spawnMountFromSheet;

        const allPetsBtn = document.getElementById("cm-spawn-all-pets");
        if (allPetsBtn) allPetsBtn.onclick = spawnAllPetsFromSheet;

        const petBtn = document.getElementById("cm-spawn-pet-btn");
        if (petBtn) {
            petBtn.onclick = () => {
                const idx = parseInt(document.getElementById("cm-spawn-pet-sel")?.value, 10);
                if (!isNaN(idx)) spawnPetFromSheet(idx);
            };
        }

        const inspAllBtn = document.getElementById("cm-spawn-insp-all");
        if (inspAllBtn) inspAllBtn.onclick = spawnAllInspectorCreatures;

        const inspBtn = document.getElementById("cm-spawn-insp-btn");
        if (inspBtn) {
            inspBtn.onclick = () => {
                const val = document.getElementById("cm-spawn-insp-sel")?.value;
                if (!val) return;
                const [cardStr, instStr] = val.split(":");
                const cardIdx = parseInt(cardStr, 10);
                if (instStr === "all") {
                    const slot = getInspectorEffectiveSlots().find(s => s.cardIdx === cardIdx);
                    if (!slot) return;
                    let cx = 0;
                    const { baseSize } = parseSheetSizeCode(slot.creature.size || "B");
                    const r = BASE_R * (SIZE_MULT[baseSize] || 1);
                    slot.instances.forEach((_, idx) => {
                        spawnInspectorInstance(cardIdx, idx, cx);
                        cx += Math.max(BASE_R * 2, r * 2.2);
                    });
                } else {
                    spawnInspectorInstance(cardIdx, parseInt(instStr, 10) || 0, 0);
                }
            };
        }
   } // end spawn popover

        const objBorderSlider = document.getElementById("cm-obj-border-opacity");
        if (objBorderSlider) {
            objBorderSlider.oninput = (e) => {
                const val = Math.max(0, Math.min(1, parseFloat(e.target.value) || 0));
                saveObjectBorderOpacity(val);
                const lbl = e.target.previousElementSibling;
                if (lbl) lbl.textContent = `Object Boundary Opacity (${Math.round(val * 100)}%)`;
                requestRender();
            };
        }
       
        // Background & Grid (LM only)
        if (isLoreMaster && uiState.openPopover === "background") {
            const capMeta = () => ({ meta: captureMetaSnapshot() });
            const recordMetaInput = (label) => recordCoalescedUndo("map_meta", label, capMeta, capMeta);

            document.getElementById("cm-bg-select").onchange = (e) => {
                flushAllCoalescedUndo();
                const beforeMeta = captureMetaSnapshot();
                scene.background.src = e.target.value;
                scene.background.compressionRatio = 1;
                pushUndoEntry(buildDeltaEntry("Change background", { meta: beforeMeta }, { meta: captureMetaSnapshot() }));
                requestRender();
                emitMetaChanged();
            };
            document.getElementById("cm-bg-upload-btn").onclick = () => document.getElementById("cm-bg-file").click();
            document.getElementById("cm-bg-file").onchange = async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const res = await compressImageFile(file, 3600, 0.84);
                addPersonalImportedBackground(file.name.replace(/\.[^.]+$/, ""), res.dataUrl);
                flushAllCoalescedUndo();
                const beforeMeta = captureMetaSnapshot();
                scene.background.src = res.dataUrl;
                scene.background.compressionRatio = res.origWidth / res.outWidth;
                const pxPerYd = scene.background.pxPerYard || TARGET_PX_PER_YARD;
                scene.background.scale = +((TARGET_PX_PER_YARD / pxPerYd) * scene.background.compressionRatio).toFixed(3);
                pushUndoEntry(buildDeltaEntry("Import background", { meta: beforeMeta }, { meta: captureMetaSnapshot() }));
                renderSidebar();
                requestRender();
                emitMetaChanged();
            };
            document.getElementById("cm-bg-clear-btn").onclick = () => {
                flushAllCoalescedUndo();
                const beforeMeta = captureMetaSnapshot();
                scene.background.src = "";
                scene.background.compressionRatio = 1;
                pushUndoEntry(buildDeltaEntry("Clear background", { meta: beforeMeta }, { meta: captureMetaSnapshot() }));
                renderSidebar();
                requestRender();
                emitMetaChanged();
            };
            document.getElementById("cm-bg-manage-btn").onclick = () => openAssetsManagerModal("backgrounds");
            document.getElementById("cm-bg-px-yd").oninput = (e) => {
                recordMetaInput("Adjust background scale");
                const px = Math.max(10, parseFloat(e.target.value) || TARGET_PX_PER_YARD);
                scene.background.pxPerYard = px;
                const ratio = scene.background.compressionRatio || 1;
                scene.background.scale = +((TARGET_PX_PER_YARD / px) * ratio).toFixed(3);
                const scaleSlider = document.getElementById("cm-bg-scale");
                if (scaleSlider) {
                    scaleSlider.value = scene.background.scale;
                    const lbl = scaleSlider.previousElementSibling;
                    if (lbl) lbl.textContent = `BG Scale (${Math.round(scene.background.scale * 100)}%)`;
                }
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-bg-scale").oninput = (e) => {
                recordMetaInput("Adjust background scale");
                const val = parseFloat(e.target.value) || 1;
                scene.background.scale = val;
                const lbl = e.target.previousElementSibling;
                if (lbl) lbl.textContent = `BG Scale (${Math.round(val * 100)}%)`;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-bg-opacity").oninput = (e) => {
                recordMetaInput("Adjust background opacity");
                const val = parseFloat(e.target.value);
                scene.background.opacity = val;
                const lbl = e.target.previousElementSibling;
                if (lbl) lbl.textContent = `BG Opacity (${Math.round(val * 100)}%)`;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-bg-x").oninput = (e) => {
                recordMetaInput("Move background");
                scene.background.x = parseFloat(e.target.value) || 0;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-bg-y").oninput = (e) => {
                recordMetaInput("Move background");
                scene.background.y = parseFloat(e.target.value) || 0;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-bg-rot").oninput = (e) => {
                recordMetaInput("Rotate background");
                scene.background.rotDeg = parseFloat(e.target.value) || 0;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-grid-color").oninput = (e) => {
                recordMetaInput("Change grid color");
                scene.grid.color = e.target.value;
                requestRender();
                scheduleMetaChanged();
            };
            document.getElementById("cm-grid-opacity").oninput = (e) => {
                recordMetaInput("Adjust grid opacity");
                scene.grid.opacity = parseFloat(e.target.value);
                requestRender();
                scheduleMetaChanged();
            };
         }
       }

    async function discoverGitHubAssets() {
        const repo = "Artcore1909/The-Crystal-Sphere-Character-Sheet";
        const imageRe = /\.(png|jpe?g|webp|gif|svg)$/i;
        window.COMBAT_MAP_ASSETS = window.COMBAT_MAP_ASSETS || { backgrounds: [], hexArt: [] };

        const fetchFolder = async (folder, targetList) => {
            try {
                const res = await fetch(`https://api.github.com/repos/${repo}/contents/combat-map/${folder}`);
                if (!res.ok) return;
                const items = await res.json();
                if (!Array.isArray(items)) return;

                const existingFilenames = new Set(targetList.map(a => extractAssetFilename(a.file)));
                items.forEach(item => {
                    if (item.type === "file" && imageRe.test(item.name) && !existingFilenames.has(item.name)) {
                        const label = item.name
                            .replace(/\.[^.]+$/, "")
                            .replace(/[_-]+/g, " ")
                            .replace(/\b\w/g, c => c.toUpperCase());
                        targetList.push({ name: label, file: item.name });
                    }
                });
                targetList.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
            } catch (_) {}
        };

        await Promise.all([
            fetchFolder("backgrounds", window.COMBAT_MAP_ASSETS.backgrounds),
            fetchFolder("hex-art", window.COMBAT_MAP_ASSETS.hexArt)
        ]);
        if (!document.activeElement?.closest("#cm-sidebar")) {
            renderSidebar();
        }
    }

    function loadInitialData() {
        uiState.objectBorderOpacity = loadObjectBorderOpacity();
        if (!window._cmStorageBound) {
            window._cmStorageBound = true;
            window.addEventListener("storage", (e) => {
                if (e.key === getObjectBorderOpacityKey()) {
                    uiState.objectBorderOpacity = loadObjectBorderOpacity();
                    if (!document.activeElement?.closest("#cm-sidebar")) renderSidebar();
                    requestRender();
                }
            });
        }
        try {
            const rawActive = localStorage.getItem(STORAGE_ACTIVE_KEY);
            if (rawActive) {
                applySceneState(JSON.parse(rawActive));
                discoverGitHubAssets();
                return;
            }
        } catch (_) {}

        renderToolbarControls();
        renderSidebar();
        renderFreeNotesOverlay();
        requestRender();
        discoverGitHubAssets();
    }

    window.CombatMapAPI = {
        exportState: () => JSON.parse(JSON.stringify(scene)),
        importState: (remoteScene) => applySceneState(remoteScene),
        applyRemoteMeta: (meta) => {
            if (!meta) return;
            if (meta.id) scene.id = meta.id;
            if (meta.name) scene.name = meta.name;
            if (meta.grid) scene.grid = { ...scene.grid, ...meta.grid };
            if (meta.background) scene.background = { ...scene.background, ...meta.background };
            persistLocalSceneOnly();
            renderToolbarControls();
            if (!document.activeElement?.closest("#cm-sidebar")) renderSidebar();
            requestRender();
        },
        upsertRemoteObject: (remoteObj) => {
            if (!remoteObj || !remoteObj.id) return;
            // Don't interrupt local user while actively dragging this object
            if (uiState.dragState?.origPositions?.some(p => p.obj.id === remoteObj.id)) return;
            const idx = scene.objects.findIndex(o => o.id === remoteObj.id);
            if (idx !== -1) scene.objects[idx] = remoteObj;
            else scene.objects.push(remoteObj);
            if (!isObjectVisibleToCurrentUser(remoteObj)) {
                uiState.selectedIds = uiState.selectedIds.filter(id => id !== remoteObj.id);
                if (uiState.activeId === remoteObj.id) uiState.activeId = uiState.selectedIds[0] || null;
            }
            persistLocalSceneOnly();
            updateVisibilityButtonsState();
            requestRender();
            if ((uiState.activeId === remoteObj.id || !isObjectVisibleToCurrentUser(remoteObj)) && !document.activeElement?.closest("#cm-sidebar")) {
                renderSidebar();
            }
        },
        removeRemoteObject: (objId) => {
            if (!objId) return;
            scene.objects = scene.objects.filter(o => o.id !== objId);
            uiState.selectedIds = uiState.selectedIds.filter(id => id !== objId);
            if (uiState.activeId === objId) uiState.activeId = uiState.selectedIds[0] || null;
            persistLocalSceneOnly();
            updateVisibilityButtonsState();
            requestRender();
            if (!document.activeElement?.closest("#cm-sidebar")) renderSidebar();
        },
        upsertRemoteGroup: (groupId, grp) => {
            if (!groupId || !grp) return;
            scene.groups[groupId] = grp;
            persistLocalSceneOnly();
            requestRender();
        },
        removeRemoteGroup: (groupId) => {
            if (!groupId) return;
            delete scene.groups[groupId];
            persistLocalSceneOnly();
            requestRender();
        },
        upsertRemoteNote: (note) => {
            if (!note || !note.id) return;
            const activeNoteEl = document.activeElement?.closest(".cm-free-note");
            const isEditingThisNote = activeNoteEl?.dataset?.noteId === note.id;
            const idx = scene.freeNotes.findIndex(n => n.id === note.id);
            if (idx !== -1) scene.freeNotes[idx] = note;
            else scene.freeNotes.push(note);
            persistLocalSceneOnly();
            if (!isEditingThisNote) renderFreeNotesOverlay();
        },
        removeRemoteNote: (noteId) => {
            if (!noteId) return;
            scene.freeNotes = scene.freeNotes.filter(n => n.id !== noteId);
            persistLocalSceneOnly();
            renderFreeNotesOverlay();
        },
        refreshPartyNotes: () => renderFreeNotesOverlay(),
        refreshSidebar: () => {
            renderToolbarControls();
            renderSidebar();
            requestRender();
        },
        getSavedScenes: () => getSavedScenes(),
        importSavedScene: (sceneObj, finalTitle) => {
            const list = getSavedScenes();
            const clean = JSON.parse(JSON.stringify(sceneObj));
            clean.id = `scene_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
            clean.name = finalTitle || clean.name || "Imported Scene";
            list.push(clean);
            saveScenesList(list);
            renderSidebar();
        },
        getImportedHexArt: () => getUserArtPrefs().importedArt,
        importHexArtAsset: (name, src) => {
            addPersonalImportedArt(name, src);
            renderSidebar();
        },
        getImportedBackgrounds: () => getUserArtPrefs().importedBackgrounds,
        importBackgroundAsset: (name, src) => {
            addPersonalImportedBackground(name, src);
            renderSidebar();
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountUI);
    } else {
        mountUI();
    }
})();
