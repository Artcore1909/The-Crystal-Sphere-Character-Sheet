// party-sync.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc,
    onSnapshot,
    query,
    where,
    arrayUnion,
    arrayRemove,
    serverTimestamp,
    collectionGroup,
    writeBatch
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// =========================================================================
// 1. FIREBASE CONFIG
// =========================================================================
const firebaseConfig = {
    apiKey: "AIzaSyDxTgpICIsk9waAGVK7jN4iQBlbU_CF_sc",
    authDomain: "the-crystal-sphere.firebaseapp.com",
    projectId: "the-crystal-sphere",
    storageBucket: "the-crystal-sphere.firebasestorage.app",
    messagingSenderId: "316825439829",
    appId: "1:316825439829:web:a6458b14ceddeb8443cedc",
    measurementId: "G-RT59702JDX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Remove any duplicate overlays and attach directly to <body>
(() => {
    const authOverlays = Array.from(document.querySelectorAll("#auth-gate-overlay"));
    const preferredAuth = authOverlays.find(el => el.querySelector(".auth-card")) || authOverlays[0];
    authOverlays.forEach(el => {
        if (el !== preferredAuth) el.remove();
        else if (el.parentElement !== document.body) document.body.appendChild(el);
    });

    const partyModals = Array.from(document.querySelectorAll("#party-manager-modal"));
    partyModals.forEach((el, idx) => {
        if (idx > 0) el.remove();
        else if (el.parentElement !== document.body) document.body.appendChild(el);
    });

    const libraryModals = Array.from(document.querySelectorAll("#library-manager-modal"));
    libraryModals.forEach((el, idx) => {
        if (idx > 0) el.remove();
        else if (el.parentElement !== document.body) document.body.appendChild(el);
    });
    
    const chatDocks = Array.from(document.querySelectorAll("#party-chat-dock"));
    chatDocks.forEach((el, idx) => {
        if (idx > 0) el.remove();
        else if (el.parentElement !== document.body) document.body.appendChild(el);
    });
    
})();

// Wait until CSCS96's window.onload has finished initializing DOM & registries
const appInitializedPromise = new Promise(resolve => {
    if (document.readyState === "complete") {
        resolve();
    } else {
        window.addEventListener("load", () => setTimeout(resolve, 0), { once: true });
    }
});

// =========================================================================
// 2. RUNTIME STATE
// =========================================================================
let authMode = "login";
let pendingRegistrationName = "";
let currentUser = null;
let currentProfile = null;

let cloudCharacters = [];
let currentCloudCharId = null;
let lastCloudSavedJson = "";
let autoSyncEnabled = true;

let myParties = [];
let activePartyId = null;
let partyMembers = [];
let partyCustomItemsMap = new Map();

let inspectingPlayer = null;
let lmSheetBackup = null;

let unsubChars = null;
let unsubParties = null;
let unsubMembers = null;
let unsubCustomItems = null;
let unsubChatParty = null;
let unsubChatDM = null;
let unsubChatGroups = null;
let unsubInspectSheet = null;
let unsubMyLibrary = null;
let myLibraryEntries = [];
let publicLibraryIndex = [];
let publicLibraryEntries = [];
let libraryActiveTab = "browse";
let librarySearchTerm = "";
let libraryKindFilter = "all";
let libraryAuthorFilter = "all";
let libraryBrowseView = "entries";
let librarySelectedEntryIds = new Set();
let libraryPublishSelectedKeys = new Set();
let libraryConflictQueue = null;
let libraryPushToPartyOnImport = true;
let unsubCombatMap = null;
let combatMapDebounceTimer = null;
let lastCombatMapJson = "";
let isApplyingRemoteCombatMap = false;

let unsubCombatMapObjects = null;
let unsubCombatMapGroups = null;
let unsubCombatMapNotes = null;
const sentCombatRevs = new Set();

let syncDebounceTimer = null;
let customItemsInitialLoad = true;

let partyChatOpen = false;
let activeChatThread = "party";
let partyMessagesGeneral = [];
let partyMessagesDM = [];
let partyChatGroups = [];
let chatGroupEditorState = null;
let chatPartyInitialLoad = true;
let chatDMInitialLoad = true;
// =========================================================================
// 3. UTILITIES
// =========================================================================
function escapeHtml(s) {
    return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function cloneClean(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function getRegistries() {
    if (window.CSCSBridge?.registries) return window.CSCSBridge.registries;
    return {
        item: itemRegistry,
        material: materialRegistry,
        maker: makerRegistry,
        quality: qualityRegistry,
        enchantment: enchantmentRegistry,
        special_quality: specialQualitiesRegistry
    };
}

function getRegistryForType(regType) {
    const regs = getRegistries();
    if (["item", "weapon", "armor", "shield"].includes(regType)) return regs.item;
    return regs[regType] || null;
}

function getActiveParty() {
    return myParties.find(p => p.id === activePartyId) || null;
}

function getMyMemberRecord() {
    if (!currentUser) return null;
    return partyMembers.find(m => m.uid === currentUser.uid) || null;
}

window.isUserPartyLoreMaster = function () {
    const party = getActiveParty();
    return Boolean(currentUser && party && party.loreMasterUid === currentUser.uid);
};

function showToast(message) {
    let toast = document.getElementById("party-sync-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "party-sync-toast";
        toast.className = "party-toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        if (document.body.contains(toast)) toast.style.opacity = "0";
    }, 3200);
}

function setSyncStatus(text) {
    const el = document.getElementById("cloud-sync-status");
    if (el) el.textContent = text;
}

function generateInviteCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// =========================================================================
// 4. AUTHENTICATION GATE
// =========================================================================
window.switchAuthTab = function (mode) {
    authMode = mode;
    const isReg = mode === "register";
    document.getElementById("auth-tab-login")?.classList.toggle("active", !isReg);
    document.getElementById("auth-tab-register")?.classList.toggle("active", isReg);
    const nameGroup = document.getElementById("auth-name-group");
    if (nameGroup) nameGroup.style.display = isReg ? "flex" : "none";
    const nameInput = document.getElementById("auth-display-name");
    if (nameInput) nameInput.required = isReg;
    const pwInput = document.getElementById("auth-password");
    if (pwInput) pwInput.autocomplete = isReg ? "new-password" : "current-password";
    const submitBtn = document.getElementById("auth-submit-btn");
    if (submitBtn) submitBtn.textContent = isReg ? "Create Account" : "Sign In";
    setAuthMessage("", "");
};

function setAuthMessage(errorMsg, infoMsg) {
    const errEl = document.getElementById("auth-error-msg");
    const infoEl = document.getElementById("auth-info-msg");
    if (errEl) {
        errEl.textContent = errorMsg || "";
        errEl.style.display = errorMsg ? "block" : "none";
    }
    if (infoEl) {
        infoEl.textContent = infoMsg || "";
        infoEl.style.display = infoMsg ? "block" : "none";
    }
}

window.handleAuthSubmit = async function (e) {
    e.preventDefault();
    setAuthMessage("", "");
    const email = document.getElementById("auth-email")?.value.trim();
    const password = document.getElementById("auth-password")?.value;
    const displayName = document.getElementById("auth-display-name")?.value.trim();

    try {
        if (authMode === "register") {
            if (!displayName) {
                setAuthMessage("Please enter a Player Display Name.", "");
                return;
            }
            pendingRegistrationName = displayName;
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(cred.user, { displayName });
            await setDoc(doc(db, "users", cred.user.uid), {
                displayName,
                email: cred.user.email,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            }, { merge: true });
            currentProfile = { ...(currentProfile || {}), displayName, email: cred.user.email || "" };
            updateAccountBarUI();
        } else {
            await signInWithEmailAndPassword(auth, email, password);
        }
    } catch (err) {
        pendingRegistrationName = "";
        setAuthMessage(err.message.replace("Firebase: ", ""), "");
    }
};

window.handleGoogleSignIn = async function () {
    setAuthMessage("", "");
    try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
    } catch (err) {
        setAuthMessage(err.message.replace("Firebase: ", ""), "");
    }
};

window.handlePasswordReset = async function () {
    setAuthMessage("", "");
    const email = document.getElementById("auth-email")?.value.trim();
    if (!email) {
        setAuthMessage("Enter your email address first, then click Forgot password.", "");
        return;
    }
    try {
        await sendPasswordResetEmail(auth, email);
        setAuthMessage("", "Password reset email sent! Check your inbox.");
    } catch (err) {
        setAuthMessage(err.message.replace("Firebase: ", ""), "");
    }
};

window.signOutUser = async function () {
    if (inspectingPlayer) {
        await window.exitInspectPlayerSheet();
    }
    await signOut(auth);
};

window.promptEditDisplayName = async function () {
    if (!currentUser) return;
    const current = currentProfile?.displayName || currentUser.displayName || "";
    const nextName = prompt("Enter your Display Name:", current);
    if (!nextName || !nextName.trim() || nextName.trim() === current) return;
    const clean = nextName.trim();

    await updateProfile(currentUser, { displayName: clean });
    await setDoc(doc(db, "users", currentUser.uid), {
        displayName: clean,
        updatedAt: serverTimestamp()
    }, { merge: true });
    currentProfile = { ...(currentProfile || {}), displayName: clean };

    for (const p of myParties) {
        try {
            await updateDoc(doc(db, "parties", p.id, "members", currentUser.uid), {
                displayName: clean
            });
        } catch (err) {
            console.warn("Member name update skipped for party", p.id, err);
        }
    }

    try {
        const libRef = doc(db, "libraries", currentUser.uid);
        const libSnap = await getDoc(libRef);
        if (libSnap.exists()) {
            await updateDoc(libRef, {
                ownerName: clean,
                ownerNameLower: clean.toLowerCase(),
                updatedAt: serverTimestamp()
            });
        }
        for (const entry of myLibraryEntries) {
            await updateDoc(doc(db, "libraries", currentUser.uid, "entries", entry.id), {
                ownerName: clean
            });
        }
    } catch (err) {
        console.warn("Library author name update skipped:", err);
    }
    
    updateAccountBarUI();
    showToast(`Display name updated to "${clean}"`);
};

// =========================================================================
// 5. AUTH STATE LIFECYCLE
// =========================================================================
function cleanupListeners() {
    if (unsubChars) { unsubChars(); unsubChars = null; }
    if (unsubParties) { unsubParties(); unsubParties = null; }
    if (unsubMembers) { unsubMembers(); unsubMembers = null; }
    if (unsubCustomItems) { unsubCustomItems(); unsubCustomItems = null; }
    if (unsubChatParty) { unsubChatParty(); unsubChatParty = null; }
    if (unsubChatDM) { unsubChatDM(); unsubChatDM = null; }
    if (unsubChatGroups) { unsubChatGroups(); unsubChatGroups = null; }
    if (unsubInspectSheet) { unsubInspectSheet(); unsubInspectSheet = null; }
    if (unsubMyLibrary) { unsubMyLibrary(); unsubMyLibrary = null; }
    if (unsubCombatMap) { unsubCombatMap(); unsubCombatMap = null; }
    if (unsubCombatMapObjects) { unsubCombatMapObjects(); unsubCombatMapObjects = null; }
    if (unsubCombatMapGroups) { unsubCombatMapGroups(); unsubCombatMapGroups = null; }
    if (unsubCombatMapNotes) { unsubCombatMapNotes(); unsubCombatMapNotes = null; }
}

onAuthStateChanged(auth, async (user) => {
    await appInitializedPromise;
    cleanupListeners();

    const gate = document.getElementById("auth-gate-overlay");

    if (!user) {
        currentUser = null;
        currentProfile = null;
        cloudCharacters = [];
        currentCloudCharId = null;
        myParties = [];
        activePartyId = null;
        partyMembers = [];
        partyCustomItemsMap.clear();
        inspectingPlayer = null;
        lmSheetBackup = null;
        document.body.classList.remove("lm-inspecting-mode");
        document.body.classList.add("auth-locked");
        if (gate) gate.style.display = "flex";
        myLibraryEntries = [];
        publicLibraryIndex = [];
        publicLibraryEntries = [];
        libraryConflictQueue = null;
        window.closeLibraryManager?.();
        partyMessagesGeneral = [];
        partyMessagesDM = [];
        partyChatGroups = [];
        chatGroupEditorState = null;
        activeChatThread = "party";
        window.togglePartyChat?.(false);
        renderPartyChatUI();
        updateAccountBarUI();
        return;
    }

    currentUser = user;
    document.body.classList.remove("auth-locked");
    if (gate) gate.style.display = "none";

    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);
    const fallbackName = pendingRegistrationName || user.displayName || user.email?.split("@")[0] || "Adventurer";
    pendingRegistrationName = "";

    if (!snap.exists()) {
        currentProfile = { displayName: fallbackName, email: user.email || "" };
        await setDoc(userRef, {
            ...currentProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
    } else {
        currentProfile = snap.data();
        if (!currentProfile.displayName) {
            currentProfile.displayName = fallbackName;
            await updateDoc(userRef, { displayName: fallbackName });
        }
    }

    installCloudCharacterOverrides();
    subscribeToUserCharacters();
    subscribeToUserParties();
    subscribeToMyLibrary();
    renderPartyChatUI();
    updateAccountBarUI();

    if (typeof window.calculateSheet === "function") {
        window.calculateSheet();
    }
});

// =========================================================================
// 6. CLOUD CHARACTER MANAGER
// =========================================================================
function getLastCharStorageKey() {
    return currentUser ? `cscs_last_char_${currentUser.uid}` : "";
}
function getLastPartyStorageKey() {
    return currentUser ? `cscs_last_party_${currentUser.uid}` : "";
}

function subscribeToUserCharacters() {
    if (!currentUser) return;
    let firstLoad = true;
    const charsCol = collection(db, "users", currentUser.uid, "characters");
    unsubChars = onSnapshot(charsCol, (snapshot) => {
        cloudCharacters = snapshot.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));

        if (firstLoad) {
            firstLoad = false;
            const savedLastId = localStorage.getItem(getLastCharStorageKey());
            if (savedLastId === "__NEW__") {
                localStorage.removeItem(getLastCharStorageKey());
                currentCloudCharId = null;
                const saveNameEl = document.getElementById("save-char-name");
                if (saveNameEl) saveNameEl.value = "";
            } else {
                const target = cloudCharacters.find(c => c.id === savedLastId) || cloudCharacters[0];
                if (target && target.data && !inspectingPlayer) {
                    currentCloudCharId = target.id;
                    const saveNameEl = document.getElementById("save-char-name");
                    if (saveNameEl) saveNameEl.value = target.name || "";
                    window.importCharacterData(target.data, { silent: true });
                    lastCloudSavedJson = JSON.stringify(cloneClean(window.exportCharacterData(false)));
                }
            }
        }

        const managerModal = document.getElementById("char-manager-modal");
        if (managerModal && managerModal.style.display === "flex") {
            window.refreshCharacterList();
        }
        updateAccountBarUI();
    });
}

function installCloudCharacterOverrides() {
    window.refreshCharacterList = function () {
        const list = document.getElementById("saved-characters-list");
        if (!list) return;
        list.innerHTML = "";

        if (cloudCharacters.length === 0) {
            list.innerHTML = "<li class='char-list-item' style='color: var(--text-muted); font-style: italic; justify-content: center;'>No cloud characters saved yet.</li>";
        } else {
            cloudCharacters.forEach(char => {
                const isActive = char.id === currentCloudCharId;
                const dateLabel = char.updatedAtMs ? new Date(char.updatedAtMs).toLocaleDateString() : "Saved";
                const li = document.createElement("li");
                li.className = "char-list-item";
                li.innerHTML = `
                    <span style="font-weight: bold; color: var(--text-dark);">
                        ${escapeHtml(char.name)}
                        ${isActive ? `<span class="party-badge" style="margin-left: 6px;">Active</span>` : ""}
                        <span style="font-size: 0.7rem; color: var(--text-muted); font-weight: normal;">(${dateLabel})</span>
                    </span>
                    <div class="char-actions">
                        <button class="btn-sm" onclick="loadCharacter('${char.id}')">Load</button>
                        <button class="btn-sm" onclick="copyCharacter('${char.id}')">Copy</button>
                        <button class="btn-sm" onclick="exportSavedJSON('${char.id}')">JSON</button>
                        <button class="btn-sm btn-danger" onclick="deleteCharacter('${char.id}')">Delete</button>
                    </div>
                `;
                list.appendChild(li);
            });
        }

        try {
            const legacy = JSON.parse(localStorage.getItem("cscs_characters") || "[]");
            if (Array.isArray(legacy) && legacy.length > 0) {
                const li = document.createElement("li");
                li.className = "char-list-item";
                li.style.justifyContent = "space-between";
                li.style.borderTop = "1px dashed var(--border-warm)";
                li.innerHTML = `
                    <span style="font-size: 0.78rem; color: var(--accent-gold);">Found ${legacy.length} local browser character(s) from before sign-in.</span>
                    <button type="button" class="btn-sm btn-primary" onclick="window.migrateLocalCharactersToCloud()">Import to Cloud</button>
                `;
                list.appendChild(li);
            }
        } catch (err) {
            console.warn("Legacy local check skipped:", err);
        }
    };

    window.saveCurrentCharacter = async function () {
        if (!currentUser) return;
        if (inspectingPlayer) {
            alert("Return to your own sheet before saving a character.");
            return;
        }
        const nameInput = document.getElementById("save-char-name");
        const name = (nameInput?.value.trim()) || (document.getElementById("char-name")?.value.trim()) || "Unnamed Character";

        const existingByName = cloudCharacters.find(c => c.name === name);
        let targetId = currentCloudCharId;

        if (existingByName && existingByName.id !== currentCloudCharId) {
            if (!confirm(`Overwrite existing cloud character named "${name}"?`)) return;
            targetId = existingByName.id;
        } else if (!targetId) {
            targetId = `char_${Date.now()}`;
        }

        const sheetData = cloneClean(window.exportCharacterData(false));
        const charPayload = {
            name,
            data: sheetData,
            updatedAtMs: Date.now(),
            updatedAt: serverTimestamp()
        };

        await setDoc(doc(db, "users", currentUser.uid, "characters", targetId), charPayload);
        currentCloudCharId = targetId;
        localStorage.setItem(getLastCharStorageKey(), targetId);
        lastCloudSavedJson = JSON.stringify(sheetData);

        await syncCharacterToActivePartyIfLinked(targetId, name, sheetData, true);
        setSyncStatus("Saved to cloud");
        showToast(`Saved "${name}"`);
        window.refreshCharacterList();
    };

    window.loadCharacter = async function (id) {
        if (inspectingPlayer) {
            await window.exitInspectPlayerSheet();
        }
        const char = cloudCharacters.find(c => c.id === id);
        if (!char) return;
        if (!confirm(`Load "${char.name}"? Any unsaved edits on your current sheet will be lost.`)) return;

        currentCloudCharId = char.id;
        localStorage.setItem(getLastCharStorageKey(), char.id);
        window.importCharacterData(char.data, { silent: true });
        const nameInput = document.getElementById("save-char-name");
        if (nameInput) nameInput.value = char.name || "";
        lastCloudSavedJson = JSON.stringify(cloneClean(window.exportCharacterData(false)));

        window.closeCharacterManager();
        updateAccountBarUI();

        const party = getActiveParty();
        if (party) {
            await linkCurrentCharacterToParty(party.id, char.id, char.name, char.data);
        }
    };

    window.deleteCharacter = async function (id) {
        if (!currentUser) return;
        if (!confirm("Permanently delete this cloud character?")) return;
        await deleteDoc(doc(db, "users", currentUser.uid, "characters", id));
        if (currentCloudCharId === id) {
            currentCloudCharId = null;
            localStorage.removeItem(getLastCharStorageKey());
        }
        window.refreshCharacterList();
    };

    window.copyCharacter = async function (id) {
        if (!currentUser) return;
        const char = cloudCharacters.find(c => c.id === id);
        if (!char) return;
        const newId = `char_${Date.now()}`;
        await setDoc(doc(db, "users", currentUser.uid, "characters", newId), {
            name: `${char.name} (Copy)`,
            data: cloneClean(char.data),
            updatedAtMs: Date.now(),
            updatedAt: serverTimestamp()
        });
        window.refreshCharacterList();
    };

    window.exportSavedJSON = function (id) {
        const char = cloudCharacters.find(c => c.id === id);
        if (!char) return;
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(char.data, null, 2));
        const a = document.createElement("a");
        a.setAttribute("href", dataStr);
        a.setAttribute("download", (char.name || "character") + ".json");
        a.click();
    };

    window.newCharacter = function () {
        if (!confirm("Start a fresh blank character? Any unsaved changes on the current sheet will be lost.")) return;
        const key = getLastCharStorageKey();
        if (key) localStorage.setItem(key, "__NEW__");
        location.reload();
    };
}

window.migrateLocalCharactersToCloud = async function () {
    if (!currentUser) return;
    try {
        const legacy = JSON.parse(localStorage.getItem("cscs_characters") || "[]");
        if (!Array.isArray(legacy) || legacy.length === 0) return;

        for (const item of legacy) {
            const docId = `migrated_${item.id || Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
            await setDoc(doc(db, "users", currentUser.uid, "characters", docId), {
                name: item.name || "Imported Character",
                data: cloneClean(item.data),
                updatedAtMs: item.timestamp || Date.now(),
                updatedAt: serverTimestamp()
            });
        }
        localStorage.removeItem("cscs_characters");
        showToast(`Imported ${legacy.length} character(s) to your cloud profile!`);
        window.refreshCharacterList();
    } catch (err) {
        alert("Migration failed: " + err.message);
    }
};

// =========================================================================
// 7. AUTO-SYNC & PARTY SHEET SYNC
// =========================================================================
async function linkCurrentCharacterToParty(partyId, charId, charName, sheetData) {
    if (!currentUser || !partyId) return;
    const cleanData = cloneClean(sheetData || window.exportCharacterData(false));
    await setDoc(doc(db, "parties", partyId, "members", currentUser.uid), {
        uid: currentUser.uid,
        displayName: currentProfile?.displayName || currentUser.displayName || "Adventurer",
        email: currentUser.email || "",
        activeCharId: charId,
        activeCharName: charName,
        updatedAt: serverTimestamp()
    }, { merge: true });

    await setDoc(doc(db, "parties", partyId, "sheets", currentUser.uid), {
        ownerUid: currentUser.uid,
        charId,
        charName,
        data: cleanData,
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp()
    });
}

async function syncCharacterToActivePartyIfLinked(charId, charName, sheetData, linkIfUnlinked = false) {
    const party = getActiveParty();
    if (!currentUser || !party || inspectingPlayer) return;

    const myMember = getMyMemberRecord();
    const isLinked = myMember?.activeCharId === charId;
    const shouldLink = !myMember?.activeCharId && linkIfUnlinked;

    if (!isLinked && !shouldLink) return;
    await linkCurrentCharacterToParty(party.id, charId, charName, sheetData);
}

window.syncActiveSheetNow = async function () {
    if (!currentUser || inspectingPlayer) return;
    const party = getActiveParty();
    if (!party) {
        alert("Join or create a party first.");
        return;
    }

    const charName = document.getElementById("char-name")?.value.trim()
        || document.getElementById("save-char-name")?.value.trim()
        || "Unnamed Character";

    if (!currentCloudCharId) {
        currentCloudCharId = `char_${Date.now()}`;
        localStorage.setItem(getLastCharStorageKey(), currentCloudCharId);
    }

    const sheetData = cloneClean(window.exportCharacterData(false));
    await setDoc(doc(db, "users", currentUser.uid, "characters", currentCloudCharId), {
        name: charName,
        data: sheetData,
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp()
    });
    lastCloudSavedJson = JSON.stringify(sheetData);

    await linkCurrentCharacterToParty(party.id, currentCloudCharId, charName, sheetData);
    setSyncStatus("Synced to party");
    showToast(`Synced "${charName}" to ${party.name}`);
    updateAccountBarUI();
};

function scheduleAutoSync() {
    if (!currentUser || !autoSyncEnabled || inspectingPlayer) return;
    clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(async () => {
        if (!currentUser || inspectingPlayer) return;

        if (!currentCloudCharId) {
            currentCloudCharId = `char_${Date.now()}`;
            localStorage.setItem(getLastCharStorageKey(), currentCloudCharId);
        }

        const sheetData = cloneClean(window.exportCharacterData(false));
        const serialized = JSON.stringify(sheetData);
        if (serialized === lastCloudSavedJson) return;

        const charName = document.getElementById("char-name")?.value.trim()
            || document.getElementById("save-char-name")?.value.trim()
            || cloudCharacters.find(c => c.id === currentCloudCharId)?.name
            || "Unnamed Character";

        try {
            setSyncStatus("Saving...");
            await setDoc(doc(db, "users", currentUser.uid, "characters", currentCloudCharId), {
                name: charName,
                data: sheetData,
                updatedAtMs: Date.now(),
                updatedAt: serverTimestamp()
            });
            lastCloudSavedJson = serialized;

            const party = getActiveParty();
            if (party) {
                await linkCurrentCharacterToParty(party.id, currentCloudCharId, charName, sheetData);
                setSyncStatus("Synced");
            } else {
                setSyncStatus("Saved");
            }
        } catch (err) {
            console.warn("Auto-sync error:", err);
            setSyncStatus("Sync error");
        }
    }, 1000);
}

window.onSheetChanged = function () {
    scheduleAutoSync();
};

document.addEventListener("input", (e) => {
    if (e.target.closest(".container") && !e.target.closest("#lm-inspect-banner")) {
        scheduleAutoSync();
    }
});
document.addEventListener("change", (e) => {
    if (e.target.closest(".container") && !e.target.closest("#lm-inspect-banner")) {
        scheduleAutoSync();
    }
});

// =========================================================================
// 8. PARTY SYSTEM & LORE MASTER CONTROLS
// =========================================================================
function subscribeToUserParties() {
    if (!currentUser) return;
    const q = query(collection(db, "parties"), where("memberUids", "array-contains", currentUser.uid));
    unsubParties = onSnapshot(q, (snapshot) => {
        myParties = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));

        const savedPartyId = localStorage.getItem(getLastPartyStorageKey());
        if (activePartyId && !myParties.some(p => p.id === activePartyId)) {
            activePartyId = null;
        }
        if (!activePartyId) {
            const preferred = myParties.find(p => p.id === savedPartyId) || myParties[0];
            if (preferred) {
                selectActiveParty(preferred.id);
            } else {
                clearActivePartySubscriptions();
                updateAccountBarUI();
            }
        } else {
            if (inspectingPlayer && !window.isUserPartyLoreMaster()) {
                window.exitInspectPlayerSheet();
            }
            updateAccountBarUI();
            renderBazaarLMStatusBanner();
        }

        window.CombatMapAPI?.refreshPartyNotes?.();
        window.CombatMapAPI?.refreshSidebar?.();

        const partyModal = document.getElementById("party-manager-modal");
        if (partyModal && partyModal.style.display === "flex") {
            renderPartyManagerModal();
        }
    });
}

function clearActivePartySubscriptions() {
    if (unsubMembers) { unsubMembers(); unsubMembers = null; }
    if (unsubCustomItems) { unsubCustomItems(); unsubCustomItems = null; }
    if (unsubChatParty) { unsubChatParty(); unsubChatParty = null; }
    if (unsubChatDM) { unsubChatDM(); unsubChatDM = null; }
    if (unsubChatGroups) { unsubChatGroups(); unsubChatGroups = null; }
    if (unsubCombatMap) { unsubCombatMap(); unsubCombatMap = null; }
    if (unsubCombatMapObjects) { unsubCombatMapObjects(); unsubCombatMapObjects = null; }
    if (unsubCombatMapGroups) { unsubCombatMapGroups(); unsubCombatMapGroups = null; }
    if (unsubCombatMapNotes) { unsubCombatMapNotes(); unsubCombatMapNotes = null; }
    lastCombatMapJson = "";
    sentCombatRevs.clear();
    partyMembers = [];
    partyMessagesGeneral = [];
    partyMessagesDM = [];
    partyChatGroups = [];
    chatGroupEditorState = null;
    activeChatThread = "party";
    partyCustomItemsMap.clear();
    window.applyPartyCustomItemsToRegistries();
    refreshBazaarAndGearUI();
    renderBazaarLMStatusBanner();
    renderPartyChatUI();
}
// Ensure Combat Map updates permissions when leaving/switching parties
const _origClearParty = clearActivePartySubscriptions;
clearActivePartySubscriptions = function () {
    _origClearParty();
    window.CombatMapAPI?.refreshPartyNotes?.();
    window.CombatMapAPI?.refreshSidebar?.();
};

function selectActiveParty(partyId) {
    if (activePartyId === partyId && unsubMembers) return;
    if (inspectingPlayer) {
        window.exitInspectPlayerSheet();
    }

    clearActivePartySubscriptions();
    activePartyId = partyId || null;
    if (activePartyId) {
        localStorage.setItem(getLastPartyStorageKey(), activePartyId);
    } else {
        localStorage.removeItem(getLastPartyStorageKey());
    }

    if (!activePartyId) {
        updateAccountBarUI();
        return;
    }

    unsubMembers = onSnapshot(collection(db, "parties", activePartyId, "members"), (snapshot) => {
        partyMembers = snapshot.docs.map(d => ({ uid: d.id, ...d.data() }));
        if (activeChatThread.startsWith("dm_")) {
            const targetStillPresent = partyMembers.some(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
            if (!targetStillPresent) activeChatThread = "party";
        }
        renderPartyChatUI();
        window.CombatMapAPI?.refreshPartyNotes?.();
        updateAccountBarUI();
        const modal = document.getElementById("party-manager-modal");
        if (modal && modal.style.display === "flex") {
            renderPartyManagerModal();
        }
    });

    customItemsInitialLoad = true;
    unsubCustomItems = onSnapshot(collection(db, "parties", activePartyId, "customItems"), (snapshot) => {
        const newlyAddedItems = [];
        const newlyAddedTrees = [];
        const newlyAddedCreatures = [];
        const newlyAddedEthnos = [];
        const newlyAddedDeities = [];
        let houseRulesUpdated = false;
        const nextMap = new Map();
        snapshot.docs.forEach(d => {
            const val = d.data();
            nextMap.set(d.id, val);
            if (!customItemsInitialLoad && !window.isUserPartyLoreMaster()) {
                if (val.registryType === "house_rules") {
                    const prev = partyCustomItemsMap.get(d.id);
                    if (!prev || JSON.stringify(prev.entry) !== JSON.stringify(val.entry)) {
                        houseRulesUpdated = true;
                    }
                } else if (!partyCustomItemsMap.has(d.id)) {
                    if (val.registryType === "skill_tree") {
                        newlyAddedTrees.push(val.entry?.name || d.id);
                    } else if (val.registryType === "creature") {
                        newlyAddedCreatures.push(val.entry?.name || d.id);
                    } else if (val.registryType === "encounter_chart") {
                        newlyAddedCreatures.push(`Chart: ${val.entry?.regionName || d.id}`);
                    } else if (val.registryType === "deity") {
                        newlyAddedDeities.push(val.entry?.name || d.id);
                    } else {
                        newlyAddedItems.push(val.entry?.name || d.id);
                    }
                }
            }
        });

        partyCustomItemsMap = nextMap;
        customItemsInitialLoad = false;

        window.applyPartyCustomItemsToRegistries();
        refreshBazaarAndGearUI();

        if (newlyAddedItems.length > 0) {
            showToast(`Lore Master pushed Bazaar item: ${newlyAddedItems.join(", ")}`);
        }
        if (newlyAddedTrees.length > 0) {
            showToast(`Lore Master pushed Skill Tree: ${newlyAddedTrees.join(", ")}`);
        }
        if (newlyAddedCreatures.length > 0) {
            showToast(`Lore Master pushed Creature: ${newlyAddedCreatures.join(", ")}`);
        }
        if (newlyAddedEthnos.length > 0) {
            showToast(`Lore Master pushed Ethnos: ${newlyAddedEthnos.join(", ")}`);
        }
        if (newlyAddedDeities.length > 0) {
            showToast(`Lore Master pushed Deity: ${newlyAddedDeities.join(", ")}`);
        }
        if (houseRulesUpdated) {
            showToast("Lore Master updated House Rules.");
        }
    });

    subscribeToPartyChat(activePartyId);
    subscribeToCombatMap(activePartyId);
    updateAccountBarUI();
    renderBazaarLMStatusBanner();
    renderPartyChatUI();
}

window.openPartyManager = function () {
    const modal = document.getElementById("party-manager-modal");
    if (!modal) return;
    if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }
    renderPartyManagerModal();
    modal.style.display = "flex";
};

window.closePartyManager = function () {
    const modal = document.getElementById("party-manager-modal");
    if (modal) modal.style.display = "none";
};

function renderPartyManagerModal() {
    const body = document.getElementById("party-manager-body");
    if (!body) return;

    const activeParty = getActiveParty();
    const isLM = window.isUserPartyLoreMaster();
    const myMember = getMyMemberRecord();

    let partySelectorHtml = "";
    if (myParties.length > 0) {
        const opts = myParties.map(p =>
            `<option value="${p.id}" ${p.id === activePartyId ? "selected" : ""}>${escapeHtml(p.name)} (${p.loreMasterUid === currentUser.uid ? "Lore Master" : "Player"})</option>`
        ).join("");
        partySelectorHtml = `
            <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px;">
                <label style="margin: 0; font-size: 0.85rem;">Active Party:</label>
                <select onchange="window.switchActiveParty(this.value)" style="flex: 1; padding: 5px; font-size: 0.85rem;">
                    ${opts}
                </select>
            </div>
        `;
    }

    let activePartyDetailsHtml = "";
    if (activeParty) {
        const memberRows = partyMembers.map(m => {
            const memberIsLM = m.uid === activeParty.loreMasterUid;
            const isSelf = m.uid === currentUser.uid;
            const charLabel = m.activeCharName ? escapeHtml(m.activeCharName) : "<em>No synced sheet yet</em>";

            return `
                <li class="char-list-item" style="gap: 8px; flex-wrap: wrap;">
                    <div>
                        <strong>${escapeHtml(m.displayName || "Adventurer")}</strong>
                        ${isSelf ? ` <span style="font-size: 0.72rem; color: var(--text-muted);">(You)</span>` : ""}
                        ${memberIsLM ? ` <span class="party-badge lm">Lore Master</span>` : ` <span class="party-badge">Player</span>`}
                        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">
                            Sheet: ${charLabel}
                        </div>
                    </div>
                    <div class="char-actions" style="display: flex; gap: 4px; flex-wrap: wrap;">
                        ${isLM && !isSelf ? `<button type="button" class="btn-sm btn-primary" onclick="window.inspectPlayerSheet('${m.uid}', '${escapeHtml(m.displayName || "Player")}')">View Sheet</button>` : ""}
                        ${isLM && !memberIsLM ? `<button type="button" class="btn-sm" onclick="window.designateLoreMaster('${m.uid}', '${escapeHtml(m.displayName || "Player")}')">Make Lore Master</button>` : ""}
                        ${isLM && !isSelf ? `<button type="button" class="btn-sm btn-danger" onclick="window.kickPartyMember('${m.uid}', '${escapeHtml(m.displayName || "Player")}')">Remove</button>` : ""}
                    </div>
                </li>
            `;
        }).join("");

        const linkedLabel = myMember?.activeCharName
            ? `Linked Sheet: <strong>${escapeHtml(myMember.activeCharName)}</strong>`
            : `<em>No character linked to this party yet.</em>`;

        activePartyDetailsHtml = `
            <div class="party-panel-box" style="margin-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; border-bottom: 1px dashed var(--border-warm); padding-bottom: 8px; margin-bottom: 10px;">
                    <div>
                        <strong style="font-size: 1rem; color: var(--primary-red);">${escapeHtml(activeParty.name)}</strong>
                        <div style="font-size: 0.78rem; margin-top: 2px;">
                            Invite Code: <code class="party-invite-code">${escapeHtml(activeParty.inviteCode)}</code>
                            <button type="button" class="btn-sm" onclick="navigator.clipboard?.writeText('${escapeHtml(activeParty.inviteCode)}'); window.showPartyCopyToast();" style="margin-left: 4px; padding: 2px 6px;">Copy</button>
                            ${isLM ? `<button type="button" class="btn-sm" onclick="window.regeneratePartyCode()" style="margin-left: 4px; padding: 2px 6px;">New Code</button>` : ""}
                        </div>
                    </div>
                    <div style="display: flex; gap: 6px;">
                        ${isLM
                            ? `<button type="button" class="btn-sm btn-danger" onclick="window.deleteActiveParty()">Delete Party</button>`
                            : `<button type="button" class="btn-sm btn-danger" onclick="window.leaveActiveParty()">Leave Party</button>`
                        }
                    </div>
                </div>



                <div style="font-size: 0.8rem; font-weight: bold; color: var(--accent-gold); margin-bottom: 4px;">
                    Party Members (${partyMembers.length})
                </div>
                <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 240px; overflow-y: auto;">
                    ${memberRows || "<li class='char-list-item'>Loading members...</li>"}
                </ul>
            </div>
        `;
    }

    body.innerHTML = `
        ${partySelectorHtml}
        ${activePartyDetailsHtml}

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="party-panel-box">
                <div style="font-weight: bold; color: var(--primary-red); font-size: 0.88rem; margin-bottom: 8px;">Create New Party</div>
                <div class="builder-group" style="margin-bottom: 8px;">
                    <label>Party Name</label>
                    <input type="text" id="create-party-name" placeholder="e.g. Friday Campaign">
                </div>
                <button type="button" class="btn-sm btn-primary" onclick="window.createNewParty()" style="width: 100%; padding: 6px;">Create Party (as Lore Master)</button>
                <div class="hint" style="margin-top: 6px;">Once friends join, you can also designate any member as Lore Master.</div>
            </div>

            <div class="party-panel-box">
                <div style="font-weight: bold; color: var(--primary-red); font-size: 0.88rem; margin-bottom: 8px;">Join Existing Party</div>
                <div class="builder-group" style="margin-bottom: 8px;">
                    <label>Invite Code</label>
                    <input type="text" id="join-party-code" placeholder="6-character code" style="text-transform: uppercase;">
                </div>
                <button type="button" class="btn-sm btn-primary" onclick="window.joinPartyByCode()" style="width: 100%; padding: 6px;">Join Party</button>
            </div>
        </div>
    `;
}

window.showPartyCopyToast = () => showToast("Invite code copied!");

window.switchActiveParty = function (partyId) {
    selectActiveParty(partyId);
    renderPartyManagerModal();
};

window.createNewParty = async function () {
    if (!currentUser) return;
    const nameInput = document.getElementById("create-party-name");
    const name = nameInput?.value.trim();
    if (!name) {
        alert("Enter a party name.");
        return;
    }

    const partyRef = doc(collection(db, "parties"));
    const code = generateInviteCode();

    await setDoc(partyRef, {
        name,
        inviteCode: code,
        creatorUid: currentUser.uid,
        loreMasterUid: currentUser.uid,
        memberUids: [currentUser.uid],
        createdAt: serverTimestamp()
    });

    await setDoc(doc(db, "inviteCodes", code), {
        partyId: partyRef.id,
        partyName: name,
        creatorUid: currentUser.uid
    });

    await setDoc(doc(db, "parties", partyRef.id, "members", currentUser.uid), {
        uid: currentUser.uid,
        displayName: currentProfile?.displayName || currentUser.displayName || "Lore Master",
        email: currentUser.email || "",
        activeCharId: currentCloudCharId || null,
        activeCharName: document.getElementById("char-name")?.value.trim() || "",
        joinedAt: serverTimestamp()
    });

    selectActiveParty(partyRef.id);
    showToast(`Created party "${name}" (Code: ${code})`);
    renderPartyManagerModal();
};

window.joinPartyByCode = async function () {
    if (!currentUser) return;
    const codeInput = document.getElementById("join-party-code");
    const code = codeInput?.value.trim().toUpperCase();
    if (!code) {
        alert("Enter an invite code.");
        return;
    }

    try {
        const codeSnap = await getDoc(doc(db, "inviteCodes", code));
        if (!codeSnap.exists()) {
            alert("Invalid invite code. Check with your Lore Master.");
            return;
        }
        const { partyId, partyName } = codeSnap.data();

        if (myParties.some(p => p.id === partyId)) {
            selectActiveParty(partyId);
            renderPartyManagerModal();
            showToast(`Switched to "${partyName}"`);
            return;
        }

        await updateDoc(doc(db, "parties", partyId), {
            memberUids: arrayUnion(currentUser.uid),
            lastJoinCode: code
        });

        await setDoc(doc(db, "parties", partyId, "members", currentUser.uid), {
            uid: currentUser.uid,
            displayName: currentProfile?.displayName || currentUser.displayName || "Adventurer",
            email: currentUser.email || "",
            activeCharId: currentCloudCharId || null,
            activeCharName: document.getElementById("char-name")?.value.trim() || "",
            joinedAt: serverTimestamp()
        });

        if (currentCloudCharId) {
            const charName = document.getElementById("char-name")?.value.trim() || "Unnamed Character";
            await linkCurrentCharacterToParty(partyId, currentCloudCharId, charName, window.exportCharacterData(false));
        }

        selectActiveParty(partyId);
        showToast(`Joined party "${partyName}"!`);
        renderPartyManagerModal();
    } catch (err) {
        alert("Could not join party: " + err.message);
    }
};

window.designateLoreMaster = async function (targetUid, targetName) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!confirm(`Designate "${targetName}" as the new Lore Master for "${party.name}"?\n\nThey will be able to inspect all player sheets and push r items to the party.`)) return;

    await updateDoc(doc(db, "parties", party.id), {
        loreMasterUid: targetUid
    });
    showToast(`${targetName} is now the Lore Master!`);
};

window.kickPartyMember = async function (targetUid, targetName) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!confirm(`Remove "${targetName}" from "${party.name}"?`)) return;

    if (inspectingPlayer?.uid === targetUid) {
        await window.exitInspectPlayerSheet();
    }
    await deleteDoc(doc(db, "parties", party.id, "sheets", targetUid)).catch(() => {});
    await deleteDoc(doc(db, "parties", party.id, "members", targetUid));
    await updateDoc(doc(db, "parties", party.id), {
        memberUids: arrayRemove(targetUid)
    });
    showToast(`Removed ${targetName} from the party.`);
};

window.leaveActiveParty = async function () {
    const party = getActiveParty();
    if (!party || !currentUser) return;
    if (party.loreMasterUid === currentUser.uid) {
        alert("Designate another member as Lore Master before leaving, or delete the party.");
        return;
    }
    if (!confirm(`Leave party "${party.name}"?`)) return;

    await deleteDoc(doc(db, "parties", party.id, "sheets", currentUser.uid)).catch(() => {});
    await deleteDoc(doc(db, "parties", party.id, "members", currentUser.uid));
    await updateDoc(doc(db, "parties", party.id), {
        memberUids: arrayRemove(currentUser.uid)
    });
    selectActiveParty(null);
    renderPartyManagerModal();
};

window.deleteActiveParty = async function () {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!confirm(`Permanently delete party "${party.name}" and all its shared Bazaar items?`)) return;

    if (inspectingPlayer) {
        await window.exitInspectPlayerSheet();
    }

    const partyId = party.id;
    if (party.inviteCode) {
        await deleteDoc(doc(db, "inviteCodes", party.inviteCode)).catch(() => {});
    }
    const sheetsSnap = await getDocs(collection(db, "parties", partyId, "sheets"));
    for (const d of sheetsSnap.docs) await deleteDoc(d.ref);

    const itemsSnap = await getDocs(collection(db, "parties", partyId, "customItems"));
    for (const d of itemsSnap.docs) await deleteDoc(d.ref);

    const msgsSnap = await getDocs(collection(db, "parties", partyId, "messages")).catch(() => ({ docs: [] }));
    for (const d of msgsSnap.docs) await deleteDoc(d.ref).catch(() => {});
    const groupsSnap = await getDocs(collection(db, "parties", partyId, "chatGroups")).catch(() => ({ docs: [] }));
    for (const d of groupsSnap.docs) await deleteDoc(d.ref).catch(() => {});

    const combatMapSnap = await getDocs(collection(db, "parties", partyId, "combatMap")).catch(() => ({ docs: [] }));
    for (const sub of ["objects", "groups", "notes"]) {
        const subSnap = await getDocs(collection(db, "parties", partyId, "combatMap", "meta", sub)).catch(() => ({ docs: [] }));
        for (const d of subSnap.docs) await deleteDoc(d.ref).catch(() => {});
    }
    for (const d of combatMapSnap.docs) await deleteDoc(d.ref).catch(() => {});

    const membersSnap = await getDocs(collection(db, "parties", partyId, "members"));
    for (const d of membersSnap.docs) await deleteDoc(d.ref);

    await deleteDoc(doc(db, "parties", partyId));
    selectActiveParty(null);
    renderPartyManagerModal();
    showToast("Party deleted.");
};

window.regeneratePartyCode = async function () {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const oldCode = party.inviteCode;
    const newCode = generateInviteCode();

    await setDoc(doc(db, "inviteCodes", newCode), {
        partyId: party.id,
        partyName: party.name,
        creatorUid: currentUser.uid
    });
    await updateDoc(doc(db, "parties", party.id), {
        inviteCode: newCode
    });
    if (oldCode) {
        await deleteDoc(doc(db, "inviteCodes", oldCode)).catch(() => {});
    }
    showToast(`New invite code: ${newCode}`);
    renderPartyManagerModal();
};

// =========================================================================
// 9. LORE MASTER: INSPECT PLAYER SHEET (LIVE READ-ONLY)
// =========================================================================
window.inspectPlayerSheet = async function (playerUid, playerName) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const sheetRef = doc(db, "parties", party.id, "sheets", playerUid);
    const snap = await getDoc(sheetRef);
    if (!snap.exists() || !snap.data()?.data) {
        alert(`${playerName} hasn't synced a character sheet to this party yet.`);
        return;
    }

    if (!inspectingPlayer) {
        lmSheetBackup = {
            charId: currentCloudCharId,
            saveName: document.getElementById("save-char-name")?.value || "",
            data: cloneClean(window.exportCharacterData(false)),
            lastJson: lastCloudSavedJson
        };
    }

    if (unsubInspectSheet) {
        unsubInspectSheet();
        unsubInspectSheet = null;
    }

    inspectingPlayer = { uid: playerUid, displayName: playerName };
    document.body.classList.add("lm-inspecting-mode");
    window.closePartyManager();

    const banner = document.getElementById("lm-inspect-banner");
    if (banner) banner.style.display = "flex";

    unsubInspectSheet = onSnapshot(sheetRef, (docSnap) => {
        if (!docSnap.exists()) {
            window.exitInspectPlayerSheet();
            return;
        }
        const payload = docSnap.data();
        const label = document.getElementById("lm-inspect-label");
        const timeStr = payload.updatedAtMs ? ` (Synced ${new Date(payload.updatedAtMs).toLocaleTimeString()})` : "";
        if (label) {
            label.textContent = `Inspecting ${playerName}'s Sheet: ${payload.charName || "Unnamed"} — Read-Only${timeStr}`;
        }
        if (payload.data) {
            window.importCharacterData(payload.data, { silent: true });
        }
    });
};

window.exitInspectPlayerSheet = async function () {
    if (unsubInspectSheet) {
        unsubInspectSheet();
        unsubInspectSheet = null;
    }
    inspectingPlayer = null;
    document.body.classList.remove("lm-inspecting-mode");

    const banner = document.getElementById("lm-inspect-banner");
    if (banner) banner.style.display = "none";

    if (lmSheetBackup) {
        currentCloudCharId = lmSheetBackup.charId;
        const saveNameEl = document.getElementById("save-char-name");
        if (saveNameEl) saveNameEl.value = lmSheetBackup.saveName;
        window.importCharacterData(lmSheetBackup.data, { silent: true });
        lastCloudSavedJson = lmSheetBackup.lastJson;
        lmSheetBackup = null;
    }
    updateAccountBarUI();
};

function blockInspectEdits(e) {
    if (!document.body.classList.contains("lm-inspecting-mode")) return;
    const target = e.target;
    if (!target.closest(".tab-content")) return;
    if (target.closest(".skill-header, summary, button[onclick*='toggleCreationCardSkills'], .locus-mods-toggle")) return;
    if (target.matches("input, select, textarea, button") ||
        target.closest("button, select, input, textarea, [onclick*='addBazaarListItemToCart']")) {
        e.preventDefault();
        e.stopPropagation();
    }
}
document.addEventListener("click", blockInspectEdits, true);
document.addEventListener("input", blockInspectEdits, true);
document.addEventListener("change", blockInspectEdits, true);

// =========================================================================
// 10. LORE MASTER: PUSH CUSTOM BAZAAR ITEMS TO PARTY
// =========================================================================
window.applyPartyCustomItemsToRegistries = function () {
    const regs = getRegistries();

    Object.values(regs).forEach(reg => {
        if (!reg) return;
        Object.keys(reg).forEach(k => {
            if (reg[k]?.isPartyCustom) delete reg[k];
        });
    });

    const treeReg = window.customSkillTreesRegistry || regs.custom_skill_tree;
    if (treeReg) {
        Object.keys(treeReg).forEach(k => {
            if (treeReg[k]?.isPartyCustom) delete treeReg[k];
        });
    }

    const creatureReg = window.customCreaturesRegistry;
    if (creatureReg) {
        Object.keys(creatureReg).forEach(k => {
            if (creatureReg[k]?.isPartyCustom) delete creatureReg[k];
        });
    }

    const encChartReg = window.customEncounterChartsRegistry;
    if (encChartReg) {
        Object.keys(encChartReg).forEach(k => {
            if (encChartReg[k]?.isPartyCustom) delete encChartReg[k];
        });
    }
    const ethnosReg = window.customEthnosRegistry;
    if (ethnosReg) {
        Object.keys(ethnosReg).forEach(k => {
            if (ethnosReg[k]?.isPartyCustom) delete ethnosReg[k];
        });
    }

    const deityReg = window.customDeitiesRegistry;
    if (deityReg) {
        Object.keys(deityReg).forEach(k => {
            if (deityReg[k]?.isPartyCustom) delete deityReg[k];
        });
    }

    if (Array.isArray(window.houseRulesData)) {
        window.houseRulesData = window.houseRulesData.filter(sec => sec && !sec.isPartyCustom);
    }

    partyCustomItemsMap.forEach((docData, key) => {
        if (!docData.entry) return;

        if (docData.registryType === "skill_tree") {
            if (treeReg) {
                treeReg[key] = {
                    ...cloneClean(docData.entry),
                    isCustom: true,
                    isPartyCustom: true
                };
            }
            return;
        }

        if (docData.registryType === "creature") {
            if (creatureReg) {
                creatureReg[key] = {
                    ...cloneClean(docData.entry),
                    isCustom: true,
                    isPartyCustom: true
                };
            }
            return;
        }

        if (docData.registryType === "encounter_chart") {
            if (encChartReg && docData.entry?.regionName) {
                encChartReg[docData.entry.regionName] = {
                    ...cloneClean(docData.entry),
                    isCustom: true,
                    isPartyCustom: true
                };
            }
            return;
        }

        if (docData.registryType === "ethnos") {
            if (ethnosReg) {
                ethnosReg[key] = {
                    ...cloneClean(docData.entry),
                    isCustom: true,
                    isPartyCustom: true
                };
            }
            return;
        }

        if (docData.registryType === "deity") {
            if (deityReg) {
                deityReg[key] = {
                    ...cloneClean(docData.entry),
                    isCustom: true,
                    isPartyCustom: true
                };
            }
            return;
        }

        if (docData.registryType === "house_rules") {
            if (!Array.isArray(window.houseRulesData)) window.houseRulesData = [];
            const partySections = (docData.entry.sections || []).map(sec => ({
                ...cloneClean(sec),
                isPartyCustom: true
            }));
            window.houseRulesData = [...partySections, ...window.houseRulesData];
            return;
        }

        const targetReg = regs[docData.registryType];
        if (!targetReg) return;

        if (docData.subProfiles && regs.item) {
            Object.entries(docData.subProfiles).forEach(([subKey, subObj]) => {
                regs.item[subKey] = {
                    ...cloneClean(subObj),
                    isCustomSubProfile: true,
                    isPartyCustom: true
                };
            });
        }

        targetReg[key] = {
            ...cloneClean(docData.entry),
            isCustom: true,
            isPartyCustom: true
        };
    });

    if (typeof window.rebuildCustomSkillTreesInRegistries === "function") {
        window.rebuildCustomSkillTreesInRegistries({ skipSheetRecalc: true });
    }
    if (typeof window.rebuildCustomEthnosInRegistries === "function") {
        window.rebuildCustomEthnosInRegistries({ skipSheetRecalc: true });
    }
    if (typeof window.rebuildCustomEncounterChartsInRegistries === "function") {
        window.rebuildCustomEncounterChartsInRegistries({ skipCreatureSync: true, skipUiRefresh: true });
    }
    if (typeof window.rebuildCustomDeitiesInRegistries === "function") {
        window.rebuildCustomDeitiesInRegistries({ skipSheetRecalc: true });
    }
    if (typeof window.rebuildCustomCreaturesInRegistries === "function") {
        window.rebuildCustomCreaturesInRegistries({ skipUiRefresh: true });
    }
};

function refreshBazaarAndGearUI() {
    if (typeof window.generateBazaarTab === "function") window.generateBazaarTab();
    if (typeof window.populateGearDropdowns === "function") window.populateGearDropdowns();
    if (typeof window.populateWornEnchantmentDropdowns === "function") window.populateWornEnchantmentDropdowns();
    if (typeof window.generateSkillCodex === "function") window.generateSkillCodex();
    if (typeof window.rebuildCustomCreaturesInRegistries === "function") window.rebuildCustomCreaturesInRegistries();
    if (typeof window.renderHouseRulesAccordion === "function") window.renderHouseRulesAccordion();
    if (typeof window.calculateSheet === "function") window.calculateSheet();
}

window.onCustomRegistryEntrySaved = async function (regType, key) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const targetReg = getRegistryForType(regType);
    const entry = targetReg?.[key];
    if (!entry) return;

    const registryType = ["item", "weapon", "armor", "shield"].includes(regType) ? "item" : regType;
    const subProfiles = {};
    if ((regType === "weapon" || regType === "shield") && Array.isArray(entry.includes)) {
        const itemReg = getRegistries().item;
        entry.includes.forEach(subKey => {
            if (itemReg[subKey]) {
                subProfiles[subKey] = cloneClean(itemReg[subKey]);
            }
        });
    }

    entry.isPartyCustom = true;
    await setDoc(doc(db, "parties", party.id, "customItems", key), {
        key,
        registryType,
        creatorKind: regType,
        entry: cloneClean(entry),
        subProfiles,
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed "${entry.name}" to ${party.name}!`);
};

window.onCustomRegistryEntryDeleted = async function (regType, entryKey) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!partyCustomItemsMap.has(entryKey)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", entryKey));
    showToast("Removed custom item from party Bazaar.");
};

window.pushAllLocalCustomItemsToParty = async function () {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const regs = getRegistries();
    let pushedCount = 0;

    for (const [regType, reg] of Object.entries(regs)) {
        if (!reg || regType === "custom_skill_tree") continue;
        for (const [key, entry] of Object.entries(reg)) {
            if (!entry || entry.isCustomSubProfile) continue;
            const isCreatorItem = (regType === "item")
                ? (key.startsWith("custom_entry_") && entry.isCustom)
                : Boolean(entry.isCustom);

            if (!isCreatorItem) continue;

            const subProfiles = {};
            if (regType === "item" && Array.isArray(entry.includes)) {
                entry.includes.forEach(subKey => {
                    if (regs.item[subKey]) subProfiles[subKey] = cloneClean(regs.item[subKey]);
                });
            }

            entry.isPartyCustom = true;
            await setDoc(doc(db, "parties", party.id, "customItems", key), {
                key,
                registryType: regType,
                creatorKind: entry.creatorKind || regType,
                entry: cloneClean(entry),
                subProfiles,
                pushedByUid: currentUser.uid,
                pushedByName: currentProfile?.displayName || "Lore Master",
                updatedAt: serverTimestamp()
            });
            pushedCount++;
        }
    }

    showToast(pushedCount > 0 ? `Pushed ${pushedCount} custom item(s) to ${party.name}!` : "No custom Bazaar items found to push.");
};

window.onCustomSkillTreeSaved = async function (treeId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const tree = window.customSkillTreesRegistry?.[treeId];
    if (!tree) return;

    tree.isPartyCustom = true;
    await setDoc(doc(db, "parties", party.id, "customItems", treeId), {
        key: treeId,
        registryType: "skill_tree",
        creatorKind: tree.kind || "common",
        entry: cloneClean(tree),
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed skill tree "${tree.name}" to ${party.name}!`);
};

window.onCustomSkillTreeDeleted = async function (treeId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!partyCustomItemsMap.has(treeId)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", treeId));
    showToast("Removed custom skill tree from party.");
};

window.pushAllLocalCustomSkillTreesToParty = async function () {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const treeReg = window.customSkillTreesRegistry || {};
    let pushedCount = 0;

    for (const [treeId, tree] of Object.entries(treeReg)) {
        if (!tree || !tree.name) continue;
        tree.isPartyCustom = true;
        await setDoc(doc(db, "parties", party.id, "customItems", treeId), {
            key: treeId,
            registryType: "skill_tree",
            creatorKind: tree.kind || "common",
            entry: cloneClean(tree),
            pushedByUid: currentUser.uid,
            pushedByName: currentProfile?.displayName || "Lore Master",
            updatedAt: serverTimestamp()
        });
        pushedCount++;
    }

    showToast(pushedCount > 0 ? `Pushed ${pushedCount} custom skill tree(s) to ${party.name}!` : "No custom skill trees found to push.");
};

window.onCustomCreatureSaved = async function (creatureId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const creature = window.customCreaturesRegistry?.[creatureId];
    if (!creature) return;

    creature.isPartyCustom = true;
    await setDoc(doc(db, "parties", party.id, "customItems", creatureId), {
        key: creatureId,
        registryType: "creature",
        creatorKind: creature.category || "Beast",
        entry: cloneClean(creature),
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed creature "${creature.name}" to ${party.name}!`);
};

window.onCustomCreatureDeleted = async function (creatureId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!partyCustomItemsMap.has(creatureId)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", creatureId));
    showToast("Removed custom creature from party.");
};

window.onCustomEncounterChartSaved = async function (regionName) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const chart = window.customEncounterChartsRegistry?.[regionName];
    if (!chart) return;

    chart.isPartyCustom = true;
    const docKey = `enc_chart_${regionName.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`;
    await setDoc(doc(db, "parties", party.id, "customItems", docKey), {
        key: docKey,
        registryType: "encounter_chart",
        creatorKind: "encounter_chart",
        entry: cloneClean(chart),
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed Encounter Chart "${regionName}" to ${party.name}!`);
};

window.onCustomEncounterChartDeleted = async function (regionName) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const docKey = `enc_chart_${regionName.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`;
    if (!partyCustomItemsMap.has(docKey)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", docKey));
    showToast(`Removed custom Encounter Chart "${regionName}" from party.`);
};

window.onCustomEthnosSaved = async function (ethnosId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const ethnos = window.customEthnosRegistry?.[ethnosId];
    if (!ethnos) return;

    ethnos.isPartyCustom = true;
    await setDoc(doc(db, "parties", party.id, "customItems", ethnosId), {
        key: ethnosId,
        registryType: "ethnos",
        creatorKind: ethnos.tier || "non_native",
        entry: cloneClean(ethnos),
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed Ethnos "${ethnos.name}" to ${party.name}!`);
};

window.onCustomEthnosDeleted = async function (ethnosId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!partyCustomItemsMap.has(ethnosId)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", ethnosId));
    showToast("Removed custom Ethnos from party.");
};

window.onCustomDeitySaved = async function (deityId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const deity = window.customDeitiesRegistry?.[deityId];
    if (!deity) return;

    deity.isPartyCustom = true;
    await setDoc(doc(db, "parties", party.id, "customItems", deityId), {
        key: deityId,
        registryType: "deity",
        creatorKind: "deity",
        entry: cloneClean(deity),
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed Deity "${deity.name}" to ${party.name}!`);
};

window.onCustomDeityDeleted = async function (deityId) {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;
    if (!partyCustomItemsMap.has(deityId)) return;

    await deleteDoc(doc(db, "parties", party.id, "customItems", deityId));
    showToast("Removed custom Deity from party.");
};

window.onHouseRulesSaved = async function () {
    const party = getActiveParty();
    if (!party || !window.isUserPartyLoreMaster()) return;

    const sections = (window.houseRulesData || []).map(sec => ({
        ...cloneClean(sec),
        isPartyCustom: true
    }));

    await setDoc(doc(db, "parties", party.id, "customItems", "house_rules"), {
        key: "house_rules",
        registryType: "house_rules",
        creatorKind: "house_rules",
        entry: { name: "House Rules", sections },
        pushedByUid: currentUser.uid,
        pushedByName: currentProfile?.displayName || "Lore Master",
        updatedAt: serverTimestamp()
    });

    showToast(`Pushed House Rules to ${party.name}!`);
};

function renderSkillTreeLMStatusBanner() {
    const panel = document.getElementById("custom-skill-tree-creator-panel");
    if (!panel) return;

    let banner = document.getElementById("skill-tree-party-status-banner");
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "skill-tree-party-status-banner";
        banner.style.cssText = "padding: 8px 10px; margin-bottom: 10px; border-radius: 4px; font-size: 0.8rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; border: 1px dashed var(--border-dark); background-color: var(--bg-cream); color: var(--text-muted);";
        const firstChild = panel.firstElementChild;
        if (firstChild && firstChild.nextSibling) {
            panel.insertBefore(banner, firstChild.nextSibling);
        } else {
            panel.appendChild(banner);
        }
    }

    const party = getActiveParty();
    if (!party) {
        banner.style.display = "none";
        return;
    }

    banner.style.display = "flex";
    if (window.isUserPartyLoreMaster()) {
        banner.style.backgroundColor = "#fdf3e1";
        banner.style.color = "#5c1d1d";
        banner.style.borderColor = "#d97706";
        banner.innerHTML = `
            <span>Skill trees you create push automatically to all party members.</span>
        `;
    } else {
        banner.style.backgroundColor = "var(--bg-cream)";
        banner.style.color = "var(--text-muted)";
        banner.style.borderColor = "var(--border-dark)";
        banner.innerHTML = `
            <span>Skill trees you create here stay local to your sheet.</span>
        `;
    }
}

function renderGenericPartyBanner(panelId, bannerId, lmText, playerText) {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    let banner = document.getElementById(bannerId);
    if (!banner) {
        banner = document.createElement("div");
        banner.id = bannerId;
        banner.style.cssText = "padding: 8px 10px; margin-bottom: 10px; border-radius: 4px; font-size: 0.8rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; border: 1px dashed var(--border-dark); background-color: var(--bg-cream); color: var(--text-muted);";
        const firstChild = panel.firstElementChild;
        if (firstChild && firstChild.nextSibling) {
            panel.insertBefore(banner, firstChild.nextSibling);
        } else {
            panel.appendChild(banner);
        }
    }

    const party = getActiveParty();
    if (!party) {
        banner.style.display = "none";
        return;
    }

    banner.style.display = "flex";
    if (window.isUserPartyLoreMaster()) {
        banner.style.backgroundColor = "#fdf3e1";
        banner.style.color = "#5c1d1d";
        banner.style.borderColor = "#d97706";
        banner.innerHTML = `<span>${lmText}</span>`;
    } else {
        banner.style.backgroundColor = "var(--bg-cream)";
        banner.style.color = "var(--text-muted)";
        banner.style.borderColor = "var(--border-dark)";
        banner.innerHTML = `<span>${playerText}</span>`;
    }
}

function renderBazaarLMStatusBanner() {
    const panel = document.getElementById("custom-item-creator-panel");
    if (!panel) return;

    let banner = document.getElementById("bazaar-party-status-banner");
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "bazaar-party-status-banner";
        const firstChild = panel.firstElementChild;
        if (firstChild && firstChild.nextSibling) {
            panel.insertBefore(banner, firstChild.nextSibling);
        } else {
            panel.appendChild(banner);
        }
    }

    const party = getActiveParty();
    if (!party) {
        banner.style.display = "none";
        banner.className = "";
        renderSkillTreeLMStatusBanner();
        return;
    }

    banner.style.display = "flex";
    if (window.isUserPartyLoreMaster()) {
        banner.className = "is-lm";
        banner.innerHTML = `
            <span>Items you create push automatically to all party members.</span>
        `;
    } else {
        banner.className = "";
        banner.innerHTML = `
            <span>Items you create here stay local to your sheet.</span>
        `;
    }
    renderSkillTreeLMStatusBanner();
    renderGenericPartyBanner("custom-creature-creator-panel", "creature-party-status-banner",
    "Creatures you create push automatically to all party members.",
    "Creatures you create here stay local to your sheet.");
    renderGenericPartyBanner("custom-ethnos-creator-panel", "ethnos-party-status-banner",
    "Ethnoses you create push automatically to all party members.",
    "Ethnoses you create here stay local to your sheet.");
    renderGenericPartyBanner("custom-deity-creator-panel", "deity-party-status-banner",
    "Deities you create push automatically to all party members.",
    "Deities you create here stay local to your sheet.");
    renderGenericPartyBanner("house-rules-editor-panel", "house-rules-party-status-banner",
    "House Rules you save push automatically to all party members.",
    "House Rules you create here stay local to your sheet.");
}

// =========================================================================
// 10B. PARTY CHAT SYSTEM (WHOLE PARTY & 1-ON-1 DMs)
// =========================================================================
function getDmThreadId(uidA, uidB) {
    return "dm_" + [uidA, uidB].sort().join("_");
}

function getChatReadStorageKey(partyId) {
    return (currentUser && partyId) ? `cscs_chat_read_${currentUser.uid}_${partyId}` : "";
}

function getChatReadMap(partyId) {
    const key = getChatReadStorageKey(partyId);
    if (!key) return {};
    try {
        return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
        return {};
    }
}

function markThreadRead(threadId) {
    if (!activePartyId || !currentUser) return;
    const map = getChatReadMap(activePartyId);
    map[threadId] = Date.now();
    try {
        localStorage.setItem(getChatReadStorageKey(activePartyId), JSON.stringify(map));
    } catch { /* ignore */ }
}

function getChatClearedStorageKey(partyId) {
    return (currentUser && partyId) ? `cscs_chat_cleared_${currentUser.uid}_${partyId}` : "";
}

function getChatClearedMap(partyId) {
    const key = getChatClearedStorageKey(partyId);
    if (!key) return {};
    try {
        return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
        return {};
    }
}

function setThreadClearedBefore(threadId, ts) {
    if (!activePartyId || !currentUser) return;
    const map = getChatClearedMap(activePartyId);
    map[threadId] = ts;
    try {
        localStorage.setItem(getChatClearedStorageKey(activePartyId), JSON.stringify(map));
    } catch { /* ignore */ }
}

function getAllPartyChatMessages() {
    const byId = new Map();
    partyMessagesGeneral.forEach(m => byId.set(m.id, m));
    partyMessagesDM.forEach(m => byId.set(m.id, m));
    return Array.from(byId.values()).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
}

function getVisibleThreadMessages(threadId) {
    const clearedMap = activePartyId ? getChatClearedMap(activePartyId) : {};
    const clearedBefore = clearedMap[threadId] || 0;
    return getAllPartyChatMessages().filter(m =>
        m.threadId === threadId && (m.createdAtMs || 0) > clearedBefore
    );
}

function getUnreadCountForThread(threadId) {
    if (!currentUser || !activePartyId) return 0;
    if (partyChatOpen && activeChatThread === threadId) return 0;
    const readMap = getChatReadMap(activePartyId);
    const lastRead = readMap[threadId] || 0;
    return getVisibleThreadMessages(threadId).filter(m =>
        m.senderUid !== currentUser.uid &&
        (m.createdAtMs || 0) > lastRead
    ).length;
}

function subscribeToPartyChat(partyId) {
    if (!currentUser || !partyId) return;
    const msgsCol = collection(db, "parties", partyId, "messages");

    chatPartyInitialLoad = true;
    unsubChatParty = onSnapshot(query(msgsCol, where("threadId", "==", "party")), (snapshot) => {
        const prevCount = partyMessagesGeneral.length;
        partyMessagesGeneral = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        if (!chatPartyInitialLoad && partyMessagesGeneral.length > prevCount) {
            const newest = [...partyMessagesGeneral].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0))[0];
            if (newest && newest.senderUid !== currentUser.uid && (!partyChatOpen || activeChatThread !== "party")) {
                showToast(`${newest.senderName || "Party"}: ${newest.text.slice(0, 60)}`);
            }
        }
        chatPartyInitialLoad = false;
        if (partyChatOpen && activeChatThread === "party") markThreadRead("party");
        renderPartyChatUI();
    });

    chatDMInitialLoad = true;
    unsubChatDM = onSnapshot(query(msgsCol, where("participants", "array-contains", currentUser.uid)), (snapshot) => {
        const prevCount = partyMessagesDM.length;
        partyMessagesDM = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        if (!chatDMInitialLoad && partyMessagesDM.length > prevCount) {
            const newest = [...partyMessagesDM].sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0))[0];
            if (newest && newest.senderUid !== currentUser.uid && (!partyChatOpen || activeChatThread !== newest.threadId)) {
                if (newest.threadId?.startsWith("grp_")) {
                    const grp = partyChatGroups.find(g => `grp_${g.id}` === newest.threadId);
                    const grpLabel = grp?.name ? `[${grp.name}] ` : "";
                    showToast(`${grpLabel}${newest.senderName || "Member"}: ${newest.text.slice(0, 60)}`);
                } else {
                    showToast(`DM from ${newest.senderName || "Member"}: ${newest.text.slice(0, 60)}`);
                }
            }
        }
        chatDMInitialLoad = false;
        if (partyChatOpen && activeChatThread !== "party") markThreadRead(activeChatThread);
        renderPartyChatUI();
    });

    const groupsCol = collection(db, "parties", partyId, "chatGroups");
    unsubChatGroups = onSnapshot(query(groupsCol, where("memberUids", "array-contains", currentUser.uid)), (snapshot) => {
        partyChatGroups = snapshot.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (a.name || "").localeCompare(b.name || "", undefined, { sensitivity: "base" }));

        if (activeChatThread.startsWith("grp_")) {
            const stillInGroup = partyChatGroups.some(g => `grp_${g.id}` === activeChatThread);
            if (!stillInGroup) {
                activeChatThread = "party";
                chatGroupEditorState = null;
            }
        }
        renderPartyChatUI();
    });
}

function getGroupFromThreadId(threadId) {
    if (!threadId || !threadId.startsWith("grp_")) return null;
    const grpId = threadId.slice(4);
    return partyChatGroups.find(g => g.id === grpId) || null;
}

window.openPartyChatGroupEditor = function (mode = "create") {
    const party = getActiveParty();
    if (!currentUser || !party) return;

    if (mode === "edit") {
        const grp = getGroupFromThreadId(activeChatThread);
        if (!grp) return;
        chatGroupEditorState = {
            mode: "edit",
            groupId: grp.id,
            name: grp.name || "",
            selectedUids: new Set((grp.memberUids || []).filter(uid => uid !== currentUser.uid))
        };
    } else {
        chatGroupEditorState = {
            mode: "create",
            groupId: null,
            name: "",
            selectedUids: new Set()
        };
    }
    renderPartyChatUI();
};

window.closePartyChatGroupEditor = function () {
    chatGroupEditorState = null;
    renderPartyChatUI();
};

window.togglePartyChatGroupMember = function (uid, isChecked) {
    if (!chatGroupEditorState) return;
    if (isChecked) chatGroupEditorState.selectedUids.add(uid);
    else chatGroupEditorState.selectedUids.delete(uid);
};

window.savePartyChatGroup = async function () {
    const party = getActiveParty();
    if (!currentUser || !party || !chatGroupEditorState) return;

    const nameInput = document.getElementById("party-chat-group-name-input");
    const rawName = nameInput?.value.trim() || "";
    const otherUids = Array.from(chatGroupEditorState.selectedUids)
        .filter(uid => uid !== currentUser.uid && partyMembers.some(m => m.uid === uid));

    if (otherUids.length === 0) {
        alert("Select at least 1 other party member for this group.");
        return;
    }

    const memberUids = [currentUser.uid, ...otherUids];
    let groupName = rawName;
    if (!groupName) {
        const names = memberUids
            .map(uid => partyMembers.find(m => m.uid === uid)?.displayName || "Member")
            .slice(0, 3);
        groupName = names.join(", ") + (memberUids.length > 3 ? ` +${memberUids.length - 3}` : "");
    }

    try {
        if (chatGroupEditorState.mode === "edit" && chatGroupEditorState.groupId) {
            const grpId = chatGroupEditorState.groupId;
            await updateDoc(doc(db, "parties", party.id, "chatGroups", grpId), {
                name: groupName,
                memberUids,
                updatedAtMs: Date.now(),
                updatedAt: serverTimestamp()
            });
            activeChatThread = `grp_${grpId}`;
            showToast(`Updated group "${groupName}"`);
        } else {
            const grpId = `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
            await setDoc(doc(db, "parties", party.id, "chatGroups", grpId), {
                name: groupName,
                memberUids,
                createdByUid: currentUser.uid,
                createdByName: currentProfile?.displayName || currentUser.displayName || "Adventurer",
                createdAtMs: Date.now(),
                updatedAtMs: Date.now(),
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            activeChatThread = `grp_${grpId}`;
            showToast(`Created group "${groupName}"`);
        }
        chatGroupEditorState = null;
        markThreadRead(activeChatThread);
        renderPartyChatUI();
    } catch (err) {
        alert("Failed to save group: " + err.message);
    }
};

window.leavePartyChatGroup = async function (groupId) {
    const party = getActiveParty();
    const grp = partyChatGroups.find(g => g.id === groupId);
    if (!currentUser || !party || !grp) return;
    if (!confirm(`Leave group "${grp.name}"?`)) return;

    try {
        const remaining = (grp.memberUids || []).filter(uid => uid !== currentUser.uid);
        if (remaining.length < 2 && grp.createdByUid === currentUser.uid) {
            await deleteDoc(doc(db, "parties", party.id, "chatGroups", groupId));
        } else {
            await updateDoc(doc(db, "parties", party.id, "chatGroups", groupId), {
                memberUids: arrayRemove(currentUser.uid),
                updatedAtMs: Date.now(),
                updatedAt: serverTimestamp()
            });
        }
        chatGroupEditorState = null;
        if (activeChatThread === `grp_${groupId}`) activeChatThread = "party";
        renderPartyChatUI();
        showToast(`Left group "${grp.name}"`);
    } catch (err) {
        alert("Failed to leave group: " + err.message);
    }
};

window.deletePartyChatGroup = async function (groupId) {
    const party = getActiveParty();
    const grp = partyChatGroups.find(g => g.id === groupId);
    if (!currentUser || !party || !grp) return;
    if (grp.createdByUid !== currentUser.uid) return;
    if (!confirm(`Delete group "${grp.name}" and its messages for all members?`)) return;

    try {
        const threadId = `grp_${groupId}`;
        const msgs = getAllPartyChatMessages().filter(m => m.threadId === threadId);
        await Promise.all(msgs.map(m => deleteDoc(doc(db, "parties", party.id, "messages", m.id)).catch(() => {})));
        await deleteDoc(doc(db, "parties", party.id, "chatGroups", groupId));
        chatGroupEditorState = null;
        if (activeChatThread === threadId) activeChatThread = "party";
        renderPartyChatUI();
        showToast(`Deleted group "${grp.name}"`);
    } catch (err) {
        alert("Failed to delete group: " + err.message);
    }
};

window.togglePartyChat = function (forceOpen) {
    const dock = document.getElementById("party-chat-dock");
    if (!dock) return;
    if (dock.parentElement !== document.body) {
        document.body.appendChild(dock);
    }

    partyChatOpen = typeof forceOpen === "boolean" ? forceOpen : !partyChatOpen;
    dock.classList.toggle("is-open", partyChatOpen);

    const toggleBtn = document.getElementById("party-chat-toggle");
    const panel = document.getElementById("party-chat-panel");
    if (toggleBtn) toggleBtn.style.display = partyChatOpen ? "none" : "flex";
    if (panel) panel.style.display = partyChatOpen ? "flex" : "none";

    try {
        if (partyChatOpen) {
            markThreadRead(activeChatThread);
        }
        renderPartyChatUI();
    } catch (err) {
        console.warn("Party chat render error:", err);
    }

    if (partyChatOpen) {
        setTimeout(() => {
            const feed = document.getElementById("party-chat-messages");
            if (feed) feed.scrollTop = feed.scrollHeight;
            document.getElementById("party-chat-input")?.focus();
        }, 0);
    }
};

(() => {
    const toggleBtn = document.getElementById("party-chat-toggle");
    if (toggleBtn && !toggleBtn.dataset.chatBound) {
        toggleBtn.dataset.chatBound = "1";
        toggleBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.togglePartyChat(true);
        });
    }
    const closeBtn = document.getElementById("party-chat-close-btn");
    if (closeBtn && !closeBtn.dataset.chatBound) {
        closeBtn.dataset.chatBound = "1";
        closeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.togglePartyChat(false);
        });
    }
})();

let partyChatExpanded = false;

window.togglePartyChatExpand = function (forceExpand) {
    const panel = document.getElementById("party-chat-panel");
    const btn = document.getElementById("party-chat-expand-btn");
    if (!panel) return;

    partyChatExpanded = typeof forceExpand === "boolean" ? forceExpand : !partyChatExpanded;
    panel.style.width = "";
    panel.style.height = "";
    panel.classList.toggle("is-expanded", partyChatExpanded);

    if (btn) {
        btn.innerHTML = partyChatExpanded ? "&#10529;" : "&#10530;";
        btn.title = partyChatExpanded ? "Restore Chat Size" : "Expand Chat";
        btn.setAttribute("aria-label", btn.title);
    }
};

window.downloadPartyChatThread = function () {
    const party = getActiveParty();
    if (!currentUser || !party) return;

    const msgs = getVisibleThreadMessages(activeChatThread);
    if (msgs.length === 0) {
        showToast("No messages in this thread to download.");
        return;
    }

    let threadTitle = "Whole Party";
    let headerLabel = "Whole Party";
    const activeGroup = getGroupFromThreadId(activeChatThread);
    if (activeGroup) {
        threadTitle = `Group_${activeGroup.name || "Group"}`;
        const memberNames = (activeGroup.memberUids || [])
            .map(uid => partyMembers.find(m => m.uid === uid)?.displayName || "Member");
        headerLabel = `Group - ${activeGroup.name || "Group"} (${memberNames.join(", ")})`;
    } else if (activeChatThread !== "party") {
        const target = partyMembers.find(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
        threadTitle = `DM_${target?.displayName || "Member"}`;
        headerLabel = `Direct Message - ${target?.displayName || "Member"}`;
    }

    const lines = [
        `Party: ${party.name || "Party"}`,
        `Thread: ${headerLabel}`,
        `Exported: ${new Date().toLocaleString()}`,
        "----------------------------------------",
        ""
    ];

    msgs.forEach(m => {
        const stamp = m.createdAtMs
            ? new Date(m.createdAtMs).toLocaleString([], {
                year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit"
            })
            : "";
        const sender = m.senderUid === currentUser.uid
            ? (currentProfile?.displayName || currentUser.displayName || "You")
            : (m.senderName || "Adventurer");
        const lmSuffix = m.senderIsLM ? " (LM)" : "";
        lines.push(`[${stamp}] ${sender}${lmSuffix}: ${m.text || ""}`);
    });

    const safeParty = (party.name || "party").replace(/[^a-z0-9_-]+/gi, "_");
    const safeThread = threadTitle.replace(/[^a-z0-9_-]+/gi, "_");
    const dateTag = new Date().toISOString().slice(0, 10);
    const filename = `${safeParty}_${safeThread}_${dateTag}.txt`;

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded "${filename}"`);
};

window.clearPartyChatThread = async function () {
    const party = getActiveParty();
    if (!currentUser || !party) return;

    const msgs = getVisibleThreadMessages(activeChatThread);
    if (msgs.length === 0) {
        showToast("This thread is already empty.");
        return;
    }

    const isPartyThread = activeChatThread === "party";
    const activeGroup = getGroupFromThreadId(activeChatThread);
    const isLM = window.isUserPartyLoreMaster();
    const canDeleteForAll = activeGroup
        ? activeGroup.createdByUid === currentUser.uid
        : (!isPartyThread || isLM);

    if (canDeleteForAll) {
        const targetLabel = isPartyThread
            ? "Whole Party"
            : (activeGroup ? `group "${activeGroup.name}"` : "this direct message conversation");
        if (!confirm(`Clear all messages in ${targetLabel}? This will delete them for everyone in the thread.`)) return;

        try {
            await Promise.all(
                msgs.map(m => deleteDoc(doc(db, "parties", party.id, "messages", m.id)))
            );
            setThreadClearedBefore(activeChatThread, Date.now());
            markThreadRead(activeChatThread);
            renderPartyChatUI();
            showToast("Thread cleared.");
        } catch (err) {
            alert("Failed to clear thread: " + err.message);
        }
    } else {
        const scopeName = activeGroup ? `group "${activeGroup.name}"` : "Whole Party chat";
        if (!confirm(`Clear your view of ${scopeName}? (Messages remain visible to other members.)`)) return;
        setThreadClearedBefore(activeChatThread, Date.now());
        markThreadRead(activeChatThread);
        renderPartyChatUI();
        showToast("Cleared your local chat view.");
    }
};

window.selectPartyChatThread = function (threadId) {
    chatGroupEditorState = null;
    activeChatThread = threadId || "party";
    markThreadRead(activeChatThread);
    renderPartyChatUI();
    setTimeout(() => {
        const feed = document.getElementById("party-chat-messages");
        if (feed) feed.scrollTop = feed.scrollHeight;
        document.getElementById("party-chat-input")?.focus();
    }, 0);
};

window.handlePartyChatKeydown = function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        window.sendPartyChatMessage();
    }
};

window.sendPartyChatMessage = async function () {
    const party = getActiveParty();
    if (!currentUser || !party) return;

    const input = document.getElementById("party-chat-input");
    const sendBtn = document.getElementById("party-chat-send-btn");
    const text = input?.value.trim();
    if (!text) return;

    const isPartyThread = activeChatThread === "party";
    const activeGroup = getGroupFromThreadId(activeChatThread);
    let recipientUid = null;
    let participants = ["party"];

    if (activeGroup) {
        const validMemberUids = (activeGroup.memberUids || []).filter(uid =>
            uid === currentUser.uid || partyMembers.some(m => m.uid === uid)
        );
        if (!validMemberUids.includes(currentUser.uid)) validMemberUids.unshift(currentUser.uid);
        participants = Array.from(new Set(validMemberUids));
    } else if (!isPartyThread) {
        const targetMember = partyMembers.find(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
        if (!targetMember) {
            alert("That party member is no longer in the party.");
            window.selectPartyChatThread("party");
            return;
        }
        recipientUid = targetMember.uid;
        participants = [currentUser.uid, recipientUid];
    }

    const senderName = currentProfile?.displayName || currentUser.displayName || "Adventurer";
    const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    if (sendBtn) sendBtn.disabled = true;
    try {
        await setDoc(doc(db, "parties", party.id, "messages", msgId), {
            threadId: activeChatThread,
            senderUid: currentUser.uid,
            senderName,
            senderIsLM: party.loreMasterUid === currentUser.uid,
            recipientUid,
            participants,
            text,
            createdAtMs: Date.now(),
            createdAt: serverTimestamp()
        });
        if (input) {
            input.value = "";
            input.focus();
        }
        markThreadRead(activeChatThread);
    } catch (err) {
        alert("Failed to send message: " + err.message);
    } finally {
        if (sendBtn) sendBtn.disabled = false;
    }
};

function renderPartyChatUI() {
    const party = getActiveParty();
    const partyNameEl = document.getElementById("party-chat-party-name");
    const noPartyEl = document.getElementById("party-chat-no-party");
    const activeWrapEl = document.getElementById("party-chat-active-wrap");
    const totalBadgeEl = document.getElementById("party-chat-total-badge");

    if (!partyNameEl || !noPartyEl || !activeWrapEl) return;

    if (!party || !currentUser) {
        partyNameEl.textContent = "No Party Selected";
        noPartyEl.style.display = "flex";
        activeWrapEl.style.display = "none";
        if (totalBadgeEl) totalBadgeEl.style.display = "none";
        return;
    }

    partyNameEl.textContent = party.name || "Party";
    noPartyEl.style.display = "none";
    activeWrapEl.style.display = "flex";

    // Build thread list: Whole Party + each other party member
    const otherMembers = partyMembers
        .filter(m => m.uid !== currentUser.uid)
        .sort((a, b) => (a.displayName || "").localeCompare(b.displayName || ""));

    let totalUnread = getUnreadCountForThread("party");
    const partyUnread = getUnreadCountForThread("party");

    const threadsEl = document.getElementById("party-chat-threads");
    if (threadsEl) {
        let html = `
            <button type="button" class="party-chat-thread-btn ${!chatGroupEditorState && activeChatThread === "party" ? "active" : ""}" onclick="window.selectPartyChatThread('party')">
                <span class="party-chat-thread-meta">
                    <span class="party-chat-thread-name">Whole Party</span>
                    <span class="party-chat-thread-sub">${partyMembers.length} member${partyMembers.length === 1 ? "" : "s"}</span>
                </span>
                ${partyUnread > 0 ? `<span class="party-chat-unread-badge">${partyUnread}</span>` : ""}
            </button>
            <div class="party-chat-threads-header">
                <div class="party-chat-threads-label">Groups</div>
                <button type="button" class="btn-sm" onclick="window.openPartyChatGroupEditor('create')" title="Create Group Chat" style="padding: 1px 6px; font-size: 0.68rem;">+ New</button>
            </div>
        `;

        if (partyChatGroups.length === 0) {
            html += `<div style="padding: 4px 10px 6px 10px; font-size: 0.7rem; color: var(--text-muted); font-style: italic;">No groups yet.</div>`;
        } else {
            partyChatGroups.forEach(g => {
                const grpThreadId = `grp_${g.id}`;
                const unread = getUnreadCountForThread(grpThreadId);
                totalUnread += unread;
                const count = (g.memberUids || []).length;
                html += `
                    <button type="button" class="party-chat-thread-btn ${!chatGroupEditorState && activeChatThread === grpThreadId ? "active" : ""}" onclick="window.selectPartyChatThread('${grpThreadId}')">
                        <span class="party-chat-thread-meta">
                            <span class="party-chat-thread-name">${escapeHtml(g.name || "Group")}</span>
                            <span class="party-chat-thread-sub">${count} member${count === 1 ? "" : "s"}</span>
                        </span>
                        ${unread > 0 ? `<span class="party-chat-unread-badge">${unread}</span>` : ""}
                    </button>
                `;
            });
        }

        html += `<div class="party-chat-threads-label">Members</div>`;

        if (otherMembers.length === 0) {
            html += `<div style="padding: 6px 10px; font-size: 0.72rem; color: var(--text-muted); font-style: italic;">No other members yet.</div>`;
        } else {
            otherMembers.forEach(m => {
                const dmId = getDmThreadId(currentUser.uid, m.uid);
                const unread = getUnreadCountForThread(dmId);
                totalUnread += unread;
                const isLM = m.uid === party.loreMasterUid;
                const subText = m.activeCharName || (isLM ? "Lore Master" : "Player");
                html += `
                    <button type="button" class="party-chat-thread-btn ${!chatGroupEditorState && activeChatThread === dmId ? "active" : ""}" onclick="window.selectPartyChatThread('${dmId}')">
                        <span class="party-chat-thread-meta">
                            <span class="party-chat-thread-name">${escapeHtml(m.displayName || "Adventurer")}${isLM ? " (LM)" : ""}</span>
                            <span class="party-chat-thread-sub">${escapeHtml(subText)}</span>
                        </span>
                        ${unread > 0 ? `<span class="party-chat-unread-badge">${unread}</span>` : ""}
                    </button>
                `;
            });
        }

        threadsEl.innerHTML = html;
    }

    if (totalBadgeEl) {
        totalBadgeEl.textContent = String(totalUnread);
        totalBadgeEl.style.display = totalUnread > 0 ? "inline-block" : "none";
    }

    // Update active conversation header + group editor or message feed
    const subheaderTitleEl = document.getElementById("party-chat-subheader-title") || document.getElementById("party-chat-subheader");
    const groupEditBtn = document.getElementById("party-chat-group-edit-btn");
    const downloadBtn = document.getElementById("party-chat-download-btn");
    const clearBtn = document.getElementById("party-chat-clear-btn");
    const groupEditorEl = document.getElementById("party-chat-group-editor");
    const messagesEl = document.getElementById("party-chat-messages");
    const composerEl = document.getElementById("party-chat-composer") || document.querySelector(".party-chat-composer");
    const inputEl = document.getElementById("party-chat-input");

    const activeGroup = getGroupFromThreadId(activeChatThread);

    if (chatGroupEditorState && groupEditorEl) {
        if (subheaderTitleEl) {
            subheaderTitleEl.textContent = chatGroupEditorState.mode === "edit" ? "Edit Group" : "Create Group Chat";
        }
        if (groupEditBtn) groupEditBtn.style.display = "none";
        if (downloadBtn) downloadBtn.style.display = "none";
        if (clearBtn) clearBtn.style.display = "none";
        if (messagesEl) messagesEl.style.display = "none";
        if (composerEl) composerEl.style.display = "none";
        groupEditorEl.style.display = "flex";

        const isEdit = chatGroupEditorState.mode === "edit";
        const currentGrp = isEdit ? partyChatGroups.find(g => g.id === chatGroupEditorState.groupId) : null;
        const isCreator = currentGrp?.createdByUid === currentUser.uid;

        const memberChecksHtml = otherMembers.length === 0
            ? `<div class="hint" style="padding: 6px;">No other party members available to add.</div>`
            : otherMembers.map(m => {
                const checked = chatGroupEditorState.selectedUids.has(m.uid);
                const isLM = m.uid === party.loreMasterUid;
                return `
                    <label class="quality-check-item" style="padding: 3px 2px;">
                        <input type="checkbox" ${checked ? "checked" : ""} onchange="window.togglePartyChatGroupMember('${m.uid}', this.checked)">
                        <span>${escapeHtml(m.displayName || "Adventurer")}${isLM ? " (LM)" : ""}</span>
                    </label>
                `;
            }).join("");

        groupEditorEl.innerHTML = `
            <div class="builder-group" style="margin-bottom: 0;">
                <label>Group Name</label>
                <input type="text" id="party-chat-group-name-input" value="${escapeHtml(chatGroupEditorState.name || "")}" placeholder="Optional (auto-named from members if blank)">
            </div>
            <div class="builder-group" style="margin-bottom: 0;">
                <label>Select Party Members (You are included automatically)</label>
                <div class="qualities-checklist" style="grid-template-columns: 1fr; max-height: 180px;">
                    ${memberChecksHtml}
                </div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 4px;">
                <div style="display: flex; gap: 6px;">
                    ${isEdit ? `<button type="button" class="btn-sm btn-danger" onclick="window.leavePartyChatGroup('${chatGroupEditorState.groupId}')">Leave Group</button>` : ""}
                    ${isEdit && isCreator ? `<button type="button" class="btn-sm btn-danger" onclick="window.deletePartyChatGroup('${chatGroupEditorState.groupId}')">Delete</button>` : ""}
                </div>
                <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn-sm" onclick="window.closePartyChatGroupEditor()">Cancel</button>
                    <button type="button" class="btn-sm btn-primary" onclick="window.savePartyChatGroup()">${isEdit ? "Save Group" : "Create Group"}</button>
                </div>
            </div>
        `;
        return;
    }

    if (groupEditorEl) groupEditorEl.style.display = "none";
    if (messagesEl) messagesEl.style.display = "flex";
    if (composerEl) composerEl.style.display = "flex";
    if (downloadBtn) downloadBtn.style.display = "inline-block";
    if (clearBtn) clearBtn.style.display = "inline-block";
    if (groupEditBtn) groupEditBtn.style.display = activeGroup ? "inline-block" : "none";

    if (subheaderTitleEl) {
        if (activeChatThread === "party") {
            subheaderTitleEl.textContent = "Whole Party";
            if (inputEl) inputEl.placeholder = "Message whole party... (Enter to send)";
        } else if (activeGroup) {
            const memberNames = (activeGroup.memberUids || [])
                .map(uid => uid === currentUser.uid ? "You" : (partyMembers.find(m => m.uid === uid)?.displayName || "Member"));
            subheaderTitleEl.textContent = `${activeGroup.name || "Group"} (${memberNames.join(", ")})`;
            if (inputEl) inputEl.placeholder = `Message ${activeGroup.name || "group"}... (Enter to send)`;
        } else {
            const target = otherMembers.find(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
            const targetName = target ? (target.displayName || "Member") : "Member";
            subheaderTitleEl.textContent = `Direct Message: ${targetName}`;
            if (inputEl) inputEl.placeholder = `Message ${targetName}... (Enter to send)`;
        }
    }

    if (messagesEl) {
        const wasNearBottom = (messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight) < 40;
        const threadMsgs = getVisibleThreadMessages(activeChatThread);

        if (threadMsgs.length === 0) {
            messagesEl.innerHTML = `<div style="margin: auto; text-align: center; color: var(--text-muted); font-size: 0.78rem; font-style: italic; padding: 15px;">No messages yet. Say hello!</div>`;
        } else {
            messagesEl.innerHTML = threadMsgs.map(m => {
                const isOwn = m.senderUid === currentUser.uid;
                const timeStr = m.createdAtMs
                    ? new Date(m.createdAtMs).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "";
                const lmTag = m.senderIsLM ? ` <span class="party-badge lm" style="font-size: 0.6rem; padding: 0 4px;">LM</span>` : "";
                return `
                    <div class="party-chat-msg ${isOwn ? "own" : ""}">
                        <div class="party-chat-msg-head">
                            <span class="party-chat-msg-sender">${escapeHtml(isOwn ? "You" : (m.senderName || "Adventurer"))}${lmTag}</span>
                            <span class="party-chat-msg-time">${escapeHtml(timeStr)}</span>
                        </div>
                        <div class="party-chat-msg-text">${escapeHtml(m.text)}</div>
                    </div>
                `;
            }).join("");
            if (wasNearBottom) {
                messagesEl.scrollTop = messagesEl.scrollHeight;
            }
        }
    }
}

// =========================================================================
// 11. ACCOUNT BAR UI
// =========================================================================
function updateAccountBarUI() {
    const userEl = document.getElementById("cloud-user-display");
    const partyEl = document.getElementById("cloud-party-display");
    const syncBtn = document.getElementById("cloud-sync-now-btn");

    if (userEl) {
        userEl.textContent = currentProfile?.displayName || currentUser?.email || "Signed Out";
    }

    const party = getActiveParty();
    if (partyEl) {
        if (!party) {
            partyEl.innerHTML = `<em>None</em>`;
        } else {
            const roleBadge = window.isUserPartyLoreMaster()
                ? `<span class="party-badge lm">Lore Master</span>`
                : `<span class="party-badge">Player</span>`;
            partyEl.innerHTML = `<strong>${escapeHtml(party.name)}</strong> ${roleBadge}`;
        }
    }

    if (syncBtn) {
        syncBtn.style.display = "none";
    }
    renderPartyChatUI();
}

window.CSCSPartyBridge = {
    getContext: () => {
        const party = getActiveParty();
        return {
            currentUid: currentUser ? currentUser.uid : "local_user",
            currentName: currentProfile?.displayName || currentUser?.displayName || "Player",
            inParty: Boolean(party),
            isLoreMaster: Boolean(!party || window.isUserPartyLoreMaster()),
            members: partyMembers.map(m => ({
                uid: m.uid,
                displayName: m.displayName || "Adventurer",
                name: m.displayName || "Adventurer",
                email: m.email || ""
            }))
        };
    }
};

let lastCombatMapRev = "";

function nextCombatRev() {
    const rev = `${currentUser?.uid || "u"}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    sentCombatRevs.add(rev);
    if (sentCombatRevs.size > 200) {
        const first = sentCombatRevs.values().next().value;
        sentCombatRevs.delete(first);
    }
    return rev;
}

function subscribeToCombatMap(partyId) {
    if (!currentUser || !partyId) return;
    const metaRef = doc(db, "parties", partyId, "combatMap", "meta");

    unsubCombatMap = onSnapshot(metaRef, (snap) => {
        if (!snap.exists()) return;
        const d = snap.data();
        if (!d || (d.clientRev && sentCombatRevs.has(d.clientRev))) return;
        isApplyingRemoteCombatMap = true;
        try {
            window.CombatMapAPI?.applyRemoteMeta?.(d);
        } finally {
            isApplyingRemoteCombatMap = false;
        }
    });

    unsubCombatMapObjects = onSnapshot(collection(db, "parties", partyId, "combatMap", "meta", "objects"), (snap) => {
        isApplyingRemoteCombatMap = true;
        try {
            snap.docChanges().forEach(change => {
                const d = change.doc.data();
                if (d?.clientRev && sentCombatRevs.has(d.clientRev)) return;
                if (change.type === "removed") {
                    window.CombatMapAPI?.removeRemoteObject?.(change.doc.id);
                } else {
                    const obj = cloneClean(d);
                    delete obj.clientRev; delete obj.updatedByUid; delete obj.updatedAtMs;
                    window.CombatMapAPI?.upsertRemoteObject?.(obj);
                }
            });
        } finally {
            isApplyingRemoteCombatMap = false;
        }
    });

    unsubCombatMapGroups = onSnapshot(collection(db, "parties", partyId, "combatMap", "meta", "groups"), (snap) => {
        isApplyingRemoteCombatMap = true;
        try {
            snap.docChanges().forEach(change => {
                const d = change.doc.data();
                if (d?.clientRev && sentCombatRevs.has(d.clientRev)) return;
                if (change.type === "removed") {
                    window.CombatMapAPI?.removeRemoteGroup?.(change.doc.id);
                } else {
                    const grp = cloneClean(d);
                    delete grp.clientRev; delete grp.updatedByUid; delete grp.updatedAtMs;
                    window.CombatMapAPI?.upsertRemoteGroup?.(change.doc.id, grp);
                }
            });
        } finally {
            isApplyingRemoteCombatMap = false;
        }
    });

    unsubCombatMapNotes = onSnapshot(collection(db, "parties", partyId, "combatMap", "meta", "notes"), (snap) => {
        isApplyingRemoteCombatMap = true;
        try {
            snap.docChanges().forEach(change => {
                const d = change.doc.data();
                if (d?.clientRev && sentCombatRevs.has(d.clientRev)) return;
                if (change.type === "removed") {
                    window.CombatMapAPI?.removeRemoteNote?.(change.doc.id);
                } else {
                    const note = cloneClean(d);
                    delete note.clientRev; delete note.updatedByUid; delete note.updatedAtMs;
                    window.CombatMapAPI?.upsertRemoteNote?.(note);
                }
            });
        } finally {
            isApplyingRemoteCombatMap = false;
        }
    });
}

window.CombatMapSync = {
    pushMeta: async (meta) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer) return;
        try {
            await setDoc(doc(db, "parties", party.id, "combatMap", "meta"), {
                ...cloneClean(meta),
                clientRev: nextCombatRev(),
                updatedByUid: currentUser.uid,
                updatedAtMs: Date.now()
            });
        } catch (err) { console.warn("Map meta sync error:", err); }
    },
    upsertObjects: async (objs) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !objs?.length) return;
        try {
            const batch = writeBatch(db);
            const rev = nextCombatRev();
            objs.forEach(obj => {
                batch.set(doc(db, "parties", party.id, "combatMap", "meta", "objects", obj.id), {
                    ...cloneClean(obj),
                    clientRev: rev,
                    updatedByUid: currentUser.uid,
                    updatedAtMs: Date.now()
                });
            });
            await batch.commit();
        } catch (err) { console.warn("Map object sync error:", err); }
    },
    deleteObjects: async (ids) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !ids?.length) return;
        try {
            const batch = writeBatch(db);
            ids.forEach(id => batch.delete(doc(db, "parties", party.id, "combatMap", "meta", "objects", id)));
            await batch.commit();
        } catch (err) { console.warn("Map object delete error:", err); }
    },
    upsertGroup: async (groupId, grp) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !groupId) return;
        try {
            await setDoc(doc(db, "parties", party.id, "combatMap", "meta", "groups", groupId), {
                ...cloneClean(grp),
                clientRev: nextCombatRev(),
                updatedByUid: currentUser.uid,
                updatedAtMs: Date.now()
            });
        } catch (err) { console.warn("Map group sync error:", err); }
    },
    deleteGroup: async (groupId) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !groupId) return;
        try {
            await deleteDoc(doc(db, "parties", party.id, "combatMap", "meta", "groups", groupId));
        } catch (err) { console.warn("Map group delete error:", err); }
    },
    upsertNote: async (note) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !note?.id) return;
        try {
            await setDoc(doc(db, "parties", party.id, "combatMap", "meta", "notes", note.id), {
                ...cloneClean(note),
                clientRev: nextCombatRev(),
                updatedByUid: currentUser.uid,
                updatedAtMs: Date.now()
            });
        } catch (err) { console.warn("Map note sync error:", err); }
    },
    deleteNote: async (noteId) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer || !noteId) return;
        try {
            await deleteDoc(doc(db, "parties", party.id, "combatMap", "meta", "notes", noteId));
        } catch (err) { console.warn("Map note delete error:", err); }
    },
    replaceScene: async (sceneData) => {
        const party = getActiveParty();
        if (!currentUser || !party || isApplyingRemoteCombatMap || inspectingPlayer) return;
        try {
            const rev = nextCombatRev();
            const batch = writeBatch(db);
            batch.set(doc(db, "parties", party.id, "combatMap", "meta"), {
                id: sceneData.id,
                name: sceneData.name,
                grid: cloneClean(sceneData.grid),
                background: cloneClean(sceneData.background),
                clientRev: rev,
                updatedByUid: currentUser.uid,
                updatedAtMs: Date.now()
            });

            for (const sub of ["objects", "groups", "notes"]) {
                const snap = await getDocs(collection(db, "parties", party.id, "combatMap", "meta", sub));
                snap.docs.forEach(d => batch.delete(d.ref));
            }
            (sceneData.objects || []).forEach(o => {
                batch.set(doc(db, "parties", party.id, "combatMap", "meta", "objects", o.id), {
                    ...cloneClean(o), clientRev: rev, updatedByUid: currentUser.uid, updatedAtMs: Date.now()
                });
            });
            Object.entries(sceneData.groups || {}).forEach(([gid, g]) => {
                batch.set(doc(db, "parties", party.id, "combatMap", "meta", "groups", gid), {
                    ...cloneClean(g), clientRev: rev, updatedByUid: currentUser.uid, updatedAtMs: Date.now()
                });
            });
            (sceneData.freeNotes || []).forEach(n => {
                batch.set(doc(db, "parties", party.id, "combatMap", "meta", "notes", n.id), {
                    ...cloneClean(n), clientRev: rev, updatedByUid: currentUser.uid, updatedAtMs: Date.now()
                });
            });
            await batch.commit();
        } catch (err) { console.warn("Map replaceScene error:", err); }
    }
};
// =========================================================================
// 12. PRIVATE / PUBLIC CUSTOM REGISTRY LIBRARY ENGINE
// =========================================================================
const LIBRARY_KIND_LABELS = {
    item: "Items & Gear",
    material: "Materials",
    maker: "Makers",
    quality: "Qualities",
    enchantment: "Virtues",
    special_quality: "Special Qualities",
    skill_tree: "Skill Trees",
    creature: "Creatures",
    ethnos: "Ethnoses",
    deity: "Deities",
    encounter_chart: "Encounter Charts",
    house_rules: "House Rules",
    combat_scene: "Combat Map Scenes",
    combat_hex_art: "Combat Map Hex Art",
    combat_background: "Combat Map Backgrounds"
};

function canonicalizeValue(val) {
    if (Array.isArray(val)) return val.map(canonicalizeValue);
    if (val && typeof val === "object") {
        const out = {};
        Object.keys(val).sort().forEach(k => {
            if (val[k] !== undefined) out[k] = canonicalizeValue(val[k]);
        });
        return out;
    }
    return val;
}

function stripVolatileFields(obj, stripKeys) {
    const copy = cloneClean(obj || {});
    stripKeys.forEach(k => delete copy[k]);
    return copy;
}

function computeCanonicalPayload(kind, entry, subProfiles = {}) {
    const volatile = [
        "id", "isCustom", "isPartyCustom", "isCustomTree", "isCustomCreature",
        "isCustomEthnos", "isCustomRace", "isCustomDeityTooltip", "isCustomSubProfile",
        "importedFrom", "contentHash", "updatedAtMs", "pushedByUid", "pushedByName"
    ];
    const clean = stripVolatileFields(entry, volatile);

    if (kind === "item" && Array.isArray(clean.includes)) {
        clean._resolvedProfiles = clean.includes
            .map(subKey => stripVolatileFields(subProfiles?.[subKey] || getRegistries().item?.[subKey] || {}, volatile));
        delete clean.includes;
    }
    if (kind === "house_rules" && Array.isArray(clean.rules)) {
        clean.rules = clean.rules.map(r => stripVolatileFields(r, ["id"]));
    }
    return clean;
}

function computeContentHash(kind, entry, subProfiles = {}) {
    const str = `${kind}::${JSON.stringify(canonicalizeValue(computeCanonicalPayload(kind, entry, subProfiles)))}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        h1 ^= c;
        h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 ^= (c + i) & 0xff;
        h2 = Math.imul(h2, 0x01000193) >>> 0;
    }
    return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}_${str.length}`;
}

function getLocalCustomExportables() {
    const regs = getRegistries();
    const list = [];

    if (regs.item) {
        Object.entries(regs.item).forEach(([key, entry]) => {
            if (!entry || entry.isCustomSubProfile || !key.startsWith("custom_entry_")) return;
            const subProfiles = {};
            if (Array.isArray(entry.includes)) {
                entry.includes.forEach(sk => {
                    if (regs.item[sk]) subProfiles[sk] = cloneClean(regs.item[sk]);
                });
            }
            list.push({
                localKey: `item::${key}`,
                sourceKey: key,
                kind: "item",
                creatorKind: entry.creatorKind || "item",
                title: entry.name || key,
                summary: entry.description || entry.summary || "",
                payload: cloneClean(entry),
                subProfiles,
                contentHash: computeContentHash("item", entry, subProfiles)
            });
        });
    }

    const simpleModRegs = [
        ["material", regs.material],
        ["maker", regs.maker],
        ["quality", regs.quality],
        ["enchantment", regs.enchantment],
        ["special_quality", regs.special_quality]
    ];
    simpleModRegs.forEach(([kind, reg]) => {
        if (!reg) return;
        Object.entries(reg).forEach(([key, entry]) => {
            if (!entry || !entry.isCustom) return;
            list.push({
                localKey: `${kind}::${key}`,
                sourceKey: key,
                kind,
                creatorKind: kind,
                title: entry.name || key,
                summary: entry.description || "",
                payload: cloneClean(entry),
                subProfiles: {},
                contentHash: computeContentHash(kind, entry)
            });
        });
    });

    Object.entries(window.customSkillTreesRegistry || {}).forEach(([key, tree]) => {
        if (!tree || !tree.name) return;
        list.push({
            localKey: `skill_tree::${key}`,
            sourceKey: key,
            kind: "skill_tree",
            creatorKind: tree.kind || "common",
            title: tree.name,
            summary: `${(tree.skills || []).length} level(s) — ${tree.description || ""}`,
            payload: cloneClean(tree),
            subProfiles: {},
            contentHash: computeContentHash("skill_tree", tree)
        });
    });

    Object.entries(window.customCreaturesRegistry || {}).forEach(([key, c]) => {
        if (!c || !c.name) return;
        list.push({
            localKey: `creature::${key}`,
            sourceKey: key,
            kind: "creature",
            creatorKind: c.category || "Beast",
            title: c.name,
            summary: `[${c.category || "Custom"}] Size ${c.size || "B"} — ${c.description || ""}`,
            payload: cloneClean(c),
            subProfiles: {},
            contentHash: computeContentHash("creature", c)
        });
    });

    Object.entries(window.customEthnosRegistry || {}).forEach(([key, e]) => {
        if (!e || !e.name) return;
        list.push({
            localKey: `ethnos::${key}`,
            sourceKey: key,
            kind: "ethnos",
            creatorKind: e.tier || "non_native",
            title: e.name,
            summary: `Native: ${e.nativeLanguage || e.name}${e.description ? ` — ${e.description}` : ""}`,
            payload: cloneClean(e),
            subProfiles: {},
            contentHash: computeContentHash("ethnos", e)
        });
    });

    Object.entries(window.customDeitiesRegistry || {}).forEach(([key, d]) => {
        if (!d || !d.name) return;
        list.push({
            localKey: `deity::${key}`,
            sourceKey: key,
            kind: "deity",
            creatorKind: "deity",
            title: d.name,
            summary: `Wrath: ${d.wrath?.name || "None"} — ${d.description || ""}`,
            payload: cloneClean(d),
            subProfiles: {},
            contentHash: computeContentHash("deity", d)
        });
    });

    Object.entries(window.customEncounterChartsRegistry || {}).forEach(([regionKey, chart]) => {
        if (!chart || !chart.regionName) return;
        list.push({
            localKey: `encounter_chart::${regionKey}`,
            sourceKey: regionKey,
            kind: "encounter_chart",
            creatorKind: "encounter_chart",
            title: chart.regionName,
            summary: "Custom/Modified Region Encounter Chart",
            payload: cloneClean(chart),
            subProfiles: {},
            contentHash: computeContentHash("encounter_chart", chart)
        });
    });

    (window.houseRulesData || []).forEach(sec => {
        if (!sec || !sec.title) return;
        const secKey = sec.id || sec.title;
        list.push({
            localKey: `house_rules::${secKey}`,
            sourceKey: secKey,
            kind: "house_rules",
            creatorKind: "house_rules",
            title: sec.title,
            summary: `${(sec.rules || []).length} rule(s)${sec.description ? ` — ${sec.description}` : ""}`,
            payload: cloneClean(sec),
            subProfiles: {},
            contentHash: computeContentHash("house_rules", sec)
        });
    });

    if (window.CombatMapAPI) {
        (window.CombatMapAPI.getSavedScenes?.() || []).forEach(sc => {
            if (!sc || !sc.name) return;
            list.push({
                localKey: `combat_scene::${sc.id || sc.name}`,
                sourceKey: sc.id || sc.name,
                kind: "combat_scene",
                creatorKind: "combat_scene",
                title: sc.name,
                summary: `${(sc.objects || []).length} hex(es)`,
                payload: cloneClean(sc),
                subProfiles: {},
                contentHash: computeContentHash("combat_scene", sc)
            });
        });

        (window.CombatMapAPI.getImportedHexArt?.() || []).forEach(art => {
            if (!art || !art.name || !art.src) return;
            list.push({
                localKey: `combat_hex_art::${art.id || art.name}`,
                sourceKey: art.id || art.name,
                kind: "combat_hex_art",
                creatorKind: "combat_hex_art",
                title: art.name,
                summary: "Custom Hex Token Art",
                payload: cloneClean(art),
                subProfiles: {},
                contentHash: computeContentHash("combat_hex_art", art)
            });
        });

        (window.CombatMapAPI.getImportedBackgrounds?.() || []).forEach(bg => {
            if (!bg || !bg.name || !bg.src) return;
            list.push({
                localKey: `combat_background::${bg.id || bg.name}`,
                sourceKey: bg.id || bg.name,
                kind: "combat_background",
                creatorKind: "combat_background",
                title: bg.name,
                summary: "Custom Combat Map Background",
                payload: cloneClean(bg),
                subProfiles: {},
                contentHash: computeContentHash("combat_background", bg)
            });
        });
    }

    return list.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
}

function getExistingLocalRecordsForKind(kind) {
    const regs = getRegistries();
    const bridge = window.CSCSBridge || {};
    const hashes = new Set();
    const names = new Set();

    const addCustomHash = (entry, subProfiles = {}) => {
        if (entry?.importedFrom?.contentHash) hashes.add(entry.importedFrom.contentHash);
        hashes.add(computeContentHash(kind, entry, subProfiles));
    };

    if (kind === "item" && regs.item) {
        Object.entries(regs.item).forEach(([k, v]) => {
            if (!v || v.isCustomSubProfile) return;
            if (k === "custom_armor" || k === "custom_shield" || /^custom_weapon_[012](_profile_\d+)?$/.test(k)) return;
            if (v.name) names.add(v.name.trim().toLowerCase());
            if (k.startsWith("custom_entry_")) {
                const subs = {};
                (v.includes || []).forEach(sk => { if (regs.item[sk]) subs[sk] = regs.item[sk]; });
                addCustomHash(v, subs);
            }
        });
    } else if (["material", "maker", "quality", "enchantment", "special_quality"].includes(kind)) {
        const reg = regs[kind];
        if (reg) {
            Object.values(reg).forEach(v => {
                if (!v) return;
                if (v.name) names.add(v.name.trim().toLowerCase());
                if (v.isCustom) addCustomHash(v);
            });
        }
    } else if (kind === "skill_tree") {
        const lists = bridge.treeLists || {};
        [lists.common, lists.guild_cast, lists.rank3].forEach(arr => {
            if (Array.isArray(arr)) arr.forEach(n => names.add(String(n).trim().toLowerCase()));
        });
        Object.values(window.customSkillTreesRegistry || {}).forEach(t => {
            if (t?.name) names.add(t.name.trim().toLowerCase());
            addCustomHash(t);
        });
    } else if (kind === "creature") {
        Object.values(bridge.compendium || {}).forEach(arr => {
            if (Array.isArray(arr)) arr.forEach(c => { if (c?.name) names.add(c.name.trim().toLowerCase()); });
        });
        Object.values(window.customCreaturesRegistry || {}).forEach(c => {
            if (c?.name) names.add(c.name.trim().toLowerCase());
            addCustomHash(c);
        });
    } else if (kind === "ethnos") {
        Object.keys(bridge.ethnosLanguages || {}).forEach(k => names.add(k.trim().toLowerCase()));
        Object.values(window.customEthnosRegistry || {}).forEach(e => {
            if (e?.name) names.add(e.name.trim().toLowerCase());
            addCustomHash(e);
        });
    } else if (kind === "deity") {
        (window._builtinDeityNames || []).forEach(n => names.add(n.trim().toLowerCase()));
        Object.values(window.customDeitiesRegistry || {}).forEach(d => {
            if (d?.name) names.add(d.name.trim().toLowerCase());
            addCustomHash(d);
        });
    } else if (kind === "encounter_chart") {
        Object.keys(bridge.encounterCharts || {}).forEach(k => names.add(k.trim().toLowerCase()));
        Object.keys(bridge.skillEncounterCharts || {}).forEach(k => names.add(k.trim().toLowerCase()));
        Object.values(window.customEncounterChartsRegistry || {}).forEach(ch => {
            if (ch?.regionName) names.add(ch.regionName.trim().toLowerCase());
            addCustomHash(ch);
        });
    } else if (kind === "house_rules") {
        (window.houseRulesData || []).forEach(sec => {
            if (sec?.title) names.add(sec.title.trim().toLowerCase());
            addCustomHash(sec);
        });
    } else if (kind === "combat_scene" && window.CombatMapAPI) {
        (window.CombatMapAPI.getSavedScenes?.() || []).forEach(sc => {
            if (sc?.name) names.add(sc.name.trim().toLowerCase());
            addCustomHash(sc);
        });
    } else if (kind === "combat_hex_art" && window.CombatMapAPI) {
        (window.CombatMapAPI.getImportedHexArt?.() || []).forEach(art => {
            if (art?.name) names.add(art.name.trim().toLowerCase());
            addCustomHash(art);
        });
    } else if (kind === "combat_background" && window.CombatMapAPI) {
        (window.CombatMapAPI.getImportedBackgrounds?.() || []).forEach(bg => {
            if (bg?.name) names.add(bg.name.trim().toLowerCase());
            addCustomHash(bg);
        });
    }

    return { hashes, names };
}

function getEntryStatusAgainstLocal(libEntry) {
    const existing = getExistingLocalRecordsForKind(libEntry.kind);
    const hash = libEntry.contentHash || computeContentHash(libEntry.kind, libEntry.payload, libEntry.subProfiles);
    if (existing.hashes.has(hash)) return "exact";
    const normTitle = (libEntry.title || "").trim().toLowerCase();
    if (normTitle && existing.names.has(normTitle)) return "conflict";
    return "new";
}

function subscribeToMyLibrary() {
    if (!currentUser) return;
    if (unsubMyLibrary) { unsubMyLibrary(); unsubMyLibrary = null; }
    unsubMyLibrary = onSnapshot(collection(db, "libraries", currentUser.uid, "entries"), (snap) => {
        myLibraryEntries = snap.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));
        const modal = document.getElementById("library-manager-modal");
        if (modal && modal.style.display === "flex") {
            renderLibraryManagerBody();
        }
    });
}

async function syncMyLibraryIndexDoc() {
    if (!currentUser) return;
    const ownerName = currentProfile?.displayName || currentUser.displayName || "Adventurer";
    const publicCount = myLibraryEntries.filter(e => e.visibility === "public").length;
    await setDoc(doc(db, "libraries", currentUser.uid), {
        ownerUid: currentUser.uid,
        ownerName,
        ownerNameLower: ownerName.toLowerCase(),
        publicCount,
        totalCount: myLibraryEntries.length,
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp()
    }, { merge: true });
}

window.refreshPublicLibraries = async function () {
    if (!currentUser) return;
    try {
        const libSnap = await getDocs(query(collection(db, "libraries"), where("publicCount", ">", 0)));

        publicLibraryIndex = libSnap.docs
            .map(d => ({ uid: d.id, ...d.data() }))
            .sort((a, b) => (a.ownerName || "").localeCompare(b.ownerName || "", undefined, { sensitivity: "base" }));

        const entrySnaps = await Promise.all(
            publicLibraryIndex.map(lib =>
                getDocs(query(collection(db, "libraries", lib.uid, "entries"), where("visibility", "==", "public")))
            )
        );

        publicLibraryEntries = entrySnaps
            .flatMap(snap => snap.docs.map(d => ({ id: d.id, ...d.data() })))
            .sort((a, b) => (a.title || "").localeCompare(b.title || "", undefined, { sensitivity: "base" }));

        renderLibraryManagerBody();
    } catch (err) {
        console.error("Failed to fetch public libraries:", err);
        showToast("Failed to load public libraries: " + err.message);
    }
};

window.openLibraryManager = function () {
    const modal = document.getElementById("library-manager-modal");
    if (!modal) return;
    if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }
    libraryConflictQueue = null;
    modal.style.display = "flex";
    renderLibraryManagerBody();
    window.refreshPublicLibraries();
};

window.closeLibraryManager = function () {
    const modal = document.getElementById("library-manager-modal");
    if (modal) modal.style.display = "none";
    libraryConflictQueue = null;
};

window.switchLibraryTab = function (tab) {
    libraryActiveTab = tab;
    libraryConflictQueue = null;
    renderLibraryManagerBody();
};

window.setLibraryBrowseView = function (view) {
    libraryBrowseView = view;
    renderLibraryManagerBody();
};

window.filterLibraryByAuthor = function (uid) {
    libraryAuthorFilter = uid || "all";
    libraryBrowseView = "entries";
    renderLibraryManagerBody();
};

window.toggleLibrarySelectEntry = function (entryKey, checked) {
    if (checked) librarySelectedEntryIds.add(entryKey);
    else librarySelectedEntryIds.delete(entryKey);
};

window.toggleLibrarySelectAllVisible = function (checked) {
    const visible = getFilteredBrowseEntries();
    visible.forEach(e => {
        const compositeKey = `${e.ownerUid}::${e.id}`;
        if (checked && getEntryStatusAgainstLocal(e) !== "exact") {
            librarySelectedEntryIds.add(compositeKey);
        } else if (!checked) {
            librarySelectedEntryIds.delete(compositeKey);
        }
    });
    renderLibraryManagerBody();
};

window.togglePublishSelectKey = function (localKey, checked) {
    if (checked) libraryPublishSelectedKeys.add(localKey);
    else libraryPublishSelectedKeys.delete(localKey);
};

window.togglePublishSelectAll = function (checked) {
    const exportables = getLocalCustomExportables();
    libraryPublishSelectedKeys.clear();
    if (checked) exportables.forEach(ex => libraryPublishSelectedKeys.add(ex.localKey));
    renderLibraryManagerBody();
};

function getFilteredBrowseEntries() {
    const poolMap = new Map();
    if (libraryAuthorFilter === currentUser?.uid) {
        myLibraryEntries.forEach(e => poolMap.set(`${e.ownerUid}::${e.id}`, e));
    } else if (libraryAuthorFilter === "my_library") {
        myLibraryEntries.forEach(e => poolMap.set(`${e.ownerUid}::${e.id}`, e));
    } else {
        publicLibraryEntries.forEach(e => poolMap.set(`${e.ownerUid}::${e.id}`, e));
        if (libraryAuthorFilter === "all") {
            myLibraryEntries.forEach(e => poolMap.set(`${e.ownerUid}::${e.id}`, e));
        }
    }

    const q = librarySearchTerm.trim().toLowerCase();
    return Array.from(poolMap.values()).filter(e => {
        if (libraryKindFilter !== "all" && e.kind !== libraryKindFilter) return false;
        if (libraryAuthorFilter !== "all" && libraryAuthorFilter !== "my_library" && e.ownerUid !== libraryAuthorFilter) return false;
        if (q) {
            const hay = `${e.title || ""} ${e.ownerName || ""} ${LIBRARY_KIND_LABELS[e.kind] || e.kind}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    }).sort((a, b) => (a.title || "").localeCompare(b.title || "", undefined, { sensitivity: "base" }));
}

function renderLibraryManagerBody() {
    const body = document.getElementById("library-manager-body");
    if (!body) return;

    if (libraryConflictQueue) {
        renderLibraryConflictModal(body);
        return;
    }

    const tabBar = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
            <div style="display: flex; gap: 6px;">
                <button type="button" class="btn-sm ${libraryActiveTab === "browse" ? "btn-primary" : ""}" onclick="window.switchLibraryTab('browse')" style="padding: 5px 12px;">Browse &amp; Import</button>
                <button type="button" class="btn-sm ${libraryActiveTab === "publish" ? "btn-primary" : ""}" onclick="window.switchLibraryTab('publish')" style="padding: 5px 12px;">My Library (${myLibraryEntries.length})</button>
            </div>
            <div style="display: flex; gap: 6px;">
                <button type="button" class="btn-sm" onclick="window.exportLibraryBundleJSON()" style="padding: 4px 10px;">⬇ Export Local Custom JSON</button>
                <button type="button" class="btn-sm" onclick="document.getElementById('library-json-import-input').click()" style="padding: 4px 10px;">⬆ Import Library JSON</button>
                <input type="file" id="library-json-import-input" accept=".json" style="display: none;" onchange="window.importLibraryBundleJSON(event)">
            </div>
        </div>
    `;

    if (libraryActiveTab === "publish") {
        body.innerHTML = tabBar + renderMyLibraryTabHtml();
    } else {
        body.innerHTML = tabBar + renderBrowseLibraryTabHtml();
    }
}

function renderBrowseLibraryTabHtml() {
    const kindOpts = `<option value="all">All Categories</option>` +
        Object.entries(LIBRARY_KIND_LABELS).map(([k, label]) =>
            `<option value="${k}" ${libraryKindFilter === k ? "selected" : ""}>${escapeHtml(label)}</option>`
        ).join("");

    const authorOpts = [
        `<option value="all" ${libraryAuthorFilter === "all" ? "selected" : ""}>All Public + My Library</option>`,
        `<option value="my_library" ${libraryAuthorFilter === "my_library" ? "selected" : ""}>My Library Only (${myLibraryEntries.length})</option>`,
        ...publicLibraryIndex
            .filter(u => u.uid !== currentUser?.uid)
            .map(u => `<option value="${u.uid}" ${libraryAuthorFilter === u.uid ? "selected" : ""}>${escapeHtml(u.ownerName || "Adventurer")} (${u.publicCount || 0})</option>`)
    ].join("");

    const controlsHtml = `
        <div class="party-panel-box" style="margin-bottom: 12px;">
            <div style="display: grid; grid-template-columns: 2fr 1.2fr 1.2fr auto; gap: 8px; align-items: end; margin-bottom: 8px;">
                <div class="builder-group" style="margin-bottom: 0;">
                    <label>Search Titles or User Names</label>
                    <input type="text" id="library-search-input" value="${escapeHtml(librarySearchTerm)}" oninput="librarySearchTerm = this.value; renderLibraryBrowseResultsOnly();" placeholder="Keyword or author name...">
                </div>
                <div class="builder-group" style="margin-bottom: 0;">
                    <label>Category</label>
                    <select onchange="libraryKindFilter = this.value; renderLibraryManagerBody();">${kindOpts}</select>
                </div>
                <div class="builder-group" style="margin-bottom: 0;">
                    <label>User Library</label>
                    <select onchange="libraryAuthorFilter = this.value; renderLibraryManagerBody();">${authorOpts}</select>
                </div>
                <button type="button" class="btn-sm" onclick="window.refreshPublicLibraries()" style="height: 30px; padding: 0 10px;">Refresh</button>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn-sm ${libraryBrowseView === "entries" ? "btn-primary" : ""}" onclick="window.setLibraryBrowseView('entries')">Entries View</button>
                    <button type="button" class="btn-sm ${libraryBrowseView === "users" ? "btn-primary" : ""}" onclick="window.setLibraryBrowseView('users')">Users View (${publicLibraryIndex.length})</button>
                </div>
                ${window.isUserPartyLoreMaster() ? `
                    <label style="display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: 0.78rem; cursor: pointer;">
                        <input type="checkbox" ${libraryPushToPartyOnImport ? "checked" : ""} onchange="libraryPushToPartyOnImport = this.checked;">
                        <span>Push imported entries to active party (LM)</span>
                    </label>
                ` : ""}
            </div>
        </div>
    `;

    return controlsHtml + `<div id="library-browse-results">${buildBrowseResultsInnerHtml()}</div>`;
}

window.renderLibraryBrowseResultsOnly = function () {
    const el = document.getElementById("library-browse-results");
    if (el) el.innerHTML = buildBrowseResultsInnerHtml();
};

function buildBrowseResultsInnerHtml() {
    if (libraryBrowseView === "users") {
        const q = librarySearchTerm.trim().toLowerCase();
        const users = publicLibraryIndex.filter(u => !q || (u.ownerName || "").toLowerCase().includes(q));
        if (users.length === 0) {
            return `<div class="hint" style="padding: 16px; text-align: center;">No matching public user libraries found.</div>`;
        }
        return `
            <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 360px; overflow-y: auto;">
                ${users.map(u => `
                    <li class="char-list-item" style="gap: 8px; flex-wrap: wrap;">
                        <div>
                            <strong>${escapeHtml(u.ownerName || "Adventurer")}</strong>
                            ${u.uid === currentUser?.uid ? ` <span class="party-badge">You</span>` : ""}
                            <div style="font-size: 0.75rem; color: var(--text-muted);">${u.publicCount || 0} public entr${u.publicCount === 1 ? "y" : "ies"}</div>
                        </div>
                        <div class="char-actions">
                            <button type="button" class="btn-sm" onclick="window.filterLibraryByAuthor('${u.uid}')">Browse Entries</button>
                            <button type="button" class="btn-sm btn-primary" onclick="window.importWholeUserLibrary('${u.uid}')">Import All</button>
                        </div>
                    </li>
                `).join("")}
            </ul>
        `;
    }

    const entries = getFilteredBrowseEntries();
    if (entries.length === 0) {
        return `<div class="hint" style="padding: 16px; text-align: center;">No library entries match your filters.</div>`;
    }

    const rowsHtml = entries.map(e => {
        const compositeKey = `${e.ownerUid}::${e.id}`;
        const status = getEntryStatusAgainstLocal(e);
        const isExact = status === "exact";
        const isConflict = status === "conflict";
        const checked = !isExact && librarySelectedEntryIds.has(compositeKey);
        const visBadge = e.visibility === "private"
            ? `<span class="party-badge" style="margin-left: 4px;">Private</span>`
            : "";
        const statusBadge = isExact
            ? `<span class="party-badge" style="margin-left: 6px;">Already Imported</span>`
            : (isConflict
                ? `<span class="party-badge lm" style="margin-left: 6px;">Same Name (Will Prompt Rename)</span>`
                : "");

        const desc = e.payload?.description || e.payload?.summary || "";
        return `
            <li class="char-list-item" style="gap: 8px; align-items: flex-start;">
                <input type="checkbox" ${checked ? "checked" : ""} ${isExact ? "disabled" : ""} onchange="window.toggleLibrarySelectEntry('${compositeKey}', this.checked)" style="margin-top: 4px;">
                <div style="flex: 1; min-width: 0;">
                    <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 4px;">
                        <strong>${escapeHtml(e.title)}</strong>
                        <span class="party-badge">${escapeHtml(LIBRARY_KIND_LABELS[e.kind] || e.kind)}</span>
                        ${visBadge}
                        ${statusBadge}
                    </div>
                    <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 2px;">
                        By <strong>${escapeHtml(e.ownerName || "Adventurer")}</strong>${desc ? ` — ${escapeHtml(desc.slice(0, 120))}${desc.length > 120 ? "..." : ""}` : ""}
                    </div>
                </div>
                <div class="char-actions" style="flex-shrink: 0;">
                    <button type="button" class="btn-sm ${isExact ? "" : "btn-primary"}" ${isExact ? "disabled" : ""} onclick="window.importSingleLibraryEntry('${e.ownerUid}', '${e.id}')">
                        ${isExact ? "Imported" : "Import"}
                    </button>
                </div>
            </li>
        `;
    }).join("");

    return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 8px;">
            <label style="display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: 0.8rem; cursor: pointer;">
                <input type="checkbox" onchange="window.toggleLibrarySelectAllVisible(this.checked)">
                <span>Select all importable (${entries.filter(e => getEntryStatusAgainstLocal(e) !== "exact").length} new / ${entries.length} shown)</span>
            </label>
            <div style="display: flex; gap: 6px;">
                <button type="button" class="btn-sm btn-primary" onclick="window.importSelectedLibraryEntries()">Import Selected</button>
                <button type="button" class="btn-sm" onclick="window.importAllVisibleLibraryEntries()">Import All Shown</button>
            </div>
        </div>
        <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 350px; overflow-y: auto;">
            ${rowsHtml}
        </ul>
    `;
}

function renderMyLibraryTabHtml() {
    const localExportables = getLocalCustomExportables();
    const myHashes = new Set(myLibraryEntries.map(e => e.contentHash));

    const localRowsHtml = localExportables.length === 0
        ? `<li class="char-list-item" style="justify-content: center; font-style: italic; color: var(--text-muted);">No local custom entries found on your sheet.</li>`
        : localExportables.map(ex => {
            const alreadyInCloud = myHashes.has(ex.contentHash);
            const checked = libraryPublishSelectedKeys.has(ex.localKey);
            return `
                <li class="char-list-item" style="gap: 8px;">
                    <input type="checkbox" ${checked ? "checked" : ""} onchange="window.togglePublishSelectKey('${escapeHtml(ex.localKey)}', this.checked)">
                    <div style="flex: 1; min-width: 0;">
                        <strong>${escapeHtml(ex.title)}</strong>
                        <span class="party-badge" style="margin-left: 4px;">${escapeHtml(LIBRARY_KIND_LABELS[ex.kind] || ex.kind)}</span>
                        ${alreadyInCloud ? `<span class="party-badge" style="margin-left: 4px;">In Cloud Library</span>` : ""}
                        <div style="font-size: 0.72rem; color: var(--text-muted);">${escapeHtml(ex.summary.slice(0, 100))}</div>
                    </div>
                </li>
            `;
        }).join("");

    const cloudRowsHtml = myLibraryEntries.length === 0
        ? `<li class="char-list-item" style="justify-content: center; font-style: italic; color: var(--text-muted);">Your cloud library is empty.</li>`
        : myLibraryEntries.map(e => `
            <li class="char-list-item" style="gap: 8px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 180px;">
                    <strong>${escapeHtml(e.title)}</strong>
                    <span class="party-badge" style="margin-left: 4px;">${escapeHtml(LIBRARY_KIND_LABELS[e.kind] || e.kind)}</span>
                    <span class="party-badge ${e.visibility === "public" ? "lm" : ""}" style="margin-left: 4px;">${e.visibility === "public" ? "Public" : "Private"}</span>
                </div>
                <div class="char-actions">
                    <button type="button" class="btn-sm" onclick="window.toggleMyLibraryEntryVisibility('${e.id}')">Make ${e.visibility === "public" ? "Private" : "Public"}</button>
                    <button type="button" class="btn-sm btn-danger" onclick="window.deleteMyLibraryEntry('${e.id}')">Delete</button>
                </div>
            </li>
        `).join("");

    return `
        <div class="party-panel-box" style="margin-bottom: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                <strong style="color: var(--primary-red);">Export / Publish Local Custom Entries (${localExportables.length})</strong>
                <div style="display: flex; gap: 6px; align-items: center;">
                    <select id="library-publish-visibility" style="padding: 3px 6px; font-size: 0.8rem;">
                        <option value="public">Public (Visible to all players)</option>
                        <option value="private">Private (Only me)</option>
                    </select>
                    <button type="button" class="btn-sm btn-primary" onclick="window.publishSelectedToLibrary()">Export Selected</button>
                    <button type="button" class="btn-sm" onclick="window.publishAllToLibrary()">Export All</button>
                </div>
            </div>
            <label style="display: inline-flex; align-items: center; gap: 6px; margin-bottom: 6px; font-size: 0.78rem; cursor: pointer;">
                <input type="checkbox" onchange="window.togglePublishSelectAll(this.checked)">
                <span>Select all local custom entries</span>
            </label>
            <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 170px; overflow-y: auto;">
                ${localRowsHtml}
            </ul>
        </div>

        <div class="party-panel-box">
            <div style="font-weight: bold; color: var(--primary-red); margin-bottom: 6px;">
                Saved in My Cloud Library (${myLibraryEntries.length})
            </div>
            <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 200px; overflow-y: auto;">
                ${cloudRowsHtml}
            </ul>
        </div>
    `;
}

async function publishExportablesList(exportables, visibility) {
    if (!currentUser || exportables.length === 0) return;
    const ownerName = currentProfile?.displayName || currentUser.displayName || "Adventurer";
    let uploaded = 0;
    let skipped = 0;

    for (const ex of exportables) {
        const dup = myLibraryEntries.find(m => m.contentHash === ex.contentHash);
        if (dup) {
            skipped++;
            continue;
        }
        const sameName = myLibraryEntries.find(m =>
            m.kind === ex.kind && (m.title || "").trim().toLowerCase() === ex.title.trim().toLowerCase()
        );
        let finalTitle = ex.title;
        if (sameName) {
            const renamed = prompt(
                `Your cloud library already has a ${LIBRARY_KIND_LABELS[ex.kind]} named "${ex.title}" with different stats.\nEnter a new name to publish both (or Cancel to skip):`,
                `${ex.title} (v2)`
            );
            if (!renamed || !renamed.trim()) {
                skipped++;
                continue;
            }
            finalTitle = renamed.trim();
        }

        const entryId = `lib_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const payload = cloneClean(ex.payload);
        if (ex.kind === "encounter_chart") payload.regionName = finalTitle;
        else if (ex.kind === "house_rules") payload.title = finalTitle;
        else payload.name = finalTitle;

        const contentHash = computeContentHash(ex.kind, payload, ex.subProfiles);
        await setDoc(doc(db, "libraries", currentUser.uid, "entries", entryId), {
            entryId,
            ownerUid: currentUser.uid,
            ownerName,
            visibility,
            kind: ex.kind,
            creatorKind: ex.creatorKind,
            title: finalTitle,
            titleLower: finalTitle.toLowerCase(),
            sourceKey: ex.sourceKey,
            contentHash,
            payload,
            subProfiles: cloneClean(ex.subProfiles || {}),
            updatedAtMs: Date.now(),
            updatedAt: serverTimestamp()
        });
        uploaded++;
    }

    await syncMyLibraryIndexDoc();
    showToast(`Library export complete: ${uploaded} published, ${skipped} exact duplicate(s) skipped.`);
}

window.publishSelectedToLibrary = async function () {
    const visibility = document.getElementById("library-publish-visibility")?.value || "public";
    const selected = getLocalCustomExportables().filter(ex => libraryPublishSelectedKeys.has(ex.localKey));
    if (selected.length === 0) {
        alert("Select at least one entry to export.");
        return;
    }
    await publishExportablesList(selected, visibility);
    libraryPublishSelectedKeys.clear();
};

window.publishAllToLibrary = async function () {
    const visibility = document.getElementById("library-publish-visibility")?.value || "public";
    const all = getLocalCustomExportables();
    if (all.length === 0) {
        alert("No local custom entries found to export.");
        return;
    }
    await publishExportablesList(all, visibility);
};

window.toggleMyLibraryEntryVisibility = async function (entryId) {
    if (!currentUser) return;
    const entry = myLibraryEntries.find(e => e.id === entryId);
    if (!entry) return;
    const nextVis = entry.visibility === "public" ? "private" : "public";
    await updateDoc(doc(db, "libraries", currentUser.uid, "entries", entryId), {
        visibility: nextVis,
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp()
    });
    entry.visibility = nextVis;
    await syncMyLibraryIndexDoc();
    showToast(`"${entry.title}" is now ${nextVis}.`);
};

window.deleteMyLibraryEntry = async function (entryId) {
    if (!currentUser) return;
    const entry = myLibraryEntries.find(e => e.id === entryId);
    if (!entry || !confirm(`Delete "${entry.title}" from your cloud library?`)) return;
    await deleteDoc(doc(db, "libraries", currentUser.uid, "entries", entryId));
    myLibraryEntries = myLibraryEntries.filter(e => e.id !== entryId);
    await syncMyLibraryIndexDoc();
    showToast(`Deleted "${entry.title}" from library.`);
};

// =========================================================================
// 13. IMPORT PIPELINE (EXACT DEDUP + SAME-NAME RENAME PROMPT)
// =========================================================================
window.importSingleLibraryEntry = function (ownerUid, entryId) {
    const allPool = [...publicLibraryEntries, ...myLibraryEntries];
    const target = allPool.find(e => e.ownerUid === ownerUid && e.id === entryId);
    if (!target) return;
    beginLibraryImportBatch([target]);
};

window.importSelectedLibraryEntries = function () {
    const visible = getFilteredBrowseEntries();
    const chosen = visible.filter(e => librarySelectedEntryIds.has(`${e.ownerUid}::${e.id}`));
    if (chosen.length === 0) {
        alert("Check one or more entries to import.");
        return;
    }
    beginLibraryImportBatch(chosen);
};

window.importAllVisibleLibraryEntries = function () {
    const visible = getFilteredBrowseEntries();
    if (visible.length === 0) return;
    beginLibraryImportBatch(visible);
};

window.importWholeUserLibrary = function (ownerUid) {
    const entries = (ownerUid === currentUser?.uid ? myLibraryEntries : publicLibraryEntries)
        .filter(e => e.ownerUid === ownerUid);
    if (entries.length === 0) {
        alert("No entries found in this user's library.");
        return;
    }
    beginLibraryImportBatch(entries);
};

function beginLibraryImportBatch(rawEntries) {
    const batchSeenHashes = new Set();
    const batchSeenNamesByKind = {};
    const readyEntries = [];
    const conflicts = [];
    let skippedExact = 0;

    rawEntries.forEach(entry => {
        const hash = entry.contentHash || computeContentHash(entry.kind, entry.payload, entry.subProfiles);
        const existing = getExistingLocalRecordsForKind(entry.kind);

        if (existing.hashes.has(hash) || batchSeenHashes.has(hash)) {
            skippedExact++;
            return;
        }
        batchSeenHashes.add(hash);

        if (!batchSeenNamesByKind[entry.kind]) batchSeenNamesByKind[entry.kind] = new Set();
        const normName = (entry.title || "").trim().toLowerCase();
        const hasNameConflict = existing.names.has(normName) || batchSeenNamesByKind[entry.kind].has(normName);

        if (hasNameConflict) {
            conflicts.push({
                entry,
                hash,
                suggestedName: `${entry.title} (${entry.ownerName || "Copy"})`,
                skip: false
            });
        } else {
            batchSeenNamesByKind[entry.kind].add(normName);
            readyEntries.push({ entry, hash, finalTitle: entry.title });
        }
    });

    if (readyEntries.length === 0 && conflicts.length === 0) {
        showToast(`Skipped ${skippedExact} entry(ies) — already imported.`);
        return;
    }

    if (conflicts.length > 0) {
        libraryConflictQueue = { readyEntries, conflicts, skippedExact };
        renderLibraryManagerBody();
        return;
    }

    executeLibraryImportCommit(readyEntries, skippedExact);
}

function renderLibraryConflictModal(body) {
    const { readyEntries, conflicts, skippedExact } = libraryConflictQueue;
    body.innerHTML = `
        <div class="party-panel-box">
            <h4 style="margin-top: 0; color: var(--primary-red);">Name Conflicts Detected (${conflicts.length})</h4>
            <p class="hint" style="margin-bottom: 10px;">
                The entries below have the same name as existing entries on your sheet (with different stats/content).
                Rename each entry to import it alongside your existing entries, or check Skip.
                ${readyEntries.length > 0 ? `<br><strong>${readyEntries.length}</strong> non-conflicting entry(ies) are ready to import.` : ""}
            </p>
            <ul class="char-list" style="border: 1px solid var(--border-warm); border-radius: 4px; max-height: 320px; overflow-y: auto; margin-bottom: 12px;">
                ${conflicts.map((c, idx) => `
                    <li class="char-list-item" style="gap: 8px; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 180px;">
                            <strong>${escapeHtml(c.entry.title)}</strong>
                            <span class="party-badge" style="margin-left: 4px;">${escapeHtml(LIBRARY_KIND_LABELS[c.entry.kind] || c.entry.kind)}</span>
                            <div style="font-size: 0.72rem; color: var(--text-muted);">From ${escapeHtml(c.entry.ownerName || "Library")}</div>
                        </div>
                        <input type="text" id="lib-conflict-rename-${idx}" value="${escapeHtml(c.suggestedName)}" style="flex: 1.4; min-width: 180px; padding: 4px 6px; font-size: 0.82rem;">
                        <label style="display: inline-flex; align-items: center; gap: 4px; margin: 0; font-size: 0.78rem; cursor: pointer;">
                            <input type="checkbox" id="lib-conflict-skip-${idx}"> Skip
                        </label>
                    </li>
                `).join("")}
            </ul>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button type="button" class="btn-sm" onclick="libraryConflictQueue = null; renderLibraryManagerBody();">Cancel</button>
                <button type="button" class="btn-sm btn-primary" onclick="window.confirmLibraryConflictResolutions(${skippedExact})">Confirm &amp; Import</button>
            </div>
        </div>
    `;
}

window.confirmLibraryConflictResolutions = async function (skippedExact) {
    if (!libraryConflictQueue) return;
    const { readyEntries, conflicts } = libraryConflictQueue;
    const finalized = [...readyEntries];

    const usedNamesByKind = {};
    finalized.forEach(item => {
        if (!usedNamesByKind[item.entry.kind]) usedNamesByKind[item.entry.kind] = new Set();
        usedNamesByKind[item.entry.kind].add((item.finalTitle || "").trim().toLowerCase());
    });

    for (let i = 0; i < conflicts.length; i++) {
        const c = conflicts[i];
        const skip = document.getElementById(`lib-conflict-skip-${i}`)?.checked;
        if (skip) continue;

        const newName = document.getElementById(`lib-conflict-rename-${i}`)?.value.trim() || "";
        if (!newName) {
            alert(`Please enter a new name for "${c.entry.title}" or check Skip.`);
            return;
        }
        const norm = newName.toLowerCase();
        const existing = getExistingLocalRecordsForKind(c.entry.kind);
        if (!usedNamesByKind[c.entry.kind]) usedNamesByKind[c.entry.kind] = new Set();

        if (existing.names.has(norm) || usedNamesByKind[c.entry.kind].has(norm)) {
            alert(`"${newName}" is still already in use for ${LIBRARY_KIND_LABELS[c.entry.kind]}. Please choose a unique name.`);
            return;
        }
        usedNamesByKind[c.entry.kind].add(norm);
        finalized.push({ entry: c.entry, hash: c.hash, finalTitle: newName });
    }

    libraryConflictQueue = null;
    await executeLibraryImportCommit(finalized, skippedExact);
};

async function executeLibraryImportCommit(itemsToImport, skippedExact) {
    const regs = getRegistries();
    const shouldPushToParty = window.isUserPartyLoreMaster() && libraryPushToPartyOnImport;
    let importedCount = 0;

    for (const { entry, hash, finalTitle } of itemsToImport) {
        const kind = entry.kind;
        const payload = cloneClean(entry.payload || {});
        const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const meta = { ownerUid: entry.ownerUid || "", ownerName: entry.ownerName || "", entryId: entry.id || "", contentHash: hash };

        if (kind === "item" && regs.item) {
            const newKey = `custom_entry_${stamp}`;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            if (Array.isArray(payload.includes)) {
                const newIncludes = [];
                payload.includes.forEach((oldSubKey, idx) => {
                    const newSubKey = `${newKey}_profile_${idx}`;
                    const subObj = cloneClean(entry.subProfiles?.[oldSubKey] || {});
                    subObj.isCustomSubProfile = true;
                    regs.item[newSubKey] = subObj;
                    newIncludes.push(newSubKey);
                });
                payload.includes = newIncludes;
            }
            regs.item[newKey] = payload;
            if (shouldPushToParty && typeof window.onCustomRegistryEntrySaved === "function") {
                await window.onCustomRegistryEntrySaved(payload.creatorKind || "item", newKey);
            }
        } else if (["material", "maker", "quality", "enchantment", "special_quality"].includes(kind)) {
            const targetReg = regs[kind];
            if (!targetReg) continue;
            const newKey = `custom_entry_${stamp}`;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            targetReg[newKey] = payload;
            if (shouldPushToParty && typeof window.onCustomRegistryEntrySaved === "function") {
                await window.onCustomRegistryEntrySaved(kind, newKey);
            }
        } else if (kind === "skill_tree") {
            const newId = `cst_${stamp}`;
            payload.id = newId;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            window.customSkillTreesRegistry[newId] = payload;
            if (shouldPushToParty && typeof window.onCustomSkillTreeSaved === "function") {
                await window.onCustomSkillTreeSaved(newId);
            }
        } else if (kind === "creature") {
            const newId = `cc_${stamp}`;
            payload.id = newId;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            window.customCreaturesRegistry[newId] = payload;
            if (shouldPushToParty && typeof window.onCustomCreatureSaved === "function") {
                await window.onCustomCreatureSaved(newId);
            }
        } else if (kind === "ethnos") {
            const newId = `ce_${stamp}`;
            payload.id = newId;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            window.customEthnosRegistry[newId] = payload;
            if (shouldPushToParty && typeof window.onCustomEthnosSaved === "function") {
                await window.onCustomEthnosSaved(newId);
            }
        } else if (kind === "deity") {
            const newId = `cd_${stamp}`;
            payload.id = newId;
            payload.name = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            window.customDeitiesRegistry[newId] = payload;
            if (shouldPushToParty && typeof window.onCustomDeitySaved === "function") {
                await window.onCustomDeitySaved(newId);
            }
        } else if (kind === "encounter_chart") {
            payload.id = `enc_${stamp}`;
            payload.regionName = finalTitle;
            payload.isCustom = true;
            payload.importedFrom = meta;
            window.customEncounterChartsRegistry[finalTitle] = payload;
            if (shouldPushToParty && typeof window.onCustomEncounterChartSaved === "function") {
                await window.onCustomEncounterChartSaved(finalTitle);
            }
        } else if (kind === "house_rules") {
            if (!Array.isArray(window.houseRulesData)) window.houseRulesData = [];
            payload.id = `sec_${stamp}`;
            payload.title = finalTitle;
            payload.isPartyCustom = shouldPushToParty;
            payload.importedFrom = meta;
            window.houseRulesData.push(payload);
            if (shouldPushToParty && typeof window.onHouseRulesSaved === "function") {
                await window.onHouseRulesSaved();
            }
        } else if (kind === "combat_scene" && window.CombatMapAPI) {
            window.CombatMapAPI.importSavedScene(payload, finalTitle);
        } else if (kind === "combat_hex_art" && window.CombatMapAPI) {
            window.CombatMapAPI.importHexArtAsset(finalTitle, payload.src);
        } else if (kind === "combat_background" && window.CombatMapAPI) {
            window.CombatMapAPI.importBackgroundAsset(finalTitle, payload.src);
        }
        importedCount++;
    }

    if (typeof window.rebuildCustomSkillTreesInRegistries === "function") window.rebuildCustomSkillTreesInRegistries({ skipSheetRecalc: true });
    if (typeof window.rebuildCustomEthnosInRegistries === "function") window.rebuildCustomEthnosInRegistries({ skipSheetRecalc: true });
    if (typeof window.rebuildCustomDeitiesInRegistries === "function") window.rebuildCustomDeitiesInRegistries({ skipSheetRecalc: true });
    if (typeof window.rebuildCustomEncounterChartsInRegistries === "function") window.rebuildCustomEncounterChartsInRegistries({ skipCreatureSync: true, skipUiRefresh: true });
    if (typeof window.rebuildCustomCreaturesInRegistries === "function") window.rebuildCustomCreaturesInRegistries();
    if (typeof window.renderHouseRulesAccordion === "function") window.renderHouseRulesAccordion();
    refreshBazaarAndGearUI();
    window.onSheetChanged?.();

    librarySelectedEntryIds.clear();
    renderLibraryManagerBody();
    showToast(`Imported ${importedCount} entry(ies)${skippedExact ? ` (${skippedExact} duplicate skipped)` : ""}.`);
}

window.exportLibraryBundleJSON = function () {
    const ownerName = currentProfile?.displayName || currentUser?.displayName || "Library";
    const entries = getLocalCustomExportables().map(ex => ({
        id: ex.sourceKey,
        ownerUid: currentUser?.uid || "local",
        ownerName,
        kind: ex.kind,
        creatorKind: ex.creatorKind,
        title: ex.title,
        payload: ex.payload,
        subProfiles: ex.subProfiles,
        contentHash: ex.contentHash
    }));
    if (entries.length === 0) {
        alert("No custom entries found to export.");
        return;
    }
    const bundle = { type: "cscs_library_bundle", version: 1, ownerName, exportedAt: Date.now(), entries };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bundle, null, 2));
    const a = document.createElement("a");
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `${ownerName.replace(/[^a-z0-9_-]+/gi, "_")}_library.json`);
    a.click();
};

window.importLibraryBundleJSON = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            const entries = Array.isArray(parsed?.entries) ? parsed.entries : [];
            if (entries.length === 0) {
                alert("No library entries found in this JSON file.");
                return;
            }
            beginLibraryImportBatch(entries);
        } catch (err) {
            alert("Failed to parse library JSON: " + err.message);
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsText(file);
};
