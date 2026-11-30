/* Medi Vault - Supabase cloud sync + localStorage/IndexedDB cache & Web Crypto hashing. */
((global) => {
  "use strict";
  const DB_KEY = "medivault_db_v1";
  const IDB_NAME = "medivault_files_v1";
  const IDB_STORE = "files";
  const SB_URL = "https://fsclaaqyrkvjkolfgtso.supabase.co";
  const SB_KEY = "sb_publishable_E4CNfF5iSukTJKH-wMvmUQ_-0M4etcr";
  const SB_HEADERS = { apikey: SB_KEY };
  const memoryFiles = new Map();
  const MAGIC = { pdf: [0x25, 0x50, 0x44, 0x46, 0x2d], png: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], jpg: [0xff, 0xd8, 0xff], jpeg: [0xff, 0xd8, 0xff] };
  let syncQueue = Promise.resolve();

  const pad = (n) => String(n).padStart(2, "0");
  const todayIso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const now = (d = new Date()) => `${todayIso(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const bytesToHex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  const randomHex = (n) => bytesToHex(global.crypto.getRandomValues(new Uint8Array(n)));

  const constantTimeEqual = (a, b) => {
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  };

  const requireSubtle = () => {
    if (!global.crypto?.subtle) throw new Error("Web Crypto API requires HTTPS or localhost.");
    return global.crypto.subtle;
  };
  const sha256Hex = async (u8) => bytesToHex(await requireSubtle().digest("SHA-256", u8));

  const pbkdf2Hex = async (password, saltHex) => {
    const enc = new TextEncoder(), subtle = requireSubtle();
    const key = await subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    return bytesToHex(await subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(saltHex), iterations: 10000, hash: "SHA-256" }, key, 256));
  };

  const hashPassword = async (password) => { const salt = randomHex(16); return `pbkdf2$${salt}$${await pbkdf2Hex(password, salt)}`; };
  const verifyPassword = async (password, stored) => {
    const parts = typeof stored === "string" ? stored.split("$") : [];
    return parts.length === 3 && parts[0] === "pbkdf2" && constantTimeEqual(await pbkdf2Hex(password, parts[1]), parts[2]);
  };

  /* Supabase REST & Storage sync */
  const pullRemoteState = async () => {
    try {
      const res = await fetch(`${SB_URL}/rest/v1/medivault_state?id=eq.main&select=data`, { headers: SB_HEADERS });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows?.[0]?.data || null;
    } catch { return null; }
  };

  const pushRemoteState = (state) => {
    const body = JSON.stringify({ id: "main", data: state, updated_at: new Date().toISOString() });
    syncQueue = syncQueue.then(() => fetch(`${SB_URL}/rest/v1/medivault_state?on_conflict=id`, {
      method: "POST",
      headers: { ...SB_HEADERS, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body
    })).catch(() => {});
    return syncQueue;
  };

  /* IndexedDB local file cache + Supabase Storage */
  const openIdb = () => new Promise((resolve, reject) => {
    if (!global.indexedDB) return reject(new Error("IndexedDB unavailable"));
    const req = global.indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE, { keyPath: "storedName" }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("IndexedDB error"));
  });

  const idbRun = async (mode, op) => {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, mode), req = op(tx.objectStore(IDB_STORE));
      if (mode === "readonly") { req.onsuccess = () => { db.close(); resolve(req.result || null); }; req.onerror = () => { db.close(); reject(req.error); }; }
      else { tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => { db.close(); reject(tx.error); }; }
    });
  };

  const saveFile = async (storedName, bytes, mimeType) => {
    const rec = { storedName, bytes, mimeType };
    memoryFiles.set(storedName, rec);
    try { await idbRun("readwrite", (s) => s.put(rec)); } catch {}
    try {
      await fetch(`${SB_URL}/storage/v1/object/medivault-files/${encodeURIComponent(storedName)}`, {
        method: "POST", headers: { ...SB_HEADERS, "Content-Type": mimeType || "application/octet-stream", "x-upsert": "true" }, body: bytes
      });
    } catch {}
  };

  const getFile = async (storedName) => {
    if (memoryFiles.has(storedName)) return memoryFiles.get(storedName);
    try { const r = await idbRun("readonly", (s) => s.get(storedName)); if (r) { memoryFiles.set(storedName, r); return r; } } catch {}
    try {
      const res = await fetch(`${SB_URL}/storage/v1/object/medivault-files/${encodeURIComponent(storedName)}`, { headers: SB_HEADERS });
      if (!res.ok) return null;
      const rec = { storedName, bytes: new Uint8Array(await res.arrayBuffer()), mimeType: res.headers.get("content-type") || "application/octet-stream" };
      memoryFiles.set(storedName, rec);
      try { await idbRun("readwrite", (s) => s.put(rec)); } catch {}
      return rec;
    } catch { return null; }
  };

  const clearFiles = async () => { memoryFiles.clear(); try { await idbRun("readwrite", (s) => s.clear()); } catch {} };

  const hasMagicSignature = (bytes, ext) => {
    const sig = MAGIC[ext];
    return Boolean(sig && bytes && bytes.length >= sig.length && sig.every((b, i) => bytes[i] === b));
  };
  const mimeForExt = (ext) => (ext === "pdf" ? "application/pdf" : ext === "png" ? "image/png" : "image/jpeg");
  const sanitizeFilename = (name) => String(name || "document").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^[._]+|[._]+$/g, "") || "document";
  const generateTempPassword = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*";
    return Array.from(global.crypto.getRandomValues(new Uint32Array(16)), (v) => chars[v % chars.length]).join("");
  };

  const readState = () => { try { const r = localStorage.getItem(DB_KEY); return r ? JSON.parse(r) : null; } catch { return null; } };
  const saveLocal = (state) => localStorage.setItem(DB_KEY, JSON.stringify(state));
  const writeState = (state) => { saveLocal(state); pushRemoteState(state); };
  const nextId = (state, table) => (state.seq[table] = (state.seq[table] || 0) + 1);

  const staffUser = (id, username, role, pw_hash, ts) => ({
    id, username, email: null, full_name: null, pw_hash, role, status: "approved", requested_role: null,
    claimed_mrn: null, patient_id: null, must_change_password: 0, session_version: 0, password_set: 1,
    created_at: ts, reviewed_by: null, reviewed_at: null
  });

  const seed = async () => {
    const ts = now(), pwHash = await hashPassword("Demo@1234");
    const state = {
      seq: { users: 3, patients: 0, documents: 0, document_history: 0, prescriptions: 0, login_attempts: 0, audit: 0 },
      users: [
        staffUser(1, "clerk", "clerk", pwHash, ts),
        staffUser(2, "doctor", "doctor", pwHash, ts),
        staffUser(3, "auditor", "auditor", pwHash, ts)
      ],
      patients: [], documents: [], document_history: [], prescriptions: [], login_attempts: [], audit: []
    };
    saveLocal(state);
    await pushRemoteState(state);
    return state;
  };

  const init = async () => {
    const remote = await pullRemoteState();
    if (remote?.users?.length) { saveLocal(remote); return remote; }
    const local = readState();
    if (local?.users?.length) { await pushRemoteState(local); return local; }
    return seed();
  };

  const reset = async () => { await clearFiles(); localStorage.removeItem(DB_KEY); return seed(); };

  global.MediVaultDB = {
    init, reset, getState: readState, saveState: writeState, nextId, now, todayIso, randomHex,
    sha256Hex, hashPassword, verifyPassword, saveFile, getFile, hasMagicSignature, mimeForExt,
    sanitizeFilename, generateTempPassword
  };
})(window);
