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
    serverTimestamp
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
let unsubInspectSheet = null;
let syncDebounceTimer = null;
let customItemsInitialLoad = true;

let partyChatOpen = false;
let activeChatThread = "party";
let partyMessagesGeneral = [];
let partyMessagesDM = [];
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
    if (unsubInspectSheet) { unsubInspectSheet(); unsubInspectSheet = null; }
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
        partyMessagesGeneral = [];
        partyMessagesDM = [];
        activeChatThread = "party";
        t?.(false);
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
        const myMember = getMyMemberRecord();
        if (party && (!myMember || !myMember.activeCharId)) {
            await linkCurrentCharacterToParty(party.id, char.id, char.name, char.data);
        } else if (party && myMember?.activeCharId === char.id) {
            await syncCharacterToActivePartyIfLinked(char.id, char.name, char.data, false);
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
    if (!currentUser || !autoSyncEnabled || inspectingPlayer || !currentCloudCharId) return;
    clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(async () => {
        if (!currentUser || inspectingPlayer || !currentCloudCharId) return;
        const sheetData = cloneClean(window.exportCharacterData(false));
        const serialized = JSON.stringify(sheetData);
        if (serialized === lastCloudSavedJson) return;

        const charName = document.getElementById("char-name")?.value.trim()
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
            const myMember = getMyMemberRecord();
            if (party && myMember?.activeCharId === currentCloudCharId) {
                await linkCurrentCharacterToParty(party.id, currentCloudCharId, charName, sheetData);
                setSyncStatus("Synced");
            } else {
                setSyncStatus("Saved");
            }
        } catch (err) {
            console.warn("Auto-sync error:", err);
            setSyncStatus("Sync error");
        }
    }, 2000);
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
    partyMembers = [];
    partyMessagesGeneral = [];
    partyMessagesDM = [];
    activeChatThread = "party";
    partyCustomItemsMap.clear();
    window.applyPartyCustomItemsToRegistries();
    refreshBazaarAndGearUI();
    renderBazaarLMStatusBanner();
    renderPartyChatUI();
}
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
        if (activeChatThread !== "party") {
            const targetStillPresent = partyMembers.some(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
            if (!targetStillPresent) activeChatThread = "party";
        }
        renderPartyChatUI();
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
                showToast(`DM from ${newest.senderName || "Member"}: ${newest.text.slice(0, 60)}`);
            }
        }
        chatDMInitialLoad = false;
        if (partyChatOpen && activeChatThread !== "party") markThreadRead(activeChatThread);
        renderPartyChatUI();
    });
}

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
    if (activeChatThread !== "party") {
        const target = partyMembers.find(m => getDmThreadId(currentUser.uid, m.uid) === activeChatThread);
        threadTitle = `DM_${target?.displayName || "Member"}`;
    }

    const lines = [
        `Party: ${party.name || "Party"}`,
        `Thread: ${threadTitle.replace(/^DM_/, "Direct Message - ")}`,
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
    const isLM = window.isUserPartyLoreMaster();

    if (!isPartyThread || isLM) {
        const targetLabel = isPartyThread ? "Whole Party" : "this direct message conversation";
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
        if (!confirm("Clear your view of Whole Party chat? (Messages remain visible to other party members.)")) return;
        setThreadClearedBefore(activeChatThread, Date.now());
        markThreadRead(activeChatThread);
        renderPartyChatUI();
        showToast("Cleared your local chat view.");
    }
};

window.selectPartyChatThread = function (threadId) {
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
    let recipientUid = null;
    let participants = ["party"];

    if (!isPartyThread) {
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
            <button type="button" class="party-chat-thread-btn ${activeChatThread === "party" ? "active" : ""}" onclick="window.selectPartyChatThread('party')">
                <span class="party-chat-thread-meta">
                    <span class="party-chat-thread-name">Whole Party</span>
                    <span class="party-chat-thread-sub">${partyMembers.length} member${partyMembers.length === 1 ? "" : "s"}</span>
                </span>
                ${partyUnread > 0 ? `<span class="party-chat-unread-badge">${partyUnread}</span>` : ""}
            </button>
            <div class="party-chat-threads-label">Members</div>
        `;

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
                    <button type="button" class="party-chat-thread-btn ${activeChatThread === dmId ? "active" : ""}" onclick="window.selectPartyChatThread('${dmId}')">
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

    // Update active conversation header + message feed
    const subheaderTitleEl = document.getElementById("party-chat-subheader-title") || document.getElementById("party-chat-subheader");
    const messagesEl = document.getElementById("party-chat-messages");
    const inputEl = document.getElementById("party-chat-input");

    if (subheaderTitleEl) {
        if (activeChatThread === "party") {
            subheaderTitleEl.textContent = "Whole Party";
            if (inputEl) inputEl.placeholder = "Message whole party... (Enter to send)";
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
        syncBtn.style.display = party && !inspectingPlayer ? "inline-block" : "none";
    }
    renderPartyChatUI();
}
