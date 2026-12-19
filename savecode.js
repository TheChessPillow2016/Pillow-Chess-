/* Pillow Chess — Export / Import Profile Save Code (savecode.js) */
(function () {
  window.exportSaveCode = function () {
    if (typeof account === "undefined") {
      if (typeof toast === "function") toast("Account data not found.");
      return;
    }

    const payload = {
      name: account.name || "GuestPlayer",
      elo: account.elo ?? 1200,
      wins: account.wins ?? 0,
      games: account.games ?? 0
    };

    try {
      const code = "PC-" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          if (typeof toast === "function") toast("Save code copied to clipboard!");
        }).catch(() => {
          prompt("Copy your Pillow Chess save code:", code);
        });
      } else {
        prompt("Copy your Pillow Chess save code:", code);
      }
    } catch (err) {
      if (typeof toast === "function") toast("Could not generate save code.");
    }
  };

  window.importSaveCode = function () {
    const raw = prompt("Paste your Pillow Chess save code (starts with PC-):");
    if (!raw) return;

    const trimmed = raw.trim();
    if (!trimmed.startsWith("PC-")) {
      if (typeof toast === "function") toast("Invalid save code.");
      return;
    }

    try {
      const json = decodeURIComponent(escape(atob(trimmed.slice(3))));
      const data = JSON.parse(json);

      if (typeof account !== "undefined") {
        account.name = String(data.name || "GuestPlayer").slice(0, 20);
        account.elo = Number(data.elo) || 1200;
        account.wins = Number(data.wins) || 0;
        account.games = Number(data.games) || 0;
        if (typeof persistState === "function") persistState();
      }

      // Update UI elements immediately
      const sideName = document.getElementById("sideName");
      const sideElo = document.getElementById("sideElo");
      const accNameInput = document.getElementById("accNameInput");
      const accEloVal = document.getElementById("accEloVal");
      const accWinsVal = document.getElementById("accWinsVal");

      if (sideName) sideName.textContent = account.name;
      if (sideElo) sideElo.textContent = account.elo;
      if (accNameInput) accNameInput.value = account.name;
      if (accEloVal) accEloVal.textContent = account.elo;
      if (accWinsVal) accWinsVal.textContent = account.wins;

      if (typeof toast === "function") toast(`Profile loaded: ${account.name} (${account.elo})`);
    } catch (err) {
      if (typeof toast === "function") toast("Could not read save code.");
    }
  };
})();
