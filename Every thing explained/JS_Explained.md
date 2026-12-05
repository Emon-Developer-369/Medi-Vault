# MediVault — Complete JavaScript Explained (Line by Line)

Covers all 5 JavaScript modules in load order.

---

## Module: `static/js/theme.js` (46 lines)
> Zero-flash Dark/Light theme controller

### static/js/theme.js — Line 1
**Explanation:** Comment explaining this block: Medi Vault - theme controller (loaded in <head> to prevent first-paint flash).
```js
/* Medi Vault - theme controller (loaded in <head> to prevent first-paint flash). */
```

### static/js/theme.js — Line 2
**Explanation:** Wraps the module in an Immediately Invoked Function Expression (IIFE) to avoid polluting global scope.
```js
(() => {
```

### static/js/theme.js — Line 3
**Explanation:** Declares constant `KEY`.
```js
  const KEY = "medivault-theme";
```

### static/js/theme.js — Line 4
**Explanation:** Declares constant `COLORS`.
```js
  const COLORS = { light: "#17324D", dark: "#152536" };
```

### static/js/theme.js — Line 5
**Explanation:** Declares constant `root`.
```js
  const root = document.documentElement;
```

### static/js/theme.js — Line 6
**Explanation:** Defines helper/handler function `read`.
```js
  const read = () => { try { const v = localStorage.getItem(KEY); return v === "dark" || v === "light" ? v : null; } catch { return null; } };
```

### static/js/theme.js — Line 7
**Explanation:** Defines helper/handler function `current`.
```js
  const current = () => (root.getAttribute("data-bs-theme") === "dark" ? "dark" : "light");
```

### static/js/theme.js — Line 8
**Explanation:** Blank separator line for readability.
```js

```

### static/js/theme.js — Line 9
**Explanation:** Defines helper/handler function `syncControls`.
```js
  const syncControls = (theme) => {
```

### static/js/theme.js — Line 10
**Explanation:** Declares constant `label`.
```js
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
```

### static/js/theme.js — Line 11
**Explanation:** Executes: `document.querySelectorAll("[data-theme-toggle]").forEach((b) => {`.
```js
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
```

### static/js/theme.js — Line 12
**Explanation:** Executes: `b.setAttribute("aria-label", label);`.
```js
      b.setAttribute("aria-label", label);
```

### static/js/theme.js — Line 13
**Explanation:** Executes: `b.setAttribute("title", label);`.
```js
      b.setAttribute("title", label);
```

### static/js/theme.js — Line 14
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/theme.js — Line 15
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/theme.js — Line 16
**Explanation:** Blank separator line for readability.
```js

```

### static/js/theme.js — Line 17
**Explanation:** Defines helper/handler function `apply`.
```js
  const apply = (theme) => {
```

### static/js/theme.js — Line 18
**Explanation:** Executes: `root.setAttribute("data-bs-theme", theme);`.
```js
    root.setAttribute("data-bs-theme", theme);
```

### static/js/theme.js — Line 19
**Explanation:** Executes: `root.style.colorScheme = theme;`.
```js
    root.style.colorScheme = theme;
```

### static/js/theme.js — Line 20
**Explanation:** Declares constant `meta`.
```js
    const meta = document.querySelector('meta[name="theme-color"]');
```

### static/js/theme.js — Line 21
**Explanation:** Conditional check: `if (meta) meta.setAttribute("content", COLORS[theme]);`.
```js
    if (meta) meta.setAttribute("content", COLORS[theme]);
```

### static/js/theme.js — Line 22
**Explanation:** Executes: `syncControls(theme);`.
```js
    syncControls(theme);
```

### static/js/theme.js — Line 23
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/theme.js — Line 24
**Explanation:** Blank separator line for readability.
```js

```

### static/js/theme.js — Line 25
**Explanation:** Defines helper/handler function `set`.
```js
  const set = (theme, animate) => {
```

### static/js/theme.js — Line 26
**Explanation:** Conditional check: `if (theme !== "dark" && theme !== "light") return;`.
```js
    if (theme !== "dark" && theme !== "light") return;
```

### static/js/theme.js — Line 27
**Explanation:** Conditional check: `if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {`.
```js
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
```

### static/js/theme.js — Line 28
**Explanation:** Executes: `root.classList.add("theme-transition");`.
```js
      root.classList.add("theme-transition");
```

### static/js/theme.js — Line 29
**Explanation:** Executes: `setTimeout(() => root.classList.remove("theme-transition"), 320);`.
```js
      setTimeout(() => root.classList.remove("theme-transition"), 320);
```

### static/js/theme.js — Line 30
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/theme.js — Line 31
**Explanation:** Executes: `apply(theme);`.
```js
    apply(theme);
```

### static/js/theme.js — Line 32
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try { localStorage.setItem(KEY, theme); } catch {}
```

### static/js/theme.js — Line 33
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/theme.js — Line 34
**Explanation:** Blank separator line for readability.
```js

```

### static/js/theme.js — Line 35
**Explanation:** Executes: `apply(read() || "light");`.
```js
  apply(read() || "light");
```

### static/js/theme.js — Line 36
**Explanation:** Registers a DOM event listener on `document`.
```js
  document.addEventListener("click", (e) => {
```

### static/js/theme.js — Line 37
**Explanation:** Conditional check: `if (!e.target?.closest?.("[data-theme-toggle]")) return;`.
```js
    if (!e.target?.closest?.("[data-theme-toggle]")) return;
```

### static/js/theme.js — Line 38
**Explanation:** Executes: `e.preventDefault();`.
```js
    e.preventDefault();
```

### static/js/theme.js — Line 39
**Explanation:** Executes: `set(current() === "dark" ? "light" : "dark", true);`.
```js
    set(current() === "dark" ? "light" : "dark", true);
```

### static/js/theme.js — Line 40
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/theme.js — Line 41
**Explanation:** Registers a DOM event listener on `document`.
```js
  document.addEventListener("DOMContentLoaded", () => syncControls(current()));
```

### static/js/theme.js — Line 42
**Explanation:** Executes: `addEventListener("storage", (e) => { if (e.key === KEY && (e.newValue === "dark" || e.newV...`.
```js
  addEventListener("storage", (e) => { if (e.key === KEY && (e.newValue === "dark" || e.newValue === "light")) apply(e.newValue); });
```

### static/js/theme.js — Line 43
**Explanation:** Executes: `addEventListener("pageshow", () => apply(read() || current()));`.
```js
  addEventListener("pageshow", () => apply(read() || current()));
```

### static/js/theme.js — Line 44
**Explanation:** Blank separator line for readability.
```js

```

### static/js/theme.js — Line 45
**Explanation:** Exports public theme API on `window.MediVaultTheme`.
```js
  window.MediVaultTheme = { get: current, set: (t) => set(t, true), toggle: () => set(current() === "dark" ? "light" : "dark", true) };
```

### static/js/theme.js — Line 46
**Explanation:** Closes and immediately runs the module IIFE.
```js
})();
```

## Module: `static/js/db.js` (162 lines)
> Supabase cloud sync, IndexedDB cache, Web Crypto hashing & magic-byte validation

### static/js/db.js — Line 1
**Explanation:** Comment explaining this block: Medi Vault - Supabase cloud sync + localStorage/IndexedDB cache & Web Crypto hashing.
```js
/* Medi Vault - Supabase cloud sync + localStorage/IndexedDB cache & Web Crypto hashing. */
```

### static/js/db.js — Line 2
**Explanation:** Wraps the module in an Immediately Invoked Function Expression (IIFE) to avoid polluting global scope.
```js
((global) => {
```

### static/js/db.js — Line 3
**Explanation:** Enables JavaScript strict mode to catch accidental globals and silent errors.
```js
  "use strict";
```

### static/js/db.js — Line 4
**Explanation:** Declares constant `DB_KEY`.
```js
  const DB_KEY = "medivault_db_v1";
```

### static/js/db.js — Line 5
**Explanation:** Declares constant `IDB_NAME`.
```js
  const IDB_NAME = "medivault_files_v1";
```

### static/js/db.js — Line 6
**Explanation:** Declares constant `IDB_STORE`.
```js
  const IDB_STORE = "files";
```

### static/js/db.js — Line 7
**Explanation:** Declares constant `SB_URL`.
```js
  const SB_URL = "https://fsclaaqyrkvjkolfgtso.supabase.co";
```

### static/js/db.js — Line 8
**Explanation:** Declares constant `SB_KEY`.
```js
  const SB_KEY = "sb_publishable_E4CNfF5iSukTJKH-wMvmUQ_-0M4etcr";
```

### static/js/db.js — Line 9
**Explanation:** Declares constant `SB_HEADERS`.
```js
  const SB_HEADERS = { apikey: SB_KEY };
```

### static/js/db.js — Line 10
**Explanation:** Declares constant `memoryFiles`.
```js
  const memoryFiles = new Map();
```

### static/js/db.js — Line 11
**Explanation:** Declares constant `MAGIC`.
```js
  const MAGIC = { pdf: [0x25, 0x50, 0x44, 0x46, 0x2d], png: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], jpg: [0xff, 0xd8, 0xff], jpeg: [0xff, 0xd8, 0xff] };
```

### static/js/db.js — Line 12
**Explanation:** Declares mutable variable `syncQueue`.
```js
  let syncQueue = Promise.resolve();
```

### static/js/db.js — Line 13
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 14
**Explanation:** Defines helper/handler function `pad`.
```js
  const pad = (n) => String(n).padStart(2, "0");
```

### static/js/db.js — Line 15
**Explanation:** Defines helper/handler function `todayIso`.
```js
  const todayIso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
```

### static/js/db.js — Line 16
**Explanation:** Defines helper/handler function `now`.
```js
  const now = (d = new Date()) => `${todayIso(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
```

### static/js/db.js — Line 17
**Explanation:** Defines helper/handler function `bytesToHex`.
```js
  const bytesToHex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
```

### static/js/db.js — Line 18
**Explanation:** Defines helper/handler function `randomHex`.
```js
  const randomHex = (n) => bytesToHex(global.crypto.getRandomValues(new Uint8Array(n)));
```

### static/js/db.js — Line 19
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 20
**Explanation:** Defines helper/handler function `constantTimeEqual`.
```js
  const constantTimeEqual = (a, b) => {
```

### static/js/db.js — Line 21
**Explanation:** Conditional check: `if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length...`.
```js
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
```

### static/js/db.js — Line 22
**Explanation:** Declares mutable variable `diff`.
```js
    let diff = 0;
```

### static/js/db.js — Line 23
**Explanation:** Loops over items/indices.
```js
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
```

### static/js/db.js — Line 24
**Explanation:** Returns result from the current function (diff === 0;).
```js
    return diff === 0;
```

### static/js/db.js — Line 25
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 26
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 27
**Explanation:** Defines helper/handler function `requireSubtle`.
```js
  const requireSubtle = () => {
```

### static/js/db.js — Line 28
**Explanation:** Conditional check: `if (!global.crypto?.subtle) throw new Error("Web Crypto API requires HTTPS ...`.
```js
    if (!global.crypto?.subtle) throw new Error("Web Crypto API requires HTTPS or localhost.");
```

### static/js/db.js — Line 29
**Explanation:** Returns result from the current function (global.crypto.subtle;).
```js
    return global.crypto.subtle;
```

### static/js/db.js — Line 30
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 31
**Explanation:** Defines helper/handler function `sha256Hex`.
```js
  const sha256Hex = async (u8) => bytesToHex(await requireSubtle().digest("SHA-256", u8));
```

### static/js/db.js — Line 32
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 33
**Explanation:** Defines helper/handler function `pbkdf2Hex`.
```js
  const pbkdf2Hex = async (password, saltHex) => {
```

### static/js/db.js — Line 34
**Explanation:** Declares constant `enc`.
```js
    const enc = new TextEncoder(), subtle = requireSubtle();
```

### static/js/db.js — Line 35
**Explanation:** Declares constant `key`.
```js
    const key = await subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
```

### static/js/db.js — Line 36
**Explanation:** Returns result from the current function (bytesToHex(await subtle.deriveBits({ name: "PBKDF2", salt:...).
```js
    return bytesToHex(await subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(saltHex), iterations: 10000, hash: "SHA-256" }, key, 256));
```

### static/js/db.js — Line 37
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 38
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 39
**Explanation:** Defines helper/handler function `hashPassword`.
```js
  const hashPassword = async (password) => { const salt = randomHex(16); return `pbkdf2$${salt}$${await pbkdf2Hex(password, salt)}`; };
```

### static/js/db.js — Line 40
**Explanation:** Defines helper/handler function `verifyPassword`.
```js
  const verifyPassword = async (password, stored) => {
```

### static/js/db.js — Line 41
**Explanation:** Declares constant `parts`.
```js
    const parts = typeof stored === "string" ? stored.split("$") : [];
```

### static/js/db.js — Line 42
**Explanation:** Returns result from the current function (parts.length === 3 && parts[0] === "pbkdf2" && constantTim...).
```js
    return parts.length === 3 && parts[0] === "pbkdf2" && constantTimeEqual(await pbkdf2Hex(password, parts[1]), parts[2]);
```

### static/js/db.js — Line 43
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 44
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 45
**Explanation:** Comment explaining this block: Supabase REST & Storage sync
```js
  /* Supabase REST & Storage sync */
```

### static/js/db.js — Line 46
**Explanation:** Defines helper/handler function `pullRemoteState`.
```js
  const pullRemoteState = async () => {
```

### static/js/db.js — Line 47
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/db.js — Line 48
**Explanation:** Declares constant `res`.
```js
      const res = await fetch(`${SB_URL}/rest/v1/medivault_state?id=eq.main&select=data`, { headers: SB_HEADERS });
```

### static/js/db.js — Line 49
**Explanation:** Conditional check: `if (!res.ok) return null;`.
```js
      if (!res.ok) return null;
```

### static/js/db.js — Line 50
**Explanation:** Declares constant `rows`.
```js
      const rows = await res.json();
```

### static/js/db.js — Line 51
**Explanation:** Returns result from the current function (rows?.[0]?.data || null;).
```js
      return rows?.[0]?.data || null;
```

### static/js/db.js — Line 52
**Explanation:** Executes: `} catch { return null; }`.
```js
    } catch { return null; }
```

### static/js/db.js — Line 53
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 54
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 55
**Explanation:** Defines helper/handler function `pushRemoteState`.
```js
  const pushRemoteState = (state) => {
```

### static/js/db.js — Line 56
**Explanation:** Declares constant `body`.
```js
    const body = JSON.stringify({ id: "main", data: state, updated_at: new Date().toISOString() });
```

### static/js/db.js — Line 57
**Explanation:** Executes: `syncQueue = syncQueue.then(() => fetch(`${SB_URL}/rest/v1/medivault_state?on_conflict=id`,...`.
```js
    syncQueue = syncQueue.then(() => fetch(`${SB_URL}/rest/v1/medivault_state?on_conflict=id`, {
```

### static/js/db.js — Line 58
**Explanation:** Executes: `method: "POST",`.
```js
      method: "POST",
```

### static/js/db.js — Line 59
**Explanation:** Executes: `headers: { ...SB_HEADERS, "Content-Type": "application/json", Prefer: "resolution=merge-du...`.
```js
      headers: { ...SB_HEADERS, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
```

### static/js/db.js — Line 60
**Explanation:** Executes: `body`.
```js
      body
```

### static/js/db.js — Line 61
**Explanation:** Executes: `})).catch(() => {});`.
```js
    })).catch(() => {});
```

### static/js/db.js — Line 62
**Explanation:** Returns result from the current function (syncQueue;).
```js
    return syncQueue;
```

### static/js/db.js — Line 63
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 64
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 65
**Explanation:** Comment explaining this block: IndexedDB local file cache + Supabase Storage
```js
  /* IndexedDB local file cache + Supabase Storage */
```

### static/js/db.js — Line 66
**Explanation:** Defines helper/handler function `openIdb`.
```js
  const openIdb = () => new Promise((resolve, reject) => {
```

### static/js/db.js — Line 67
**Explanation:** Conditional check: `if (!global.indexedDB) return reject(new Error("IndexedDB unavailable"));`.
```js
    if (!global.indexedDB) return reject(new Error("IndexedDB unavailable"));
```

### static/js/db.js — Line 68
**Explanation:** Declares constant `req`.
```js
    const req = global.indexedDB.open(IDB_NAME, 1);
```

### static/js/db.js — Line 69
**Explanation:** Executes: `req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.re...`.
```js
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE, { keyPath: "storedName" }); };
```

### static/js/db.js — Line 70
**Explanation:** Executes: `req.onsuccess = () => resolve(req.result);`.
```js
    req.onsuccess = () => resolve(req.result);
```

### static/js/db.js — Line 71
**Explanation:** Executes: `req.onerror = () => reject(req.error || new Error("IndexedDB error"));`.
```js
    req.onerror = () => reject(req.error || new Error("IndexedDB error"));
```

### static/js/db.js — Line 72
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/db.js — Line 73
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 74
**Explanation:** Defines helper/handler function `idbRun`.
```js
  const idbRun = async (mode, op) => {
```

### static/js/db.js — Line 75
**Explanation:** Declares constant `db`.
```js
    const db = await openIdb();
```

### static/js/db.js — Line 76
**Explanation:** Returns result from the current function (new Promise((resolve, reject) => {).
```js
    return new Promise((resolve, reject) => {
```

### static/js/db.js — Line 77
**Explanation:** Declares constant `tx`.
```js
      const tx = db.transaction(IDB_STORE, mode), req = op(tx.objectStore(IDB_STORE));
```

### static/js/db.js — Line 78
**Explanation:** Conditional check: `if (mode === "readonly") { req.onsuccess = () => { db.close(); resolve(req....`.
```js
      if (mode === "readonly") { req.onsuccess = () => { db.close(); resolve(req.result || null); }; req.onerror = () => { db.close(); reject(req.error); }; }
```

### static/js/db.js — Line 79
**Explanation:** Executes when previous `if` condition(s) were false.
```js
      else { tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => { db.close(); reject(tx.error); }; }
```

### static/js/db.js — Line 80
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/db.js — Line 81
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 82
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 83
**Explanation:** Defines helper/handler function `saveFile`.
```js
  const saveFile = async (storedName, bytes, mimeType) => {
```

### static/js/db.js — Line 84
**Explanation:** Declares constant `rec`.
```js
    const rec = { storedName, bytes, mimeType };
```

### static/js/db.js — Line 85
**Explanation:** Executes: `memoryFiles.set(storedName, rec);`.
```js
    memoryFiles.set(storedName, rec);
```

### static/js/db.js — Line 86
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try { await idbRun("readwrite", (s) => s.put(rec)); } catch {}
```

### static/js/db.js — Line 87
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/db.js — Line 88
**Explanation:** Waits for asynchronous operation to finish: `fetch(`${SB_URL}/storage/v1/object/medivault-files/${encodeURICo`.
```js
      await fetch(`${SB_URL}/storage/v1/object/medivault-files/${encodeURIComponent(storedName)}`, {
```

### static/js/db.js — Line 89
**Explanation:** Executes: `method: "POST", headers: { ...SB_HEADERS, "Content-Type": mimeType || "application/octet-s...`.
```js
        method: "POST", headers: { ...SB_HEADERS, "Content-Type": mimeType || "application/octet-stream", "x-upsert": "true" }, body: bytes
```

### static/js/db.js — Line 90
**Explanation:** Closes the current block, function, or template.
```js
      });
```

### static/js/db.js — Line 91
**Explanation:** Executes: `} catch {}`.
```js
    } catch {}
```

### static/js/db.js — Line 92
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 93
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 94
**Explanation:** Defines helper/handler function `getFile`.
```js
  const getFile = async (storedName) => {
```

### static/js/db.js — Line 95
**Explanation:** Conditional check: `if (memoryFiles.has(storedName)) return memoryFiles.get(storedName);`.
```js
    if (memoryFiles.has(storedName)) return memoryFiles.get(storedName);
```

### static/js/db.js — Line 96
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try { const r = await idbRun("readonly", (s) => s.get(storedName)); if (r) { memoryFiles.set(storedName, r); return r; } } catch {}
```

### static/js/db.js — Line 97
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/db.js — Line 98
**Explanation:** Declares constant `res`.
```js
      const res = await fetch(`${SB_URL}/storage/v1/object/medivault-files/${encodeURIComponent(storedName)}`, { headers: SB_HEADERS });
```

### static/js/db.js — Line 99
**Explanation:** Conditional check: `if (!res.ok) return null;`.
```js
      if (!res.ok) return null;
```

### static/js/db.js — Line 100
**Explanation:** Declares constant `rec`.
```js
      const rec = { storedName, bytes: new Uint8Array(await res.arrayBuffer()), mimeType: res.headers.get("content-type") || "application/octet-stream" };
```

### static/js/db.js — Line 101
**Explanation:** Executes: `memoryFiles.set(storedName, rec);`.
```js
      memoryFiles.set(storedName, rec);
```

### static/js/db.js — Line 102
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
      try { await idbRun("readwrite", (s) => s.put(rec)); } catch {}
```

### static/js/db.js — Line 103
**Explanation:** Returns result from the current function (rec;).
```js
      return rec;
```

### static/js/db.js — Line 104
**Explanation:** Executes: `} catch { return null; }`.
```js
    } catch { return null; }
```

### static/js/db.js — Line 105
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 106
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 107
**Explanation:** Defines helper/handler function `clearFiles`.
```js
  const clearFiles = async () => { memoryFiles.clear(); try { await idbRun("readwrite", (s) => s.clear()); } catch {} };
```

### static/js/db.js — Line 108
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 109
**Explanation:** Defines helper/handler function `hasMagicSignature`.
```js
  const hasMagicSignature = (bytes, ext) => {
```

### static/js/db.js — Line 110
**Explanation:** Declares constant `sig`.
```js
    const sig = MAGIC[ext];
```

### static/js/db.js — Line 111
**Explanation:** Returns result from the current function (Boolean(sig && bytes && bytes.length >= sig.length && sig....).
```js
    return Boolean(sig && bytes && bytes.length >= sig.length && sig.every((b, i) => bytes[i] === b));
```

### static/js/db.js — Line 112
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 113
**Explanation:** Defines helper/handler function `mimeForExt`.
```js
  const mimeForExt = (ext) => (ext === "pdf" ? "application/pdf" : ext === "png" ? "image/png" : "image/jpeg");
```

### static/js/db.js — Line 114
**Explanation:** Defines helper/handler function `sanitizeFilename`.
```js
  const sanitizeFilename = (name) => String(name || "document").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^[._]+|[._]+$/g, "") || "document";
```

### static/js/db.js — Line 115
**Explanation:** Defines helper/handler function `generateTempPassword`.
```js
  const generateTempPassword = () => {
```

### static/js/db.js — Line 116
**Explanation:** Declares constant `chars`.
```js
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*";
```

### static/js/db.js — Line 117
**Explanation:** Returns result from the current function (Array.from(global.crypto.getRandomValues(new Uint32Array(1...).
```js
    return Array.from(global.crypto.getRandomValues(new Uint32Array(16)), (v) => chars[v % chars.length]).join("");
```

### static/js/db.js — Line 118
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 119
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 120
**Explanation:** Defines helper/handler function `readState`.
```js
  const readState = () => { try { const r = localStorage.getItem(DB_KEY); return r ? JSON.parse(r) : null; } catch { return null; } };
```

### static/js/db.js — Line 121
**Explanation:** Defines helper/handler function `saveLocal`.
```js
  const saveLocal = (state) => localStorage.setItem(DB_KEY, JSON.stringify(state));
```

### static/js/db.js — Line 122
**Explanation:** Defines helper/handler function `writeState`.
```js
  const writeState = (state) => { saveLocal(state); pushRemoteState(state); };
```

### static/js/db.js — Line 123
**Explanation:** Defines helper/handler function `nextId`.
```js
  const nextId = (state, table) => (state.seq[table] = (state.seq[table] || 0) + 1);
```

### static/js/db.js — Line 124
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 125
**Explanation:** Defines helper/handler function `staffUser`.
```js
  const staffUser = (id, username, role, pw_hash, ts) => ({
```

### static/js/db.js — Line 126
**Explanation:** Executes: `id, username, email: null, full_name: null, pw_hash, role, status: "approved", requested_r...`.
```js
    id, username, email: null, full_name: null, pw_hash, role, status: "approved", requested_role: null,
```

### static/js/db.js — Line 127
**Explanation:** Executes: `claimed_mrn: null, patient_id: null, must_change_password: 0, session_version: 0, password...`.
```js
    claimed_mrn: null, patient_id: null, must_change_password: 0, session_version: 0, password_set: 1,
```

### static/js/db.js — Line 128
**Explanation:** Executes: `created_at: ts, reviewed_by: null, reviewed_at: null`.
```js
    created_at: ts, reviewed_by: null, reviewed_at: null
```

### static/js/db.js — Line 129
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/db.js — Line 130
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 131
**Explanation:** Defines helper/handler function `seed`.
```js
  const seed = async () => {
```

### static/js/db.js — Line 132
**Explanation:** Declares constant `ts`.
```js
    const ts = now(), pwHash = await hashPassword("Demo@1234");
```

### static/js/db.js — Line 133
**Explanation:** Declares constant `state`.
```js
    const state = {
```

### static/js/db.js — Line 134
**Explanation:** Executes: `seq: { users: 3, patients: 0, documents: 0, document_history: 0, prescriptions: 0, login_a...`.
```js
      seq: { users: 3, patients: 0, documents: 0, document_history: 0, prescriptions: 0, login_attempts: 0, audit: 0 },
```

### static/js/db.js — Line 135
**Explanation:** Executes: `users: [`.
```js
      users: [
```

### static/js/db.js — Line 136
**Explanation:** Executes: `staffUser(1, "clerk", "clerk", pwHash, ts),`.
```js
        staffUser(1, "clerk", "clerk", pwHash, ts),
```

### static/js/db.js — Line 137
**Explanation:** Executes: `staffUser(2, "doctor", "doctor", pwHash, ts),`.
```js
        staffUser(2, "doctor", "doctor", pwHash, ts),
```

### static/js/db.js — Line 138
**Explanation:** Executes: `staffUser(3, "auditor", "auditor", pwHash, ts)`.
```js
        staffUser(3, "auditor", "auditor", pwHash, ts)
```

### static/js/db.js — Line 139
**Explanation:** Executes: `],`.
```js
      ],
```

### static/js/db.js — Line 140
**Explanation:** Executes: `patients: [], documents: [], document_history: [], prescriptions: [], login_attempts: [], ...`.
```js
      patients: [], documents: [], document_history: [], prescriptions: [], login_attempts: [], audit: []
```

### static/js/db.js — Line 141
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/db.js — Line 142
**Explanation:** Executes: `saveLocal(state);`.
```js
    saveLocal(state);
```

### static/js/db.js — Line 143
**Explanation:** Waits for asynchronous operation to finish: `pushRemoteState(state);`.
```js
    await pushRemoteState(state);
```

### static/js/db.js — Line 144
**Explanation:** Returns result from the current function (state;).
```js
    return state;
```

### static/js/db.js — Line 145
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 146
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 147
**Explanation:** Defines helper/handler function `init`.
```js
  const init = async () => {
```

### static/js/db.js — Line 148
**Explanation:** Declares constant `remote`.
```js
    const remote = await pullRemoteState();
```

### static/js/db.js — Line 149
**Explanation:** Conditional check: `if (remote?.users?.length) { saveLocal(remote); return remote; }`.
```js
    if (remote?.users?.length) { saveLocal(remote); return remote; }
```

### static/js/db.js — Line 150
**Explanation:** Declares constant `local`.
```js
    const local = readState();
```

### static/js/db.js — Line 151
**Explanation:** Conditional check: `if (local?.users?.length) { await pushRemoteState(local); return local; }`.
```js
    if (local?.users?.length) { await pushRemoteState(local); return local; }
```

### static/js/db.js — Line 152
**Explanation:** Returns result from the current function (seed();).
```js
    return seed();
```

### static/js/db.js — Line 153
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 154
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 155
**Explanation:** Defines helper/handler function `reset`.
```js
  const reset = async () => { await clearFiles(); localStorage.removeItem(DB_KEY); return seed(); };
```

### static/js/db.js — Line 156
**Explanation:** Blank separator line for readability.
```js

```

### static/js/db.js — Line 157
**Explanation:** Exports public API methods on `window.MediVaultDB`.
```js
  global.MediVaultDB = {
```

### static/js/db.js — Line 158
**Explanation:** Executes: `init, reset, getState: readState, saveState: writeState, nextId, now, todayIso, randomHex,`.
```js
    init, reset, getState: readState, saveState: writeState, nextId, now, todayIso, randomHex,
```

### static/js/db.js — Line 159
**Explanation:** Executes: `sha256Hex, hashPassword, verifyPassword, saveFile, getFile, hasMagicSignature, mimeForExt,`.
```js
    sha256Hex, hashPassword, verifyPassword, saveFile, getFile, hasMagicSignature, mimeForExt,
```

### static/js/db.js — Line 160
**Explanation:** Executes: `sanitizeFilename, generateTempPassword`.
```js
    sanitizeFilename, generateTempPassword
```

### static/js/db.js — Line 161
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/db.js — Line 162
**Explanation:** Closes the module IIFE and passes the browser `window` object as `global`.
```js
})(window);
```

## Module: `static/js/auth.js` (100 lines)
> RBAC permission matrix, 30-min sliding session, 5-attempt lockout & audit log

### static/js/auth.js — Line 1
**Explanation:** Comment explaining this block: Medi Vault - authentication, RBAC permissions, lockout, and audit logging.
```js
/* Medi Vault - authentication, RBAC permissions, lockout, and audit logging. */
```

### static/js/auth.js — Line 2
**Explanation:** Wraps the module in an Immediately Invoked Function Expression (IIFE) to avoid polluting global scope.
```js
((global) => {
```

### static/js/auth.js — Line 3
**Explanation:** Enables JavaScript strict mode to catch accidental globals and silent errors.
```js
  "use strict";
```

### static/js/auth.js — Line 4
**Explanation:** Declares constant `SESSION_KEY`.
```js
  const SESSION_KEY = "medivault_session_v1";
```

### static/js/auth.js — Line 5
**Explanation:** Declares constant `FLASH_KEY`.
```js
  const FLASH_KEY = "medivault_flash_v1";
```

### static/js/auth.js — Line 6
**Explanation:** Declares constant `SESSION_TTL_MS`.
```js
  const SESSION_TTL_MS = 30 * 60 * 1000;
```

### static/js/auth.js — Line 7
**Explanation:** Declares constant `PERMS`.
```js
  const PERMS = {
```

### static/js/auth.js — Line 8
**Explanation:** Executes: `clerk: ["register", "upload", "view"],`.
```js
    clerk: ["register", "upload", "view"],
```

### static/js/auth.js — Line 9
**Explanation:** Executes: `doctor: ["view", "edit_doc", "upload", "prescribe"],`.
```js
    doctor: ["view", "edit_doc", "upload", "prescribe"],
```

### static/js/auth.js — Line 10
**Explanation:** Executes: `auditor: ["audit", "manage_users"],`.
```js
    auditor: ["audit", "manage_users"],
```

### static/js/auth.js — Line 11
**Explanation:** Executes: `patient: ["portal"]`.
```js
    patient: ["portal"]
```

### static/js/auth.js — Line 12
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 13
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 14
**Explanation:** Defines helper/handler function `getRawSession`.
```js
  const getRawSession = () => { try { const r = localStorage.getItem(SESSION_KEY); return r ? JSON.parse(r) : null; } catch { return null; } };
```

### static/js/auth.js — Line 15
**Explanation:** Defines helper/handler function `saveSession`.
```js
  const saveSession = (sess) => localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
```

### static/js/auth.js — Line 16
**Explanation:** Defines helper/handler function `startSession`.
```js
  const startSession = (u) => saveSession({ username: u.username, role: u.role, session_version: u.session_version || 0, expiresAt: Date.now() + SESSION_TTL_MS });
```

### static/js/auth.js — Line 17
**Explanation:** Defines helper/handler function `clearSession`.
```js
  const clearSession = () => localStorage.removeItem(SESSION_KEY);
```

### static/js/auth.js — Line 18
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 19
**Explanation:** Defines helper/handler function `queueFlash`.
```js
  const queueFlash = (message, category = "info") => {
```

### static/js/auth.js — Line 20
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/auth.js — Line 21
**Explanation:** Declares constant `list`.
```js
      const list = JSON.parse(sessionStorage.getItem(FLASH_KEY) || "[]");
```

### static/js/auth.js — Line 22
**Explanation:** Executes: `list.push({ message, category });`.
```js
      list.push({ message, category });
```

### static/js/auth.js — Line 23
**Explanation:** Executes: `sessionStorage.setItem(FLASH_KEY, JSON.stringify(list));`.
```js
      sessionStorage.setItem(FLASH_KEY, JSON.stringify(list));
```

### static/js/auth.js — Line 24
**Explanation:** Executes: `} catch {}`.
```js
    } catch {}
```

### static/js/auth.js — Line 25
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 26
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 27
**Explanation:** Defines helper/handler function `popFlashes`.
```js
  const popFlashes = () => {
```

### static/js/auth.js — Line 28
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/auth.js — Line 29
**Explanation:** Declares constant `list`.
```js
      const list = JSON.parse(sessionStorage.getItem(FLASH_KEY) || "[]");
```

### static/js/auth.js — Line 30
**Explanation:** Executes: `sessionStorage.removeItem(FLASH_KEY);`.
```js
      sessionStorage.removeItem(FLASH_KEY);
```

### static/js/auth.js — Line 31
**Explanation:** Returns result from the current function (Array.isArray(list) ? list : [];).
```js
      return Array.isArray(list) ? list : [];
```

### static/js/auth.js — Line 32
**Explanation:** Executes: `} catch { return []; }`.
```js
    } catch { return []; }
```

### static/js/auth.js — Line 33
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 34
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 35
**Explanation:** Defines helper/handler function `currentUser`.
```js
  const currentUser = () => {
```

### static/js/auth.js — Line 36
**Explanation:** Declares constant `sess`.
```js
    const sess = getRawSession();
```

### static/js/auth.js — Line 37
**Explanation:** Conditional check: `if (!sess?.username) return { user: null, reason: null };`.
```js
    if (!sess?.username) return { user: null, reason: null };
```

### static/js/auth.js — Line 38
**Explanation:** Conditional check: `if (sess.expiresAt && Date.now() > sess.expiresAt) { clearSession(); return...`.
```js
    if (sess.expiresAt && Date.now() > sess.expiresAt) { clearSession(); return { user: null, reason: "expired" }; }
```

### static/js/auth.js — Line 39
**Explanation:** Defines helper/handler function `user`.
```js
    const user = global.MediVaultDB.getState().users.find((u) => u.username === sess.username);
```

### static/js/auth.js — Line 40
**Explanation:** Conditional check: `if (!user || user.status !== "approved") { clearSession(); return { user: n...`.
```js
    if (!user || user.status !== "approved") { clearSession(); return { user: null, reason: "inactive" }; }
```

### static/js/auth.js — Line 41
**Explanation:** Conditional check: `if ((sess.session_version || 0) !== (user.session_version || 0)) { clearSes...`.
```js
    if ((sess.session_version || 0) !== (user.session_version || 0)) { clearSession(); return { user: null, reason: "version_mismatch" }; }
```

### static/js/auth.js — Line 42
**Explanation:** Executes: `sess.role = user.role;`.
```js
    sess.role = user.role;
```

### static/js/auth.js — Line 43
**Explanation:** Executes: `sess.expiresAt = Date.now() + SESSION_TTL_MS;`.
```js
    sess.expiresAt = Date.now() + SESSION_TTL_MS;
```

### static/js/auth.js — Line 44
**Explanation:** Executes: `saveSession(sess);`.
```js
    saveSession(sess);
```

### static/js/auth.js — Line 45
**Explanation:** Returns result from the current function ({ user, reason: null };).
```js
    return { user, reason: null };
```

### static/js/auth.js — Line 46
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 47
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 48
**Explanation:** Defines helper/handler function `permsFor`.
```js
  const permsFor = (role) => (PERMS[role] ? PERMS[role].slice() : []);
```

### static/js/auth.js — Line 49
**Explanation:** Defines helper/handler function `hasPerm`.
```js
  const hasPerm = (user, perm) => Boolean(user?.role && permsFor(user.role).includes(perm));
```

### static/js/auth.js — Line 50
**Explanation:** Defines helper/handler function `landingFor`.
```js
  const landingFor = (role) => (role === "patient" ? "/portal" : role === "auditor" ? "/audit" : "/patients");
```

### static/js/auth.js — Line 51
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 52
**Explanation:** Defines helper/handler function `logAudit`.
```js
  const logAudit = (action, detail = "", outcome = "ok", actorUsername) => {
```

### static/js/auth.js — Line 53
**Explanation:** Declares constant `DB`.
```js
    const DB = global.MediVaultDB;
```

### static/js/auth.js — Line 54
**Explanation:** Declares constant `state`.
```js
    const state = DB.getState();
```

### static/js/auth.js — Line 55
**Explanation:** Declares constant `actor`.
```js
    const actor = actorUsername || getRawSession()?.username || "anonymous";
```

### static/js/auth.js — Line 56
**Explanation:** Executes: `state.audit.push({ id: DB.nextId(state, "audit"), ts: DB.now(), user: actor, action, detai...`.
```js
    state.audit.push({ id: DB.nextId(state, "audit"), ts: DB.now(), user: actor, action, detail, outcome });
```

### static/js/auth.js — Line 57
**Explanation:** Executes: `DB.saveState(state);`.
```js
    DB.saveState(state);
```

### static/js/auth.js — Line 58
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 59
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 60
**Explanation:** Defines helper/handler function `findLoginUser`.
```js
  const findLoginUser = (identifier) => {
```

### static/js/auth.js — Line 61
**Explanation:** Declares constant `ident`.
```js
    const ident = String(identifier || "").trim();
```

### static/js/auth.js — Line 62
**Explanation:** Conditional check: `if (!ident) return null;`.
```js
    if (!ident) return null;
```

### static/js/auth.js — Line 63
**Explanation:** Declares constant `lower`.
```js
    const lower = ident.toLowerCase();
```

### static/js/auth.js — Line 64
**Explanation:** Returns result from the current function (global.MediVaultDB.getState().users.find((u) => u.username...).
```js
    return global.MediVaultDB.getState().users.find((u) => u.username === ident || u.email?.toLowerCase() === lower) || null;
```

### static/js/auth.js — Line 65
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 66
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 67
**Explanation:** Defines helper/handler function `checkLockout`.
```js
  const checkLockout = (identifier) => {
```

### static/js/auth.js — Line 68
**Explanation:** Declares constant `uname`.
```js
    const uname = String(identifier || "").trim().toLowerCase();
```

### static/js/auth.js — Line 69
**Explanation:** Declares constant `cutoff`.
```js
    const cutoff = Date.now() - 15 * 60 * 1000;
```

### static/js/auth.js — Line 70
**Explanation:** Returns result from the current function (global.MediVaultDB.getState().login_attempts.filter((a) =>...).
```js
    return global.MediVaultDB.getState().login_attempts.filter((a) => a.username_lower === uname && a.tsMs >= cutoff).length >= 5;
```

### static/js/auth.js — Line 71
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 72
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 73
**Explanation:** Defines helper/handler function `recordFailedAttempt`.
```js
  const recordFailedAttempt = (identifier) => {
```

### static/js/auth.js — Line 74
**Explanation:** Declares constant `DB`.
```js
    const DB = global.MediVaultDB;
```

### static/js/auth.js — Line 75
**Explanation:** Declares constant `state`.
```js
    const state = DB.getState();
```

### static/js/auth.js — Line 76
**Explanation:** Executes: `state.login_attempts.push({ id: DB.nextId(state, "login_attempts"), username_lower: String...`.
```js
    state.login_attempts.push({ id: DB.nextId(state, "login_attempts"), username_lower: String(identifier || "").trim().toLowerCase(), ts: DB.now(), tsMs: Date.now() });
```

### static/js/auth.js — Line 77
**Explanation:** Executes: `DB.saveState(state);`.
```js
    DB.saveState(state);
```

### static/js/auth.js — Line 78
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 79
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 80
**Explanation:** Defines helper/handler function `uniqueUsernameFromEmail`.
```js
  const uniqueUsernameFromEmail = (email) => {
```

### static/js/auth.js — Line 81
**Explanation:** Declares mutable variable `base`.
```js
    let base = String(email || "").split("@")[0].toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 24).replace(/^_+|_+$/g, "") || "user";
```

### static/js/auth.js — Line 82
**Explanation:** Conditional check: `if (base.length < 3) base = `${base}_user`.slice(0, 24);`.
```js
    if (base.length < 3) base = `${base}_user`.slice(0, 24);
```

### static/js/auth.js — Line 83
**Explanation:** Declares constant `users`.
```js
    const users = global.MediVaultDB.getState().users;
```

### static/js/auth.js — Line 84
**Explanation:** Declares mutable variable `candidate`.
```js
    let candidate = base, n = 1;
```

### static/js/auth.js — Line 85
**Explanation:** Executes: `while (users.some((u) => u.username === candidate)) candidate = `${base}_${++n}`;`.
```js
    while (users.some((u) => u.username === candidate)) candidate = `${base}_${++n}`;
```

### static/js/auth.js — Line 86
**Explanation:** Returns result from the current function (candidate;).
```js
    return candidate;
```

### static/js/auth.js — Line 87
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 88
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 89
**Explanation:** Defines helper/handler function `nextFreeMrn`.
```js
  const nextFreeMrn = () => {
```

### static/js/auth.js — Line 90
**Explanation:** Declares constant `patients`.
```js
    const patients = global.MediVaultDB.getState().patients;
```

### static/js/auth.js — Line 91
**Explanation:** Declares mutable variable `n`.
```js
    let n = patients.reduce((m, p) => Math.max(m, p.id), 0) + 1001;
```

### static/js/auth.js — Line 92
**Explanation:** Executes: `while (patients.some((p) => p.mrn === `MRN-${n}`)) n++;`.
```js
    while (patients.some((p) => p.mrn === `MRN-${n}`)) n++;
```

### static/js/auth.js — Line 93
**Explanation:** Returns result from the current function (`MRN-${n}`;).
```js
    return `MRN-${n}`;
```

### static/js/auth.js — Line 94
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 95
**Explanation:** Blank separator line for readability.
```js

```

### static/js/auth.js — Line 96
**Explanation:** Exports public API methods on `window.MediVaultAuth`.
```js
  global.MediVaultAuth = {
```

### static/js/auth.js — Line 97
**Explanation:** Executes: `PERMS, startSession, clearSession, queueFlash, popFlashes, currentUser, permsFor, hasPerm,`.
```js
    PERMS, startSession, clearSession, queueFlash, popFlashes, currentUser, permsFor, hasPerm,
```

### static/js/auth.js — Line 98
**Explanation:** Executes: `landingFor, logAudit, findLoginUser, checkLockout, recordFailedAttempt, uniqueUsernameFrom...`.
```js
    landingFor, logAudit, findLoginUser, checkLockout, recordFailedAttempt, uniqueUsernameFromEmail, nextFreeMrn
```

### static/js/auth.js — Line 99
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/auth.js — Line 100
**Explanation:** Closes the module IIFE and passes the browser `window` object as `global`.
```js
})(window);
```

## Module: `static/js/views.js` (473 lines)
> XSS escaping (esc) and all 18 HTML view renderers

### static/js/views.js — Line 1
**Explanation:** Comment explaining this block: Medi Vault - HTML view renderers (client-side replacements for templates).
```js
/* Medi Vault - HTML view renderers (client-side replacements for templates). */
```

### static/js/views.js — Line 2
**Explanation:** Wraps the module in an Immediately Invoked Function Expression (IIFE) to avoid polluting global scope.
```js
((global) => {
```

### static/js/views.js — Line 3
**Explanation:** Enables JavaScript strict mode to catch accidental globals and silent errors.
```js
  "use strict";
```

### static/js/views.js — Line 4
**Explanation:** Defines helper/handler function `esc`.
```js
  const esc = (v) => v == null ? "" : String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
```

### static/js/views.js — Line 5
**Explanation:** Defines helper/handler function `cap`.
```js
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
```

### static/js/views.js — Line 6
**Explanation:** Defines helper/handler function `fieldError`.
```js
  const fieldError = (errs, name) => (errs?.[name] ? `<div class="invalid-feedback d-block" id="${esc(name)}-error">${esc(errs[name])}</div>` : "");
```

### static/js/views.js — Line 7
**Explanation:** Defines helper/handler function `backBtn`.
```js
  const backBtn = (href, label) => `<a href="${href}" class="btn btn-outline-secondary btn-sm rounded-pill mb-3"><i class="bi bi-arrow-left me-1" aria-hidden="true"></i>${label}</a>`;
```

### static/js/views.js — Line 8
**Explanation:** Defines helper/handler function `statCard`.
```js
  const statCard = (col, cls, val, label, icon) => `<div class="${col}"><div class="stat-card ${cls}"><div class="d-flex justify-content-between"><div><div class="stat-value" data-count="${val}">${val}</div><div class="stat-label">${label}</div></div><i class="bi ${icon} stat-icon" aria-hidden="true"></i></div></div></div>`;
```

### static/js/views.js — Line 9
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 10
**Explanation:** Defines helper/handler function `renderNav`.
```js
  const renderNav = (user, path, pendingCount) => {
```

### static/js/views.js — Line 11
**Explanation:** Declares mutable variable `navLinks`.
```js
    let navLinks, navActions;
```

### static/js/views.js — Line 12
**Explanation:** Conditional check: `if (!user) {`.
```js
    if (!user) {
```

### static/js/views.js — Line 13
**Explanation:** Executes: `navLinks = `<div class="nav-links"><a class="${path === "/" ? "current" : ""}" href="/#ove...`.
```js
      navLinks = `<div class="nav-links"><a class="${path === "/" ? "current" : ""}" href="/#overview">Overview</a><a href="/#platform">Platform features</a><a href="/#security">Security</a></div>`;
```

### static/js/views.js — Line 14
**Explanation:** Executes: `navActions = `<div class="nav-actions"><a class="staff-link" href="/login"><i class="bi bi...`.
```js
      navActions = `<div class="nav-actions"><a class="staff-link" href="/login"><i class="bi bi-hospital"></i> Staff login</a><a class="btn btn-gradient" href="/patient-login">Patient portal <i class="bi bi-arrow-right"></i></a></div>`;
```

### static/js/views.js — Line 15
**Explanation:** Executes: `} else {`.
```js
    } else {
```

### static/js/views.js — Line 16
**Explanation:** Conditional check: `if (user.role === "patient") {`.
```js
      if (user.role === "patient") {
```

### static/js/views.js — Line 17
**Explanation:** Executes: `navLinks = `<div class="nav-links"><a class="${path === "/portal" ? "current" : ""}" href=...`.
```js
        navLinks = `<div class="nav-links"><a class="${path === "/portal" ? "current" : ""}" href="/portal">My dashboard</a><a class="${path === "/portal/profile" ? "current" : ""}" href="/portal/profile">My profile</a></div>`;
```

### static/js/views.js — Line 18
**Explanation:** Executes: `} else {`.
```js
      } else {
```

### static/js/views.js — Line 19
**Explanation:** Declares constant `perms`.
```js
        const perms = global.MediVaultAuth.permsFor(user.role);
```

### static/js/views.js — Line 20
**Explanation:** Declares constant `items`.
```js
        const items = [["view", "/patients", "Patient directory"], ["register", "/patients/new", "Register patient"], ["audit", "/audit", "Audit log"], ["manage_users", "/users", "User management"]];
```

### static/js/views.js — Line 21
**Explanation:** Executes: `navLinks = `<div class="nav-links">${items.filter(([p]) => perms.includes(p)).map(([p, hre...`.
```js
        navLinks = `<div class="nav-links">${items.filter(([p]) => perms.includes(p)).map(([p, href, lbl]) => `<a class="${path === href ? "current" : ""}" href="${href}">${esc(lbl)}${p === "manage_users" && pendingCount ? ` (${pendingCount})` : ""}</a>`).join("")}</div>`;
```

### static/js/views.js — Line 22
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/views.js — Line 23
**Explanation:** Executes: `navActions = `<div class="nav-actions"><span class="role-badge">${esc(cap(user.role))}</sp...`.
```js
      navActions = `<div class="nav-actions"><span class="role-badge">${esc(cap(user.role))}</span><a href="/account/password" class="staff-link">Account settings</a><button type="button" id="logout-btn" class="btn btn-surface btn-sm">Logout</button></div>`;
```

### static/js/views.js — Line 24
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/views.js — Line 25
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 26
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="utility no-print"><div class="wrap"><span><i class="bi bi-shield-check"></i> Secure healthcare platform</span><span class="utility-end"><i class="bi bi-lock"></i> Privacy-first access</span></div></div>
```

### static/js/views.js — Line 27
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <nav class="navbar navbar-expand-lg mv-navbar" aria-label="Main navigation"><div class="wrap">
```

### static/js/views.js — Line 28
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <a class="brand navbar-brand" href="/"><i class="bi bi-shield-plus" aria-hidden="true"></i>Medi<span>Vault</span></a>
```

### static/js/views.js — Line 29
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <button type="button" class="theme-toggle" id="theme-toggle" data-theme-toggle aria-label="Switch theme" title="Switch theme"><i class="bi bi-sun-fill icon-sun" aria-hidden="true"></i><i class="bi bi-moon-stars-fill icon-moon" aria-hidden="true"></i></button>
```

### static/js/views.js — Line 30
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><i class="bi bi-list"></i></button>
```

### static/js/views.js — Line 31
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="collapse navbar-collapse" id="mainNav">${navLinks}${navActions}</div>
```

### static/js/views.js — Line 32
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div></nav>`;
```

### static/js/views.js — Line 33
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 34
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 35
**Explanation:** Defines helper/handler function `renderHome`.
```js
  const renderHome = (stats) => {
```

### static/js/views.js — Line 36
**Explanation:** Declares constant `trust`.
```js
    const trust = [["shield-lock", "Role-based access", "The right access for every role"], ["folder2-open", "Private record storage", "Medical files kept off public paths"], ["journal-check", "Auditable activity", "Accountability at every step"]];
```

### static/js/views.js — Line 37
**Explanation:** Declares constant `feats`.
```js
    const feats = [
```

### static/js/views.js — Line 38
**Explanation:** Executes: `["01", "folder2-open", "Medical records", "Keep reports and medical documents organized in...`.
```js
      ["01", "folder2-open", "Medical records", "Keep reports and medical documents organized in one private record.", "/patient-login"],
```

### static/js/views.js — Line 39
**Explanation:** Executes: `["02", "capsule", "Prescriptions", "Review current medicines, dosage instructions, and pre...`.
```js
      ["02", "capsule", "Prescriptions", "Review current medicines, dosage instructions, and prescription history.", "/patient-login"],
```

### static/js/views.js — Line 40
**Explanation:** Executes: `["03", "people", "Patient management", "Register patients and locate the right record by n...`.
```js
      ["03", "people", "Patient management", "Register patients and locate the right record by name or medical record number.", "/login"],
```

### static/js/views.js — Line 41
**Explanation:** Executes: `["04", "shield-check", "Access & oversight", "Review account permissions and monitor activ...`.
```js
      ["04", "shield-check", "Access & oversight", "Review account permissions and monitor activity through a dedicated audit log.", "/login"]
```

### static/js/views.js — Line 42
**Explanation:** Executes: `];`.
```js
    ];
```

### static/js/views.js — Line 43
**Explanation:** Declares constant `snap`.
```js
    const snap = [["Registered patients", stats.patients], ["Private documents", stats.documents], ["Audited actions", stats.audit]];
```

### static/js/views.js — Line 44
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 45
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section class="intro" id="overview"><div class="wrap intro-grid">
```

### static/js/views.js — Line 46
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="intro-copy">
```

### static/js/views.js — Line 47
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <span class="eyebrow"><i class="bi bi-plus-lg"></i> CONNECTED HEALTHCARE</span>
```

### static/js/views.js — Line 48
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <h1>Your health records,<br><em>in one secure place.</em></h1>
```

### static/js/views.js — Line 49
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <p>A private healthcare workspace for patients and care teams. Access medical records, manage prescriptions, and stay connected to your care.</p>
```

### static/js/views.js — Line 50
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="actions"><a class="btn btn-gradient" href="/patient-login"><i class="bi bi-person"></i> Patient portal <i class="bi bi-arrow-right"></i></a><a class="btn btn-surface" href="/login"><i class="bi bi-hospital"></i> Staff login</a></div>
```

### static/js/views.js — Line 51
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="signup-line">New to Medi Vault? <a href="/signup">Create free account <i class="bi bi-arrow-up-right"></i></a></div>
```

### static/js/views.js — Line 52
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div>
```

### static/js/views.js — Line 53
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <figure class="consult"><img src="/static/img/consultation.png" alt="A physician discussing care with a patient during a consultation" width="1024" height="768"><figcaption><span class="tile"><i class="bi bi-shield-check"></i></span><span><b>Private by design</b><small>Access tailored to your role</small></span></figcaption></figure>
```

### static/js/views.js — Line 54
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div></section>
```

### static/js/views.js — Line 55
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section class="trust" aria-label="Platform safeguards"><div class="wrap trust-grid">${trust.map(([i, t, d]) => `<div><i class="bi bi-${i}"></i><span><b>${esc(t)}</b><small>${esc(d)}</small></span></div>`).join("")}</div></section>
```

### static/js/views.js — Line 56
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section id="platform" class="features wrap">
```

### static/js/views.js — Line 57
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="section-heading"><div><span class="eyebrow">PLATFORM OVERVIEW</span><h2>One platform, connected care.</h2></div><p>Purpose-built tools for every part<br class="d-none d-md-inline"> of the care journey.</p></div>
```

### static/js/views.js — Line 58
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="feature-grid">${feats.map(([n, i, t, d, href]) => `<a href="${href}" class="feature"><div class="feature-top"><i class="bi bi-${i} tile"></i><span>${n}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p><i class="bi bi-arrow-up-right feature-arrow"></i></a>`).join("")}</div>
```

### static/js/views.js — Line 59
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </section>
```

### static/js/views.js — Line 60
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section id="security" class="security wrap">
```

### static/js/views.js — Line 61
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div><span class="eyebrow">SECURITY &amp; PRIVACY</span><h2>Protected at every step.</h2><p>Patients see their own records. Clinical staff, records clerks and auditors work within permissions specific to their role.</p><a href="/signup">Create a patient account <i class="bi bi-arrow-right"></i></a></div>
```

### static/js/views.js — Line 62
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="overview-panel"><div class="panel-head"><b><i class="bi bi-grid-1x2"></i> Platform snapshot</b><small>Aggregate totals</small></div>${snap.map(([l, v]) => `<div class="panel-row"><span>${esc(l)}</span><strong>${esc(v)}</strong></div>`).join("")}</div>
```

### static/js/views.js — Line 63
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </section>`;
```

### static/js/views.js — Line 64
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 65
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 66
**Explanation:** Defines helper/handler function `authCard`.
```js
  const authCard = (cfg, form = {}) => `
```

### static/js/views.js — Line 67
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="auth-wrap"><div class="row g-0 w-100 mv-card overflow-hidden fade-up">
```

### static/js/views.js — Line 68
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="col-lg-5 auth-side p-4 p-md-5 d-flex flex-column justify-content-between">
```

### static/js/views.js — Line 69
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div><span class="badge rounded-pill text-bg-light text-primary mb-3 px-3 py-2"><i class="bi ${cfg.badgeIcon} me-1" aria-hidden="true"></i>${cfg.badgeText}</span><h1 class="h2 fw-bold">${cfg.title}</h1><p class="opacity-90">${cfg.sideSub}</p></div>
```

### static/js/views.js — Line 70
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <ul class="list-unstyled d-grid gap-3 my-4">${cfg.bullets.map(([ic, tx]) => `<li class="d-flex gap-3 align-items-center"><span class="feature-dot"><i class="bi ${ic}" aria-hidden="true"></i></span>${tx}</li>`).join("")}</ul>
```

### static/js/views.js — Line 71
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <p class="small opacity-75 mb-0">${cfg.demoNote}</p>
```

### static/js/views.js — Line 72
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 73
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="col-lg-7 p-4 p-md-5">
```

### static/js/views.js — Line 74
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <h2 class="h3 fw-bold mb-1">${cfg.formTitle}</h2><p class="text-body-secondary mb-4">${cfg.formSub}</p>
```

### static/js/views.js — Line 75
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <form id="${cfg.formId}" novalidate>
```

### static/js/views.js — Line 76
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="mb-3"><label for="username" class="form-label">${cfg.userLabel}</label><div class="input-group"><span class="input-group-text"><i class="bi ${cfg.userIcon}" aria-hidden="true"></i></span><input id="username" name="username" class="form-control" value="${esc(form.username || "")}" autocomplete="username" required autofocus></div></div>
```

### static/js/views.js — Line 77
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="mb-4"><label for="password" class="form-label">Password</label><div class="input-group"><input id="password" name="password" type="password" class="form-control" autocomplete="current-password" required><button type="button" class="btn btn-outline-secondary password-toggle-btn" data-target="password" aria-label="Show password"><i class="bi bi-eye" aria-hidden="true"></i></button></div></div>
```

### static/js/views.js — Line 78
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <button type="submit" class="btn btn-gradient w-100 rounded-pill py-2 fw-semibold">${cfg.submitLabel} <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i></button>
```

### static/js/views.js — Line 79
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </form>${cfg.footerHtml || ""}
```

### static/js/views.js — Line 80
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 81
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div>`;
```

### static/js/views.js — Line 82
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 83
**Explanation:** Defines helper/handler function `renderLogin`.
```js
  const renderLogin = (form) => authCard({
```

### static/js/views.js — Line 84
**Explanation:** Executes: `badgeIcon: "bi-hospital", badgeText: "Hospital staff", title: "Welcome back to Medi Vault"...`.
```js
    badgeIcon: "bi-hospital", badgeText: "Hospital staff", title: "Welcome back to Medi Vault",
```

### static/js/views.js — Line 85
**Explanation:** Executes: `sideSub: "Clerks, doctors and auditors sign in here. Your role decides what you can see.",`.
```js
    sideSub: "Clerks, doctors and auditors sign in here. Your role decides what you can see.",
```

### static/js/views.js — Line 86
**Explanation:** Executes: `bullets: [["bi-person-vcard", "Clerks register patients and upload reports"], ["bi-clipboa...`.
```js
    bullets: [["bi-person-vcard", "Clerks register patients and upload reports"], ["bi-clipboard2-pulse", "Doctors edit notes and prescribe"], ["bi-shield-check", "Auditors review logs and manage users"]],
```

### static/js/views.js — Line 87
**Explanation:** Executes: `demoNote: 'Staff logins: <span class="mono">clerk</span>, <span class="mono">doctor</span>...`.
```js
    demoNote: 'Staff logins: <span class="mono">clerk</span>, <span class="mono">doctor</span>, <span class="mono">auditor</span> &bull; password <span class="mono">Demo@1234</span>',
```

### static/js/views.js — Line 88
**Explanation:** Executes: `formTitle: "Staff sign in", formSub: 'Use your username or email. Are you a patient? <a hr...`.
```js
    formTitle: "Staff sign in", formSub: 'Use your username or email. Are you a patient? <a href="/patient-login">Patient login</a>',
```

### static/js/views.js — Line 89
**Explanation:** Executes: `formId: "staff-login-form",`.
```js
    formId: "staff-login-form",
```

### static/js/views.js — Line 90
**Explanation:** Executes: `userLabel: "Username or email", userIcon: "bi-person", submitLabel: "Sign in",`.
```js
    userLabel: "Username or email", userIcon: "bi-person", submitLabel: "Sign in",
```

### static/js/views.js — Line 91
**Explanation:** Executes: `footerHtml: '<p class="text-center text-body-secondary mt-4 mb-0">New hospital staff? <a h...`.
```js
    footerHtml: '<p class="text-center text-body-secondary mt-4 mb-0">New hospital staff? <a href="/signup?type=staff">Request a staff account</a></p>'
```

### static/js/views.js — Line 92
**Explanation:** Executes: `}, form);`.
```js
  }, form);
```

### static/js/views.js — Line 93
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 94
**Explanation:** Defines helper/handler function `renderPatientLogin`.
```js
  const renderPatientLogin = (form) => authCard({
```

### static/js/views.js — Line 95
**Explanation:** Executes: `badgeIcon: "bi-heart-pulse", badgeText: "Patient portal", title: "Your health, in your han...`.
```js
    badgeIcon: "bi-heart-pulse", badgeText: "Patient portal", title: "Your health, in your hands",
```

### static/js/views.js — Line 96
**Explanation:** Executes: `sideSub: "See your current and past medicines, open your reports and print prescriptions a...`.
```js
    sideSub: "See your current and past medicines, open your reports and print prescriptions anytime.",
```

### static/js/views.js — Line 97
**Explanation:** Executes: `bullets: [["bi-capsule", "Active and past prescriptions"], ["bi-file-earmark-medical", "Yo...`.
```js
    bullets: [["bi-capsule", "Active and past prescriptions"], ["bi-file-earmark-medical", "Your lab reports and summaries"], ["bi-lock", "Only you can see your records"]],
```

### static/js/views.js — Line 98
**Explanation:** Executes: `demoNote: 'New patients can <a href="/signup" class="text-white text-decoration-underline"...`.
```js
    demoNote: 'New patients can <a href="/signup" class="text-white text-decoration-underline">create an account</a> anytime.',
```

### static/js/views.js — Line 99
**Explanation:** Executes: `formTitle: "Patient sign in", formSub: 'No account yet? <a href="/signup">Sign up free in ...`.
```js
    formTitle: "Patient sign in", formSub: 'No account yet? <a href="/signup">Sign up free in seconds</a> &bull; Staff? <a href="/login">Staff login</a>',
```

### static/js/views.js — Line 100
**Explanation:** Executes: `formId: "patient-login-form",`.
```js
    formId: "patient-login-form",
```

### static/js/views.js — Line 101
**Explanation:** Executes: `userLabel: "Email or username", userIcon: "bi-envelope", submitLabel: "Open my portal"`.
```js
    userLabel: "Email or username", userIcon: "bi-envelope", submitLabel: "Open my portal"
```

### static/js/views.js — Line 102
**Explanation:** Executes: `}, form);`.
```js
  }, form);
```

### static/js/views.js — Line 103
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 104
**Explanation:** Defines helper/handler function `renderSignup`.
```js
  const renderSignup = (form = {}, errors = {}, today) => {
```

### static/js/views.js — Line 105
**Explanation:** Declares constant `isStaff`.
```js
    const isStaff = form.signup_type === "staff";
```

### static/js/views.js — Line 106
**Explanation:** Defines helper/handler function `inv`.
```js
    const inv = (k) => (errors[k] ? "is-invalid" : "");
```

### static/js/views.js — Line 107
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 108
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="row justify-content-center"><div class="col-lg-9 col-xl-8">
```

### static/js/views.js — Line 109
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="text-center mb-4 fade-up"><h1 class="page-title display-6">Create your <span class="text-gradient">Medi Vault</span> account</h1><p class="text-body-secondary mb-0">Patients get instant access &mdash; no waiting for approval.</p></div>
```

### static/js/views.js — Line 110
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="mv-card p-4 p-md-5 fade-up">
```

### static/js/views.js — Line 111
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <form id="signup-form" novalidate>
```

### static/js/views.js — Line 112
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <fieldset class="mb-4"><legend class="form-label">I am a...</legend><div class="row g-3">
```

### static/js/views.js — Line 113
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label class="type-option d-block"><input class="visually-hidden" type="radio" name="signup_type" id="signup-type-patient" value="patient" ${!isStaff ? "checked" : ""}><span class="type-card d-block"><span class="d-flex align-items-center gap-2 mb-1"><i class="bi bi-heart-pulse-fill type-icon text-danger" aria-hidden="true"></i><strong>Patient</strong><span class="chip chip-ok ms-auto">Instant</span></span><small class="text-body-secondary">Account is active immediately with your own health record.</small></span></label></div>
```

### static/js/views.js — Line 114
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label class="type-option d-block"><input class="visually-hidden" type="radio" name="signup_type" id="signup-type-staff" value="staff" ${isStaff ? "checked" : ""}><span class="type-card d-block"><span class="d-flex align-items-center gap-2 mb-1"><i class="bi bi-hospital-fill type-icon text-primary" aria-hidden="true"></i><strong>Hospital staff</strong><span class="chip chip-pending ms-auto">Role review</span></span><small class="text-body-secondary">Clinical access to patient data needs an auditor to assign your role.</small></span></label></div>
```

### static/js/views.js — Line 115
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            </div></fieldset>
```

### static/js/views.js — Line 116
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="row g-3">
```

### static/js/views.js — Line 117
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label for="full_name" class="form-label">Full name</label><input id="full_name" name="full_name" class="form-control ${inv("full_name")}" value="${esc(form.full_name || "")}" autocomplete="name" maxlength="100" required>${fieldError(errors, "full_name")}</div>
```

### static/js/views.js — Line 118
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label for="email" class="form-label">Email</label><input id="email" name="email" type="email" class="form-control ${inv("email")}" value="${esc(form.email || "")}" autocomplete="email" maxlength="254" required>${fieldError(errors, "email")}</div>
```

### static/js/views.js — Line 119
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6" id="patient-dob-group"><label for="dob" class="form-label">Date of birth</label><input id="dob" name="dob" type="date" class="form-control ${inv("dob")}" value="${esc(form.dob || "")}" max="${esc(today)}">${fieldError(errors, "dob")}</div>
```

### static/js/views.js — Line 120
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label for="username" class="form-label">Username <span class="text-body-secondary fw-normal">(optional)</span></label><input id="username" name="username" class="form-control ${inv("username")}" value="${esc(form.username || "")}" autocomplete="username" maxlength="30" placeholder="auto from email" aria-describedby="username-hint"><div class="form-text" id="username-hint">3-30 lowercase letters, digits or underscores.</div>${fieldError(errors, "username")}</div>
```

### static/js/views.js — Line 121
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label for="password" class="form-label">Password</label><div class="input-group"><input id="password" name="password" type="password" class="form-control ${inv("password")}" autocomplete="new-password" minlength="10" required aria-describedby="password-strength-text"><button type="button" class="btn btn-outline-secondary password-toggle-btn" data-target="password" aria-label="Show password"><i class="bi bi-eye" aria-hidden="true"></i></button></div><div class="strength-bar mt-2" aria-hidden="true"><span id="password-strength-bar"></span></div><div class="form-text" id="password-strength-text" aria-live="polite">At least 10 characters.</div>${fieldError(errors, "password")}</div>
```

### static/js/views.js — Line 122
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-6"><label for="confirm_password" class="form-label">Confirm password</label><input id="confirm_password" name="confirm_password" type="password" class="form-control ${inv("confirm_password")}" autocomplete="new-password" required><div class="form-text" id="password-match-text" aria-live="polite"></div>${fieldError(errors, "confirm_password")}</div>
```

### static/js/views.js — Line 123
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            </div>
```

### static/js/views.js — Line 124
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <button type="submit" class="btn btn-gradient w-100 rounded-pill py-2 fw-semibold mt-4" id="signup-submit"><i class="bi bi-person-check me-1" aria-hidden="true"></i><span id="signup-submit-label">${isStaff ? "Request staff account" : "Create my account"}</span></button>
```

### static/js/views.js — Line 125
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          </form>
```

### static/js/views.js — Line 126
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <p class="text-center text-body-secondary mt-4 mb-0">Already have an account? <a href="/patient-login">Patient login</a> &bull; <a href="/login">Staff login</a></p>
```

### static/js/views.js — Line 127
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div>
```

### static/js/views.js — Line 128
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div></div>`;
```

### static/js/views.js — Line 129
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 130
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 131
**Explanation:** Defines helper/handler function `renderPasswordChange`.
```js
  const renderPasswordChange = (errors = {}, mustChange, hasPassword) => `
```

### static/js/views.js — Line 132
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-md-8 col-lg-6"><div class="mv-card fade-up">
```

### static/js/views.js — Line 133
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-header"><div><h1 class="h4 fw-bold mb-1"><i class="bi bi-shield-lock-fill text-primary me-2" aria-hidden="true"></i>${hasPassword ? "Change password" : "Set a password"}</h1><p class="small text-body-secondary mb-0">Minimum 10 characters, different from your current password.</p></div></div>
```

### static/js/views.js — Line 134
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-body">
```

### static/js/views.js — Line 135
**Explanation:** Executes: `${mustChange ? '<div class="alert alert-warning rounded-4 border-0 d-flex gap-2" role="ale...`.
```js
        ${mustChange ? '<div class="alert alert-warning rounded-4 border-0 d-flex gap-2" role="alert"><i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i><div>You are using a temporary password. Set a new one before continuing.</div></div>' : ""}
```

### static/js/views.js — Line 136
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <form id="password-change-form" novalidate>
```

### static/js/views.js — Line 137
**Explanation:** Executes: `${hasPassword ? `<div class="mb-3"><label for="current_password" class="form-label">Curren...`.
```js
          ${hasPassword ? `<div class="mb-3"><label for="current_password" class="form-label">Current password</label><div class="input-group"><input id="current_password" name="current_password" type="password" class="form-control ${errors.current_password ? "is-invalid" : ""}" autocomplete="current-password" required><button type="button" class="btn btn-outline-secondary password-toggle-btn" data-target="current_password" aria-label="Show password"><i class="bi bi-eye" aria-hidden="true"></i></button></div>${fieldError(errors, "current_password")}</div>` : ""}
```

### static/js/views.js — Line 138
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="mb-3"><label for="new_password" class="form-label">New password</label><div class="input-group"><input id="new_password" name="new_password" type="password" class="form-control ${errors.new_password ? "is-invalid" : ""}" autocomplete="new-password" minlength="10" required aria-describedby="password-strength-text"><button type="button" class="btn btn-outline-secondary password-toggle-btn" data-target="new_password" aria-label="Show password"><i class="bi bi-eye" aria-hidden="true"></i></button><button type="button" class="btn btn-outline-primary generate-password-btn" data-target="new_password" title="Generate a strong password"><i class="bi bi-magic" aria-hidden="true"></i><span class="visually-hidden">Generate a strong password</span></button></div><div class="strength-bar mt-2" aria-hidden="true"><span id="password-strength-bar"></span></div><div class="form-text" id="password-strength-text" aria-live="polite">At least 10 characters.</div>${fieldError(errors, "new_password")}</div>
```

### static/js/views.js — Line 139
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="mb-4"><label for="confirm_password" class="form-label">Confirm new password</label><input id="confirm_password" name="confirm_password" type="password" class="form-control ${errors.confirm_password ? "is-invalid" : ""}" autocomplete="new-password" required><div class="form-text" id="password-match-text" aria-live="polite"></div>${fieldError(errors, "confirm_password")}</div>
```

### static/js/views.js — Line 140
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <button type="submit" class="btn btn-gradient w-100 rounded-pill py-2 fw-semibold"><i class="bi bi-check2-circle me-1" aria-hidden="true"></i>Update password</button>
```

### static/js/views.js — Line 141
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </form>
```

### static/js/views.js — Line 142
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 143
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 144
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 145
**Explanation:** Defines helper/handler function `renderPatients`.
```js
  const renderPatients = (q, rows, stats, user, perms) => {
```

### static/js/views.js — Line 146
**Explanation:** Declares constant `isDoctor`.
```js
    const isDoctor = user.role === "doctor";
```

### static/js/views.js — Line 147
**Explanation:** Defines helper/handler function `rowsHtml`.
```js
    const rowsHtml = rows.map((r) => `
```

### static/js/views.js — Line 148
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <tr>
```

### static/js/views.js — Line 149
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><span class="mrn">${esc(r.mrn)}</span></td>
```

### static/js/views.js — Line 150
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><div class="d-flex align-items-center gap-2"><span class="avatar" style="background: var(--mv-gradient-soft);" aria-hidden="true">${esc((r.name || "?")[0].toUpperCase())}</span><strong>${esc(r.name)}</strong></div></td>
```

### static/js/views.js — Line 151
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td>${esc(r.dob || "-")}</td>
```

### static/js/views.js — Line 152
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td>${esc(r.registered_on || r.created_at?.slice(0, 10) || "-")}</td>
```

### static/js/views.js — Line 153
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><span class="chip chip-version"><i class="bi bi-files" aria-hidden="true"></i>${esc(r.doc_count)}</span></td>
```

### static/js/views.js — Line 154
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="text-end"><a href="/patients/${r.id}" class="btn btn-sm btn-gradient rounded-pill px-3">Open <i class="bi bi-chevron-right" aria-hidden="true"></i></a></td>
```

### static/js/views.js — Line 155
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </tr>`).join("");
```

### static/js/views.js — Line 156
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 157
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4 fade-up">
```

### static/js/views.js — Line 158
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div><span class="eyebrow">${isDoctor ? "CLINICAL WORKSPACE" : "REGISTRATION DESK"}</span><h1 class="page-title h2 mb-1">Welcome, <span class="text-gradient">${esc(user.username)}</span></h1><p class="text-body-secondary mb-0">${isDoctor ? "Review patient records, medical documents and prescriptions." : "Register patients, organize documents and look up medical records."}</p></div>
```

### static/js/views.js — Line 159
**Explanation:** Executes: `${perms.includes("register") ? '<a href="/patients/new" class="btn btn-gradient rounded-pi...`.
```js
        ${perms.includes("register") ? '<a href="/patients/new" class="btn btn-gradient rounded-pill px-4" id="btn-register-patient"><i class="bi bi-person-plus me-1" aria-hidden="true"></i>Register patient</a>' : ""}
```

### static/js/views.js — Line 160
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 161
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section class="row g-3 mb-4" aria-label="Summary">
```

### static/js/views.js — Line 162
**Explanation:** Executes: `${statCard("col-6 col-lg-3", "stat-cyan", stats.patients, "Patients", "bi-people-fill")}`.
```js
        ${statCard("col-6 col-lg-3", "stat-cyan", stats.patients, "Patients", "bi-people-fill")}
```

### static/js/views.js — Line 163
**Explanation:** Executes: `${statCard("col-6 col-lg-3", "stat-indigo", stats.documents, "Documents", "bi-file-earmark...`.
```js
        ${statCard("col-6 col-lg-3", "stat-indigo", stats.documents, "Documents", "bi-file-earmark-medical-fill")}
```

### static/js/views.js — Line 164
**Explanation:** Executes: `${statCard("col-6 col-lg-3", "stat-pink", stats.active_rx, "Active prescriptions", "bi-cap...`.
```js
        ${statCard("col-6 col-lg-3", "stat-pink", stats.active_rx, "Active prescriptions", "bi-capsule-pill")}
```

### static/js/views.js — Line 165
**Explanation:** Executes: `${statCard("col-6 col-lg-3", "stat-amber", stats.today, "New today", "bi-calendar-heart-fi...`.
```js
        ${statCard("col-6 col-lg-3", "stat-amber", stats.today, "New today", "bi-calendar-heart-fill")}
```

### static/js/views.js — Line 166
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </section>
```

### static/js/views.js — Line 167
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card fade-up">
```

### static/js/views.js — Line 168
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="mv-card-header"><h2 class="h5 fw-bold mb-0"><i class="bi bi-search-heart me-2 text-primary" aria-hidden="true"></i>Patient directory</h2>
```

### static/js/views.js — Line 169
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <form id="patient-search-form" class="d-flex gap-2 flex-grow-1 justify-content-end" role="search" style="max-width: 520px;">
```

### static/js/views.js — Line 170
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <label for="client-patient-filter" class="visually-hidden">Search patients by name or MRN</label>
```

### static/js/views.js — Line 171
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="input-group"><span class="input-group-text"><i class="bi bi-search" aria-hidden="true"></i></span><input id="client-patient-filter" name="q" value="${esc(q || "")}" class="form-control" placeholder="Type a name or MRN to filter live..." autocomplete="off"></div>
```

### static/js/views.js — Line 172
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <button type="submit" class="btn btn-outline-primary rounded-pill px-3 no-loading">Search</button>
```

### static/js/views.js — Line 173
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          </form>
```

### static/js/views.js — Line 174
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div>
```

### static/js/views.js — Line 175
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="table-responsive"><table class="table mv-table" id="patients-table"><thead><tr><th scope="col">MRN</th><th scope="col">Name</th><th scope="col">Date of birth</th><th scope="col">Registered</th><th scope="col">Documents</th><th scope="col" class="text-end">Action</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
```

### static/js/views.js — Line 176
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div id="patient-filter-empty" class="empty-state" style="display: ${rows.length ? "none" : "block"};"><i class="bi bi-person-x" aria-hidden="true"></i><p class="mb-0">No patients match your search.</p></div>
```

### static/js/views.js — Line 177
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>`;
```

### static/js/views.js — Line 178
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 179
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 180
**Explanation:** Defines helper/handler function `renderPatientNew`.
```js
  const renderPatientNew = (form = {}, errors = {}, today) => `
```

### static/js/views.js — Line 181
**Explanation:** Executes: `${backBtn("/patients", "Back to patients")}`.
```js
    ${backBtn("/patients", "Back to patients")}
```

### static/js/views.js — Line 182
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-lg-8 col-xl-7"><div class="mv-card fade-up">
```

### static/js/views.js — Line 183
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-header"><div class="d-flex align-items-center gap-3"><span class="header-icon" aria-hidden="true"><i class="bi bi-person-plus-fill"></i></span><div><h1 class="h4 fw-bold mb-1">Register new patient</h1><p class="text-body-secondary mb-0 small">Create a record in the patient directory. MRN must be unique.</p></div></div></div>
```

### static/js/views.js — Line 184
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <form id="patient-new-form" class="mv-card-body" novalidate>
```

### static/js/views.js — Line 185
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <fieldset class="form-section"><legend class="form-section-title"><i class="bi bi-person-vcard" aria-hidden="true"></i>Patient identity</legend><div class="row g-3">
```

### static/js/views.js — Line 186
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-12"><label for="name" class="form-label">Full name</label><div class="input-group has-validation"><span class="input-group-text"><i class="bi bi-person" aria-hidden="true"></i></span><input id="name" name="name" class="form-control ${errors.name ? "is-invalid" : ""}" value="${esc(form.name || "")}" maxlength="100" required placeholder="e.g. Priya Sharma" autocomplete="off"></div>${fieldError(errors, "name")}</div>
```

### static/js/views.js — Line 187
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-12"><label for="mrn" class="form-label">Medical Record Number (MRN)</label><div class="input-group has-validation"><span class="input-group-text"><i class="bi bi-upc-scan" aria-hidden="true"></i></span><input id="mrn" name="mrn" class="form-control mono ${errors.mrn ? "is-invalid" : ""}" value="${esc(form.mrn || "")}" maxlength="20" required placeholder="MRN-2001" autocomplete="off"></div><div class="form-text" id="mrn-hint">3-20 letters, digits or hyphens.</div>${fieldError(errors, "mrn")}</div>
```

### static/js/views.js — Line 188
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div></fieldset>
```

### static/js/views.js — Line 189
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <fieldset class="form-section"><legend class="form-section-title is-blue"><i class="bi bi-calendar3" aria-hidden="true"></i>Key dates</legend><div class="row g-3">
```

### static/js/views.js — Line 190
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="dob" class="form-label">Date of birth</label><input id="dob" name="dob" type="date" class="form-control ${errors.dob ? "is-invalid" : ""}" value="${esc(form.dob || "")}" max="${esc(today)}" required><div class="form-text" id="dob-hint">Must be today or earlier.</div>${fieldError(errors, "dob")}</div>
```

### static/js/views.js — Line 191
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="registered_on" class="form-label">Registration date</label><input id="registered_on" name="registered_on" type="date" class="form-control ${errors.registered_on ? "is-invalid" : ""}" value="${esc(form.registered_on || today)}" min="${esc(today)}" required><div class="form-text" id="reg-hint">Defaults to today. Past dates are rejected.</div>${fieldError(errors, "registered_on")}</div>
```

### static/js/views.js — Line 192
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div></fieldset>
```

### static/js/views.js — Line 193
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="form-actions"><a href="/patients" class="btn btn-outline-secondary rounded-pill px-4">Cancel</a><button type="submit" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-check2-circle me-1" aria-hidden="true"></i>Register patient</button></div>
```

### static/js/views.js — Line 194
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </form>
```

### static/js/views.js — Line 195
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 196
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 197
**Explanation:** Defines helper/handler function `renderPatientDetail`.
```js
  const renderPatientDetail = (p, docs, prescriptions, perms) => {
```

### static/js/views.js — Line 198
**Explanation:** Declares constant `canPrescribe`.
```js
    const canPrescribe = perms.includes("prescribe"), canEditDoc = perms.includes("edit_doc"), canUpload = perms.includes("upload");
```

### static/js/views.js — Line 199
**Explanation:** Defines helper/handler function `activeRxCount`.
```js
    const activeRxCount = prescriptions.filter((rx) => rx.status === "active").length;
```

### static/js/views.js — Line 200
**Explanation:** Defines helper/handler function `docsBody`.
```js
    const docsBody = docs.length ? docs.map((d) => `
```

### static/js/views.js — Line 201
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <tr>
```

### static/js/views.js — Line 202
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><i class="bi ${(d.stored_name || "").toLowerCase().endsWith(".pdf") ? "bi-file-earmark-pdf-fill text-danger" : "bi-file-earmark-image-fill text-info"} me-1" aria-hidden="true"></i><strong>${esc(d.title)}</strong></td>
```

### static/js/views.js — Line 203
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><span class="chip chip-type">${esc(d.doc_type)}</span></td><td><span class="chip chip-version">v${esc(d.version || 1)}</span></td>
```

### static/js/views.js — Line 204
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td>${esc(d.uploaded_by)}</td><td class="small text-nowrap">${esc(d.created_at)}</td>
```

### static/js/views.js — Line 205
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="small text-body-secondary text-truncate" style="max-width: 200px;" title="${esc(d.notes || "")}">${esc(d.notes || "-")}</td>
```

### static/js/views.js — Line 206
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="text-end text-nowrap"><button type="button" class="btn btn-sm btn-outline-primary rounded-pill me-1" data-open-doc="${d.id}"><i class="bi bi-box-arrow-up-right me-1" aria-hidden="true"></i>Open</button>${canEditDoc ? `<a href="/documents/${d.id}/edit" class="btn btn-sm btn-gradient rounded-pill"><i class="bi bi-pencil me-1" aria-hidden="true"></i>Edit</a>` : ""}</td>
```

### static/js/views.js — Line 207
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </tr>`).join("") : '<tr><td colspan="7"><div class="empty-state"><i class="bi bi-folder-x" aria-hidden="true"></i>No documents uploaded yet for this patient.</div></td></tr>';
```

### static/js/views.js — Line 208
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 209
**Explanation:** Defines helper/handler function `rxBody`.
```js
    const rxBody = prescriptions.length ? prescriptions.map((rx) => `
```

### static/js/views.js — Line 210
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <tr>
```

### static/js/views.js — Line 211
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><i class="bi bi-capsule-pill text-danger me-1" aria-hidden="true"></i><strong>${esc(rx.medicine)}</strong></td>
```

### static/js/views.js — Line 212
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td>${esc(rx.dosage)}</td><td>${esc(rx.frequency)}</td><td>${esc(rx.duration)}</td>
```

### static/js/views.js — Line 213
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td><span class="chip chip-${esc(rx.status)}">${esc(rx.status)}</span></td>
```

### static/js/views.js — Line 214
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="small">Dr. ${esc(rx.prescribed_by)}<br><span class="text-body-secondary">${esc((rx.prescribed_at || "").slice(0, 10))}</span></td>
```

### static/js/views.js — Line 215
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="small text-body-secondary" style="max-width: 220px;">${rx.instructions ? `<div>${esc(rx.instructions)}</div>` : ""}${rx.status === "stopped" ? `<div class="text-danger">Stopped (${esc((rx.stopped_at || "").slice(0, 10))})${rx.stop_reason ? `: ${esc(rx.stop_reason)}` : ""}</div>` : ""}</td>
```

### static/js/views.js — Line 216
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <td class="text-end text-nowrap"><a href="/prescriptions/${rx.id}/print" class="btn btn-sm btn-outline-primary rounded-pill me-1"><i class="bi bi-printer me-1" aria-hidden="true"></i>Print</a>${rx.status === "active" ? `<button type="button" class="btn btn-sm btn-outline-danger rounded-pill" data-stop-rx="${rx.id}" data-confirm="Stop prescription for '${esc(rx.medicine)}'?" data-confirm-title="Stop Prescription" data-has-reason="true"><i class="bi bi-stop-circle me-1" aria-hidden="true"></i>Stop</button>` : ""}</td>
```

### static/js/views.js — Line 217
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </tr>`).join("") : '<tr><td colspan="8"><div class="empty-state"><i class="bi bi-capsule" aria-hidden="true"></i>No prescriptions recorded for this patient.</div></td></tr>';
```

### static/js/views.js — Line 218
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 219
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 220
**Explanation:** Executes: `${backBtn("/patients", "Back to patients")}`.
```js
      ${backBtn("/patients", "Back to patients")}
```

### static/js/views.js — Line 221
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section class="hero p-4 p-md-4 mb-4 fade-up"><div class="d-flex flex-wrap align-items-center gap-3">
```

### static/js/views.js — Line 222
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <span class="avatar" style="width: 3.5rem; height: 3.5rem; font-size: 1.3rem;" aria-hidden="true">${esc((p.name || "?")[0].toUpperCase())}</span>
```

### static/js/views.js — Line 223
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="flex-grow-1"><h1 class="h3 fw-bold mb-1">${esc(p.name)}</h1><div class="d-flex flex-wrap gap-3 small opacity-90">
```

### static/js/views.js — Line 224
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <span><i class="bi bi-upc-scan me-1" aria-hidden="true"></i>MRN: <strong class="mono">${esc(p.mrn)}</strong></span>
```

### static/js/views.js — Line 225
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <span><i class="bi bi-cake2 me-1" aria-hidden="true"></i>Date of Birth: <strong>${esc(p.dob || "Not provided")}</strong></span>
```

### static/js/views.js — Line 226
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <span><i class="bi bi-calendar-check me-1" aria-hidden="true"></i>Registered On: <strong>${esc(p.registered_on || p.created_at?.slice(0, 10))}</strong></span>
```

### static/js/views.js — Line 227
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div></div>
```

### static/js/views.js — Line 228
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="d-flex gap-2"><span class="badge rounded-pill text-bg-light px-3 py-2"><i class="bi bi-files me-1" aria-hidden="true"></i>${docs.length} documents</span>${canPrescribe ? `<span class="badge rounded-pill text-bg-light px-3 py-2"><i class="bi bi-capsule me-1" aria-hidden="true"></i>${activeRxCount} active Rx</span>` : ""}</div>
```

### static/js/views.js — Line 229
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div></section>
```

### static/js/views.js — Line 230
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <ul class="nav mv-tabs mb-3" id="patientTabs" role="tablist">
```

### static/js/views.js — Line 231
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <li class="nav-item" role="presentation"><button class="nav-link active" id="docs-tab" data-bs-toggle="tab" data-bs-target="#docs-pane" type="button" role="tab" aria-controls="docs-pane" aria-selected="true"><i class="bi bi-folder2-open me-1" aria-hidden="true"></i>Documents <span class="badge rounded-pill ms-1">${docs.length}</span></button></li>
```

### static/js/views.js — Line 232
**Explanation:** Executes: `${canPrescribe ? `<li class="nav-item" role="presentation"><button class="nav-link" id="rx...`.
```js
        ${canPrescribe ? `<li class="nav-item" role="presentation"><button class="nav-link" id="rx-tab" data-bs-toggle="tab" data-bs-target="#rx-pane" type="button" role="tab" aria-controls="rx-pane" aria-selected="false"><i class="bi bi-capsule me-1" aria-hidden="true"></i>Prescriptions <span class="badge rounded-pill ms-1">${prescriptions.length}</span></button></li>` : ""}
```

### static/js/views.js — Line 233
**Explanation:** Executes: `${canUpload ? '<li class="nav-item" role="presentation"><button class="nav-link" id="uploa...`.
```js
        ${canUpload ? '<li class="nav-item" role="presentation"><button class="nav-link" id="upload-tab" data-bs-toggle="tab" data-bs-target="#upload-pane" type="button" role="tab" aria-controls="upload-pane" aria-selected="false"><i class="bi bi-cloud-arrow-up me-1" aria-hidden="true"></i>Upload</button></li>' : ""}
```

### static/js/views.js — Line 234
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </ul>
```

### static/js/views.js — Line 235
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="tab-content">
```

### static/js/views.js — Line 236
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="tab-pane fade show active" id="docs-pane" role="tabpanel" aria-labelledby="docs-tab" tabindex="0"><div class="mv-card"><div class="mv-card-header"><h2 class="h5 fw-bold mb-0">Documents &amp; Reports</h2></div><div class="table-responsive"><table class="table mv-table"><thead><tr><th scope="col">Title</th><th scope="col">Type</th><th scope="col">Version</th><th scope="col">Uploaded by</th><th scope="col">Uploaded at</th><th scope="col">Notes</th><th scope="col" class="text-end">Actions</th></tr></thead><tbody>${docsBody}</tbody></table></div></div></div>
```

### static/js/views.js — Line 237
**Explanation:** Executes: `${canPrescribe ? `<div class="tab-pane fade" id="rx-pane" role="tabpanel" aria-labelledby=...`.
```js
        ${canPrescribe ? `<div class="tab-pane fade" id="rx-pane" role="tabpanel" aria-labelledby="rx-tab" tabindex="0"><div class="mv-card"><div class="mv-card-header"><div><h2 class="h5 fw-bold mb-0">Prescriptions</h2><p class="small text-body-secondary mb-0">Active medications and medication history</p></div><a href="/patients/${p.id}/prescriptions/new" class="btn btn-gradient btn-sm rounded-pill px-3"><i class="bi bi-plus-lg me-1" aria-hidden="true"></i>+ Add prescription</a></div><div class="table-responsive"><table class="table mv-table"><thead><tr><th scope="col">Medicine</th><th scope="col">Dosage</th><th scope="col">Frequency</th><th scope="col">Duration</th><th scope="col">Status</th><th scope="col">Prescribed</th><th scope="col">Instructions / stop reason</th><th scope="col" class="text-end">Actions</th></tr></thead><tbody>${rxBody}</tbody></table></div></div></div>` : ""}
```

### static/js/views.js — Line 238
**Explanation:** Executes: `${canUpload ? `<div class="tab-pane fade" id="upload-pane" role="tabpanel" aria-labelledby...`.
```js
        ${canUpload ? `<div class="tab-pane fade" id="upload-pane" role="tabpanel" aria-labelledby="upload-tab" tabindex="0"><div class="mv-card"><div class="mv-card-header"><div><h2 class="h5 fw-bold mb-0">Upload document</h2><p class="small text-body-secondary mb-0">PDF, PNG or JPG only &bull; max 5 MB &bull; real file signature verified</p></div></div><form id="upload-doc-form" data-patient-id="${p.id}" class="mv-card-body"><div class="row g-3"><div class="col-md-8"><label for="title" class="form-label">Document title</label><input id="title" name="title" class="form-control" placeholder="e.g. Complete Blood Count Report" maxlength="100" required></div><div class="col-md-4"><label for="doc_type" class="form-label">Document type</label><select id="doc_type" name="doc_type" class="form-select"><option value="Lab report">Lab report</option><option value="Prescription">Prescription</option><option value="Discharge summary">Discharge summary</option><option value="Scan">Scan</option><option value="Other">Other</option></select></div><div class="col-12"><span class="form-label d-block" id="upload-file-label">File</span><div class="dropzone" id="upload-dropzone" data-max-bytes="5242880"><input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg" required aria-labelledby="upload-file-label"><i class="bi bi-cloud-arrow-up-fill dz-icon" aria-hidden="true"></i><p class="fw-semibold mb-1">Drag and drop a file here, or click to browse</p><small class="text-body-secondary">Supports PDF, PNG, JPG (maximum 5 MB)</small><div class="dropzone-preview" aria-live="polite"></div></div></div></div><button type="submit" class="btn btn-gradient rounded-pill px-4 mt-4"><i class="bi bi-upload me-1" aria-hidden="true"></i>Upload document</button></form></div></div>` : ""}
```

### static/js/views.js — Line 239
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>`;
```

### static/js/views.js — Line 240
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 241
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 242
**Explanation:** Defines helper/handler function `renderDocumentEdit`.
```js
  const renderDocumentEdit = (d, patient, history) => {
```

### static/js/views.js — Line 243
**Explanation:** Declares constant `types`.
```js
    const types = ["Lab report", "Prescription", "Discharge summary", "Scan", "Other"];
```

### static/js/views.js — Line 244
**Explanation:** Conditional check: `if (!types.includes(d.doc_type)) types.push(d.doc_type);`.
```js
    if (!types.includes(d.doc_type)) types.push(d.doc_type);
```

### static/js/views.js — Line 245
**Explanation:** Defines helper/handler function `options`.
```js
    const options = types.map((t) => `<option value="${esc(t)}" ${d.doc_type === t ? "selected" : ""}>${esc(t)}</option>`).join("");
```

### static/js/views.js — Line 246
**Explanation:** Defines helper/handler function `historyHtml`.
```js
    const historyHtml = history.length ? history.map((h) => {
```

### static/js/views.js — Line 247
**Explanation:** Declares constant `cls`.
```js
      const cls = h.change_type === "new_version" ? "chip-ok" : h.change_type === "created" ? "chip-type" : "chip-pending";
```

### static/js/views.js — Line 248
**Explanation:** Returns result from the current function (`<li class="d-flex gap-3"><span class="timeline-dot mt-2 f...).
```js
      return `<li class="d-flex gap-3"><span class="timeline-dot mt-2 flex-shrink-0" aria-hidden="true"></span><div class="flex-grow-1 border-bottom pb-3"><div class="d-flex flex-wrap align-items-center gap-2 mb-1"><span class="chip chip-version">v${esc(h.version)}</span><span class="chip ${cls}">${esc((h.change_type || "").replace(/_/g, " "))}</span>${h.stored_name ? `<button type="button" class="btn btn-sm btn-link ms-auto p-0" data-open-history="${h.id}">Open snapshot</button>` : ""}</div><div class="fw-semibold">${esc(h.title)} <span class="text-body-secondary fw-normal small">&bull; ${esc(h.doc_type)}</span></div>${h.notes ? `<div class="small text-body-secondary">${esc(h.notes)}</div>` : ""}<div class="small text-body-secondary"><i class="bi bi-person me-1" aria-hidden="true"></i>${esc(h.changed_by)} &bull; ${esc(h.changed_at)}</div></div></li>`;
```

### static/js/views.js — Line 249
**Explanation:** Executes: `}).join("") : '<li class="empty-state"><i class="bi bi-clock" aria-hidden="true"></i>No pr...`.
```js
    }).join("") : '<li class="empty-state"><i class="bi bi-clock" aria-hidden="true"></i>No prior version history recorded.</li>';
```

### static/js/views.js — Line 250
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 251
**Explanation:** Executes: `${backBtn(`/patients/${d.patient_id}`, "Back to patient record")}`.
```js
      ${backBtn(`/patients/${d.patient_id}`, "Back to patient record")}
```

### static/js/views.js — Line 252
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="row g-4">
```

### static/js/views.js — Line 253
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="col-lg-7"><div class="mv-card fade-up">
```

### static/js/views.js — Line 254
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="mv-card-header"><div><h1 class="h4 fw-bold mb-1"><i class="bi bi-pencil-square text-primary me-2" aria-hidden="true"></i>Edit document</h1><p class="text-body-secondary small mb-0">Patient MRN: <span class="mrn">${esc(patient.mrn)}</span> &bull; Current version: <span class="chip chip-version">v${esc(d.version || 1)}</span></p></div><button type="button" class="btn btn-sm btn-outline-primary rounded-pill" data-open-doc="${d.id}"><i class="bi bi-eye me-1" aria-hidden="true"></i>View current file</button></div>
```

### static/js/views.js — Line 255
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <form id="doc-edit-form" data-doc-id="${d.id}" class="mv-card-body">
```

### static/js/views.js — Line 256
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="row g-3">
```

### static/js/views.js — Line 257
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-8"><label for="title" class="form-label">Document title</label><input id="title" name="title" class="form-control" value="${esc(d.title)}" maxlength="100" required></div>
```

### static/js/views.js — Line 258
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-md-4"><label for="doc_type" class="form-label">Document type</label><select id="doc_type" name="doc_type" class="form-select">${options}</select></div>
```

### static/js/views.js — Line 259
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-12"><label for="notes" class="form-label">Clinical notes</label><textarea id="notes" name="notes" rows="4" class="form-control" placeholder="Add doctor or clinical notes here..." aria-describedby="notes-hint">${esc(d.notes || "")}</textarea><div class="form-text" id="notes-hint">Notes are saved in the version history and hidden from the patient portal.</div></div>
```

### static/js/views.js — Line 260
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
              <div class="col-12"><span class="form-label d-block" id="edit-file-label">Replace file with a new version (optional)</span><div class="dropzone" id="edit-dropzone" data-max-bytes="5242880"><input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg" aria-labelledby="edit-file-label"><i class="bi bi-arrow-repeat dz-icon" aria-hidden="true"></i><p class="fw-semibold mb-1">Drop a new file to create version v${(d.version || 1) + 1}</p><small class="text-body-secondary">Leave empty to update details only. PDF, PNG, JPG (max 5 MB)</small><div class="dropzone-preview" aria-live="polite"></div></div></div>
```

### static/js/views.js — Line 261
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            </div>
```

### static/js/views.js — Line 262
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="d-flex gap-2 mt-4"><button type="submit" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-save me-1" aria-hidden="true"></i>Save changes</button><a href="/patients/${d.patient_id}" class="btn btn-outline-secondary rounded-pill px-4">Cancel</a></div>
```

### static/js/views.js — Line 263
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          </form>
```

### static/js/views.js — Line 264
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div></div>
```

### static/js/views.js — Line 265
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="col-lg-5"><div class="mv-card fade-up h-100"><div class="mv-card-header"><div><h2 class="h5 fw-bold mb-0"><i class="bi bi-clock-history text-primary me-2" aria-hidden="true"></i>Version history</h2><p class="small text-body-secondary mb-0">Preserved snapshots of every change</p></div></div><div class="mv-card-body"><ol class="list-unstyled d-grid gap-3 mb-0">${historyHtml}</ol></div></div></div>
```

### static/js/views.js — Line 266
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>`;
```

### static/js/views.js — Line 267
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 268
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 269
**Explanation:** Defines helper/handler function `renderPrescriptionNew`.
```js
  const renderPrescriptionNew = (patient, form = {}, errors = {}) => {
```

### static/js/views.js — Line 270
**Explanation:** Declares constant `freqs`.
```js
    const freqs = ["Once daily", "Twice daily", "Three times daily", "Four times daily", "Every 8 hours", "At bedtime", "As needed", "Other"];
```

### static/js/views.js — Line 271
**Explanation:** Defines helper/handler function `freqOpts`.
```js
    const freqOpts = freqs.map((f) => `<option value="${esc(f)}" ${(form.frequency_select || "Once daily") === f ? "selected" : ""}>${esc(f)}</option>`).join("");
```

### static/js/views.js — Line 272
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 273
**Explanation:** Executes: `${backBtn(`/patients/${patient.id}`, "Back to patient")}`.
```js
      ${backBtn(`/patients/${patient.id}`, "Back to patient")}
```

### static/js/views.js — Line 274
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="row justify-content-center"><div class="col-lg-8"><div class="mv-card fade-up">
```

### static/js/views.js — Line 275
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="mv-card-header"><div><h1 class="h4 fw-bold mb-1"><i class="bi bi-capsule-pill text-danger me-2" aria-hidden="true"></i>New prescription</h1><p class="text-body-secondary small mb-0">For ${esc(patient.name)} &bull; <span class="mrn">${esc(patient.mrn)}</span></p></div></div>
```

### static/js/views.js — Line 276
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <form id="rx-new-form" data-patient-id="${patient.id}" class="mv-card-body" novalidate>
```

### static/js/views.js — Line 277
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="row g-3">
```

### static/js/views.js — Line 278
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-md-6"><label for="medicine" class="form-label">Medicine</label><input id="medicine" name="medicine" class="form-control ${errors.medicine ? "is-invalid" : ""}" value="${esc(form.medicine || "")}" maxlength="100" required placeholder="e.g. Amoxicillin">${fieldError(errors, "medicine")}</div>
```

### static/js/views.js — Line 279
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-md-6"><label for="dosage" class="form-label">Dosage</label><input id="dosage" name="dosage" class="form-control ${errors.dosage ? "is-invalid" : ""}" value="${esc(form.dosage || "")}" maxlength="50" required placeholder="e.g. 500 mg">${fieldError(errors, "dosage")}</div>
```

### static/js/views.js — Line 280
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-md-6"><label for="frequency_select" class="form-label">Frequency</label><select id="frequency_select" name="frequency_select" class="form-select">${freqOpts}</select></div>
```

### static/js/views.js — Line 281
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-md-6" id="frequency-other-group" ${form.frequency_select !== "Other" ? "hidden" : ""}><label for="frequency_other" class="form-label">Custom frequency</label><input id="frequency_other" name="frequency_other" class="form-control" value="${esc(form.frequency_other || "")}" maxlength="50" placeholder="e.g. Every 6 hours"></div>
```

### static/js/views.js — Line 282
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-md-6"><label for="duration" class="form-label">Duration</label><input id="duration" name="duration" class="form-control ${errors.duration ? "is-invalid" : ""}" value="${esc(form.duration || "")}" maxlength="50" required placeholder="e.g. 7 days">${fieldError(errors, "duration")}</div>
```

### static/js/views.js — Line 283
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
            <div class="col-12"><label for="instructions" class="form-label">Instructions <span class="text-body-secondary fw-normal">(optional)</span></label><textarea id="instructions" name="instructions" rows="3" class="form-control" maxlength="500" placeholder="e.g. Take after meals">${esc(form.instructions || "")}</textarea></div>
```

### static/js/views.js — Line 284
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          </div>
```

### static/js/views.js — Line 285
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="d-flex gap-2 mt-4"><button type="submit" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-check2-circle me-1" aria-hidden="true"></i>Save prescription</button><a href="/patients/${patient.id}" class="btn btn-outline-secondary rounded-pill px-4">Cancel</a></div>
```

### static/js/views.js — Line 286
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </form>
```

### static/js/views.js — Line 287
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div></div></div>`;
```

### static/js/views.js — Line 288
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 289
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 290
**Explanation:** Defines helper/handler function `renderPrescriptionPrint`.
```js
  const renderPrescriptionPrint = (rx, patient, role) => `
```

### static/js/views.js — Line 291
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="no-print d-flex justify-content-between align-items-center mb-3">
```

### static/js/views.js — Line 292
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <a href="${role === "patient" ? "/portal" : `/patients/${patient.id}`}" class="btn btn-outline-secondary btn-sm rounded-pill"><i class="bi bi-arrow-left me-1" aria-hidden="true"></i>${role === "patient" ? "Back to portal" : "Back to patient"}</a>
```

### static/js/views.js — Line 293
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <button type="button" class="btn btn-gradient rounded-pill px-4" id="print-btn"><i class="bi bi-printer me-1" aria-hidden="true"></i>Print prescription</button>
```

### static/js/views.js — Line 294
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div>
```

### static/js/views.js — Line 295
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <article class="mv-card rx-print mx-auto p-4 p-md-5" style="max-width: 720px;">
```

### static/js/views.js — Line 296
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <header class="d-flex justify-content-between align-items-start border-bottom border-2 pb-3 mb-4">
```

### static/js/views.js — Line 297
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div><h1 class="h3 fw-bold mb-0 text-gradient">Medi Vault Clinic</h1><p class="text-body-secondary small mb-0">Medical Health &amp; Records System</p></div>
```

### static/js/views.js — Line 298
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="text-end"><span class="chip chip-${esc(rx.status)}">${esc((rx.status || "").toUpperCase())}</span><div class="small text-body-secondary mt-1">Rx #${esc(rx.id)}</div></div>
```

### static/js/views.js — Line 299
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </header>
```

### static/js/views.js — Line 300
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <dl class="row small mb-4 p-3 rounded-3" style="background: var(--mv-gradient-soft);">
```

### static/js/views.js — Line 301
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <dt class="col-sm-4 text-body-secondary fw-normal">Patient name</dt><dd class="col-sm-8 fw-bold">${esc(patient.name)}</dd>
```

### static/js/views.js — Line 302
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <dt class="col-sm-4 text-body-secondary fw-normal">MRN</dt><dd class="col-sm-8 mrn">${esc(patient.mrn)}</dd>
```

### static/js/views.js — Line 303
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <dt class="col-sm-4 text-body-secondary fw-normal">Date of birth</dt><dd class="col-sm-8">${esc(patient.dob || "-")}</dd>
```

### static/js/views.js — Line 304
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <dt class="col-sm-4 text-body-secondary fw-normal mb-0">Prescription date</dt><dd class="col-sm-8 mb-0">${esc((rx.prescribed_at || "").slice(0, 10))}</dd>
```

### static/js/views.js — Line 305
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </dl>
```

### static/js/views.js — Line 306
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <h2 class="h4 fw-bold d-flex align-items-baseline gap-2"><span class="fst-italic" style="font-family: serif; color: var(--mv-indigo);">Rx</span>${esc(rx.medicine)}</h2>
```

### static/js/views.js — Line 307
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <table class="table table-sm mt-2"><tbody>
```

### static/js/views.js — Line 308
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <tr><th scope="row" class="text-body-secondary fw-normal" style="width: 160px;">Dosage</th><td class="fw-semibold">${esc(rx.dosage)}</td></tr>
```

### static/js/views.js — Line 309
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <tr><th scope="row" class="text-body-secondary fw-normal">Frequency</th><td>${esc(rx.frequency)}</td></tr>
```

### static/js/views.js — Line 310
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <tr><th scope="row" class="text-body-secondary fw-normal">Duration</th><td>${esc(rx.duration)}</td></tr>
```

### static/js/views.js — Line 311
**Explanation:** Executes: `${rx.instructions ? `<tr><th scope="row" class="text-body-secondary fw-normal">Instruction...`.
```js
        ${rx.instructions ? `<tr><th scope="row" class="text-body-secondary fw-normal">Instructions</th><td><em>${esc(rx.instructions)}</em></td></tr>` : ""}
```

### static/js/views.js — Line 312
**Explanation:** Executes: `${rx.status === "stopped" ? `<tr><th scope="row" class="text-danger fw-normal">Discontinue...`.
```js
        ${rx.status === "stopped" ? `<tr><th scope="row" class="text-danger fw-normal">Discontinued</th><td class="text-body-secondary">Stopped on ${esc((rx.stopped_at || "").slice(0, 10) || "-")} by ${esc(rx.stopped_by)}${rx.stop_reason ? `: ${esc(rx.stop_reason)}` : ""}</td></tr>` : ""}
```

### static/js/views.js — Line 313
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </tbody></table>
```

### static/js/views.js — Line 314
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <footer class="d-flex justify-content-between align-items-end border-top pt-3 mt-5 small text-body-secondary" style="border-top-style: dashed !important;">
```

### static/js/views.js — Line 315
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div>Prescribed by: <strong>Dr. ${esc(rx.prescribed_by)}</strong><br>Date: ${esc(rx.prescribed_at)}</div>
```

### static/js/views.js — Line 316
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="text-end"><div class="border-bottom border-secondary mb-1" style="width: 150px;"></div>Doctor signature</div>
```

### static/js/views.js — Line 317
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </footer>
```

### static/js/views.js — Line 318
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </article>`;
```

### static/js/views.js — Line 319
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 320
**Explanation:** Defines helper/handler function `renderPortal`.
```js
  const renderPortal = (view, patient, activeRx, pastRx, docs, updates) => {
```

### static/js/views.js — Line 321
**Explanation:** Declares constant `pages`.
```js
    const pages = { dashboard: "Dashboard", records: "My medical records", prescriptions: "Prescriptions", notifications: "Notifications" };
```

### static/js/views.js — Line 322
**Explanation:** Conditional check: `if (!pages[view]) view = "dashboard";`.
```js
    if (!pages[view]) view = "dashboard";
```

### static/js/views.js — Line 323
**Explanation:** Declares mutable variable `html`.
```js
    let html = `
```

### static/js/views.js — Line 324
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <span class="eyebrow">PATIENT PORTAL</span>
```

### static/js/views.js — Line 325
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <h1 class="page-title mt-2">${view === "dashboard" ? `Welcome, ${esc(patient.name)}` : esc(pages[view])}</h1>
```

### static/js/views.js — Line 326
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <p class="text-body-secondary">Your personal health record and updates from your care team.</p>
```

### static/js/views.js — Line 327
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <nav class="portal-tabs" aria-label="Patient workspace">${Object.entries(pages).map(([k, l]) => `<a href="/portal?view=${k}" class="${view === k ? "selected" : ""}">${esc(l)}</a>`).join("")}<a href="/portal/profile">My profile</a></nav>`;
```

### static/js/views.js — Line 328
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 329
**Explanation:** Conditional check: `if (view === "dashboard") {`.
```js
    if (view === "dashboard") {
```

### static/js/views.js — Line 330
**Explanation:** Executes: `html += ``.
```js
      html += `
```

### static/js/views.js — Line 331
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <section class="profile-strip"><div><span class="eyebrow">PATIENT SUMMARY</span><h2>${esc(patient.name)}</h2><span>MRN: <b>${esc(patient.mrn)}</b> &nbsp; · &nbsp; Date of birth: ${esc(patient.dob || "Not provided")}</span></div><a href="/portal/profile" class="btn btn-surface">View profile</a></section>
```

### static/js/views.js — Line 332
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="row g-3 mb-4 portal-stats">
```

### static/js/views.js — Line 333
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-sm-4"><a class="stat-card d-block text-decoration-none" href="/portal?view=records"><i class="bi bi-folder2-open float-end stat-icon"></i><div class="stat-value">${docs.length}</div><div class="stat-label">Medical records</div></a></div>
```

### static/js/views.js — Line 334
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-sm-4"><a class="stat-card d-block text-decoration-none" href="/portal?view=prescriptions"><i class="bi bi-capsule float-end stat-icon"></i><div class="stat-value">${activeRx.length}</div><div class="stat-label">Active prescriptions</div></a></div>
```

### static/js/views.js — Line 335
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-sm-4"><a class="stat-card d-block text-decoration-none" href="/portal?view=prescriptions"><i class="bi bi-clock-history float-end stat-icon"></i><div class="stat-value">${pastRx.length}</div><div class="stat-label">Previous prescriptions</div></a></div>
```

### static/js/views.js — Line 336
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div>`;
```

### static/js/views.js — Line 337
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/views.js — Line 338
**Explanation:** Conditional check: `if (view === "dashboard" || view === "records") {`.
```js
    if (view === "dashboard" || view === "records") {
```

### static/js/views.js — Line 339
**Explanation:** Declares constant `list`.
```js
      const list = view === "dashboard" ? docs.slice(0, 3) : docs;
```

### static/js/views.js — Line 340
**Explanation:** Defines helper/handler function `rows`.
```js
      const rows = list.length ? list.map((d) => `<tr><td>${esc(d.title)}</td><td>${esc(d.doc_type)}</td><td>${esc((d.created_at || "").slice(0, 10))}</td><td><button type="button" class="btn btn-sm btn-link p-0" data-open-portal-doc="${d.id}">View document</button></td></tr>`).join("") : '<tr><td colspan="4" class="empty-state">No medical documents have been added yet.</td></tr>';
```

### static/js/views.js — Line 341
**Explanation:** Executes: `html += `<section class="mv-card mb-4"><div class="mv-card-header"><h2>${view === "dashboa...`.
```js
      html += `<section class="mv-card mb-4"><div class="mv-card-header"><h2>${view === "dashboard" ? "Recent medical documents" : "Medical documents & reports"}</h2>${view === "dashboard" ? '<a href="/portal?view=records">View all</a>' : ""}</div><div class="table-responsive"><table class="table mv-table"><thead><tr><th>Document</th><th>Type</th><th>Uploaded</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
```

### static/js/views.js — Line 342
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/views.js — Line 343
**Explanation:** Conditional check: `if (view === "dashboard" || view === "prescriptions") {`.
```js
    if (view === "dashboard" || view === "prescriptions") {
```

### static/js/views.js — Line 344
**Explanation:** Declares constant `groups`.
```js
      const groups = [["Active prescriptions", activeRx]];
```

### static/js/views.js — Line 345
**Explanation:** Conditional check: `if (view === "prescriptions") groups.push(["Previous prescriptions", pastRx...`.
```js
      if (view === "prescriptions") groups.push(["Previous prescriptions", pastRx]);
```

### static/js/views.js — Line 346
**Explanation:** Executes: `groups.forEach(([title, items]) => {`.
```js
      groups.forEach(([title, items]) => {
```

### static/js/views.js — Line 347
**Explanation:** Defines helper/handler function `inner`.
```js
        const inner = items.length ? items.map((r) => `<article class="rx-row"><div><b>${esc(r.medicine)}</b> <span class="chip chip-${esc(r.status)}">${esc(r.status)}</span><div>${esc(r.dosage)} · ${esc(r.frequency)} · ${esc(r.duration)}</div>${r.instructions ? `<p class="mb-1">${esc(r.instructions)}</p>` : ""}<small>Prescribed by ${esc(r.prescribed_by)} · ${esc((r.prescribed_at || "").slice(0, 10))}</small></div><a href="/prescriptions/${r.id}/print">Print prescription</a></article>`).join("") : `<div class="empty-state">No ${esc(title.toLowerCase())} on file.</div>`;
```

### static/js/views.js — Line 348
**Explanation:** Executes: `html += `<section class="mv-card mb-4"><div class="mv-card-header"><h2>${esc(title)}</h2><...`.
```js
        html += `<section class="mv-card mb-4"><div class="mv-card-header"><h2>${esc(title)}</h2></div>${inner}</section>`;
```

### static/js/views.js — Line 349
**Explanation:** Closes the current block, function, or template.
```js
      });
```

### static/js/views.js — Line 350
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/views.js — Line 351
**Explanation:** Conditional check: `if (view === "dashboard" || view === "notifications") {`.
```js
    if (view === "dashboard" || view === "notifications") {
```

### static/js/views.js — Line 352
**Explanation:** Declares constant `slice`.
```js
      const slice = view === "dashboard" ? updates.slice(0, 4) : updates;
```

### static/js/views.js — Line 353
**Explanation:** Declares mutable variable `items`.
```js
      let items = !patient.dob ? '<div class="rx-row">Your profile is missing a date of birth. <a href="/portal/profile">Complete profile</a></div>' : "";
```

### static/js/views.js — Line 354
**Explanation:** Executes: `items += slice.map((e) => e.docId ? `<div class="rx-row"><button type="button" class="btn ...`.
```js
      items += slice.map((e) => e.docId ? `<div class="rx-row"><button type="button" class="btn btn-link p-0 text-start" data-open-portal-doc="${e.docId}">${esc(e.label)}</button><small>${esc(e.date)}</small></div>` : `<div class="rx-row"><a href="${esc(e.url)}">${esc(e.label)}</a><small>${esc(e.date)}</small></div>`).join("");
```

### static/js/views.js — Line 355
**Explanation:** Conditional check: `if (!updates.length && patient.dob) items += '<div class="empty-state">No r...`.
```js
      if (!updates.length && patient.dob) items += '<div class="empty-state">No record updates yet.</div>';
```

### static/js/views.js — Line 356
**Explanation:** Executes: `html += `<section class="mv-card"><div class="mv-card-header"><h2>Notifications</h2></div>...`.
```js
      html += `<section class="mv-card"><div class="mv-card-header"><h2>Notifications</h2></div>${items}</section>`;
```

### static/js/views.js — Line 357
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/views.js — Line 358
**Explanation:** Returns result from the current function (html;).
```js
    return html;
```

### static/js/views.js — Line 359
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 360
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 361
**Explanation:** Defines helper/handler function `renderPortalProfile`.
```js
  const renderPortalProfile = (patient, user, errors = {}, today) => `
```

### static/js/views.js — Line 362
**Explanation:** Executes: `${backBtn("/portal", "Back to portal")}`.
```js
    ${backBtn("/portal", "Back to portal")}
```

### static/js/views.js — Line 363
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-lg-6"><div class="mv-card fade-up">
```

### static/js/views.js — Line 364
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-header"><div><h1 class="h4 fw-bold mb-1"><i class="bi bi-person-badge text-primary me-2" aria-hidden="true"></i>My profile</h1><p class="small text-body-secondary mb-0">MRN <span class="mrn">${esc(patient.mrn)}</span></p></div></div>
```

### static/js/views.js — Line 365
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-body">
```

### static/js/views.js — Line 366
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <dl class="row mb-4">
```

### static/js/views.js — Line 367
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <dt class="col-sm-4 text-body-secondary fw-normal">Name</dt><dd class="col-sm-8 fw-semibold">${esc(patient.name)}</dd>
```

### static/js/views.js — Line 368
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <dt class="col-sm-4 text-body-secondary fw-normal">Email</dt><dd class="col-sm-8">${esc(user.email || "-")}</dd>
```

### static/js/views.js — Line 369
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <dt class="col-sm-4 text-body-secondary fw-normal">Username</dt><dd class="col-sm-8 mono">${esc(user.username)}</dd>
```

### static/js/views.js — Line 370
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <dt class="col-sm-4 text-body-secondary fw-normal mb-0">Date of birth</dt><dd class="col-sm-8 mb-0">${esc(patient.dob || "Not provided")}</dd>
```

### static/js/views.js — Line 371
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </dl>
```

### static/js/views.js — Line 372
**Explanation:** Executes: `${!patient.dob ? `<form id="portal-profile-form" novalidate><label for="dob" class="form-l...`.
```js
        ${!patient.dob ? `<form id="portal-profile-form" novalidate><label for="dob" class="form-label">Add your date of birth</label><input id="dob" name="dob" type="date" class="form-control ${errors.dob ? "is-invalid" : ""}" max="${esc(today)}" required>${fieldError(errors, "dob")}<div class="d-flex gap-2 mt-3"><button type="submit" class="btn btn-gradient rounded-pill px-4">Save</button><a href="/portal" class="btn btn-outline-secondary rounded-pill px-4">Skip for now</a></div></form>` : '<p class="small text-body-secondary mb-0"><i class="bi bi-info-circle me-1" aria-hidden="true"></i>Need to correct your details? Ask hospital staff to update your record.</p>'}
```

### static/js/views.js — Line 373
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 374
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 375
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 376
**Explanation:** Defines helper/handler function `renderAudit`.
```js
  const renderAudit = (rows, oc) => {
```

### static/js/views.js — Line 377
**Explanation:** Declares constant `chips`.
```js
    const chips = [["ok", "OK"], ["failed", "Failed"], ["denied", "Denied"], ["rejected", "Rejected"], ["blocked", "Blocked"]];
```

### static/js/views.js — Line 378
**Explanation:** Defines helper/handler function `rowsHtml`.
```js
    const rowsHtml = rows.map((r) => `<tr data-user="${esc(r.user)}" data-action="${esc(r.action)}" data-outcome="${esc(r.outcome)}"><td class="mono small text-nowrap">${esc(r.ts)}</td><td><strong>${esc(r.user)}</strong></td><td><code>${esc(r.action)}</code></td><td class="small text-body-secondary text-break" style="max-width: 320px;">${esc(r.detail)}</td><td><span class="chip chip-${esc(r.outcome)}">${esc(r.outcome)}</span></td></tr>`).join("");
```

### static/js/views.js — Line 379
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 380
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4 fade-up">
```

### static/js/views.js — Line 381
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div><span class="eyebrow">GOVERNANCE WORKSPACE</span><h1 class="page-title h2 mb-1"><span class="text-gradient">System audit log</span></h1><p class="text-body-secondary mb-0">Append-only trail of access events, document actions and security checks (latest 200). No patient names or document titles are recorded.</p></div>
```

### static/js/views.js — Line 382
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <a href="/users" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-person-gear me-1" aria-hidden="true"></i>Manage users</a>
```

### static/js/views.js — Line 383
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 384
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <section class="row g-3 mb-4" aria-label="Outcome summary">
```

### static/js/views.js — Line 385
**Explanation:** Executes: `${[["col-6 col-lg", "stat-green", oc.ok, "Successful actions"], ["col-6 col-lg", "stat-pin...`.
```js
        ${[["col-6 col-lg", "stat-green", oc.ok, "Successful actions"], ["col-6 col-lg", "stat-pink", oc.failed, "Failed logins"], ["col-6 col-lg", "stat-indigo", oc.denied, "Denied (403)"], ["col-6 col-lg", "stat-amber", oc.rejected, "Rejected uploads"], ["col-12 col-lg", "stat-cyan", oc.blocked, "Blocked"]].map(([col, cls, v, lbl]) => `<div class="${col}"><div class="stat-card ${cls}"><div class="stat-value" data-count="${v}">${v}</div><div class="stat-label">${lbl}</div></div></div>`).join("")}
```

### static/js/views.js — Line 386
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </section>
```

### static/js/views.js — Line 387
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card fade-up">
```

### static/js/views.js — Line 388
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="mv-card-body border-bottom" style="border-color: var(--mv-border) !important;"><div class="row g-3">
```

### static/js/views.js — Line 389
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="audit-filter-user" class="form-label">Filter by user</label><div class="input-group"><span class="input-group-text"><i class="bi bi-person" aria-hidden="true"></i></span><input id="audit-filter-user" class="form-control" placeholder="Type a username..." autocomplete="off"></div></div>
```

### static/js/views.js — Line 390
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="audit-filter-action" class="form-label">Filter by action</label><div class="input-group"><span class="input-group-text"><i class="bi bi-lightning" aria-hidden="true"></i></span><input id="audit-filter-action" class="form-control" placeholder="e.g. login, search, upload..." autocomplete="off"></div></div>
```

### static/js/views.js — Line 391
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-12"><span class="form-label d-block" id="outcome-chips-label">Outcome</span><div class="d-flex flex-wrap gap-2" role="group" aria-labelledby="outcome-chips-label" id="audit-outcome-chips"><button type="button" class="filter-chip active" data-outcome="" aria-pressed="true">All <span class="count">${rows.length}</span></button>${chips.map(([k, l]) => `<button type="button" class="filter-chip" data-outcome="${k}" aria-pressed="false"><span class="chip chip-${k} p-0 px-1" aria-hidden="true">&bull;</span>${l} <span class="count">${oc[k]}</span></button>`).join("")}</div></div>
```

### static/js/views.js — Line 392
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div></div>
```

### static/js/views.js — Line 393
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="table-responsive"><table class="table mv-table" id="audit-table"><thead><tr><th scope="col">Time</th><th scope="col">User</th><th scope="col">Action</th><th scope="col">Detail</th><th scope="col">Outcome</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
```

### static/js/views.js — Line 394
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div id="audit-filter-empty" class="empty-state" style="display: ${rows.length ? "none" : "block"};"><i class="bi bi-funnel" aria-hidden="true"></i><p class="mb-0">No audit entries match the current filter.</p></div>
```

### static/js/views.js — Line 395
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>`;
```

### static/js/views.js — Line 396
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 397
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 398
**Explanation:** Defines helper/handler function `renderUsers`.
```js
  const renderUsers = (users, activeTab, counts, currentUsername) => {
```

### static/js/views.js — Line 399
**Explanation:** Declares constant `tabs`.
```js
    const tabs = [["pending", "Pending Requests", "bi-hourglass-split"], ["active", "Active Users", "bi-person-check"], ["declined", "Declined", "bi-x-octagon"], ["disabled", "Disabled", "bi-slash-circle"], ["deleted", "Deleted", "bi-trash3"]];
```

### static/js/views.js — Line 400
**Explanation:** Defines helper/handler function `roleOpts`.
```js
    const roleOpts = (sel, incPat) => ["clerk", "doctor", "auditor", ...(incPat ? ["patient"] : [])].map((r) => `<option value="${r}" ${sel === r ? "selected" : ""}>${cap(r)}</option>`).join("");
```

### static/js/views.js — Line 401
**Explanation:** Defines helper/handler function `approveForm`.
```js
    const approveForm = (u, prefix, btnHtml) => `
```

### static/js/views.js — Line 402
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <form class="d-flex flex-wrap gap-1 align-items-center justify-content-end m-0 user-approve-form" data-uid="${u.id}" data-tab="${activeTab}">
```

### static/js/views.js — Line 403
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <select name="role" class="form-select form-select-sm role-select-toggle" data-patient-field="${prefix}-patient-${u.id}" style="width: auto;" required>${roleOpts(prefix === "pending" ? (u.requested_role === "patient" ? "patient" : "clerk") : "clerk", true)}</select>
```

### static/js/views.js — Line 404
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div id="${prefix}-patient-${u.id}" ${prefix === "pending" && u.requested_role === "patient" ? "" : 'style="display: none;"'}><input type="text" name="mrn" value="${esc(u.claimed_mrn || "")}" placeholder="MRN-1001" class="form-control form-control-sm" style="width: 110px;"></div>
```

### static/js/views.js — Line 405
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <button type="submit" class="btn btn-sm btn-success rounded-pill">${btnHtml}</button>
```

### static/js/views.js — Line 406
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </form>`;
```

### static/js/views.js — Line 407
**Explanation:** Defines helper/handler function `actBtn`.
```js
    const actBtn = (cls, act, u, title, msg, icon, lbl) => `<button type="button" class="btn btn-sm ${cls} rounded-pill" data-user-action="${act}" data-uid="${u.id}" data-tab="${activeTab}" data-confirm="${msg}" data-confirm-title="${title}"><i class="bi ${icon}" aria-hidden="true"></i> ${lbl}</button>`;
```

### static/js/views.js — Line 408
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 409
**Explanation:** Defines helper/handler function `bodyHtml`.
```js
    const bodyHtml = users.length ? users.map((u) => {
```

### static/js/views.js — Line 410
**Explanation:** Declares constant `isSelf`.
```js
      const isSelf = u.username === currentUsername, nameEsc = esc(u.username);
```

### static/js/views.js — Line 411
**Explanation:** Declares constant `middleCols`.
```js
      const middleCols = activeTab === "pending"
```

### static/js/views.js — Line 412
**Explanation:** Executes: `? `<td><span class="role-badge role-${esc(u.requested_role || "staff")}">${esc(cap(u.reque...`.
```js
        ? `<td><span class="role-badge role-${esc(u.requested_role || "staff")}">${esc(cap(u.requested_role || "staff"))}</span>${u.claimed_mrn ? `<div class="small mt-1">Claimed <span class="mrn">${esc(u.claimed_mrn)}</span></div>` : ""}</td>`
```

### static/js/views.js — Line 413
**Explanation:** Executes: `: `<td>${activeTab === "active" && !isSelf ? `<form class="d-flex gap-1 align-items-center...`.
```js
        : `<td>${activeTab === "active" && !isSelf ? `<form class="d-flex gap-1 align-items-center m-0 user-role-form" data-uid="${u.id}" data-tab="${activeTab}"><label for="role-${u.id}" class="visually-hidden">Role for ${nameEsc}</label><select id="role-${u.id}" name="role" class="form-select form-select-sm" style="width: auto;" required>${roleOpts(u.role, u.role === "patient")}</select><button type="submit" class="btn btn-sm btn-outline-primary rounded-pill">Update</button></form>` : (u.role ? `<span class="role-badge role-${esc(u.role)}">${esc(u.role)}</span>` : '<span class="text-body-secondary fst-italic small">None</span>')}</td><td>${u.patient_mrn ? `<span class="mrn">${esc(u.patient_mrn)}</span>` : '<span class="text-body-secondary">-</span>'}</td>`;
```

### static/js/views.js — Line 414
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 415
**Explanation:** Declares mutable variable `actionsCell`.
```js
      let actionsCell = '<small class="text-body-secondary">Current user</small>';
```

### static/js/views.js — Line 416
**Explanation:** Conditional check: `if (!isSelf) {`.
```js
      if (!isSelf) {
```

### static/js/views.js — Line 417
**Explanation:** Declares mutable variable `btns`.
```js
        let btns = '<small class="text-body-secondary fst-italic">Soft-deleted</small>';
```

### static/js/views.js — Line 418
**Explanation:** Conditional check: `if (u.status === "pending") btns = approveForm(u, "pending", '<i class="bi ...`.
```js
        if (u.status === "pending") btns = approveForm(u, "pending", '<i class="bi bi-check-lg" aria-hidden="true"></i> Approve') + actBtn("btn-outline-danger", "decline", u, "Decline User Request", `Decline access request for user '${nameEsc}'?`, "bi-x-lg", "Decline");
```

### static/js/views.js — Line 419
**Explanation:** Fallback condition: `else if (u.status === "approved") btns = actBtn("btn-outline-secondary", "f...`.
```js
        else if (u.status === "approved") btns = actBtn("btn-outline-secondary", "force_logout", u, "Force Logout User", `Force immediate logout for '${nameEsc}'? Their session ends on their next request.`, "bi-box-arrow-right", "Log out now") + actBtn("btn-outline-primary", "reset_password", u, "Reset User Password", `Reset password for '${nameEsc}'? A new temporary password will be shown once.`, "bi-key", "Reset Password") + actBtn("btn-outline-warning", "disable", u, "Disable User Account", `Disable account for '${nameEsc}'? They immediately lose access.`, "bi-slash-circle", "Disable") + actBtn("btn-danger", "delete", u, "Delete User", `Delete account for '${nameEsc}'? This soft-deletes the user and keeps the username in audit trails.`, "bi-trash3", "Delete");
```

### static/js/views.js — Line 420
**Explanation:** Fallback condition: `else if (u.status === "disabled") btns = `<button type="button" class="btn ...`.
```js
        else if (u.status === "disabled") btns = `<button type="button" class="btn btn-sm btn-success rounded-pill" data-user-action-direct="enable" data-uid="${u.id}" data-tab="${activeTab}"><i class="bi bi-check-circle" aria-hidden="true"></i> Enable</button>${actBtn("btn-danger", "delete", u, "Delete User", `Delete account for '${nameEsc}'?`, "bi-trash3", "Delete")}`;
```

### static/js/views.js — Line 421
**Explanation:** Fallback condition: `else if (u.status === "declined") btns = approveForm(u, "declined", "Re-App...`.
```js
        else if (u.status === "declined") btns = approveForm(u, "declined", "Re-Approve") + actBtn("btn-danger", "delete", u, "Delete User", `Delete account for '${nameEsc}'?`, "bi-trash3", "Delete");
```

### static/js/views.js — Line 422
**Explanation:** Executes: `actionsCell = `<div class="d-flex flex-wrap gap-1 justify-content-end">${btns}</div>`;`.
```js
        actionsCell = `<div class="d-flex flex-wrap gap-1 justify-content-end">${btns}</div>`;
```

### static/js/views.js — Line 423
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/views.js — Line 424
**Explanation:** Returns result from the current function (`<tr><td><div class="d-flex align-items-center gap-2"><spa...).
```js
      return `<tr><td><div class="d-flex align-items-center gap-2"><span class="avatar" style="background: var(--mv-gradient-soft);" aria-hidden="true">${esc((u.username || "??").slice(0, 2).toUpperCase())}</span><div><strong>${nameEsc}</strong>${isSelf ? '<span class="chip chip-you ms-1">You</span>' : ""}${u.full_name || u.email ? `<div class="small text-body-secondary">${esc(u.full_name || "")}${u.full_name && u.email ? " &bull; " : ""}${esc(u.email || "")}</div>` : ""}</div></div></td><td><span class="chip chip-${esc(u.status)}">${esc(u.status)}</span></td>${middleCols}<td class="small text-nowrap">${esc(u.created_at || "-")}</td><td class="small">${u.reviewed_by ? `${esc(u.reviewed_by)}<div class="text-body-secondary">${esc(u.reviewed_at)}</div>` : "-"}</td><td class="text-end">${actionsCell}</td></tr>`;
```

### static/js/views.js — Line 425
**Explanation:** Executes: `}).join("") : `<tr><td colspan="7"><div class="empty-state"><i class="bi bi-people" aria-h...`.
```js
    }).join("") : `<tr><td colspan="7"><div class="empty-state"><i class="bi bi-people" aria-hidden="true"></i>No users in ${esc(activeTab)} status.</div></td></tr>`;
```

### static/js/views.js — Line 426
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 427
**Explanation:** Returns result from the current function (`).
```js
    return `
```

### static/js/views.js — Line 428
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4 fade-up"><div><h1 class="page-title h2 mb-1"><span class="text-gradient">User management</span></h1><p class="text-body-secondary mb-0">Approve staff requests, assign roles, provision accounts and administer credentials.</p></div><a href="/users/new" class="btn btn-gradient rounded-pill px-4" id="btn-create-user"><i class="bi bi-person-plus me-1" aria-hidden="true"></i>+ Create user</a></div>
```

### static/js/views.js — Line 429
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <ul class="nav mv-tabs mb-3 flex-wrap" aria-label="User status tabs">${tabs.map(([k, l, ic]) => `<li class="nav-item"><a href="/users?tab=${k}" class="nav-link ${activeTab === k ? "active" : ""}" ${activeTab === k ? 'aria-current="page"' : ""}><i class="bi ${ic} me-1" aria-hidden="true"></i>${l} <span class="badge rounded-pill ms-1">${counts[k]}</span></a></li>`).join("")}</ul>
```

### static/js/views.js — Line 430
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card fade-up"><div class="table-responsive"><table class="table mv-table"><thead><tr><th scope="col">User</th><th scope="col">Status</th>${activeTab === "pending" ? '<th scope="col">Requested</th>' : '<th scope="col">Role</th><th scope="col">Linked patient</th>'}<th scope="col">Created</th><th scope="col">Reviewed by</th><th scope="col" class="text-end">Actions</th></tr></thead><tbody>${bodyHtml}</tbody></table></div></div>`;
```

### static/js/views.js — Line 431
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 432
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 433
**Explanation:** Defines helper/handler function `renderUserNew`.
```js
  const renderUserNew = (patients, form = {}, errors = {}) => `
```

### static/js/views.js — Line 434
**Explanation:** Executes: `${backBtn("/users", "Back to users")}`.
```js
    ${backBtn("/users", "Back to users")}
```

### static/js/views.js — Line 435
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-lg-7"><div class="mv-card fade-up">
```

### static/js/views.js — Line 436
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="mv-card-header"><div><h1 class="h4 fw-bold mb-1"><i class="bi bi-person-plus-fill text-primary me-2" aria-hidden="true"></i>Create user account</h1><p class="small text-body-secondary mb-0">The user must change this temporary password at first login.</p></div></div>
```

### static/js/views.js — Line 437
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <form id="user-new-form" class="mv-card-body" novalidate>
```

### static/js/views.js — Line 438
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="row g-3">
```

### static/js/views.js — Line 439
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="username" class="form-label">Username</label><input id="username" name="username" class="form-control ${errors.username ? "is-invalid" : ""}" value="${esc(form.username || "")}" maxlength="30" required aria-describedby="username-hint"><div class="form-text" id="username-hint">3-30 lowercase letters, digits or underscores.</div>${fieldError(errors, "username")}</div>
```

### static/js/views.js — Line 440
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-md-6"><label for="role" class="form-label">Role</label><select id="role" name="role" class="form-select role-select-toggle ${errors.role ? "is-invalid" : ""}" data-patient-field="patient-mrn-group" required>${["clerk", "doctor", "auditor", "patient"].map((r) => `<option value="${r}" ${form.role === r ? "selected" : ""}>${cap(r)}</option>`).join("")}</select>${fieldError(errors, "role")}</div>
```

### static/js/views.js — Line 441
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-12" id="patient-mrn-group" ${form.role !== "patient" ? 'style="display: none;"' : ""}><label for="mrn" class="form-label">Link to patient record (MRN)</label><select id="mrn" name="mrn" class="form-select ${errors.mrn ? "is-invalid" : ""}"><option value="">-- Select an unlinked patient MRN --</option>${patients.map((p) => `<option value="${esc(p.mrn)}" ${form.mrn === p.mrn ? "selected" : ""}>${esc(p.mrn)}</option>`).join("")}</select>${fieldError(errors, "mrn")}</div>
```

### static/js/views.js — Line 442
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
          <div class="col-12"><label for="password" class="form-label">Temporary password</label><div class="input-group"><input id="password" name="password" type="text" class="form-control mono ${errors.password ? "is-invalid" : ""}" value="${esc(form.password || "")}" minlength="10" required autocomplete="off"><button type="button" class="btn btn-outline-primary generate-password-btn" data-target="password"><i class="bi bi-magic me-1" aria-hidden="true"></i>Generate</button></div>${fieldError(errors, "password")}</div>
```

### static/js/views.js — Line 443
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        </div>
```

### static/js/views.js — Line 444
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="d-flex gap-2 mt-4"><button type="submit" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-check2-circle me-1" aria-hidden="true"></i>Create account</button><a href="/users" class="btn btn-outline-secondary rounded-pill px-4">Cancel</a></div>
```

### static/js/views.js — Line 445
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </form>
```

### static/js/views.js — Line 446
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 447
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 448
**Explanation:** Defines helper/handler function `renderUserCreatedResult`.
```js
  const renderUserCreatedResult = (title, subtitle, username, tempPassword) => `
```

### static/js/views.js — Line 449
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-lg-6"><div class="mv-card p-4 p-md-5 text-center fade-up">
```

### static/js/views.js — Line 450
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <span class="feature-icon stat-green mb-3" style="width: 4rem; height: 4rem; font-size: 1.8rem;"><i class="bi bi-check2-all" aria-hidden="true"></i></span>
```

### static/js/views.js — Line 451
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <h1 class="h3 fw-bold">${esc(title)}</h1><p class="text-body-secondary">${esc(subtitle)}</p>
```

### static/js/views.js — Line 452
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="text-start mt-4">
```

### static/js/views.js — Line 453
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <span class="form-label d-block">Username</span><div class="secret-box mono mb-3">${esc(username)}</div>
```

### static/js/views.js — Line 454
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <span class="form-label d-block">Temporary password <span class="text-danger small fw-normal">(shown only once)</span></span>
```

### static/js/views.js — Line 455
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
        <div class="d-flex gap-2 align-items-stretch"><div class="secret-box mono flex-grow-1" id="temp-password">${esc(tempPassword)}</div><button type="button" class="btn btn-outline-primary rounded-3 copy-btn" data-copy="${esc(tempPassword)}"><i class="bi bi-clipboard me-1" aria-hidden="true"></i><span>Copy</span></button></div>
```

### static/js/views.js — Line 456
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      </div>
```

### static/js/views.js — Line 457
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="alert alert-warning rounded-4 border-0 mt-4 text-start small" role="note"><i class="bi bi-exclamation-triangle-fill me-1" aria-hidden="true"></i>Share this password securely. The user must set a new password at first login. It is never stored in plain text or written to the audit log.</div>
```

### static/js/views.js — Line 458
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <a href="/users?tab=active" class="btn btn-gradient rounded-pill px-4">Back to user management</a>
```

### static/js/views.js — Line 459
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 460
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 461
**Explanation:** Defines helper/handler function `renderError`.
```js
  const renderError = (code, title, message) => `
```

### static/js/views.js — Line 462
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    <div class="row justify-content-center"><div class="col-md-8 col-lg-6"><div class="mv-card p-5 text-center fade-up">
```

### static/js/views.js — Line 463
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="display-1 fw-bold text-gradient mb-2">${esc(code)}</div><h1 class="h3 fw-bold">${esc(title)}</h1><p class="text-body-secondary mb-4">${esc(message)}</p>
```

### static/js/views.js — Line 464
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
      <div class="d-flex justify-content-center gap-2"><a href="/" class="btn btn-gradient rounded-pill px-4"><i class="bi bi-house me-1" aria-hidden="true"></i>Go home</a><button type="button" class="btn btn-outline-secondary rounded-pill px-4 js-back"><i class="bi bi-arrow-left me-1" aria-hidden="true"></i>Go back</button></div>
```

### static/js/views.js — Line 465
**Explanation:** HTML template literal markup rendered by `views.js`.
```js
    </div></div></div>`;
```

### static/js/views.js — Line 466
**Explanation:** Blank separator line for readability.
```js

```

### static/js/views.js — Line 467
**Explanation:** Exports public API methods on `window.MediVaultViews`.
```js
  global.MediVaultViews = {
```

### static/js/views.js — Line 468
**Explanation:** Executes: `esc, renderNav, renderHome, renderLogin, renderPatientLogin, renderSignup, renderPasswordC...`.
```js
    esc, renderNav, renderHome, renderLogin, renderPatientLogin, renderSignup, renderPasswordChange,
```

### static/js/views.js — Line 469
**Explanation:** Executes: `renderPatients, renderPatientNew, renderPatientDetail, renderDocumentEdit, renderPrescript...`.
```js
    renderPatients, renderPatientNew, renderPatientDetail, renderDocumentEdit, renderPrescriptionNew,
```

### static/js/views.js — Line 470
**Explanation:** Executes: `renderPrescriptionPrint, renderPortal, renderPortalProfile, renderAudit, renderUsers, rend...`.
```js
    renderPrescriptionPrint, renderPortal, renderPortalProfile, renderAudit, renderUsers, renderUserNew,
```

### static/js/views.js — Line 471
**Explanation:** Executes: `renderUserCreatedResult, renderError`.
```js
    renderUserCreatedResult, renderError
```

### static/js/views.js — Line 472
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/views.js — Line 473
**Explanation:** Closes the module IIFE and passes the browser `window` object as `global`.
```js
})(window);
```

## Module: `static/js/app.js` (796 lines)
> SPA router, click/submit delegation, form handlers & 11 UI widgets

### static/js/app.js — Line 1
**Explanation:** Comment explaining this block: Medi Vault - client-side router, form handlers, and interactive UI.
```js
/* Medi Vault - client-side router, form handlers, and interactive UI. */
```

### static/js/app.js — Line 2
**Explanation:** Wraps the module in an Immediately Invoked Function Expression (IIFE) to avoid polluting global scope.
```js
((global) => {
```

### static/js/app.js — Line 3
**Explanation:** Enables JavaScript strict mode to catch accidental globals and silent errors.
```js
  "use strict";
```

### static/js/app.js — Line 4
**Explanation:** Declares constant `DB`.
```js
  const DB = global.MediVaultDB, Auth = global.MediVaultAuth, Views = global.MediVaultViews;
```

### static/js/app.js — Line 5
**Explanation:** Defines helper/handler function `byId`.
```js
  const byId = (id) => document.getElementById(id);
```

### static/js/app.js — Line 6
**Explanation:** Declares mutable variable `activeBlobUrl`.
```js
  let activeBlobUrl = null, confirmCallback = null;
```

### static/js/app.js — Line 7
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 8
**Explanation:** Registers a DOM event listener on `document`.
```js
  document.addEventListener("DOMContentLoaded", async () => {
```

### static/js/app.js — Line 9
**Explanation:** Waits for asynchronous operation to finish: `DB.init();`.
```js
    await DB.init();
```

### static/js/app.js — Line 10
**Explanation:** Executes: `initConfirmModal();`.
```js
    initConfirmModal();
```

### static/js/app.js — Line 11
**Explanation:** Executes: `initGlobalClickDelegation();`.
```js
    initGlobalClickDelegation();
```

### static/js/app.js — Line 12
**Explanation:** Executes: `addEventListener("popstate", renderCurrentRoute);`.
```js
    addEventListener("popstate", renderCurrentRoute);
```

### static/js/app.js — Line 13
**Explanation:** Executes: `renderCurrentRoute();`.
```js
    renderCurrentRoute();
```

### static/js/app.js — Line 14
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/app.js — Line 15
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 16
**Explanation:** Defines helper/handler function `showToast`.
```js
  const showToast = (message, type) => {
```

### static/js/app.js — Line 17
**Explanation:** Declares constant `box`.
```js
    const box = byId("toast-container");
```

### static/js/app.js — Line 18
**Explanation:** Conditional check: `if (!box) return;`.
```js
    if (!box) return;
```

### static/js/app.js — Line 19
**Explanation:** Declares constant `icons`.
```js
    const icons = { success: "bi-check-circle-fill", error: "bi-exclamation-octagon-fill", info: "bi-info-circle-fill" };
```

### static/js/app.js — Line 20
**Explanation:** Declares constant `cat`.
```js
    const cat = icons[type] ? type : "info";
```

### static/js/app.js — Line 21
**Explanation:** Declares constant `el`.
```js
    const el = document.createElement("div");
```

### static/js/app.js — Line 22
**Explanation:** Executes: `el.className = `toast mv-toast toast-${cat}`;`.
```js
    el.className = `toast mv-toast toast-${cat}`;
```

### static/js/app.js — Line 23
**Explanation:** Executes: `el.setAttribute("role", cat === "error" ? "alert" : "status");`.
```js
    el.setAttribute("role", cat === "error" ? "alert" : "status");
```

### static/js/app.js — Line 24
**Explanation:** Executes: `el.innerHTML = `<div class="toast-body"><i class="bi ${icons[cat]} fs-5" aria-hidden="true...`.
```js
    el.innerHTML = `<div class="toast-body"><i class="bi ${icons[cat]} fs-5" aria-hidden="true"></i><span class="flex-grow-1"></span><button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close notification"></button></div>`;
```

### static/js/app.js — Line 25
**Explanation:** Executes: `el.querySelector("span").textContent = message;`.
```js
    el.querySelector("span").textContent = message;
```

### static/js/app.js — Line 26
**Explanation:** Executes: `box.appendChild(el);`.
```js
    box.appendChild(el);
```

### static/js/app.js — Line 27
**Explanation:** Executes: `el.addEventListener("hidden.bs.toast", () => el.remove());`.
```js
    el.addEventListener("hidden.bs.toast", () => el.remove());
```

### static/js/app.js — Line 28
**Explanation:** Executes: `bootstrap.Toast.getOrCreateInstance(el, { delay: 4500 }).show();`.
```js
    bootstrap.Toast.getOrCreateInstance(el, { delay: 4500 }).show();
```

### static/js/app.js — Line 29
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 30
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 31
**Explanation:** Defines helper/handler function `navigate`.
```js
  const navigate = (pathWithQuery, replace = false) => {
```

### static/js/app.js — Line 32
**Explanation:** Declares constant `u`.
```js
    const u = new URL(pathWithQuery, location.origin);
```

### static/js/app.js — Line 33
**Explanation:** Executes: `history[replace ? "replaceState" : "pushState"]({}, "", u.pathname + u.search + u.hash);`.
```js
    history[replace ? "replaceState" : "pushState"]({}, "", u.pathname + u.search + u.hash);
```

### static/js/app.js — Line 34
**Explanation:** Executes: `renderCurrentRoute();`.
```js
    renderCurrentRoute();
```

### static/js/app.js — Line 35
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 36
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 37
**Explanation:** Defines helper/handler function `setPage`.
```js
  const setPage = (title, html, isLanding, user, currentPath) => {
```

### static/js/app.js — Line 38
**Explanation:** Executes: `document.title = title;`.
```js
    document.title = title;
```

### static/js/app.js — Line 39
**Explanation:** Declares constant `main`.
```js
    const main = byId("main");
```

### static/js/app.js — Line 40
**Explanation:** Executes: `main.className = isLanding ? "landing" : "container py-4 py-lg-5";`.
```js
    main.className = isLanding ? "landing" : "container py-4 py-lg-5";
```

### static/js/app.js — Line 41
**Explanation:** Executes: `main.innerHTML = html;`.
```js
    main.innerHTML = html;
```

### static/js/app.js — Line 42
**Explanation:** Defines helper/handler function `pending`.
```js
    const pending = DB.getState().users.filter((u) => u.status === "pending").length;
```

### static/js/app.js — Line 43
**Explanation:** Executes: `byId("nav-root").innerHTML = Views.renderNav(user, currentPath, pending);`.
```js
    byId("nav-root").innerHTML = Views.renderNav(user, currentPath, pending);
```

### static/js/app.js — Line 44
**Explanation:** Conditional check: `if (global.MediVaultTheme) {`.
```js
    if (global.MediVaultTheme) {
```

### static/js/app.js — Line 45
**Explanation:** Declares constant `lbl`.
```js
      const lbl = `Switch to ${global.MediVaultTheme.get() === "dark" ? "light" : "dark"} theme`;
```

### static/js/app.js — Line 46
**Explanation:** Declares constant `btn`.
```js
      const btn = byId("theme-toggle");
```

### static/js/app.js — Line 47
**Explanation:** Conditional check: `if (btn) { btn.setAttribute("aria-label", lbl); btn.setAttribute("title", l...`.
```js
      if (btn) { btn.setAttribute("aria-label", lbl); btn.setAttribute("title", lbl); }
```

### static/js/app.js — Line 48
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 49
**Explanation:** Executes: `initDynamicBehaviors();`.
```js
    initDynamicBehaviors();
```

### static/js/app.js — Line 50
**Explanation:** Executes: `Auth.popFlashes().forEach((f) => showToast(f.message, f.category));`.
```js
    Auth.popFlashes().forEach((f) => showToast(f.message, f.category));
```

### static/js/app.js — Line 51
**Explanation:** Conditional check: `if (location.hash) byId(location.hash.slice(1))?.scrollIntoView({ behavior:...`.
```js
    if (location.hash) byId(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
```

### static/js/app.js — Line 52
**Explanation:** Executes when previous `if` condition(s) were false.
```js
    else scrollTo({ top: 0, behavior: "instant" });
```

### static/js/app.js — Line 53
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 54
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 55
**Explanation:** Defines helper/handler function `renderErrorPage`.
```js
  const renderErrorPage = (code, title, msg, user, path) => setPage(`${code} ${title} - Medi Vault`, Views.renderError(code, title, msg), false, user, path);
```

### static/js/app.js — Line 56
**Explanation:** Defines helper/handler function `notFound`.
```js
  const notFound = (user, path, msg = "The requested patient record or document was not found.") => renderErrorPage(404, "Not Found", msg, user, path);
```

### static/js/app.js — Line 57
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 58
**Explanation:** Defines helper/handler function `renderCurrentRoute`.
```js
  const renderCurrentRoute = () => {
```

### static/js/app.js — Line 59
**Explanation:** Declares constant `url`.
```js
    const url = new URL(location.href), path = url.pathname.replace(/\/+$/, "") || "/", params = url.searchParams;
```

### static/js/app.js — Line 60
**Explanation:** Declares constant `{ user`.
```js
    const { user, reason } = Auth.currentUser();
```

### static/js/app.js — Line 61
**Explanation:** Declares constant `reasons`.
```js
    const reasons = {
```

### static/js/app.js — Line 62
**Explanation:** Executes: `inactive: ["Your account is no longer active or your session has expired.", "error"],`.
```js
      inactive: ["Your account is no longer active or your session has expired.", "error"],
```

### static/js/app.js — Line 63
**Explanation:** Executes: `version_mismatch: ["Your session has ended because you were logged out or credentials chan...`.
```js
      version_mismatch: ["Your session has ended because you were logged out or credentials changed.", "info"],
```

### static/js/app.js — Line 64
**Explanation:** Executes: `expired: ["Your session has expired after inactivity. Please sign in again.", "info"]`.
```js
      expired: ["Your session has expired after inactivity. Please sign in again.", "info"]
```

### static/js/app.js — Line 65
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 66
**Explanation:** Conditional check: `if (reasons[reason]) Auth.queueFlash(...reasons[reason]);`.
```js
    if (reasons[reason]) Auth.queueFlash(...reasons[reason]);
```

### static/js/app.js — Line 67
**Explanation:** Conditional check: `if (user?.must_change_password === 1 && path !== "/account/password") {`.
```js
    if (user?.must_change_password === 1 && path !== "/account/password") {
```

### static/js/app.js — Line 68
**Explanation:** Executes: `Auth.queueFlash("You must set a new password before continuing.", "info");`.
```js
      Auth.queueFlash("You must set a new password before continuing.", "info");
```

### static/js/app.js — Line 69
**Explanation:** Returns result from the current function (navigate("/account/password", true);).
```js
      return navigate("/account/password", true);
```

### static/js/app.js — Line 70
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 71
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 72
**Explanation:** Conditional check: `if (path === "/") {`.
```js
    if (path === "/") {
```

### static/js/app.js — Line 73
**Explanation:** Conditional check: `if (user) return navigate(Auth.landingFor(user.role), true);`.
```js
      if (user) return navigate(Auth.landingFor(user.role), true);
```

### static/js/app.js — Line 74
**Explanation:** Declares constant `s`.
```js
      const s = DB.getState();
```

### static/js/app.js — Line 75
**Explanation:** Returns result from the current function (setPage("Medi Vault | Secure healthcare platform", Views.r...).
```js
      return setPage("Medi Vault | Secure healthcare platform", Views.renderHome({ patients: s.patients.length, documents: s.documents.length, audit: s.audit.length }), true, null, "/");
```

### static/js/app.js — Line 76
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 77
**Explanation:** Conditional check: `if (path === "/login") return user ? navigate("/", true) : setPage("Staff L...`.
```js
    if (path === "/login") return user ? navigate("/", true) : setPage("Staff Login - Medi Vault", Views.renderLogin({}), false, null, "/login");
```

### static/js/app.js — Line 78
**Explanation:** Conditional check: `if (path === "/patient-login") return user ? navigate("/", true) : setPage(...`.
```js
    if (path === "/patient-login") return user ? navigate("/", true) : setPage("Patient Login - Medi Vault", Views.renderPatientLogin({}), false, null, "/patient-login");
```

### static/js/app.js — Line 79
**Explanation:** Conditional check: `if (path === "/signup") return user ? navigate("/", true) : setPage("Sign U...`.
```js
    if (path === "/signup") return user ? navigate("/", true) : setPage("Sign Up - Medi Vault", Views.renderSignup({ signup_type: params.get("type") === "staff" ? "staff" : "patient" }, {}, DB.todayIso()), false, null, "/signup");
```

### static/js/app.js — Line 80
**Explanation:** Conditional check: `if (path === "/account/password") {`.
```js
    if (path === "/account/password") {
```

### static/js/app.js — Line 81
**Explanation:** Conditional check: `if (!user) return navigate("/login", true);`.
```js
      if (!user) return navigate("/login", true);
```

### static/js/app.js — Line 82
**Explanation:** Declares constant `hasPw`.
```js
      const hasPw = (user.password_set ?? 1) === 1;
```

### static/js/app.js — Line 83
**Explanation:** Returns result from the current function (setPage(`${hasPw ? "Change" : "Set"} Password - Medi Vault...).
```js
      return setPage(`${hasPw ? "Change" : "Set"} Password - Medi Vault`, Views.renderPasswordChange({}, user.must_change_password === 1, hasPw), false, user, "/account/password");
```

### static/js/app.js — Line 84
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 85
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 86
**Explanation:** Defines helper/handler function `needPerm`.
```js
    const needPerm = (perm) => {
```

### static/js/app.js — Line 87
**Explanation:** Conditional check: `if (!user) { navigate("/login", true); return false; }`.
```js
      if (!user) { navigate("/login", true); return false; }
```

### static/js/app.js — Line 88
**Explanation:** Conditional check: `if (Auth.hasPerm(user, perm)) return true;`.
```js
      if (Auth.hasPerm(user, perm)) return true;
```

### static/js/app.js — Line 89
**Explanation:** Executes: `Auth.logAudit("denied", `GET ${path} needs '${perm}'`, "denied", user.username);`.
```js
      Auth.logAudit("denied", `GET ${path} needs '${perm}'`, "denied", user.username);
```

### static/js/app.js — Line 90
**Explanation:** Executes: `renderErrorPage(403, "Access Denied", "Your current role does not have permission for this...`.
```js
      renderErrorPage(403, "Access Denied", "Your current role does not have permission for this action. This attempt has been logged.", user, path);
```

### static/js/app.js — Line 91
**Explanation:** Returns result from the current function (false;).
```js
      return false;
```

### static/js/app.js — Line 92
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 93
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 94
**Explanation:** Conditional check: `if (path === "/patients") {`.
```js
    if (path === "/patients") {
```

### static/js/app.js — Line 95
**Explanation:** Conditional check: `if (!needPerm("view")) return;`.
```js
      if (!needPerm("view")) return;
```

### static/js/app.js — Line 96
**Explanation:** Declares constant `q`.
```js
      const q = (params.get("q") || "").trim().slice(0, 50), ql = q.toLowerCase();
```

### static/js/app.js — Line 97
**Explanation:** Declares mutable variable `st`.
```js
      let st = DB.getState();
```

### static/js/app.js — Line 98
**Explanation:** Defines helper/handler function `rows`.
```js
      const rows = st.patients.filter((p) => !ql || (p.name || "").toLowerCase().includes(ql) || (p.mrn || "").toLowerCase().includes(ql))
```

### static/js/app.js — Line 99
**Explanation:** Executes: `.sort((a, b) => b.id - a.id).slice(0, 100)`.
```js
        .sort((a, b) => b.id - a.id).slice(0, 100)
```

### static/js/app.js — Line 100
**Explanation:** Executes: `.map((p) => ({ ...p, doc_count: st.documents.filter((d) => d.patient_id === p.id).length }...`.
```js
        .map((p) => ({ ...p, doc_count: st.documents.filter((d) => d.patient_id === p.id).length }));
```

### static/js/app.js — Line 101
**Explanation:** Conditional check: `if (q) { Auth.logAudit("search", q, "ok", user.username); st = DB.getState(...`.
```js
      if (q) { Auth.logAudit("search", q, "ok", user.username); st = DB.getState(); }
```

### static/js/app.js — Line 102
**Explanation:** Declares constant `today`.
```js
      const today = DB.todayIso();
```

### static/js/app.js — Line 103
**Explanation:** Returns result from the current function (setPage("Patients - Medi Vault", Views.renderPatients(q, r).
```js
      return setPage("Patients - Medi Vault", Views.renderPatients(q, rows, {
```

### static/js/app.js — Line 104
**Explanation:** Executes: `patients: st.patients.length, documents: st.documents.length,`.
```js
        patients: st.patients.length, documents: st.documents.length,
```

### static/js/app.js — Line 105
**Explanation:** Executes: `active_rx: st.prescriptions.filter((r) => r.status === "active").length,`.
```js
        active_rx: st.prescriptions.filter((r) => r.status === "active").length,
```

### static/js/app.js — Line 106
**Explanation:** Executes: `today: st.patients.filter((p) => (p.created_at || "").slice(0, 10) === today).length`.
```js
        today: st.patients.filter((p) => (p.created_at || "").slice(0, 10) === today).length
```

### static/js/app.js — Line 107
**Explanation:** Executes: `}, user, Auth.permsFor(user.role)), false, user, "/patients");`.
```js
      }, user, Auth.permsFor(user.role)), false, user, "/patients");
```

### static/js/app.js — Line 108
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 109
**Explanation:** Conditional check: `if (path === "/patients/new") {`.
```js
    if (path === "/patients/new") {
```

### static/js/app.js — Line 110
**Explanation:** Conditional check: `if (!needPerm("register")) return;`.
```js
      if (!needPerm("register")) return;
```

### static/js/app.js — Line 111
**Explanation:** Declares constant `t`.
```js
      const t = DB.todayIso();
```

### static/js/app.js — Line 112
**Explanation:** Returns result from the current function (setPage("Register Patient - Medi Vault", Views.renderPatie...).
```js
      return setPage("Register Patient - Medi Vault", Views.renderPatientNew({ registered_on: t }, {}, t), false, user, "/patients/new");
```

### static/js/app.js — Line 113
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 114
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 115
**Explanation:** Declares mutable variable `m`.
```js
    let m = path.match(/^\/patients\/(\d+)$/);
```

### static/js/app.js — Line 116
**Explanation:** Conditional check: `if (m) {`.
```js
    if (m) {
```

### static/js/app.js — Line 117
**Explanation:** Conditional check: `if (!needPerm("view")) return;`.
```js
      if (!needPerm("view")) return;
```

### static/js/app.js — Line 118
**Explanation:** Defines helper/handler function `pid`.
```js
      const pid = +m[1], st = DB.getState(), pat = st.patients.find((p) => p.id === pid);
```

### static/js/app.js — Line 119
**Explanation:** Conditional check: `if (!pat) return notFound(user, path);`.
```js
      if (!pat) return notFound(user, path);
```

### static/js/app.js — Line 120
**Explanation:** Executes: `Auth.logAudit("view_patient", pat.mrn, "ok", user.username);`.
```js
      Auth.logAudit("view_patient", pat.mrn, "ok", user.username);
```

### static/js/app.js — Line 121
**Explanation:** Returns result from the current function (setPage(`${pat.name} - Medi Vault`, Views.renderPatientDet).
```js
      return setPage(`${pat.name} - Medi Vault`, Views.renderPatientDetail(
```

### static/js/app.js — Line 122
**Explanation:** Executes: `pat, st.documents.filter((d) => d.patient_id === pid).sort((a, b) => b.id - a.id),`.
```js
        pat, st.documents.filter((d) => d.patient_id === pid).sort((a, b) => b.id - a.id),
```

### static/js/app.js — Line 123
**Explanation:** Executes: `st.prescriptions.filter((r) => r.patient_id === pid).sort((a, b) => b.id - a.id), Auth.per...`.
```js
        st.prescriptions.filter((r) => r.patient_id === pid).sort((a, b) => b.id - a.id), Auth.permsFor(user.role)
```

### static/js/app.js — Line 124
**Explanation:** Executes: `), false, user, path);`.
```js
      ), false, user, path);
```

### static/js/app.js — Line 125
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 126
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 127
**Explanation:** Conditional check: `if ((m = path.match(/^\/documents\/(\d+)\/edit$/))) {`.
```js
    if ((m = path.match(/^\/documents\/(\d+)\/edit$/))) {
```

### static/js/app.js — Line 128
**Explanation:** Conditional check: `if (!needPerm("edit_doc")) return;`.
```js
      if (!needPerm("edit_doc")) return;
```

### static/js/app.js — Line 129
**Explanation:** Defines helper/handler function `did`.
```js
      const did = +m[1], st = DB.getState(), doc = st.documents.find((d) => d.id === did), pat = doc && st.patients.find((p) => p.id === doc.patient_id);
```

### static/js/app.js — Line 130
**Explanation:** Conditional check: `if (!doc || !pat) return notFound(user, path);`.
```js
      if (!doc || !pat) return notFound(user, path);
```

### static/js/app.js — Line 131
**Explanation:** Defines helper/handler function `hist`.
```js
      const hist = st.document_history.filter((h) => h.document_id === did).sort((a, b) => (b.version - a.version) || (b.id - a.id));
```

### static/js/app.js — Line 132
**Explanation:** Returns result from the current function (setPage("Edit Document - Medi Vault", Views.renderDocument...).
```js
      return setPage("Edit Document - Medi Vault", Views.renderDocumentEdit(doc, pat, hist), false, user, path);
```

### static/js/app.js — Line 133
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 134
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 135
**Explanation:** Conditional check: `if ((m = path.match(/^\/patients\/(\d+)\/prescriptions\/new$/))) {`.
```js
    if ((m = path.match(/^\/patients\/(\d+)\/prescriptions\/new$/))) {
```

### static/js/app.js — Line 136
**Explanation:** Conditional check: `if (!needPerm("prescribe")) return;`.
```js
      if (!needPerm("prescribe")) return;
```

### static/js/app.js — Line 137
**Explanation:** Defines helper/handler function `pat`.
```js
      const pat = DB.getState().patients.find((p) => p.id === +m[1]);
```

### static/js/app.js — Line 138
**Explanation:** Returns result from the current function (pat ? setPage("New Prescription - Medi Vault", Views.rende...).
```js
      return pat ? setPage("New Prescription - Medi Vault", Views.renderPrescriptionNew(pat, { frequency_select: "Once daily" }, {}), false, user, path) : notFound(user, path);
```

### static/js/app.js — Line 139
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 140
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 141
**Explanation:** Conditional check: `if ((m = path.match(/^\/prescriptions\/(\d+)\/print$/))) {`.
```js
    if ((m = path.match(/^\/prescriptions\/(\d+)\/print$/))) {
```

### static/js/app.js — Line 142
**Explanation:** Conditional check: `if (!user) return navigate("/login", true);`.
```js
      if (!user) return navigate("/login", true);
```

### static/js/app.js — Line 143
**Explanation:** Defines helper/handler function `st`.
```js
      const st = DB.getState(), rx = st.prescriptions.find((r) => r.id === +m[1]), pat = rx && st.patients.find((p) => p.id === rx.patient_id);
```

### static/js/app.js — Line 144
**Explanation:** Conditional check: `if (!rx || !pat) return notFound(user, path);`.
```js
      if (!rx || !pat) return notFound(user, path);
```

### static/js/app.js — Line 145
**Explanation:** Conditional check: `if (user.role === "doctor" || (user.role === "patient" && user.patient_id =...`.
```js
      if (user.role === "doctor" || (user.role === "patient" && user.patient_id === rx.patient_id)) {
```

### static/js/app.js — Line 146
**Explanation:** Returns result from the current function (setPage("Print Prescription - Medi Vault", Views.renderPre...).
```js
        return setPage("Print Prescription - Medi Vault", Views.renderPrescriptionPrint(rx, pat, user.role), false, user, path);
```

### static/js/app.js — Line 147
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 148
**Explanation:** Executes: `Auth.logAudit("denied", `GET ${path}`, "denied", user.username);`.
```js
      Auth.logAudit("denied", `GET ${path}`, "denied", user.username);
```

### static/js/app.js — Line 149
**Explanation:** Returns result from the current function (renderErrorPage(403, "Access Denied", "Your current role d...).
```js
      return renderErrorPage(403, "Access Denied", "Your current role does not have permission for this action. This attempt has been logged.", user, path);
```

### static/js/app.js — Line 150
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 151
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 152
**Explanation:** Conditional check: `if (path === "/portal") {`.
```js
    if (path === "/portal") {
```

### static/js/app.js — Line 153
**Explanation:** Conditional check: `if (!needPerm("portal")) return;`.
```js
      if (!needPerm("portal")) return;
```

### static/js/app.js — Line 154
**Explanation:** Defines helper/handler function `st`.
```js
      const st = DB.getState(), pat = user.patient_id && st.patients.find((p) => p.id === user.patient_id);
```

### static/js/app.js — Line 155
**Explanation:** Conditional check: `if (!pat) return notFound(user, path);`.
```js
      if (!pat) return notFound(user, path);
```

### static/js/app.js — Line 156
**Explanation:** Defines helper/handler function `activeRx`.
```js
      const activeRx = st.prescriptions.filter((r) => r.patient_id === pat.id && r.status === "active").sort((a, b) => b.id - a.id);
```

### static/js/app.js — Line 157
**Explanation:** Defines helper/handler function `pastRx`.
```js
      const pastRx = st.prescriptions.filter((r) => r.patient_id === pat.id && r.status === "stopped").sort((a, b) => b.id - a.id);
```

### static/js/app.js — Line 158
**Explanation:** Comment explaining this block: Omit internal doctor notes, version history, or uploader usernames
```js
      // Omit internal doctor notes, version history, or uploader usernames
```

### static/js/app.js — Line 159
**Explanation:** Defines helper/handler function `docs`.
```js
      const docs = st.documents.filter((d) => d.patient_id === pat.id).sort((a, b) => b.id - a.id)
```

### static/js/app.js — Line 160
**Explanation:** Executes: `.map(({ id, patient_id, title, doc_type, original_name, created_at }) => ({ id, patient_id...`.
```js
        .map(({ id, patient_id, title, doc_type, original_name, created_at }) => ({ id, patient_id, title, doc_type, original_name, created_at }));
```

### static/js/app.js — Line 161
**Explanation:** Declares constant `updates`.
```js
      const updates = [
```

### static/js/app.js — Line 162
**Explanation:** Executes: `...docs.map((d) => ({ date: d.created_at, label: `Document added: ${d.title}`, docId: d.id...`.
```js
        ...docs.map((d) => ({ date: d.created_at, label: `Document added: ${d.title}`, docId: d.id, url: "#" })),
```

### static/js/app.js — Line 163
**Explanation:** Executes: `...[...activeRx, ...pastRx].map((r) => ({ date: r.prescribed_at, label: `Prescription adde...`.
```js
        ...[...activeRx, ...pastRx].map((r) => ({ date: r.prescribed_at, label: `Prescription added: ${r.medicine}`, url: "/portal?view=prescriptions" }))
```

### static/js/app.js — Line 164
**Explanation:** Executes: `].sort((a, b) => (b.date || "").localeCompare(a.date || ""));`.
```js
      ].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
```

### static/js/app.js — Line 165
**Explanation:** Executes: `Auth.logAudit("portal_view", pat.mrn, "ok", user.username);`.
```js
      Auth.logAudit("portal_view", pat.mrn, "ok", user.username);
```

### static/js/app.js — Line 166
**Explanation:** Returns result from the current function (setPage("My patient portal | Medi Vault", Views.renderPort...).
```js
      return setPage("My patient portal | Medi Vault", Views.renderPortal(params.get("view") || "dashboard", pat, activeRx, pastRx, docs, updates), false, user, "/portal");
```

### static/js/app.js — Line 167
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 168
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 169
**Explanation:** Conditional check: `if (path === "/portal/profile") {`.
```js
    if (path === "/portal/profile") {
```

### static/js/app.js — Line 170
**Explanation:** Conditional check: `if (!needPerm("portal")) return;`.
```js
      if (!needPerm("portal")) return;
```

### static/js/app.js — Line 171
**Explanation:** Defines helper/handler function `pat`.
```js
      const pat = user.patient_id && DB.getState().patients.find((p) => p.id === user.patient_id);
```

### static/js/app.js — Line 172
**Explanation:** Returns result from the current function (pat ? setPage("My Profile - Medi Vault", Views.renderPorta...).
```js
      return pat ? setPage("My Profile - Medi Vault", Views.renderPortalProfile(pat, user, {}, DB.todayIso()), false, user, "/portal/profile") : notFound(user, path);
```

### static/js/app.js — Line 173
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 174
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 175
**Explanation:** Conditional check: `if (path === "/audit") {`.
```js
    if (path === "/audit") {
```

### static/js/app.js — Line 176
**Explanation:** Conditional check: `if (!needPerm("audit")) return;`.
```js
      if (!needPerm("audit")) return;
```

### static/js/app.js — Line 177
**Explanation:** Defines helper/handler function `rows`.
```js
      const rows = DB.getState().audit.slice().sort((a, b) => b.id - a.id).slice(0, 200);
```

### static/js/app.js — Line 178
**Explanation:** Declares constant `oc`.
```js
      const oc = { ok: 0, failed: 0, denied: 0, rejected: 0, blocked: 0 };
```

### static/js/app.js — Line 179
**Explanation:** Executes: `rows.forEach((r) => { if (Object.hasOwn(oc, r.outcome)) oc[r.outcome]++; });`.
```js
      rows.forEach((r) => { if (Object.hasOwn(oc, r.outcome)) oc[r.outcome]++; });
```

### static/js/app.js — Line 180
**Explanation:** Returns result from the current function (setPage("Audit Log - Medi Vault", Views.renderAudit(rows, ...).
```js
      return setPage("Audit Log - Medi Vault", Views.renderAudit(rows, oc), false, user, "/audit");
```

### static/js/app.js — Line 181
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 182
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 183
**Explanation:** Conditional check: `if (path === "/users") {`.
```js
    if (path === "/users") {
```

### static/js/app.js — Line 184
**Explanation:** Conditional check: `if (!needPerm("manage_users")) return;`.
```js
      if (!needPerm("manage_users")) return;
```

### static/js/app.js — Line 185
**Explanation:** Declares mutable variable `tab`.
```js
      let tab = (params.get("tab") || "pending").toLowerCase();
```

### static/js/app.js — Line 186
**Explanation:** Conditional check: `if (!["pending", "active", "declined", "disabled", "deleted"].includes(tab)...`.
```js
      if (!["pending", "active", "declined", "disabled", "deleted"].includes(tab)) tab = "pending";
```

### static/js/app.js — Line 187
**Explanation:** Declares constant `st`.
```js
      const st = DB.getState();
```

### static/js/app.js — Line 188
**Explanation:** Defines helper/handler function `countStatus`.
```js
      const countStatus = (s) => st.users.filter((u) => u.status === s).length;
```

### static/js/app.js — Line 189
**Explanation:** Declares constant `counts`.
```js
      const counts = { pending: countStatus("pending"), active: countStatus("approved"), declined: countStatus("declined"), disabled: countStatus("disabled"), deleted: countStatus("deleted") };
```

### static/js/app.js — Line 190
**Explanation:** Defines helper/handler function `users`.
```js
      const users = st.users.filter((u) => u.status === (tab === "active" ? "approved" : tab)).sort((a, b) => b.id - a.id)
```

### static/js/app.js — Line 191
**Explanation:** Executes: `.map((u) => ({ ...u, patient_mrn: u.patient_id ? st.patients.find((p) => p.id === u.patien...`.
```js
        .map((u) => ({ ...u, patient_mrn: u.patient_id ? st.patients.find((p) => p.id === u.patient_id)?.mrn || null : null }));
```

### static/js/app.js — Line 192
**Explanation:** Returns result from the current function (setPage("Manage Users - Medi Vault", Views.renderUsers(use...).
```js
      return setPage("Manage Users - Medi Vault", Views.renderUsers(users, tab, counts, user.username), false, user, "/users");
```

### static/js/app.js — Line 193
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 194
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 195
**Explanation:** Conditional check: `if (path === "/users/new") {`.
```js
    if (path === "/users/new") {
```

### static/js/app.js — Line 196
**Explanation:** Conditional check: `if (!needPerm("manage_users")) return;`.
```js
      if (!needPerm("manage_users")) return;
```

### static/js/app.js — Line 197
**Explanation:** Returns result from the current function (setPage("Create User - Medi Vault", Views.renderUserNew(ge...).
```js
      return setPage("Create User - Medi Vault", Views.renderUserNew(getAvailablePatients(), {}, {}), false, user, "/users/new");
```

### static/js/app.js — Line 198
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 199
**Explanation:** Executes: `notFound(user, path);`.
```js
    notFound(user, path);
```

### static/js/app.js — Line 200
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 201
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 202
**Explanation:** Defines helper/handler function `getAvailablePatients`.
```js
  const getAvailablePatients = () => {
```

### static/js/app.js — Line 203
**Explanation:** Defines helper/handler function `st`.
```js
    const st = DB.getState(), linked = new Set(st.users.map((u) => u.patient_id).filter(Boolean));
```

### static/js/app.js — Line 204
**Explanation:** Returns result from the current function (st.patients.filter((p) => !linked.has(p.id)).sort((a, b) =...).
```js
    return st.patients.filter((p) => !linked.has(p.id)).sort((a, b) => a.mrn.localeCompare(b.mrn));
```

### static/js/app.js — Line 205
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 206
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 207
**Explanation:** Comment explaining this block: ---------- Event Delegation ----------
```js
  /* ---------- Event Delegation ---------- */
```

### static/js/app.js — Line 208
**Explanation:** Defines helper/handler function `initGlobalClickDelegation`.
```js
  const initGlobalClickDelegation = () => {
```

### static/js/app.js — Line 209
**Explanation:** Registers a DOM event listener on `document`.
```js
    document.addEventListener("click", (e) => {
```

### static/js/app.js — Line 210
**Explanation:** Declares constant `t`.
```js
      const t = e.target;
```

### static/js/app.js — Line 211
**Explanation:** Conditional check: `if (t.closest("#logout-btn")) {`.
```js
      if (t.closest("#logout-btn")) {
```

### static/js/app.js — Line 212
**Explanation:** Executes: `e.preventDefault();`.
```js
        e.preventDefault();
```

### static/js/app.js — Line 213
**Explanation:** Declares constant `cur`.
```js
        const cur = Auth.currentUser().user;
```

### static/js/app.js — Line 214
**Explanation:** Conditional check: `if (cur) Auth.logAudit("logout", "", "ok", cur.username);`.
```js
        if (cur) Auth.logAudit("logout", "", "ok", cur.username);
```

### static/js/app.js — Line 215
**Explanation:** Executes: `Auth.clearSession();`.
```js
        Auth.clearSession();
```

### static/js/app.js — Line 216
**Explanation:** Executes: `Auth.queueFlash("You have been signed out.", "info");`.
```js
        Auth.queueFlash("You have been signed out.", "info");
```

### static/js/app.js — Line 217
**Explanation:** Returns result from the current function (navigate(cur?.role === "patient" ? "/patient-login" : "/lo).
```js
        return navigate(cur?.role === "patient" ? "/patient-login" : "/login");
```

### static/js/app.js — Line 218
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 219
**Explanation:** Conditional check: `if (t.closest("#reset-demo-btn")) {`.
```js
      if (t.closest("#reset-demo-btn")) {
```

### static/js/app.js — Line 220
**Explanation:** Executes: `e.preventDefault();`.
```js
        e.preventDefault();
```

### static/js/app.js — Line 221
**Explanation:** Returns result from the current function (openConfirmModal("Reset Data", "Clear all patients, docume...).
```js
        return openConfirmModal("Reset Data", "Clear all patients, documents, prescriptions, and user accounts and reset to a fresh state?", false, async () => {
```

### static/js/app.js — Line 222
**Explanation:** Waits for asynchronous operation to finish: `DB.reset(); Auth.clearSession(); Auth.queueFlash("Database reset`.
```js
          await DB.reset(); Auth.clearSession(); Auth.queueFlash("Database reset.", "success"); navigate("/");
```

### static/js/app.js — Line 223
**Explanation:** Closes the current block, function, or template.
```js
        });
```

### static/js/app.js — Line 224
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 225
**Explanation:** Conditional check: `if (t.closest(".js-back")) { e.preventDefault(); return history.length > 1 ...`.
```js
      if (t.closest(".js-back")) { e.preventDefault(); return history.length > 1 ? history.back() : navigate("/"); }
```

### static/js/app.js — Line 226
**Explanation:** Conditional check: `if (t.closest("#print-btn")) { e.preventDefault(); return print(); }`.
```js
      if (t.closest("#print-btn")) { e.preventDefault(); return print(); }
```

### static/js/app.js — Line 227
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 228
**Explanation:** Declares constant `docBtn`.
```js
      const docBtn = t.closest("[data-open-doc],[data-open-history]");
```

### static/js/app.js — Line 229
**Explanation:** Conditional check: `if (docBtn) { e.preventDefault(); return openStaffDocument(+(docBtn.dataset...`.
```js
      if (docBtn) { e.preventDefault(); return openStaffDocument(+(docBtn.dataset.openDoc || docBtn.dataset.openHistory), Boolean(docBtn.dataset.openHistory)); }
```

### static/js/app.js — Line 230
**Explanation:** Declares constant `portalBtn`.
```js
      const portalBtn = t.closest("[data-open-portal-doc]");
```

### static/js/app.js — Line 231
**Explanation:** Conditional check: `if (portalBtn) { e.preventDefault(); return openPortalDocument(+portalBtn.d...`.
```js
      if (portalBtn) { e.preventDefault(); return openPortalDocument(+portalBtn.dataset.openPortalDoc); }
```

### static/js/app.js — Line 232
**Explanation:** Declares constant `stopBtn`.
```js
      const stopBtn = t.closest("[data-stop-rx]");
```

### static/js/app.js — Line 233
**Explanation:** Conditional check: `if (stopBtn) {`.
```js
      if (stopBtn) {
```

### static/js/app.js — Line 234
**Explanation:** Executes: `e.preventDefault();`.
```js
        e.preventDefault();
```

### static/js/app.js — Line 235
**Explanation:** Returns result from the current function (openConfirmModal(stopBtn.dataset.confirmTitle || "Stop Pre...).
```js
        return openConfirmModal(stopBtn.dataset.confirmTitle || "Stop Prescription", stopBtn.dataset.confirm || "Stop this prescription?", true, (reason) => handleStopPrescription(+stopBtn.dataset.stopRx, reason));
```

### static/js/app.js — Line 236
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 237
**Explanation:** Declares constant `actBtn`.
```js
      const actBtn = t.closest("[data-user-action]");
```

### static/js/app.js — Line 238
**Explanation:** Conditional check: `if (actBtn) {`.
```js
      if (actBtn) {
```

### static/js/app.js — Line 239
**Explanation:** Executes: `e.preventDefault();`.
```js
        e.preventDefault();
```

### static/js/app.js — Line 240
**Explanation:** Returns result from the current function (openConfirmModal(actBtn.dataset.confirmTitle || "Confirm A...).
```js
        return openConfirmModal(actBtn.dataset.confirmTitle || "Confirm Action", actBtn.dataset.confirm || "Are you sure?", false, () => handleUserAction(actBtn.dataset.userAction, +actBtn.dataset.uid, actBtn.dataset.tab || "active"));
```

### static/js/app.js — Line 241
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 242
**Explanation:** Declares constant `dirBtn`.
```js
      const dirBtn = t.closest("[data-user-action-direct]");
```

### static/js/app.js — Line 243
**Explanation:** Conditional check: `if (dirBtn) { e.preventDefault(); return handleUserAction(dirBtn.dataset.us...`.
```js
      if (dirBtn) { e.preventDefault(); return handleUserAction(dirBtn.dataset.userActionDirect, +dirBtn.dataset.uid, dirBtn.dataset.tab || "disabled"); }
```

### static/js/app.js — Line 244
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 245
**Explanation:** Declares constant `a`.
```js
      const a = t.closest("a[href]");
```

### static/js/app.js — Line 246
**Explanation:** Conditional check: `if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button =...`.
```js
      if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0 && !a.hasAttribute("download") && a.target !== "_blank") {
```

### static/js/app.js — Line 247
**Explanation:** Declares constant `href`.
```js
        const href = a.getAttribute("href");
```

### static/js/app.js — Line 248
**Explanation:** Conditional check: `if (!href || /^(http|mailto:|blob:|#)/.test(href)) return;`.
```js
        if (!href || /^(http|mailto:|blob:|#)/.test(href)) return;
```

### static/js/app.js — Line 249
**Explanation:** Executes: `e.preventDefault();`.
```js
        e.preventDefault();
```

### static/js/app.js — Line 250
**Explanation:** Declares constant `u`.
```js
        const u = new URL(href, location.origin);
```

### static/js/app.js — Line 251
**Explanation:** Conditional check: `if (u.pathname === location.pathname && u.search === location.search && u.h...`.
```js
        if (u.pathname === location.pathname && u.search === location.search && u.hash) {
```

### static/js/app.js — Line 252
**Explanation:** Executes: `history.pushState({}, "", u.pathname + u.search + u.hash);`.
```js
          history.pushState({}, "", u.pathname + u.search + u.hash);
```

### static/js/app.js — Line 253
**Explanation:** Executes: `byId(u.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });`.
```js
          byId(u.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
```

### static/js/app.js — Line 254
**Explanation:** Executes: `} else navigate(href);`.
```js
        } else navigate(href);
```

### static/js/app.js — Line 255
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 256
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 257
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 258
**Explanation:** Registers a DOM event listener on `document`.
```js
    document.addEventListener("submit", (e) => {
```

### static/js/app.js — Line 259
**Explanation:** Declares constant `form`.
```js
      const form = e.target;
```

### static/js/app.js — Line 260
**Explanation:** Conditional check: `if (form?.tagName !== "FORM") return;`.
```js
      if (form?.tagName !== "FORM") return;
```

### static/js/app.js — Line 261
**Explanation:** Executes: `e.preventDefault();`.
```js
      e.preventDefault();
```

### static/js/app.js — Line 262
**Explanation:** Declares constant `map`.
```js
      const map = {
```

### static/js/app.js — Line 263
**Explanation:** Executes: `"staff-login-form": () => handlePasswordLogin(form, (r) => r !== "patient"),`.
```js
        "staff-login-form": () => handlePasswordLogin(form, (r) => r !== "patient"),
```

### static/js/app.js — Line 264
**Explanation:** Executes: `"patient-login-form": () => handlePasswordLogin(form, (r) => r === "patient"),`.
```js
        "patient-login-form": () => handlePasswordLogin(form, (r) => r === "patient"),
```

### static/js/app.js — Line 265
**Explanation:** Executes: `"signup-form": () => handleSignup(form),`.
```js
        "signup-form": () => handleSignup(form),
```

### static/js/app.js — Line 266
**Explanation:** Executes: `"password-change-form": () => handlePasswordChange(form),`.
```js
        "password-change-form": () => handlePasswordChange(form),
```

### static/js/app.js — Line 267
**Explanation:** Executes: `"patient-search-form": () => { const q = (form.q.value || "").trim().slice(0, 50); navigat...`.
```js
        "patient-search-form": () => { const q = (form.q.value || "").trim().slice(0, 50); navigate(q ? `/patients?q=${encodeURIComponent(q)}` : "/patients"); },
```

### static/js/app.js — Line 268
**Explanation:** Executes: `"patient-new-form": () => handlePatientNew(form),`.
```js
        "patient-new-form": () => handlePatientNew(form),
```

### static/js/app.js — Line 269
**Explanation:** Executes: `"upload-doc-form": () => handleDocumentUpload(form),`.
```js
        "upload-doc-form": () => handleDocumentUpload(form),
```

### static/js/app.js — Line 270
**Explanation:** Executes: `"doc-edit-form": () => handleDocumentEdit(form),`.
```js
        "doc-edit-form": () => handleDocumentEdit(form),
```

### static/js/app.js — Line 271
**Explanation:** Executes: `"rx-new-form": () => handlePrescriptionNew(form),`.
```js
        "rx-new-form": () => handlePrescriptionNew(form),
```

### static/js/app.js — Line 272
**Explanation:** Executes: `"portal-profile-form": () => handlePortalProfile(form),`.
```js
        "portal-profile-form": () => handlePortalProfile(form),
```

### static/js/app.js — Line 273
**Explanation:** Executes: `"user-new-form": () => handleUserNew(form)`.
```js
        "user-new-form": () => handleUserNew(form)
```

### static/js/app.js — Line 274
**Explanation:** Closes the current block, function, or template.
```js
      };
```

### static/js/app.js — Line 275
**Explanation:** Conditional check: `if (map[form.id]) return map[form.id]();`.
```js
      if (map[form.id]) return map[form.id]();
```

### static/js/app.js — Line 276
**Explanation:** Conditional check: `if (form.classList.contains("user-role-form")) handleUserAction("change_rol...`.
```js
      if (form.classList.contains("user-role-form")) handleUserAction("change_role", +form.dataset.uid, form.dataset.tab, { role: form.role.value });
```

### static/js/app.js — Line 277
**Explanation:** Fallback condition: `else if (form.classList.contains("user-approve-form")) handleUserAction("ap...`.
```js
      else if (form.classList.contains("user-approve-form")) handleUserAction("approve", +form.dataset.uid, form.dataset.tab, { role: form.role.value, mrn: (form.mrn?.value || "").trim() });
```

### static/js/app.js — Line 278
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 279
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 280
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 281
**Explanation:** Comment explaining this block: ---------- Handlers ----------
```js
  /* ---------- Handlers ---------- */
```

### static/js/app.js — Line 282
**Explanation:** Defines helper/handler function `validateDob`.
```js
  const validateDob = (dob, today) => !/^\d{4}-\d{2}-\d{2}$/.test(dob) ? "Please enter a valid date of birth." : dob > today ? "Date of birth must be today or earlier." : +dob.slice(0, 4) < 1900 ? "Please enter a realistic date of birth." : null;
```

### static/js/app.js — Line 283
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 284
**Explanation:** Defines helper/handler function `validateAndSaveUpload`.
```js
  const validateAndSaveUpload = async (file, auditDetail, sizeErrPath, user) => {
```

### static/js/app.js — Line 285
**Explanation:** Conditional check: `if (file && file.size > 5 * 1024 * 1024) { renderErrorPage(413, "File Too L...`.
```js
    if (file && file.size > 5 * 1024 * 1024) { renderErrorPage(413, "File Too Large", "The uploaded file exceeds the 5 MB size limit.", user, sizeErrPath); return null; }
```

### static/js/app.js — Line 286
**Explanation:** Declares constant `ext`.
```js
    const ext = file?.name.includes(".") ? file.name.split(".").pop().toLowerCase() : "";
```

### static/js/app.js — Line 287
**Explanation:** Declares constant `bytes`.
```js
    const bytes = file ? new Uint8Array(await file.arrayBuffer()) : new Uint8Array(0);
```

### static/js/app.js — Line 288
**Explanation:** Conditional check: `if (!file || !DB.hasMagicSignature(bytes, ext)) {`.
```js
    if (!file || !DB.hasMagicSignature(bytes, ext)) {
```

### static/js/app.js — Line 289
**Explanation:** Executes: `Auth.logAudit("upload_rejected", auditDetail, "rejected", user.username);`.
```js
      Auth.logAudit("upload_rejected", auditDetail, "rejected", user.username);
```

### static/js/app.js — Line 290
**Explanation:** Executes: `showToast("Rejected: only real PDF, PNG or JPG files are allowed", "error");`.
```js
      showToast("Rejected: only real PDF, PNG or JPG files are allowed", "error");
```

### static/js/app.js — Line 291
**Explanation:** Returns result from the current function (null;).
```js
      return null;
```

### static/js/app.js — Line 292
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 293
**Explanation:** Declares constant `stored`.
```js
    const stored = `${DB.randomHex(16)}.${ext}`;
```

### static/js/app.js — Line 294
**Explanation:** Waits for asynchronous operation to finish: `DB.saveFile(stored, bytes, DB.mimeForExt(ext));`.
```js
    await DB.saveFile(stored, bytes, DB.mimeForExt(ext));
```

### static/js/app.js — Line 295
**Explanation:** Returns result from the current function ({ stored, bytes, sha: await DB.sha256Hex(bytes), original:...).
```js
    return { stored, bytes, sha: await DB.sha256Hex(bytes), original: DB.sanitizeFilename(file.name) };
```

### static/js/app.js — Line 296
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 297
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 298
**Explanation:** Defines helper/handler function `handlePasswordLogin`.
```js
  const handlePasswordLogin = async (form, allowedFn) => {
```

### static/js/app.js — Line 299
**Explanation:** Declares constant `ident`.
```js
    const ident = (form.username.value || "").trim(), pw = form.password.value || "";
```

### static/js/app.js — Line 300
**Explanation:** Conditional check: `if (Auth.checkLockout(ident)) { Auth.logAudit("login_locked", ident.slice(0...`.
```js
    if (Auth.checkLockout(ident)) { Auth.logAudit("login_locked", ident.slice(0, 30), "blocked"); return showToast("Too many attempts. Try again later.", "error"); }
```

### static/js/app.js — Line 301
**Explanation:** Declares constant `u`.
```js
    const u = Auth.findLoginUser(ident);
```

### static/js/app.js — Line 302
**Explanation:** Conditional check: `if (!u || !(await DB.verifyPassword(pw, u.pw_hash)) || !allowedFn(u.role)) ...`.
```js
    if (!u || !(await DB.verifyPassword(pw, u.pw_hash)) || !allowedFn(u.role)) {
```

### static/js/app.js — Line 303
**Explanation:** Executes: `Auth.recordFailedAttempt(ident);`.
```js
      Auth.recordFailedAttempt(ident);
```

### static/js/app.js — Line 304
**Explanation:** Conditional check: `if (Auth.checkLockout(ident)) Auth.logAudit("login_locked", ident.slice(0, ...`.
```js
      if (Auth.checkLockout(ident)) Auth.logAudit("login_locked", ident.slice(0, 30), "blocked");
```

### static/js/app.js — Line 305
**Explanation:** Executes: `Auth.logAudit("login_failed", ident.slice(0, 30), "failed");`.
```js
      Auth.logAudit("login_failed", ident.slice(0, 30), "failed");
```

### static/js/app.js — Line 306
**Explanation:** Returns result from the current function (showToast("Wrong username or password", "error");).
```js
      return showToast("Wrong username or password", "error");
```

### static/js/app.js — Line 307
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 308
**Explanation:** Conditional check: `if (u.status !== "approved") {`.
```js
    if (u.status !== "approved") {
```

### static/js/app.js — Line 309
**Explanation:** Executes: `Auth.logAudit("login_blocked", u.username.slice(0, 30), "blocked");`.
```js
      Auth.logAudit("login_blocked", u.username.slice(0, 30), "blocked");
```

### static/js/app.js — Line 310
**Explanation:** Declares constant `msg`.
```js
      const msg = { pending: ["Your account is pending approval by an auditor.", "info"], declined: ["Your account request has been declined.", "error"], disabled: ["Your account has been disabled.", "error"] }[u.status];
```

### static/js/app.js — Line 311
**Explanation:** Returns result from the current function (showToast(...(msg || ["Wrong username or password", "error).
```js
      return showToast(...(msg || ["Wrong username or password", "error"]));
```

### static/js/app.js — Line 312
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 313
**Explanation:** Executes: `Auth.startSession(u);`.
```js
    Auth.startSession(u);
```

### static/js/app.js — Line 314
**Explanation:** Executes: `Auth.logAudit("login", "", "ok", u.username);`.
```js
    Auth.logAudit("login", "", "ok", u.username);
```

### static/js/app.js — Line 315
**Explanation:** Conditional check: `if (u.must_change_password === 1) { Auth.queueFlash("Please set a new passw...`.
```js
    if (u.must_change_password === 1) { Auth.queueFlash("Please set a new password before continuing.", "info"); return navigate("/account/password"); }
```

### static/js/app.js — Line 316
**Explanation:** Executes: `Auth.queueFlash(u.role === "patient" ? `Welcome to your health portal, ${u.full_name || u....`.
```js
    Auth.queueFlash(u.role === "patient" ? `Welcome to your health portal, ${u.full_name || u.username}!` : `Welcome back, ${u.username}!`, "success");
```

### static/js/app.js — Line 317
**Explanation:** Executes: `navigate(Auth.landingFor(u.role));`.
```js
    navigate(Auth.landingFor(u.role));
```

### static/js/app.js — Line 318
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 319
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 320
**Explanation:** Defines helper/handler function `handleSignup`.
```js
  const handleSignup = async (form) => {
```

### static/js/app.js — Line 321
**Explanation:** Declares constant `signupType`.
```js
    const signupType = form.querySelector("#signup-type-staff").checked ? "staff" : "patient";
```

### static/js/app.js — Line 322
**Explanation:** Declares constant `fullName`.
```js
    const fullName = (form.full_name.value || "").trim(), email = (form.email.value || "").trim().toLowerCase();
```

### static/js/app.js — Line 323
**Explanation:** Declares mutable variable `username`.
```js
    let username = (form.username.value || "").trim();
```

### static/js/app.js — Line 324
**Explanation:** Declares constant `password`.
```js
    const password = form.password.value || "", confirm = form.confirm_password.value || "", dobRaw = (form.dob?.value || "").trim();
```

### static/js/app.js — Line 325
**Explanation:** Declares constant `state`.
```js
    const state = DB.getState(), today = DB.todayIso(), errors = {};
```

### static/js/app.js — Line 326
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 327
**Explanation:** Conditional check: `if (fullName.length < 2 || fullName.length > 100) errors.full_name = "Pleas...`.
```js
    if (fullName.length < 2 || fullName.length > 100) errors.full_name = "Please enter your full name (2-100 characters).";
```

### static/js/app.js — Line 328
**Explanation:** Conditional check: `if (email.length > 254 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}...`.
```js
    if (email.length > 254 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) errors.email = "Please enter a valid email address.";
```

### static/js/app.js — Line 329
**Explanation:** Fallback condition: `else if (state.users.some((u) => u.email?.toLowerCase() === email)) errors....`.
```js
    else if (state.users.some((u) => u.email?.toLowerCase() === email)) errors.email = "An account with this email already exists. Try signing in instead.";
```

### static/js/app.js — Line 330
**Explanation:** Conditional check: `if (username) {`.
```js
    if (username) {
```

### static/js/app.js — Line 331
**Explanation:** Conditional check: `if (!/^[a-z0-9_]{3,30}$/.test(username)) errors.username = "Username must b...`.
```js
      if (!/^[a-z0-9_]{3,30}$/.test(username)) errors.username = "Username must be 3-30 lowercase letters, digits, or underscores.";
```

### static/js/app.js — Line 332
**Explanation:** Fallback condition: `else if (state.users.some((u) => u.username === username)) errors.username ...`.
```js
      else if (state.users.some((u) => u.username === username)) errors.username = "This username is already taken.";
```

### static/js/app.js — Line 333
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 334
**Explanation:** Conditional check: `if (password.length < 10) errors.password = "Password must be at least 10 c...`.
```js
    if (password.length < 10) errors.password = "Password must be at least 10 characters long.";
```

### static/js/app.js — Line 335
**Explanation:** Fallback condition: `else if (password !== confirm) errors.confirm_password = "Passwords do not ...`.
```js
    else if (password !== confirm) errors.confirm_password = "Passwords do not match.";
```

### static/js/app.js — Line 336
**Explanation:** Conditional check: `if (signupType === "patient") { const dErr = validateDob(dobRaw, today); if...`.
```js
    if (signupType === "patient") { const dErr = validateDob(dobRaw, today); if (dErr) errors.dob = dErr; }
```

### static/js/app.js — Line 337
**Explanation:** Conditional check: `if (Object.keys(errors).length) return setPage("Sign Up - Medi Vault", View...`.
```js
    if (Object.keys(errors).length) return setPage("Sign Up - Medi Vault", Views.renderSignup({ signup_type: signupType, full_name: fullName, email, username, dob: dobRaw }, errors, today), false, null, "/signup");
```

### static/js/app.js — Line 338
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 339
**Explanation:** Conditional check: `if (!username) username = Auth.uniqueUsernameFromEmail(email);`.
```js
    if (!username) username = Auth.uniqueUsernameFromEmail(email);
```

### static/js/app.js — Line 340
**Explanation:** Declares constant `pw_hash`.
```js
    const pw_hash = await DB.hashPassword(password), ts = DB.now();
```

### static/js/app.js — Line 341
**Explanation:** Declares constant `baseUser`.
```js
    const baseUser = { id: DB.nextId(state, "users"), username, email, full_name: fullName, pw_hash, claimed_mrn: null, must_change_password: 0, session_version: 0, password_set: 1, created_at: ts };
```

### static/js/app.js — Line 342
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 343
**Explanation:** Conditional check: `if (signupType === "patient") {`.
```js
    if (signupType === "patient") {
```

### static/js/app.js — Line 344
**Explanation:** Declares constant `mrn`.
```js
      const mrn = Auth.nextFreeMrn(), patId = DB.nextId(state, "patients");
```

### static/js/app.js — Line 345
**Explanation:** Executes: `state.patients.push({ id: patId, mrn, name: fullName, dob: dobRaw, registered_on: today, c...`.
```js
      state.patients.push({ id: patId, mrn, name: fullName, dob: dobRaw, registered_on: today, created_by: "self-signup", created_at: ts });
```

### static/js/app.js — Line 346
**Explanation:** Declares constant `newUser`.
```js
      const newUser = { ...baseUser, role: "patient", status: "approved", requested_role: "patient", patient_id: patId, reviewed_by: "self-signup", reviewed_at: ts };
```

### static/js/app.js — Line 347
**Explanation:** Executes: `state.users.push(newUser); DB.saveState(state); Auth.startSession(newUser);`.
```js
      state.users.push(newUser); DB.saveState(state); Auth.startSession(newUser);
```

### static/js/app.js — Line 348
**Explanation:** Executes: `Auth.logAudit("patient_self_signup", `${username} mrn ${mrn}`, "ok", username);`.
```js
      Auth.logAudit("patient_self_signup", `${username} mrn ${mrn}`, "ok", username);
```

### static/js/app.js — Line 349
**Explanation:** Executes: `Auth.queueFlash(`Account created! Your Medical Record Number is ${mrn}.`, "success");`.
```js
      Auth.queueFlash(`Account created! Your Medical Record Number is ${mrn}.`, "success");
```

### static/js/app.js — Line 350
**Explanation:** Returns result from the current function (navigate("/portal");).
```js
      return navigate("/portal");
```

### static/js/app.js — Line 351
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 352
**Explanation:** Executes: `state.users.push({ ...baseUser, role: null, status: "pending", requested_role: "staff", pa...`.
```js
    state.users.push({ ...baseUser, role: null, status: "pending", requested_role: "staff", patient_id: null, reviewed_by: null, reviewed_at: null });
```

### static/js/app.js — Line 353
**Explanation:** Executes: `DB.saveState(state); Auth.logAudit("signup", username, "ok", username);`.
```js
    DB.saveState(state); Auth.logAudit("signup", username, "ok", username);
```

### static/js/app.js — Line 354
**Explanation:** Executes: `Auth.queueFlash(`Account requested for '${username}'. An auditor will assign your staff ro...`.
```js
    Auth.queueFlash(`Account requested for '${username}'. An auditor will assign your staff role, then you can sign in.`, "success");
```

### static/js/app.js — Line 355
**Explanation:** Executes: `navigate("/login");`.
```js
    navigate("/login");
```

### static/js/app.js — Line 356
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 357
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 358
**Explanation:** Defines helper/handler function `handlePasswordChange`.
```js
  const handlePasswordChange = async (form) => {
```

### static/js/app.js — Line 359
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 360
**Explanation:** Conditional check: `if (!user) return navigate("/login");`.
```js
    if (!user) return navigate("/login");
```

### static/js/app.js — Line 361
**Explanation:** Declares constant `hasPw`.
```js
    const hasPw = (user.password_set ?? 1) === 1, curPw = form.current_password?.value || "", newPw = form.new_password.value || "", errors = {};
```

### static/js/app.js — Line 362
**Explanation:** Conditional check: `if (hasPw && !(await DB.verifyPassword(curPw, user.pw_hash))) errors.curren...`.
```js
    if (hasPw && !(await DB.verifyPassword(curPw, user.pw_hash))) errors.current_password = "Incorrect current password.";
```

### static/js/app.js — Line 363
**Explanation:** Conditional check: `if (newPw.length < 10) errors.new_password = "New password must be at least...`.
```js
    if (newPw.length < 10) errors.new_password = "New password must be at least 10 characters long.";
```

### static/js/app.js — Line 364
**Explanation:** Fallback condition: `else if (newPw === curPw) errors.new_password = "New password must differ f...`.
```js
    else if (newPw === curPw) errors.new_password = "New password must differ from current password.";
```

### static/js/app.js — Line 365
**Explanation:** Fallback condition: `else if (newPw !== (form.confirm_password.value || "")) errors.confirm_pass...`.
```js
    else if (newPw !== (form.confirm_password.value || "")) errors.confirm_password = "Passwords do not match.";
```

### static/js/app.js — Line 366
**Explanation:** Conditional check: `if (Object.keys(errors).length) return setPage(`${hasPw ? "Change" : "Set"}...`.
```js
    if (Object.keys(errors).length) return setPage(`${hasPw ? "Change" : "Set"} Password - Medi Vault`, Views.renderPasswordChange(errors, user.must_change_password === 1, hasPw), false, user, "/account/password");
```

### static/js/app.js — Line 367
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 368
**Explanation:** Defines helper/handler function `state`.
```js
    const state = DB.getState(), target = state.users.find((u) => u.id === user.id);
```

### static/js/app.js — Line 369
**Explanation:** Executes: `Object.assign(target, { pw_hash: await DB.hashPassword(newPw), must_change_password: 0, se...`.
```js
    Object.assign(target, { pw_hash: await DB.hashPassword(newPw), must_change_password: 0, session_version: (target.session_version || 0) + 1, password_set: 1 });
```

### static/js/app.js — Line 370
**Explanation:** Executes: `DB.saveState(state); Auth.startSession(target); Auth.logAudit("password_changed", user.use...`.
```js
    DB.saveState(state); Auth.startSession(target); Auth.logAudit("password_changed", user.username, "ok", user.username);
```

### static/js/app.js — Line 371
**Explanation:** Executes: `Auth.queueFlash("Password updated successfully.", "success");`.
```js
    Auth.queueFlash("Password updated successfully.", "success");
```

### static/js/app.js — Line 372
**Explanation:** Executes: `navigate(user.role !== "patient" ? "/" : "/portal");`.
```js
    navigate(user.role !== "patient" ? "/" : "/portal");
```

### static/js/app.js — Line 373
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 374
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 375
**Explanation:** Defines helper/handler function `handlePatientNew`.
```js
  const handlePatientNew = (form) => {
```

### static/js/app.js — Line 376
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 377
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "register")) return navigate("/login");`.
```js
    if (!user || !Auth.hasPerm(user, "register")) return navigate("/login");
```

### static/js/app.js — Line 378
**Explanation:** Declares constant `today`.
```js
    const today = DB.todayIso(), name = (form.name.value || "").trim(), mrn = (form.mrn.value || "").trim();
```

### static/js/app.js — Line 379
**Explanation:** Declares constant `dob`.
```js
    const dob = (form.dob.value || "").trim(), reg = (form.registered_on.value || "").trim() || today, state = DB.getState(), errors = {};
```

### static/js/app.js — Line 380
**Explanation:** Conditional check: `if (name.length < 1 || name.length > 100) errors.name = "Full name must be ...`.
```js
    if (name.length < 1 || name.length > 100) errors.name = "Full name must be between 1 and 100 characters.";
```

### static/js/app.js — Line 381
**Explanation:** Conditional check: `if (!/^[A-Za-z0-9-]{3,20}$/.test(mrn)) errors.mrn = "MRN must be 3-20 lette...`.
```js
    if (!/^[A-Za-z0-9-]{3,20}$/.test(mrn)) errors.mrn = "MRN must be 3-20 letters, digits, or hyphens.";
```

### static/js/app.js — Line 382
**Explanation:** Fallback condition: `else if (state.patients.some((p) => p.mrn === mrn)) errors.mrn = "That MRN ...`.
```js
    else if (state.patients.some((p) => p.mrn === mrn)) errors.mrn = "That MRN already exists.";
```

### static/js/app.js — Line 383
**Explanation:** Conditional check: `if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || dob > today) errors.dob = dob > tod...`.
```js
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || dob > today) errors.dob = dob > today ? "Date of birth must be today or earlier." : "Invalid date of birth.";
```

### static/js/app.js — Line 384
**Explanation:** Conditional check: `if (!/^\d{4}-\d{2}-\d{2}$/.test(reg) || reg < today) errors.registered_on =...`.
```js
    if (!/^\d{4}-\d{2}-\d{2}$/.test(reg) || reg < today) errors.registered_on = reg < today ? "Registration date must be today or a future date." : "Invalid registration date.";
```

### static/js/app.js — Line 385
**Explanation:** Conditional check: `if (Object.keys(errors).length) return setPage("Register Patient - Medi Vau...`.
```js
    if (Object.keys(errors).length) return setPage("Register Patient - Medi Vault", Views.renderPatientNew({ name, mrn, dob, registered_on: reg }, errors, today), false, user, "/patients/new");
```

### static/js/app.js — Line 386
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 387
**Explanation:** Declares constant `pid`.
```js
    const pid = DB.nextId(state, "patients");
```

### static/js/app.js — Line 388
**Explanation:** Executes: `state.patients.push({ id: pid, mrn, name, dob, registered_on: reg, created_by: user.userna...`.
```js
    state.patients.push({ id: pid, mrn, name, dob, registered_on: reg, created_by: user.username, created_at: DB.now() });
```

### static/js/app.js — Line 389
**Explanation:** Executes: `DB.saveState(state); Auth.logAudit("patient_created", mrn, "ok", user.username);`.
```js
    DB.saveState(state); Auth.logAudit("patient_created", mrn, "ok", user.username);
```

### static/js/app.js — Line 390
**Explanation:** Executes: `Auth.queueFlash("Patient registered successfully", "success");`.
```js
    Auth.queueFlash("Patient registered successfully", "success");
```

### static/js/app.js — Line 391
**Explanation:** Executes: `navigate(`/patients/${pid}`);`.
```js
    navigate(`/patients/${pid}`);
```

### static/js/app.js — Line 392
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 393
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 394
**Explanation:** Defines helper/handler function `handleDocumentUpload`.
```js
  const handleDocumentUpload = async (form) => {
```

### static/js/app.js — Line 395
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 396
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "upload")) return navigate("/login");`.
```js
    if (!user || !Auth.hasPerm(user, "upload")) return navigate("/login");
```

### static/js/app.js — Line 397
**Explanation:** Declares constant `pid`.
```js
    const pid = +form.dataset.patientId, state = DB.getState();
```

### static/js/app.js — Line 398
**Explanation:** Conditional check: `if (!state.patients.some((x) => x.id === pid)) return notFound(user, "/pati...`.
```js
    if (!state.patients.some((x) => x.id === pid)) return notFound(user, "/patients");
```

### static/js/app.js — Line 399
**Explanation:** Declares constant `title`.
```js
    const title = (form.title.value || "").trim().slice(0, 100), docType = (form.doc_type.value || "Other").slice(0, 30);
```

### static/js/app.js — Line 400
**Explanation:** Declares constant `file`.
```js
    const file = form.querySelector("input[type='file']")?.files?.[0];
```

### static/js/app.js — Line 401
**Explanation:** Conditional check: `if (!title) { Auth.logAudit("upload_rejected", `patient ${pid}`, "rejected"...`.
```js
    if (!title) { Auth.logAudit("upload_rejected", `patient ${pid}`, "rejected", user.username); return showToast("Rejected: only real PDF, PNG or JPG files are allowed", "error"); }
```

### static/js/app.js — Line 402
**Explanation:** Declares constant `saved`.
```js
    const saved = await validateAndSaveUpload(file, `patient ${pid}`, `/patients/${pid}`, user);
```

### static/js/app.js — Line 403
**Explanation:** Conditional check: `if (!saved) return;`.
```js
    if (!saved) return;
```

### static/js/app.js — Line 404
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 405
**Explanation:** Declares constant `ts`.
```js
    const ts = DB.now(), docId = DB.nextId(state, "documents");
```

### static/js/app.js — Line 406
**Explanation:** Executes: `state.documents.push({ id: docId, patient_id: pid, title, doc_type: docType, notes: "", st...`.
```js
    state.documents.push({ id: docId, patient_id: pid, title, doc_type: docType, notes: "", stored_name: saved.stored, original_name: saved.original, size: saved.bytes.length, sha256: saved.sha, version: 1, uploaded_by: user.username, created_at: ts, updated_by: null, updated_at: null });
```

### static/js/app.js — Line 407
**Explanation:** Executes: `state.document_history.push({ id: DB.nextId(state, "document_history"), document_id: docId...`.
```js
    state.document_history.push({ id: DB.nextId(state, "document_history"), document_id: docId, version: 1, title, doc_type: docType, notes: "", stored_name: saved.stored, sha256: saved.sha, changed_by: user.username, changed_at: ts, change_type: "created" });
```

### static/js/app.js — Line 408
**Explanation:** Executes: `DB.saveState(state); Auth.logAudit("upload", `patient ${pid} doc ${docId}`, "ok", user.use...`.
```js
    DB.saveState(state); Auth.logAudit("upload", `patient ${pid} doc ${docId}`, "ok", user.username);
```

### static/js/app.js — Line 409
**Explanation:** Executes: `Auth.queueFlash("Document uploaded successfully", "success");`.
```js
    Auth.queueFlash("Document uploaded successfully", "success");
```

### static/js/app.js — Line 410
**Explanation:** Executes: `navigate(`/patients/${pid}`);`.
```js
    navigate(`/patients/${pid}`);
```

### static/js/app.js — Line 411
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 412
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 413
**Explanation:** Defines helper/handler function `handleDocumentEdit`.
```js
  const handleDocumentEdit = async (form) => {
```

### static/js/app.js — Line 414
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 415
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "edit_doc")) return navigate("/login");`.
```js
    if (!user || !Auth.hasPerm(user, "edit_doc")) return navigate("/login");
```

### static/js/app.js — Line 416
**Explanation:** Defines helper/handler function `did`.
```js
    const did = +form.dataset.docId, state = DB.getState(), doc = state.documents.find((d) => d.id === did);
```

### static/js/app.js — Line 417
**Explanation:** Conditional check: `if (!doc) return notFound(user, "/patients");`.
```js
    if (!doc) return notFound(user, "/patients");
```

### static/js/app.js — Line 418
**Explanation:** Declares constant `title`.
```js
    const title = (form.title.value || "").trim().slice(0, 100), docType = (form.doc_type.value || doc.doc_type).slice(0, 30), notes = (form.notes.value || "").trim();
```

### static/js/app.js — Line 419
**Explanation:** Conditional check: `if (!title) return showToast("Title is required", "error");`.
```js
    if (!title) return showToast("Title is required", "error");
```

### static/js/app.js — Line 420
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 421
**Explanation:** Declares constant `file`.
```js
    const file = form.querySelector("input[type='file']")?.files?.[0], ts = DB.now();
```

### static/js/app.js — Line 422
**Explanation:** Declares mutable variable `changeType`.
```js
    let changeType = "document_edited";
```

### static/js/app.js — Line 423
**Explanation:** Conditional check: `if (file?.name) {`.
```js
    if (file?.name) {
```

### static/js/app.js — Line 424
**Explanation:** Declares constant `saved`.
```js
      const saved = await validateAndSaveUpload(file, `patient ${doc.patient_id} doc ${did}`, `/documents/${did}/edit`, user);
```

### static/js/app.js — Line 425
**Explanation:** Conditional check: `if (!saved) return;`.
```js
      if (!saved) return;
```

### static/js/app.js — Line 426
**Explanation:** Executes: `Object.assign(doc, { stored_name: saved.stored, original_name: saved.original, size: saved...`.
```js
      Object.assign(doc, { stored_name: saved.stored, original_name: saved.original, size: saved.bytes.length, sha256: saved.sha, version: (doc.version || 1) + 1 });
```

### static/js/app.js — Line 427
**Explanation:** Executes: `changeType = "new_version";`.
```js
      changeType = "new_version";
```

### static/js/app.js — Line 428
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 429
**Explanation:** Executes: `Object.assign(doc, { title, doc_type: docType, notes, updated_by: user.username, updated_a...`.
```js
    Object.assign(doc, { title, doc_type: docType, notes, updated_by: user.username, updated_at: ts });
```

### static/js/app.js — Line 430
**Explanation:** Executes: `state.document_history.push({ id: DB.nextId(state, "document_history"), document_id: did, ...`.
```js
    state.document_history.push({ id: DB.nextId(state, "document_history"), document_id: did, version: doc.version || 1, title, doc_type: docType, notes, stored_name: doc.stored_name, sha256: doc.sha256, changed_by: user.username, changed_at: ts, change_type: changeType });
```

### static/js/app.js — Line 431
**Explanation:** Executes: `DB.saveState(state);`.
```js
    DB.saveState(state);
```

### static/js/app.js — Line 432
**Explanation:** Executes: `Auth.logAudit(changeType === "new_version" ? "document_version_added" : "document_edited",...`.
```js
    Auth.logAudit(changeType === "new_version" ? "document_version_added" : "document_edited", changeType === "new_version" ? `doc ${did} v${doc.version}` : `doc ${did} patient ${doc.patient_id}`, "ok", user.username);
```

### static/js/app.js — Line 433
**Explanation:** Executes: `Auth.queueFlash(changeType === "new_version" ? "New document version uploaded successfully...`.
```js
    Auth.queueFlash(changeType === "new_version" ? "New document version uploaded successfully" : "Document metadata updated successfully", "success");
```

### static/js/app.js — Line 434
**Explanation:** Executes: `navigate(`/patients/${doc.patient_id}`);`.
```js
    navigate(`/patients/${doc.patient_id}`);
```

### static/js/app.js — Line 435
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 436
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 437
**Explanation:** Defines helper/handler function `handlePrescriptionNew`.
```js
  const handlePrescriptionNew = (form) => {
```

### static/js/app.js — Line 438
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 439
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "prescribe")) return navigate("/login");`.
```js
    if (!user || !Auth.hasPerm(user, "prescribe")) return navigate("/login");
```

### static/js/app.js — Line 440
**Explanation:** Defines helper/handler function `pid`.
```js
    const pid = +form.dataset.patientId, state = DB.getState(), patient = state.patients.find((p) => p.id === pid);
```

### static/js/app.js — Line 441
**Explanation:** Conditional check: `if (!patient) return notFound(user, "/patients");`.
```js
    if (!patient) return notFound(user, "/patients");
```

### static/js/app.js — Line 442
**Explanation:** Declares constant `medicine`.
```js
    const medicine = (form.medicine.value || "").trim().slice(0, 100), dosage = (form.dosage.value || "").trim().slice(0, 50);
```

### static/js/app.js — Line 443
**Explanation:** Declares constant `duration`.
```js
    const duration = (form.duration.value || "").trim().slice(0, 50), freqSel = form.frequency_select.value || "Once daily";
```

### static/js/app.js — Line 444
**Explanation:** Declares constant `freqOther`.
```js
    const freqOther = (form.frequency_other?.value || "").trim().slice(0, 50), instructions = (form.instructions.value || "").trim().slice(0, 500);
```

### static/js/app.js — Line 445
**Explanation:** Declares constant `frequency`.
```js
    const frequency = freqSel === "Other" && freqOther ? freqOther : freqSel, errors = {};
```

### static/js/app.js — Line 446
**Explanation:** Conditional check: `if (!medicine) errors.medicine = "Medicine name is required (1-100 characte...`.
```js
    if (!medicine) errors.medicine = "Medicine name is required (1-100 characters).";
```

### static/js/app.js — Line 447
**Explanation:** Conditional check: `if (!dosage) errors.dosage = "Dosage is required (1-50 characters).";`.
```js
    if (!dosage) errors.dosage = "Dosage is required (1-50 characters).";
```

### static/js/app.js — Line 448
**Explanation:** Conditional check: `if (!duration) errors.duration = "Duration is required (1-50 characters).";`.
```js
    if (!duration) errors.duration = "Duration is required (1-50 characters).";
```

### static/js/app.js — Line 449
**Explanation:** Conditional check: `if (Object.keys(errors).length) return setPage("New Prescription - Medi Vau...`.
```js
    if (Object.keys(errors).length) return setPage("New Prescription - Medi Vault", Views.renderPrescriptionNew(patient, { medicine, dosage, duration, frequency_select: freqSel, frequency_other: freqOther, instructions }, errors), false, user, `/patients/${pid}/prescriptions/new`);
```

### static/js/app.js — Line 450
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 451
**Explanation:** Declares constant `rxId`.
```js
    const rxId = DB.nextId(state, "prescriptions");
```

### static/js/app.js — Line 452
**Explanation:** Executes: `state.prescriptions.push({ id: rxId, patient_id: pid, medicine, dosage, frequency, duratio...`.
```js
    state.prescriptions.push({ id: rxId, patient_id: pid, medicine, dosage, frequency, duration, instructions, status: "active", prescribed_by: user.username, prescribed_at: DB.now(), stopped_by: null, stopped_at: null, stop_reason: null });
```

### static/js/app.js — Line 453
**Explanation:** Executes: `DB.saveState(state);`.
```js
    DB.saveState(state);
```

### static/js/app.js — Line 454
**Explanation:** Executes: `Auth.logAudit("prescription_added", `rx ${rxId} patient ${patient.mrn}`, "ok", user.userna...`.
```js
    Auth.logAudit("prescription_added", `rx ${rxId} patient ${patient.mrn}`, "ok", user.username);
```

### static/js/app.js — Line 455
**Explanation:** Executes: `Auth.queueFlash("Prescription added successfully.", "success");`.
```js
    Auth.queueFlash("Prescription added successfully.", "success");
```

### static/js/app.js — Line 456
**Explanation:** Executes: `navigate(`/patients/${pid}`);`.
```js
    navigate(`/patients/${pid}`);
```

### static/js/app.js — Line 457
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 458
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 459
**Explanation:** Defines helper/handler function `handleStopPrescription`.
```js
  const handleStopPrescription = (rxId, reason) => {
```

### static/js/app.js — Line 460
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 461
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "prescribe")) return navigate("/login");`.
```js
    if (!user || !Auth.hasPerm(user, "prescribe")) return navigate("/login");
```

### static/js/app.js — Line 462
**Explanation:** Defines helper/handler function `state`.
```js
    const state = DB.getState(), rx = state.prescriptions.find((r) => r.id === rxId);
```

### static/js/app.js — Line 463
**Explanation:** Conditional check: `if (!rx) return notFound(user, "/patients");`.
```js
    if (!rx) return notFound(user, "/patients");
```

### static/js/app.js — Line 464
**Explanation:** Conditional check: `if (rx.status !== "active") { Auth.queueFlash("Prescription is already stop...`.
```js
    if (rx.status !== "active") { Auth.queueFlash("Prescription is already stopped.", "info"); return navigate(`/patients/${rx.patient_id}`); }
```

### static/js/app.js — Line 465
**Explanation:** Executes: `Object.assign(rx, { status: "stopped", stopped_by: user.username, stopped_at: DB.now(), st...`.
```js
    Object.assign(rx, { status: "stopped", stopped_by: user.username, stopped_at: DB.now(), stop_reason: (reason || "").trim().slice(0, 200) });
```

### static/js/app.js — Line 466
**Explanation:** Executes: `DB.saveState(state);`.
```js
    DB.saveState(state);
```

### static/js/app.js — Line 467
**Explanation:** Defines helper/handler function `pat`.
```js
    const pat = state.patients.find((p) => p.id === rx.patient_id);
```

### static/js/app.js — Line 468
**Explanation:** Executes: `Auth.logAudit("prescription_stopped", `rx ${rxId} patient ${pat ? pat.mrn : "unknown"}`, "...`.
```js
    Auth.logAudit("prescription_stopped", `rx ${rxId} patient ${pat ? pat.mrn : "unknown"}`, "ok", user.username);
```

### static/js/app.js — Line 469
**Explanation:** Executes: `Auth.queueFlash("Prescription stopped.", "info");`.
```js
    Auth.queueFlash("Prescription stopped.", "info");
```

### static/js/app.js — Line 470
**Explanation:** Executes: `navigate(`/patients/${rx.patient_id}`);`.
```js
    navigate(`/patients/${rx.patient_id}`);
```

### static/js/app.js — Line 471
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 472
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 473
**Explanation:** Defines helper/handler function `handlePortalProfile`.
```js
  const handlePortalProfile = (form) => {
```

### static/js/app.js — Line 474
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 475
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "portal")) return navigate("/patient-login...`.
```js
    if (!user || !Auth.hasPerm(user, "portal")) return navigate("/patient-login");
```

### static/js/app.js — Line 476
**Explanation:** Defines helper/handler function `state`.
```js
    const state = DB.getState(), pat = state.patients.find((p) => p.id === user.patient_id);
```

### static/js/app.js — Line 477
**Explanation:** Conditional check: `if (!pat) return notFound(user, "/portal");`.
```js
    if (!pat) return notFound(user, "/portal");
```

### static/js/app.js — Line 478
**Explanation:** Conditional check: `if (pat.dob) { Auth.queueFlash("Your date of birth is already on file. Ask ...`.
```js
    if (pat.dob) { Auth.queueFlash("Your date of birth is already on file. Ask hospital staff to correct it.", "info"); return navigate("/portal"); }
```

### static/js/app.js — Line 479
**Explanation:** Declares constant `dob`.
```js
    const dob = (form.dob.value || "").trim(), today = DB.todayIso(), err = validateDob(dob, today);
```

### static/js/app.js — Line 480
**Explanation:** Conditional check: `if (err) return setPage("My Profile - Medi Vault", Views.renderPortalProfil...`.
```js
    if (err) return setPage("My Profile - Medi Vault", Views.renderPortalProfile(pat, user, { dob: err }, today), false, user, "/portal/profile");
```

### static/js/app.js — Line 481
**Explanation:** Executes: `pat.dob = dob; DB.saveState(state); Auth.logAudit("patient_profile_updated", pat.mrn, "ok"...`.
```js
    pat.dob = dob; DB.saveState(state); Auth.logAudit("patient_profile_updated", pat.mrn, "ok", user.username);
```

### static/js/app.js — Line 482
**Explanation:** Executes: `Auth.queueFlash("Profile updated.", "success");`.
```js
    Auth.queueFlash("Profile updated.", "success");
```

### static/js/app.js — Line 483
**Explanation:** Executes: `navigate("/portal");`.
```js
    navigate("/portal");
```

### static/js/app.js — Line 484
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 485
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 486
**Explanation:** Defines helper/handler function `handleUserNew`.
```js
  const handleUserNew = async (form) => {
```

### static/js/app.js — Line 487
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 488
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "manage_users")) return navigate("/login")...`.
```js
    if (!user || !Auth.hasPerm(user, "manage_users")) return navigate("/login");
```

### static/js/app.js — Line 489
**Explanation:** Declares constant `username`.
```js
    const username = (form.username.value || "").trim(), role = (form.role.value || "").trim();
```

### static/js/app.js — Line 490
**Explanation:** Declares constant `password`.
```js
    const password = (form.password.value || "").trim(), mrn = (form.mrn?.value || "").trim();
```

### static/js/app.js — Line 491
**Explanation:** Declares constant `state`.
```js
    const state = DB.getState(), errors = {};
```

### static/js/app.js — Line 492
**Explanation:** Conditional check: `if (!/^[a-z0-9_]{3,30}$/.test(username)) errors.username = "Username must b...`.
```js
    if (!/^[a-z0-9_]{3,30}$/.test(username)) errors.username = "Username must be 3-30 lowercase letters, numbers, or underscores.";
```

### static/js/app.js — Line 493
**Explanation:** Fallback condition: `else if (state.users.some((u) => u.username === username)) errors.username ...`.
```js
    else if (state.users.some((u) => u.username === username)) errors.username = "Username already exists (including reserved/deleted accounts).";
```

### static/js/app.js — Line 494
**Explanation:** Conditional check: `if (!Auth.PERMS[role]) errors.role = "Invalid role selected.";`.
```js
    if (!Auth.PERMS[role]) errors.role = "Invalid role selected.";
```

### static/js/app.js — Line 495
**Explanation:** Conditional check: `if (password.length < 10) errors.password = "Password must be at least 10 c...`.
```js
    if (password.length < 10) errors.password = "Password must be at least 10 characters long.";
```

### static/js/app.js — Line 496
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 497
**Explanation:** Declares mutable variable `patient_id`.
```js
    let patient_id = null;
```

### static/js/app.js — Line 498
**Explanation:** Conditional check: `if (role === "patient") {`.
```js
    if (role === "patient") {
```

### static/js/app.js — Line 499
**Explanation:** Defines helper/handler function `pat`.
```js
      const pat = mrn && state.patients.find((p) => p.mrn === mrn);
```

### static/js/app.js — Line 500
**Explanation:** Conditional check: `if (!mrn) errors.mrn = "Must select a patient MRN to link.";`.
```js
      if (!mrn) errors.mrn = "Must select a patient MRN to link.";
```

### static/js/app.js — Line 501
**Explanation:** Fallback condition: `else if (!pat) errors.mrn = "Selected MRN was not found.";`.
```js
      else if (!pat) errors.mrn = "Selected MRN was not found.";
```

### static/js/app.js — Line 502
**Explanation:** Fallback condition: `else if (state.users.some((u) => u.patient_id === pat.id)) errors.mrn = "Th...`.
```js
      else if (state.users.some((u) => u.patient_id === pat.id)) errors.mrn = "That patient record is already linked to another account.";
```

### static/js/app.js — Line 503
**Explanation:** Executes when previous `if` condition(s) were false.
```js
      else patient_id = pat.id;
```

### static/js/app.js — Line 504
**Explanation:** Executes: `} else if (mrn) errors.mrn = "Cannot link patient record to non-patient role.";`.
```js
    } else if (mrn) errors.mrn = "Cannot link patient record to non-patient role.";
```

### static/js/app.js — Line 505
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 506
**Explanation:** Conditional check: `if (Object.keys(errors).length) return setPage("Create User - Medi Vault", ...`.
```js
    if (Object.keys(errors).length) return setPage("Create User - Medi Vault", Views.renderUserNew(getAvailablePatients(), { username, role, password, mrn }, errors), false, user, "/users/new");
```

### static/js/app.js — Line 507
**Explanation:** Declares constant `ts`.
```js
    const ts = DB.now();
```

### static/js/app.js — Line 508
**Explanation:** Executes: `state.users.push({ id: DB.nextId(state, "users"), username, email: null, full_name: null, ...`.
```js
    state.users.push({ id: DB.nextId(state, "users"), username, email: null, full_name: null, pw_hash: await DB.hashPassword(password), role, status: "approved", requested_role: null, claimed_mrn: null, patient_id, must_change_password: 1, session_version: 0, password_set: 1, created_at: ts, reviewed_by: user.username, reviewed_at: ts });
```

### static/js/app.js — Line 509
**Explanation:** Executes: `DB.saveState(state); Auth.logAudit("user_created", `${username} (${role})${mrn ? ` mrn ${m...`.
```js
    DB.saveState(state); Auth.logAudit("user_created", `${username} (${role})${mrn ? ` mrn ${mrn}` : ""}`, "ok", user.username);
```

### static/js/app.js — Line 510
**Explanation:** Executes: `setPage("User Account Created - Medi Vault", Views.renderUserCreatedResult("User Account C...`.
```js
    setPage("User Account Created - Medi Vault", Views.renderUserCreatedResult("User Account Created", `Account '${username}' (${role}) provisioned successfully with temporary credentials.`, username, password), false, user, "/users");
```

### static/js/app.js — Line 511
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 512
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 513
**Explanation:** Defines helper/handler function `handleUserAction`.
```js
  const handleUserAction = async (action, uid, tab, extra = {}) => {
```

### static/js/app.js — Line 514
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 515
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "manage_users")) return navigate("/login")...`.
```js
    if (!user || !Auth.hasPerm(user, "manage_users")) return navigate("/login");
```

### static/js/app.js — Line 516
**Explanation:** Defines helper/handler function `state`.
```js
    const state = DB.getState(), target = state.users.find((u) => u.id === uid);
```

### static/js/app.js — Line 517
**Explanation:** Conditional check: `if (!target) return notFound(user, "/users", "The requested user account wa...`.
```js
    if (!target) return notFound(user, "/users", "The requested user account was not found.");
```

### static/js/app.js — Line 518
**Explanation:** Defines helper/handler function `back`.
```js
    const back = (msg, cat = "error") => { Auth.queueFlash(msg, cat); navigate(`/users?tab=${tab}`); };
```

### static/js/app.js — Line 519
**Explanation:** Conditional check: `if (target.username === user.username) return back("You cannot perform admi...`.
```js
    if (target.username === user.username) return back("You cannot perform administrative actions on your own account.");
```

### static/js/app.js — Line 520
**Explanation:** Defines helper/handler function `lastAuditor`.
```js
    const lastAuditor = () => target.role === "auditor" && target.status === "approved" && state.users.filter((u) => u.role === "auditor" && u.status === "approved").length <= 1;
```

### static/js/app.js — Line 521
**Explanation:** Defines helper/handler function `needStatus`.
```js
    const needStatus = (allowed, verb) => allowed.includes(target.status) ? true : (back(`Cannot ${verb} '${target.username}' while the account is ${target.status}.`), false);
```

### static/js/app.js — Line 522
**Explanation:** Defines helper/handler function `commit`.
```js
    const commit = (auditAct, detail, msg, cat = "info") => { target.session_version = (target.session_version || 0) + 1; DB.saveState(state); Auth.logAudit(auditAct, detail, "ok", user.username); back(msg, cat); };
```

### static/js/app.js — Line 523
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 524
**Explanation:** Conditional check: `if (action === "approve") {`.
```js
    if (action === "approve") {
```

### static/js/app.js — Line 525
**Explanation:** Conditional check: `if (!needStatus(["pending", "declined"], "approve")) return;`.
```js
      if (!needStatus(["pending", "declined"], "approve")) return;
```

### static/js/app.js — Line 526
**Explanation:** Declares constant `role`.
```js
      const role = extra.role || "";
```

### static/js/app.js — Line 527
**Explanation:** Conditional check: `if (!Auth.PERMS[role]) return back("Invalid role selected.");`.
```js
      if (!Auth.PERMS[role]) return back("Invalid role selected.");
```

### static/js/app.js — Line 528
**Explanation:** Declares mutable variable `patient_id`.
```js
      let patient_id = null, mrnDetail = "";
```

### static/js/app.js — Line 529
**Explanation:** Conditional check: `if (role === "patient") {`.
```js
      if (role === "patient") {
```

### static/js/app.js — Line 530
**Explanation:** Defines helper/handler function `mrn`.
```js
        const mrn = extra.mrn || "", pat = mrn && state.patients.find((p) => p.mrn === mrn);
```

### static/js/app.js — Line 531
**Explanation:** Conditional check: `if (!mrn) return back(`Must choose a patient MRN to approve user '${target....`.
```js
        if (!mrn) return back(`Must choose a patient MRN to approve user '${target.username}' as patient.`);
```

### static/js/app.js — Line 532
**Explanation:** Conditional check: `if (!pat) return back(`Specified MRN '${mrn}' does not exist.`);`.
```js
        if (!pat) return back(`Specified MRN '${mrn}' does not exist.`);
```

### static/js/app.js — Line 533
**Explanation:** Conditional check: `if (state.users.some((u) => u.patient_id === pat.id && u.id !== uid)) retur...`.
```js
        if (state.users.some((u) => u.patient_id === pat.id && u.id !== uid)) return back(`That patient record '${mrn}' is already linked to another account.`);
```

### static/js/app.js — Line 534
**Explanation:** Executes: `patient_id = pat.id; mrnDetail = ` mrn ${mrn}`;`.
```js
        patient_id = pat.id; mrnDetail = ` mrn ${mrn}`;
```

### static/js/app.js — Line 535
**Explanation:** Closes the current block, function, or template.
```js
      }
```

### static/js/app.js — Line 536
**Explanation:** Executes: `Object.assign(target, { status: "approved", role, patient_id, reviewed_by: user.username, ...`.
```js
      Object.assign(target, { status: "approved", role, patient_id, reviewed_by: user.username, reviewed_at: DB.now() });
```

### static/js/app.js — Line 537
**Explanation:** Returns result from the current function (commit("user_approved", `${target.username} (${role})${mrn...).
```js
      return commit("user_approved", `${target.username} (${role})${mrnDetail}`, `User '${target.username}' approved as ${role}.`, "success");
```

### static/js/app.js — Line 538
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 539
**Explanation:** Conditional check: `if (action === "decline") {`.
```js
    if (action === "decline") {
```

### static/js/app.js — Line 540
**Explanation:** Conditional check: `if (!needStatus(["pending"], "decline")) return;`.
```js
      if (!needStatus(["pending"], "decline")) return;
```

### static/js/app.js — Line 541
**Explanation:** Executes: `Object.assign(target, { status: "declined", reviewed_by: user.username, reviewed_at: DB.no...`.
```js
      Object.assign(target, { status: "declined", reviewed_by: user.username, reviewed_at: DB.now() });
```

### static/js/app.js — Line 542
**Explanation:** Returns result from the current function (commit("user_declined", target.username, `User request for...).
```js
      return commit("user_declined", target.username, `User request for '${target.username}' declined.`);
```

### static/js/app.js — Line 543
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 544
**Explanation:** Conditional check: `if (action === "change_role") {`.
```js
    if (action === "change_role") {
```

### static/js/app.js — Line 545
**Explanation:** Conditional check: `if (!needStatus(["approved"], "change the role of")) return;`.
```js
      if (!needStatus(["approved"], "change the role of")) return;
```

### static/js/app.js — Line 546
**Explanation:** Declares constant `newRole`.
```js
      const newRole = extra.role || "";
```

### static/js/app.js — Line 547
**Explanation:** Conditional check: `if (!Auth.PERMS[newRole]) return back("Invalid role selected.");`.
```js
      if (!Auth.PERMS[newRole]) return back("Invalid role selected.");
```

### static/js/app.js — Line 548
**Explanation:** Conditional check: `if (newRole === "patient" && !target.patient_id) return back("A patient acc...`.
```js
      if (newRole === "patient" && !target.patient_id) return back("A patient account must be linked to a patient record. Create a new patient user (with an MRN) instead.");
```

### static/js/app.js — Line 549
**Explanation:** Conditional check: `if (newRole !== "auditor" && lastAuditor()) return back("Action blocked: ca...`.
```js
      if (newRole !== "auditor" && lastAuditor()) return back("Action blocked: cannot demote the last active auditor.");
```

### static/js/app.js — Line 550
**Explanation:** Declares constant `oldRole`.
```js
      const oldRole = target.role;
```

### static/js/app.js — Line 551
**Explanation:** Executes: `Object.assign(target, { role: newRole, patient_id: newRole === "patient" ? target.patient_...`.
```js
      Object.assign(target, { role: newRole, patient_id: newRole === "patient" ? target.patient_id : null });
```

### static/js/app.js — Line 552
**Explanation:** Returns result from the current function (commit("user_role_changed", `${target.username}: ${oldRole...).
```js
      return commit("user_role_changed", `${target.username}: ${oldRole} -> ${newRole}`, `Role for '${target.username}' updated to ${newRole}.`, "success");
```

### static/js/app.js — Line 553
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 554
**Explanation:** Conditional check: `if (action === "force_logout") return needStatus(["approved"], "log out") &...`.
```js
    if (action === "force_logout") return needStatus(["approved"], "log out") && commit("user_force_logout", target.username, `User '${target.username}' has been logged out immediately.`);
```

### static/js/app.js — Line 555
**Explanation:** Conditional check: `if (action === "reset_password") {`.
```js
    if (action === "reset_password") {
```

### static/js/app.js — Line 556
**Explanation:** Conditional check: `if (!needStatus(["approved"], "reset the password of")) return;`.
```js
      if (!needStatus(["approved"], "reset the password of")) return;
```

### static/js/app.js — Line 557
**Explanation:** Declares constant `tempPw`.
```js
      const tempPw = DB.generateTempPassword();
```

### static/js/app.js — Line 558
**Explanation:** Executes: `Object.assign(target, { pw_hash: await DB.hashPassword(tempPw), must_change_password: 1, s...`.
```js
      Object.assign(target, { pw_hash: await DB.hashPassword(tempPw), must_change_password: 1, session_version: (target.session_version || 0) + 1 });
```

### static/js/app.js — Line 559
**Explanation:** Executes: `DB.saveState(state); Auth.logAudit("user_password_reset", target.username, "ok", user.user...`.
```js
      DB.saveState(state); Auth.logAudit("user_password_reset", target.username, "ok", user.username);
```

### static/js/app.js — Line 560
**Explanation:** Executes: `showToast(`Password reset for user '${target.username}'. Temporary password generated.`, "...`.
```js
      showToast(`Password reset for user '${target.username}'. Temporary password generated.`, "success");
```

### static/js/app.js — Line 561
**Explanation:** Returns result from the current function (setPage("Password Reset - Medi Vault", Views.renderUserCre...).
```js
      return setPage("Password Reset - Medi Vault", Views.renderUserCreatedResult("Password Reset", `A new temporary password was generated for '${target.username}'. Active sessions have been invalidated.`, target.username, tempPw), false, user, "/users");
```

### static/js/app.js — Line 562
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 563
**Explanation:** Conditional check: `if (action === "disable") {`.
```js
    if (action === "disable") {
```

### static/js/app.js — Line 564
**Explanation:** Conditional check: `if (lastAuditor()) return back("Action blocked: cannot disable or delete th...`.
```js
      if (lastAuditor()) return back("Action blocked: cannot disable or delete the last active auditor.");
```

### static/js/app.js — Line 565
**Explanation:** Conditional check: `if (!needStatus(["approved"], "disable")) return;`.
```js
      if (!needStatus(["approved"], "disable")) return;
```

### static/js/app.js — Line 566
**Explanation:** Executes: `target.status = "disabled";`.
```js
      target.status = "disabled";
```

### static/js/app.js — Line 567
**Explanation:** Returns result from the current function (commit("user_disabled", target.username, `User '${target.u...).
```js
      return commit("user_disabled", target.username, `User '${target.username}' disabled.`);
```

### static/js/app.js — Line 568
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 569
**Explanation:** Conditional check: `if (action === "enable") {`.
```js
    if (action === "enable") {
```

### static/js/app.js — Line 570
**Explanation:** Conditional check: `if (!needStatus(["disabled"], "enable")) return;`.
```js
      if (!needStatus(["disabled"], "enable")) return;
```

### static/js/app.js — Line 571
**Explanation:** Executes: `target.status = "approved";`.
```js
      target.status = "approved";
```

### static/js/app.js — Line 572
**Explanation:** Returns result from the current function (commit("user_enabled", target.username, `User '${target.us...).
```js
      return commit("user_enabled", target.username, `User '${target.username}' enabled.`, "success");
```

### static/js/app.js — Line 573
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 574
**Explanation:** Conditional check: `if (action === "delete") {`.
```js
    if (action === "delete") {
```

### static/js/app.js — Line 575
**Explanation:** Conditional check: `if (lastAuditor()) return back("Action blocked: cannot disable or delete th...`.
```js
      if (lastAuditor()) return back("Action blocked: cannot disable or delete the last active auditor.");
```

### static/js/app.js — Line 576
**Explanation:** Conditional check: `if (!needStatus(["pending", "approved", "declined", "disabled"], "delete"))...`.
```js
      if (!needStatus(["pending", "approved", "declined", "disabled"], "delete")) return;
```

### static/js/app.js — Line 577
**Explanation:** Executes: `target.status = "deleted";`.
```js
      target.status = "deleted";
```

### static/js/app.js — Line 578
**Explanation:** Returns result from the current function (commit("user_deleted", target.username, `User '${target.us...).
```js
      return commit("user_deleted", target.username, `User '${target.username}' deleted.`);
```

### static/js/app.js — Line 579
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 580
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 581
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 582
**Explanation:** Comment explaining this block: ---------- Document Preview & Confirm Modal ----------
```js
  /* ---------- Document Preview & Confirm Modal ---------- */
```

### static/js/app.js — Line 583
**Explanation:** Defines helper/handler function `openFilePreview`.
```js
  const openFilePreview = async (storedName, title, downloadName) => {
```

### static/js/app.js — Line 584
**Explanation:** Declares constant `rec`.
```js
    const rec = await DB.getFile(storedName);
```

### static/js/app.js — Line 585
**Explanation:** Conditional check: `if (!rec) return showToast("File data is missing in local browser storage."...`.
```js
    if (!rec) return showToast("File data is missing in local browser storage.", "error");
```

### static/js/app.js — Line 586
**Explanation:** Conditional check: `if (activeBlobUrl) URL.revokeObjectURL(activeBlobUrl);`.
```js
    if (activeBlobUrl) URL.revokeObjectURL(activeBlobUrl);
```

### static/js/app.js — Line 587
**Explanation:** Executes: `activeBlobUrl = URL.createObjectURL(new Blob([rec.bytes], { type: rec.mimeType || "applica...`.
```js
    activeBlobUrl = URL.createObjectURL(new Blob([rec.bytes], { type: rec.mimeType || "application/octet-stream" }));
```

### static/js/app.js — Line 588
**Explanation:** Executes: `byId("file-viewer-title").textContent = title || downloadName || "Document Preview";`.
```js
    byId("file-viewer-title").textContent = title || downloadName || "Document Preview";
```

### static/js/app.js — Line 589
**Explanation:** Declares constant `dl`.
```js
    const dl = byId("file-viewer-download");
```

### static/js/app.js — Line 590
**Explanation:** Executes: `dl.href = activeBlobUrl; dl.download = downloadName || storedName;`.
```js
    dl.href = activeBlobUrl; dl.download = downloadName || storedName;
```

### static/js/app.js — Line 591
**Explanation:** Executes: `byId("file-viewer-body").innerHTML = (rec.mimeType || "").startsWith("image/")`.
```js
    byId("file-viewer-body").innerHTML = (rec.mimeType || "").startsWith("image/")
```

### static/js/app.js — Line 592
**Explanation:** Executes: `? `<div class="p-4 text-center"><img src="${activeBlobUrl}" alt="${Views.esc(title)}" clas...`.
```js
      ? `<div class="p-4 text-center"><img src="${activeBlobUrl}" alt="${Views.esc(title)}" class="img-fluid rounded-3 shadow-sm" style="max-height: 72vh;"></div>`
```

### static/js/app.js — Line 593
**Explanation:** Executes: `: `<iframe src="${activeBlobUrl}" title="${Views.esc(title)}" style="width: 100%; height: ...`.
```js
      : `<iframe src="${activeBlobUrl}" title="${Views.esc(title)}" style="width: 100%; height: 72vh; border: 0;"></iframe>`;
```

### static/js/app.js — Line 594
**Explanation:** Executes: `bootstrap.Modal.getOrCreateInstance(byId("file-viewer-modal")).show();`.
```js
    bootstrap.Modal.getOrCreateInstance(byId("file-viewer-modal")).show();
```

### static/js/app.js — Line 595
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 596
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 597
**Explanation:** Defines helper/handler function `openStaffDocument`.
```js
  const openStaffDocument = async (id, isHistory) => {
```

### static/js/app.js — Line 598
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 599
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "view")) { Auth.logAudit("denied", `open d...`.
```js
    if (!user || !Auth.hasPerm(user, "view")) { Auth.logAudit("denied", `open document ${id}`, "denied", user?.username || "anonymous"); return showToast("Access denied.", "error"); }
```

### static/js/app.js — Line 600
**Explanation:** Declares constant `state`.
```js
    const state = DB.getState();
```

### static/js/app.js — Line 601
**Explanation:** Conditional check: `if (isHistory) {`.
```js
    if (isHistory) {
```

### static/js/app.js — Line 602
**Explanation:** Defines helper/handler function `h`.
```js
      const h = state.document_history.find((x) => x.id === id);
```

### static/js/app.js — Line 603
**Explanation:** Conditional check: `if (!h) return showToast("Document snapshot not found.", "error");`.
```js
      if (!h) return showToast("Document snapshot not found.", "error");
```

### static/js/app.js — Line 604
**Explanation:** Executes: `Auth.logAudit("view_document", `doc ${h.document_id} v${h.version} history ${id}`, "ok", u...`.
```js
      Auth.logAudit("view_document", `doc ${h.document_id} v${h.version} history ${id}`, "ok", user.username);
```

### static/js/app.js — Line 605
**Explanation:** Returns result from the current function (openFilePreview(h.stored_name, `${h.title} (v${h.version})...).
```js
      return openFilePreview(h.stored_name, `${h.title} (v${h.version})`, h.stored_name.endsWith(".pdf") ? `v${h.version}_${h.title}.pdf` : h.stored_name);
```

### static/js/app.js — Line 606
**Explanation:** Closes the current block, function, or template.
```js
    }
```

### static/js/app.js — Line 607
**Explanation:** Defines helper/handler function `d`.
```js
    const d = state.documents.find((x) => x.id === id);
```

### static/js/app.js — Line 608
**Explanation:** Conditional check: `if (!d) return showToast("Document not found.", "error");`.
```js
    if (!d) return showToast("Document not found.", "error");
```

### static/js/app.js — Line 609
**Explanation:** Executes: `Auth.logAudit("view_document", `doc ${id} patient ${d.patient_id}`, "ok", user.username);`.
```js
    Auth.logAudit("view_document", `doc ${id} patient ${d.patient_id}`, "ok", user.username);
```

### static/js/app.js — Line 610
**Explanation:** Executes: `openFilePreview(d.stored_name, d.title, d.original_name);`.
```js
    openFilePreview(d.stored_name, d.title, d.original_name);
```

### static/js/app.js — Line 611
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 612
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 613
**Explanation:** Defines helper/handler function `openPortalDocument`.
```js
  const openPortalDocument = async (did) => {
```

### static/js/app.js — Line 614
**Explanation:** Declares constant `user`.
```js
    const user = Auth.currentUser().user;
```

### static/js/app.js — Line 615
**Explanation:** Conditional check: `if (!user || !Auth.hasPerm(user, "portal") || !user.patient_id) return show...`.
```js
    if (!user || !Auth.hasPerm(user, "portal") || !user.patient_id) return showToast("Access denied.", "error");
```

### static/js/app.js — Line 616
**Explanation:** Defines helper/handler function `doc`.
```js
    const doc = DB.getState().documents.find((d) => d.id === did);
```

### static/js/app.js — Line 617
**Explanation:** Conditional check: `if (!doc || doc.patient_id !== user.patient_id) return notFound(user, "/por...`.
```js
    if (!doc || doc.patient_id !== user.patient_id) return notFound(user, "/portal");
```

### static/js/app.js — Line 618
**Explanation:** Executes: `Auth.logAudit("portal_document_view", `doc ${did}`, "ok", user.username);`.
```js
    Auth.logAudit("portal_document_view", `doc ${did}`, "ok", user.username);
```

### static/js/app.js — Line 619
**Explanation:** Executes: `openFilePreview(doc.stored_name, doc.title, doc.original_name);`.
```js
    openFilePreview(doc.stored_name, doc.title, doc.original_name);
```

### static/js/app.js — Line 620
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 621
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 622
**Explanation:** Defines helper/handler function `initConfirmModal`.
```js
  const initConfirmModal = () => {
```

### static/js/app.js — Line 623
**Explanation:** Declares constant `modalEl`.
```js
    const modalEl = byId("confirm-modal");
```

### static/js/app.js — Line 624
**Explanation:** Conditional check: `if (!modalEl) return;`.
```js
    if (!modalEl) return;
```

### static/js/app.js — Line 625
**Explanation:** Declares constant `wrap`.
```js
    const wrap = byId("modal-reason-container"), input = byId("modal-reason-input"), btn = modalEl.querySelector(".modal-confirm-btn");
```

### static/js/app.js — Line 626
**Explanation:** Executes: `modalEl.addEventListener("shown.bs.modal", () => (wrap.classList.contains("d-none") ? btn ...`.
```js
    modalEl.addEventListener("shown.bs.modal", () => (wrap.classList.contains("d-none") ? btn : input).focus());
```

### static/js/app.js — Line 627
**Explanation:** Executes: `modalEl.addEventListener("hidden.bs.modal", () => { confirmCallback = null; });`.
```js
    modalEl.addEventListener("hidden.bs.modal", () => { confirmCallback = null; });
```

### static/js/app.js — Line 628
**Explanation:** Executes: `btn.addEventListener("click", () => {`.
```js
    btn.addEventListener("click", () => {
```

### static/js/app.js — Line 629
**Explanation:** Declares constant `cb`.
```js
      const cb = confirmCallback, reason = wrap.classList.contains("d-none") ? "" : input.value.trim();
```

### static/js/app.js — Line 630
**Explanation:** Executes: `bootstrap.Modal.getOrCreateInstance(modalEl).hide();`.
```js
      bootstrap.Modal.getOrCreateInstance(modalEl).hide();
```

### static/js/app.js — Line 631
**Explanation:** Conditional check: `if (cb) cb(reason);`.
```js
      if (cb) cb(reason);
```

### static/js/app.js — Line 632
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 633
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 634
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 635
**Explanation:** Defines helper/handler function `openConfirmModal`.
```js
  const openConfirmModal = (title, message, hasReason, onConfirm) => {
```

### static/js/app.js — Line 636
**Explanation:** Declares constant `modalEl`.
```js
    const modalEl = byId("confirm-modal");
```

### static/js/app.js — Line 637
**Explanation:** Executes: `modalEl.querySelector(".modal-title").textContent = title || "Confirm Action";`.
```js
    modalEl.querySelector(".modal-title").textContent = title || "Confirm Action";
```

### static/js/app.js — Line 638
**Explanation:** Executes: `modalEl.querySelector(".modal-body-text").textContent = message || "Are you sure?";`.
```js
    modalEl.querySelector(".modal-body-text").textContent = message || "Are you sure?";
```

### static/js/app.js — Line 639
**Explanation:** Executes: `byId("modal-reason-container").classList.toggle("d-none", !hasReason);`.
```js
    byId("modal-reason-container").classList.toggle("d-none", !hasReason);
```

### static/js/app.js — Line 640
**Explanation:** Executes: `byId("modal-reason-input").value = "";`.
```js
    byId("modal-reason-input").value = "";
```

### static/js/app.js — Line 641
**Explanation:** Executes: `confirmCallback = onConfirm;`.
```js
    confirmCallback = onConfirm;
```

### static/js/app.js — Line 642
**Explanation:** Executes: `bootstrap.Modal.getOrCreateInstance(modalEl).show();`.
```js
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
```

### static/js/app.js — Line 643
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 644
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 645
**Explanation:** Comment explaining this block: ---------- Per-render UI widgets ----------
```js
  /* ---------- Per-render UI widgets ---------- */
```

### static/js/app.js — Line 646
**Explanation:** Defines helper/handler function `initDynamicBehaviors`.
```js
  const initDynamicBehaviors = () => {
```

### static/js/app.js — Line 647
**Explanation:** Executes: `initPasswordToggles(); initPasswordStrength(); initDropzones(); initClientFilter(); initAu...`.
```js
    initPasswordToggles(); initPasswordStrength(); initDropzones(); initClientFilter(); initAuditFilter();
```

### static/js/app.js — Line 648
**Explanation:** Executes: `initPasswordGenerator(); initRoleToggle(); initSignupTypeToggle(); initFrequencyToggle(); ...`.
```js
    initPasswordGenerator(); initRoleToggle(); initSignupTypeToggle(); initFrequencyToggle(); initCopyButtons(); initCounters();
```

### static/js/app.js — Line 649
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 650
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 651
**Explanation:** Defines helper/handler function `initPasswordToggles`.
```js
  const initPasswordToggles = () => document.querySelectorAll(".password-toggle-btn").forEach((btn) => btn.addEventListener("click", () => {
```

### static/js/app.js — Line 652
**Explanation:** Declares constant `input`.
```js
    const input = byId(btn.dataset.target);
```

### static/js/app.js — Line 653
**Explanation:** Conditional check: `if (!input) return;`.
```js
    if (!input) return;
```

### static/js/app.js — Line 654
**Explanation:** Declares constant `show`.
```js
    const show = input.type === "password";
```

### static/js/app.js — Line 655
**Explanation:** Executes: `input.type = show ? "text" : "password";`.
```js
    input.type = show ? "text" : "password";
```

### static/js/app.js — Line 656
**Explanation:** Executes: `btn.setAttribute("aria-label", show ? "Hide password" : "Show password");`.
```js
    btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
```

### static/js/app.js — Line 657
**Explanation:** Executes: `btn.innerHTML = `<i class="bi bi-eye${show ? "-slash" : ""}" aria-hidden="true"></i>`;`.
```js
    btn.innerHTML = `<i class="bi bi-eye${show ? "-slash" : ""}" aria-hidden="true"></i>`;
```

### static/js/app.js — Line 658
**Explanation:** Executes: `}));`.
```js
  }));
```

### static/js/app.js — Line 659
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 660
**Explanation:** Defines helper/handler function `initPasswordStrength`.
```js
  const initPasswordStrength = () => {
```

### static/js/app.js — Line 661
**Explanation:** Declares constant `input`.
```js
    const input = byId("password") || byId("new_password"), bar = byId("password-strength-bar"), text = byId("password-strength-text");
```

### static/js/app.js — Line 662
**Explanation:** Declares constant `confirm`.
```js
    const confirm = byId("confirm_password"), matchText = byId("password-match-text");
```

### static/js/app.js — Line 663
**Explanation:** Conditional check: `if (!input || !bar || !text) return;`.
```js
    if (!input || !bar || !text) return;
```

### static/js/app.js — Line 664
**Explanation:** Declares constant `levels`.
```js
    const levels = [["10%", "var(--mv-danger)", "Too short - use at least 10 characters."], ["25%", "var(--mv-danger)", "Weak - add more variety."], ["50%", "var(--mv-warning)", "Fair - add numbers or symbols."], ["70%", "var(--mv-teal)", "Good password."], ["85%", "var(--mv-teal)", "Strong password."], ["100%", "var(--mv-emerald)", "Excellent password!"]];
```

### static/js/app.js — Line 665
**Explanation:** Defines helper/handler function `score`.
```js
    const score = (pw) => { const s = (pw.length >= 10) + (pw.length >= 14) + (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) + /\d/.test(pw) + /[^A-Za-z0-9]/.test(pw); return pw.length < 10 ? Math.min(s, 1) : s; };
```

### static/js/app.js — Line 666
**Explanation:** Defines helper/handler function `checkMatch`.
```js
    const checkMatch = () => {
```

### static/js/app.js — Line 667
**Explanation:** Conditional check: `if (!confirm || !matchText) return;`.
```js
      if (!confirm || !matchText) return;
```

### static/js/app.js — Line 668
**Explanation:** Conditional check: `if (!confirm.value) { matchText.textContent = ""; matchText.className = "fo...`.
```js
      if (!confirm.value) { matchText.textContent = ""; matchText.className = "form-text"; return; }
```

### static/js/app.js — Line 669
**Explanation:** Declares constant `ok`.
```js
      const ok = confirm.value === input.value;
```

### static/js/app.js — Line 670
**Explanation:** Executes: `matchText.textContent = ok ? "Passwords match." : "Passwords do not match yet.";`.
```js
      matchText.textContent = ok ? "Passwords match." : "Passwords do not match yet.";
```

### static/js/app.js — Line 671
**Explanation:** Executes: `matchText.className = `form-text ${ok ? "text-success" : "text-danger"}`;`.
```js
      matchText.className = `form-text ${ok ? "text-success" : "text-danger"}`;
```

### static/js/app.js — Line 672
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 673
**Explanation:** Executes: `input.addEventListener("input", () => {`.
```js
    input.addEventListener("input", () => {
```

### static/js/app.js — Line 674
**Explanation:** Declares constant `pw`.
```js
      const pw = input.value;
```

### static/js/app.js — Line 675
**Explanation:** Conditional check: `if (!pw) { bar.style.width = "0"; text.textContent = "At least 10 character...`.
```js
      if (!pw) { bar.style.width = "0"; text.textContent = "At least 10 characters."; }
```

### static/js/app.js — Line 676
**Explanation:** Executes when previous `if` condition(s) were false.
```js
      else { const [w, c, t] = levels[pw.length < 10 ? 0 : Math.max(1, score(pw))]; bar.style.width = w; bar.style.backgroundColor = c; text.textContent = t; }
```

### static/js/app.js — Line 677
**Explanation:** Executes: `checkMatch();`.
```js
      checkMatch();
```

### static/js/app.js — Line 678
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 679
**Explanation:** Executes: `confirm?.addEventListener("input", checkMatch);`.
```js
    confirm?.addEventListener("input", checkMatch);
```

### static/js/app.js — Line 680
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 681
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 682
**Explanation:** Defines helper/handler function `initDropzones`.
```js
  const initDropzones = () => document.querySelectorAll(".dropzone").forEach((dz) => {
```

### static/js/app.js — Line 683
**Explanation:** Declares constant `input`.
```js
    const input = dz.querySelector("input[type='file']"), preview = dz.querySelector(".dropzone-preview");
```

### static/js/app.js — Line 684
**Explanation:** Conditional check: `if (!input || !preview) return;`.
```js
    if (!input || !preview) return;
```

### static/js/app.js — Line 685
**Explanation:** Declares constant `maxBytes`.
```js
    const maxBytes = +(dz.dataset.maxBytes || 5242880);
```

### static/js/app.js — Line 686
**Explanation:** Defines helper/handler function `render`.
```js
    const render = (file) => {
```

### static/js/app.js — Line 687
**Explanation:** Conditional check: `if (!file) { preview.classList.remove("is-visible"); preview.innerHTML = ""...`.
```js
      if (!file) { preview.classList.remove("is-visible"); preview.innerHTML = ""; return; }
```

### static/js/app.js — Line 688
**Explanation:** Declares constant `size`.
```js
      const size = file.size > 1048576 ? `${(file.size / 1048576).toFixed(2)} MB` : `${(file.size / 1024).toFixed(1)} KB`;
```

### static/js/app.js — Line 689
**Explanation:** Declares constant `okType`.
```js
      const okType = ["pdf", "png", "jpg", "jpeg"].includes((file.name.split(".").pop() || "").toLowerCase()), okSize = file.size <= maxBytes;
```

### static/js/app.js — Line 690
**Explanation:** Declares constant `msg`.
```js
      const msg = !okType ? "Only PDF, PNG or JPG files are allowed." : !okSize ? "File is larger than 5 MB." : "Ready to upload.";
```

### static/js/app.js — Line 691
**Explanation:** Executes: `preview.innerHTML = `<div class="alert ${okType && okSize ? "alert-success" : "alert-dange...`.
```js
      preview.innerHTML = `<div class="alert ${okType && okSize ? "alert-success" : "alert-danger"} py-2 px-3 mb-0 rounded-3 small d-inline-flex gap-2 align-items-center"><i class="bi ${okType && okSize ? "bi-file-earmark-check" : "bi-exclamation-triangle"}" aria-hidden="true"></i><span><strong></strong> (${size}) - ${msg}</span></div>`;
```

### static/js/app.js — Line 692
**Explanation:** Executes: `preview.querySelector("strong").textContent = file.name;`.
```js
      preview.querySelector("strong").textContent = file.name;
```

### static/js/app.js — Line 693
**Explanation:** Executes: `preview.classList.add("is-visible");`.
```js
      preview.classList.add("is-visible");
```

### static/js/app.js — Line 694
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 695
**Explanation:** Executes: `["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefaul...`.
```js
    ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("is-dragover"); }));
```

### static/js/app.js — Line 696
**Explanation:** Executes: `["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault();...`.
```js
    ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("is-dragover"); }));
```

### static/js/app.js — Line 697
**Explanation:** Executes: `dz.addEventListener("drop", (e) => { if (e.dataTransfer?.files.length) { input.files = e.d...`.
```js
    dz.addEventListener("drop", (e) => { if (e.dataTransfer?.files.length) { input.files = e.dataTransfer.files; render(input.files[0]); } });
```

### static/js/app.js — Line 698
**Explanation:** Executes: `input.addEventListener("change", () => render(input.files[0]));`.
```js
    input.addEventListener("change", () => render(input.files[0]));
```

### static/js/app.js — Line 699
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/app.js — Line 700
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 701
**Explanation:** Defines helper/handler function `initClientFilter`.
```js
  const initClientFilter = () => {
```

### static/js/app.js — Line 702
**Explanation:** Declares constant `input`.
```js
    const input = byId("client-patient-filter"), table = byId("patients-table"), empty = byId("patient-filter-empty");
```

### static/js/app.js — Line 703
**Explanation:** Conditional check: `if (!input || !table) return;`.
```js
    if (!input || !table) return;
```

### static/js/app.js — Line 704
**Explanation:** Executes: `input.addEventListener("input", () => {`.
```js
    input.addEventListener("input", () => {
```

### static/js/app.js — Line 705
**Explanation:** Declares constant `val`.
```js
      const val = input.value.toLowerCase().trim();
```

### static/js/app.js — Line 706
**Explanation:** Declares mutable variable `visible`.
```js
      let visible = 0;
```

### static/js/app.js — Line 707
**Explanation:** Executes: `table.querySelectorAll("tbody tr").forEach((r) => { const m = r.textContent.toLowerCase()....`.
```js
      table.querySelectorAll("tbody tr").forEach((r) => { const m = r.textContent.toLowerCase().includes(val); r.style.display = m ? "" : "none"; if (m) visible++; });
```

### static/js/app.js — Line 708
**Explanation:** Conditional check: `if (empty) empty.style.display = visible ? "none" : "block";`.
```js
      if (empty) empty.style.display = visible ? "none" : "block";
```

### static/js/app.js — Line 709
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 710
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 711
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 712
**Explanation:** Defines helper/handler function `initAuditFilter`.
```js
  const initAuditFilter = () => {
```

### static/js/app.js — Line 713
**Explanation:** Declares constant `table`.
```js
    const table = byId("audit-table");
```

### static/js/app.js — Line 714
**Explanation:** Conditional check: `if (!table) return;`.
```js
    if (!table) return;
```

### static/js/app.js — Line 715
**Explanation:** Declares constant `uIn`.
```js
    const uIn = byId("audit-filter-user"), aIn = byId("audit-filter-action"), chips = document.querySelectorAll("#audit-outcome-chips .filter-chip"), empty = byId("audit-filter-empty");
```

### static/js/app.js — Line 716
**Explanation:** Declares mutable variable `outcome`.
```js
    let outcome = "";
```

### static/js/app.js — Line 717
**Explanation:** Defines helper/handler function `apply`.
```js
    const apply = () => {
```

### static/js/app.js — Line 718
**Explanation:** Declares constant `u`.
```js
      const u = uIn?.value.toLowerCase().trim() || "", a = aIn?.value.toLowerCase().trim() || "";
```

### static/js/app.js — Line 719
**Explanation:** Declares mutable variable `shown`.
```js
      let shown = 0;
```

### static/js/app.js — Line 720
**Explanation:** Executes: `table.querySelectorAll("tbody tr").forEach((r) => {`.
```js
      table.querySelectorAll("tbody tr").forEach((r) => {
```

### static/js/app.js — Line 721
**Explanation:** Declares constant `ok`.
```js
        const ok = (!u || (r.dataset.user || "").toLowerCase().includes(u)) && (!a || (r.dataset.action || "").toLowerCase().includes(a)) && (!outcome || r.dataset.outcome === outcome);
```

### static/js/app.js — Line 722
**Explanation:** Executes: `r.style.display = ok ? "" : "none";`.
```js
        r.style.display = ok ? "" : "none";
```

### static/js/app.js — Line 723
**Explanation:** Conditional check: `if (ok) shown++;`.
```js
        if (ok) shown++;
```

### static/js/app.js — Line 724
**Explanation:** Closes the current block, function, or template.
```js
      });
```

### static/js/app.js — Line 725
**Explanation:** Conditional check: `if (empty) empty.style.display = shown ? "none" : "block";`.
```js
      if (empty) empty.style.display = shown ? "none" : "block";
```

### static/js/app.js — Line 726
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 727
**Explanation:** Executes: `chips.forEach((chip) => chip.addEventListener("click", () => {`.
```js
    chips.forEach((chip) => chip.addEventListener("click", () => {
```

### static/js/app.js — Line 728
**Explanation:** Executes: `outcome = chip.dataset.outcome || "";`.
```js
      outcome = chip.dataset.outcome || "";
```

### static/js/app.js — Line 729
**Explanation:** Executes: `chips.forEach((c) => { const on = c === chip; c.classList.toggle("active", on); c.setAttri...`.
```js
      chips.forEach((c) => { const on = c === chip; c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on)); });
```

### static/js/app.js — Line 730
**Explanation:** Executes: `apply();`.
```js
      apply();
```

### static/js/app.js — Line 731
**Explanation:** Executes: `}));`.
```js
    }));
```

### static/js/app.js — Line 732
**Explanation:** Executes: `uIn?.addEventListener("input", apply);`.
```js
    uIn?.addEventListener("input", apply);
```

### static/js/app.js — Line 733
**Explanation:** Executes: `aIn?.addEventListener("input", apply);`.
```js
    aIn?.addEventListener("input", apply);
```

### static/js/app.js — Line 734
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 735
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 736
**Explanation:** Defines helper/handler function `initPasswordGenerator`.
```js
  const initPasswordGenerator = () => document.querySelectorAll(".generate-password-btn").forEach((btn) => btn.addEventListener("click", () => {
```

### static/js/app.js — Line 737
**Explanation:** Declares constant `input`.
```js
    const input = byId(btn.dataset.target || "password");
```

### static/js/app.js — Line 738
**Explanation:** Conditional check: `if (!input) return;`.
```js
    if (!input) return;
```

### static/js/app.js — Line 739
**Explanation:** Declares constant `pw`.
```js
    const pw = DB.generateTempPassword();
```

### static/js/app.js — Line 740
**Explanation:** Executes: `[input, byId("confirm_password")].filter(Boolean).forEach((el) => { el.value = pw; el.type...`.
```js
    [input, byId("confirm_password")].filter(Boolean).forEach((el) => { el.value = pw; el.type = "text"; el.dispatchEvent(new Event("input")); });
```

### static/js/app.js — Line 741
**Explanation:** Executes: `showToast("Strong password generated.", "success");`.
```js
    showToast("Strong password generated.", "success");
```

### static/js/app.js — Line 742
**Explanation:** Executes: `}));`.
```js
  }));
```

### static/js/app.js — Line 743
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 744
**Explanation:** Defines helper/handler function `initRoleToggle`.
```js
  const initRoleToggle = () => document.querySelectorAll(".role-select-toggle").forEach((sel) => {
```

### static/js/app.js — Line 745
**Explanation:** Declares constant `box`.
```js
    const box = byId(sel.dataset.patientField || "patient-mrn-group");
```

### static/js/app.js — Line 746
**Explanation:** Conditional check: `if (!box) return;`.
```js
    if (!box) return;
```

### static/js/app.js — Line 747
**Explanation:** Defines helper/handler function `sync`.
```js
    const sync = () => { const isP = sel.value === "patient"; box.style.display = isP ? "" : "none"; const f = box.querySelector("input, select"); if (f) f.required = isP; };
```

### static/js/app.js — Line 748
**Explanation:** Executes: `sel.addEventListener("change", sync);`.
```js
    sel.addEventListener("change", sync);
```

### static/js/app.js — Line 749
**Explanation:** Executes: `sync();`.
```js
    sync();
```

### static/js/app.js — Line 750
**Explanation:** Closes the current block, function, or template.
```js
  });
```

### static/js/app.js — Line 751
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 752
**Explanation:** Defines helper/handler function `initSignupTypeToggle`.
```js
  const initSignupTypeToggle = () => {
```

### static/js/app.js — Line 753
**Explanation:** Declares constant `pat`.
```js
    const pat = byId("signup-type-patient"), staff = byId("signup-type-staff"), dobGroup = byId("patient-dob-group"), label = byId("signup-submit-label");
```

### static/js/app.js — Line 754
**Explanation:** Conditional check: `if (!pat || !staff || !dobGroup) return;`.
```js
    if (!pat || !staff || !dobGroup) return;
```

### static/js/app.js — Line 755
**Explanation:** Defines helper/handler function `sync`.
```js
    const sync = () => {
```

### static/js/app.js — Line 756
**Explanation:** Declares constant `isP`.
```js
      const isP = pat.checked;
```

### static/js/app.js — Line 757
**Explanation:** Executes: `dobGroup.style.display = isP ? "" : "none";`.
```js
      dobGroup.style.display = isP ? "" : "none";
```

### static/js/app.js — Line 758
**Explanation:** Declares constant `dob`.
```js
      const dob = byId("dob"); if (dob) dob.required = isP;
```

### static/js/app.js — Line 759
**Explanation:** Conditional check: `if (label) label.textContent = isP ? "Create my account" : "Request staff a...`.
```js
      if (label) label.textContent = isP ? "Create my account" : "Request staff account";
```

### static/js/app.js — Line 760
**Explanation:** Closes the current block, function, or template.
```js
    };
```

### static/js/app.js — Line 761
**Explanation:** Executes: `pat.addEventListener("change", sync); staff.addEventListener("change", sync); sync();`.
```js
    pat.addEventListener("change", sync); staff.addEventListener("change", sync); sync();
```

### static/js/app.js — Line 762
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 763
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 764
**Explanation:** Defines helper/handler function `initFrequencyToggle`.
```js
  const initFrequencyToggle = () => {
```

### static/js/app.js — Line 765
**Explanation:** Declares constant `sel`.
```js
    const sel = byId("frequency_select"), grp = byId("frequency-other-group");
```

### static/js/app.js — Line 766
**Explanation:** Conditional check: `if (sel && grp) sel.addEventListener("change", () => { grp.hidden = sel.val...`.
```js
    if (sel && grp) sel.addEventListener("change", () => { grp.hidden = sel.value !== "Other"; if (!grp.hidden) byId("frequency_other").focus(); });
```

### static/js/app.js — Line 767
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 768
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 769
**Explanation:** Defines helper/handler function `initCopyButtons`.
```js
  const initCopyButtons = () => document.querySelectorAll(".copy-btn").forEach((btn) => btn.addEventListener("click", async () => {
```

### static/js/app.js — Line 770
**Explanation:** Declares constant `text`.
```js
    const text = btn.dataset.copy;
```

### static/js/app.js — Line 771
**Explanation:** Conditional check: `if (!text || !navigator.clipboard) return;`.
```js
    if (!text || !navigator.clipboard) return;
```

### static/js/app.js — Line 772
**Explanation:** Starts a try/catch block to handle runtime or storage errors safely.
```js
    try {
```

### static/js/app.js — Line 773
**Explanation:** Waits for asynchronous operation to finish: `navigator.clipboard.writeText(text);`.
```js
      await navigator.clipboard.writeText(text);
```

### static/js/app.js — Line 774
**Explanation:** Declares constant `span`.
```js
      const span = btn.querySelector("span");
```

### static/js/app.js — Line 775
**Explanation:** Conditional check: `if (span) { const old = span.textContent; span.textContent = "Copied!"; set...`.
```js
      if (span) { const old = span.textContent; span.textContent = "Copied!"; setTimeout(() => { span.textContent = old; }, 2000); }
```

### static/js/app.js — Line 776
**Explanation:** Executes: `showToast("Copied to clipboard.", "success");`.
```js
      showToast("Copied to clipboard.", "success");
```

### static/js/app.js — Line 777
**Explanation:** Executes: `} catch { showToast("Could not copy to clipboard.", "error"); }`.
```js
    } catch { showToast("Could not copy to clipboard.", "error"); }
```

### static/js/app.js — Line 778
**Explanation:** Executes: `}));`.
```js
  }));
```

### static/js/app.js — Line 779
**Explanation:** Blank separator line for readability.
```js

```

### static/js/app.js — Line 780
**Explanation:** Defines helper/handler function `initCounters`.
```js
  const initCounters = () => {
```

### static/js/app.js — Line 781
**Explanation:** Conditional check: `if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;`.
```js
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
```

### static/js/app.js — Line 782
**Explanation:** Executes: `document.querySelectorAll("[data-count]").forEach((el) => {`.
```js
    document.querySelectorAll("[data-count]").forEach((el) => {
```

### static/js/app.js — Line 783
**Explanation:** Declares constant `target`.
```js
      const target = +el.dataset.count || 0;
```

### static/js/app.js — Line 784
**Explanation:** Conditional check: `if (!target) return;`.
```js
      if (!target) return;
```

### static/js/app.js — Line 785
**Explanation:** Declares mutable variable `start`.
```js
      let start = null;
```

### static/js/app.js — Line 786
**Explanation:** Defines helper/handler function `step`.
```js
      const step = (ts) => {
```

### static/js/app.js — Line 787
**Explanation:** Conditional check: `if (!start) start = ts;`.
```js
        if (!start) start = ts;
```

### static/js/app.js — Line 788
**Explanation:** Declares constant `p`.
```js
        const p = Math.min((ts - start) / 650, 1);
```

### static/js/app.js — Line 789
**Explanation:** Executes: `el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));`.
```js
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
```

### static/js/app.js — Line 790
**Explanation:** Conditional check: `if (p < 1) requestAnimationFrame(step);`.
```js
        if (p < 1) requestAnimationFrame(step);
```

### static/js/app.js — Line 791
**Explanation:** Closes the current block, function, or template.
```js
      };
```

### static/js/app.js — Line 792
**Explanation:** Executes: `el.textContent = "0";`.
```js
      el.textContent = "0";
```

### static/js/app.js — Line 793
**Explanation:** Executes: `requestAnimationFrame(step);`.
```js
      requestAnimationFrame(step);
```

### static/js/app.js — Line 794
**Explanation:** Closes the current block, function, or template.
```js
    });
```

### static/js/app.js — Line 795
**Explanation:** Closes the current block, function, or template.
```js
  };
```

### static/js/app.js — Line 796
**Explanation:** Closes the module IIFE and passes the browser `window` object as `global`.
```js
})(window);
```

