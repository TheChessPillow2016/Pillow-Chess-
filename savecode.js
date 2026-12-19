/* Pillow Chess — Save Code Manager (Vanilla / GitHub Pages) */
(function () {
  "use strict";

  const STORAGE_KEY = "pillow_chess_v3";
  const SAVE_PREFIX = "PC1.";

  const DEFAULTS = {
    username: "GuestPlayer",
    emailOrUser: "",
    passHash: "",
    elo: 1200,
    wins: 0,
    games: 0,
    uiTheme: "default",
    pieceStyle: "staunton"
  };

  function readStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULTS };
      return { ...DEFAULTS, ...JSON.parse(raw) };
    } catch (_) {
      return { ...DEFAULTS };
    }
  }

  function writeStorage(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  }

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function fromBase64Url(b64) {
    const padded = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function sanitizeTheme(theme) {
    const allowed = ["default", "void", "cozy"];
    return allowed.includes(theme) ? theme : "default";
  }

  function sanitizePieceStyle(style) {
    const allowed = ["staunton", "pillow"];
    return allowed.includes(style) ? style : "staunton";
  }

  function clampInt(val, fallback, min, max) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  function notify(msg) {
    if (typeof window.toast === "function") {
      window.toast(msg);
    } else {
      console.log("[Pillow Chess SaveCode]", msg);
    }
  }

  function syncAppAfterImport(merged) {
    if (typeof window.account === "object" && window.account !== null) {
      Object.assign(window.account, merged);
    }
    if (typeof window.loadState === "function") {
      window.loadState();
    }
    if (typeof window.renderThemeSelectors === "function") {
      window.renderThemeSelectors();
    }
    if (typeof window.renderMiniBoard === "function") {
      window.renderMiniBoard();
    }
    if (typeof window.renderBoard === "function") {
      window.renderBoard();
    }
  }

  function buildSaveCode() {
    const state = readStorage();
    // Intentionally omit passHash so exported save codes never leak password hashes.
    const payload = {
      v: 1,
      username: String(state.username || "GuestPlayer").slice(0, 20),
      emailOrUser: String(state.emailOrUser || "").slice(0, 64),
      elo: clampInt(state.elo, 1200, 100, 3500),
      wins: clampInt(state.wins, 0, 0, 1000000),
      games: clampInt(state.games, 0, 0, 1000000),
      uiTheme: sanitizeTheme(state.uiTheme),
      pieceStyle: sanitizePieceStyle(state.pieceStyle)
    };
    return SAVE_PREFIX + toBase64Url(JSON.stringify(payload));
  }

  function parseSaveCode(rawCode) {
    if (typeof rawCode !== "string") {
      throw new Error("Save code must be a string.");
    }
    const trimmed = rawCode.trim();
    if (!trimmed) {
      throw new Error("Empty save code.");
    }

    const encoded = trimmed.startsWith(SAVE_PREFIX)
      ? trimmed.slice(SAVE_PREFIX.length)
      : trimmed;

    const parsed = JSON.parse(fromBase64Url(encoded));
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Malformed save payload.");
    }

    const emailOrUser =
      typeof parsed.emailOrUser === "string" ? parsed.emailOrUser.trim().slice(0, 64) : "";
    const username =
      typeof parsed.username === "string" && parsed.username.trim()
        ? parsed.username.trim().slice(0, 20)
        : (emailOrUser ? (emailOrUser.split("@")[0] || emailOrUser).slice(0, 20) : "GuestPlayer");

    const games = clampInt(parsed.games, 0, 0, 1000000);
    const wins = Math.min(games, clampInt(parsed.wins, 0, 0, 1000000));

    return {
      username,
      emailOrUser,
      elo: clampInt(parsed.elo, 1200, 100, 3500),
      wins,
      games,
      uiTheme: sanitizeTheme(parsed.uiTheme),
      pieceStyle: sanitizePieceStyle(parsed.pieceStyle)
    };
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
    }
    return Promise.resolve(false);
  }

  window.PillowSaveCode = {
    encode: buildSaveCode,
    decode: parseSaveCode,
    storageKey: STORAGE_KEY
  };

  window.exportSaveCode = function exportSaveCode() {
    const code = buildSaveCode();
    copyToClipboard(code).then((copied) => {
      notify(copied ? "Save code copied (password excluded)." : "Save code ready.");
      if (typeof window.prompt === "function") {
        window.prompt("Copy your Pillow Chess save code (password hash excluded):", code);
      }
    });
  };

  window.importSaveCode = function importSaveCode(optionalCode) {
    const input =
      typeof optionalCode === "string"
        ? optionalCode
        : (typeof window.prompt === "function" ? window.prompt("Paste your Pillow Chess save code:") : "");

    if (!input) return false;

    try {
      const imported = parseSaveCode(input);
      const existing = readStorage();
      const sameAccount =
        Boolean(existing.emailOrUser) &&
        Boolean(imported.emailOrUser) &&
        existing.emailOrUser.toLowerCase() === imported.emailOrUser.toLowerCase();

      const merged = {
        ...existing,
        ...imported,
        // Keep local password hash only when importing into the same account identifier.
        passHash: sameAccount ? existing.passHash : ""
      };

      if (!writeStorage(merged)) {
        notify("Could not save to localStorage.");
        return false;
      }

      syncAppAfterImport(merged);
      notify("Save code loaded!");
      return true;
    } catch (_) {
      notify("Invalid save code.");
      return false;
    }
  };
})();
