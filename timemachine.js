(() => {
  const TIME_MACHINE_VERSIONS = [
    {
      id: "current",
      badge: "CURRENT",
      title: "Alpha 1.1.3",
      description: "Bot timer race guards, timeout ELO recording, account/log-out polish, and Reset ELO removed.",
      rootHref: "./",
      archiveHref: "../../"
    },
    {
      id: "alpha-1-0-1",
      badge: "ARCHIVED",
      title: "Alpha 1.0.1",
      description: "Added Export/Import Profile Save Codes (no Firebase required), plus Time Machine.",
      rootHref: "./versions/alpha-1.0.1/",
      archiveHref: "../alpha-1.0.1/"
    },
    {
      id: "alpha-1-0",
      badge: "ARCHIVED",
      title: "Alpha 1.0 (v2)",
      description: "Midnight Lavender redesign, sidebar UI, 20-move opening book & custom SVG pieces.",
      rootHref: "./versions/alpha-1.0/",
      archiveHref: "../alpha-1.0/"
    },
    {
      id: "indev-v1",
      badge: "ARCHIVED",
      title: "Indev (v1)",
      description: "The original single-screen Slate Navy build with bot personalities & live chat.",
      externalHref: "https://share.htmlput.com/p/04nhjwvz7h"
    },
    {
      id: "giant-knight",
      badge: "EASTER EGG",
      title: "The Giant Knight Incident",
      description: "What happens when you forget to copy style.css into a new folder.",
      rootHref: "./versions/giant-knight/",
      archiveHref: "../giant-knight/"
    }
  ];

  const MODAL_ID = "pillowTimeMachineModal";
  const STYLE_ID = "pillowTimeMachineStyles";

  function getActiveVersionId() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes("/versions/alpha-1.0.1/")) return "alpha-1-0-1";
    if (path.includes("/versions/alpha-1.0/")) return "alpha-1-0";
    if (path.includes("/versions/giant-knight/")) return "giant-knight";
    return "current";
  }

  function isInArchiveSubfolder() {
    return getActiveVersionId() !== "current" || window.location.pathname.includes("/versions/");
  }

  function getRepoRootHref() {
    const match = window.location.pathname.match(/^(.*?\/Pillow-Chess-\/)/i);
    if (match) return match[1];
    return isInArchiveSubfolder() ? "../../" : "./";
  }

  function resolveHref(version) {
    if (version.externalHref) return version.externalHref;
    if (version.id === "current") {
      return isInArchiveSubfolder() ? getRepoRootHref() : "./";
    }
    if (isInArchiveSubfolder()) {
      if (version.archiveHref && version.archiveHref !== "./") {
        return version.archiveHref;
      }
      return `../${version.id.replace(/^alpha-/, "alpha-")}/`;
    }
    return version.rootHref || "./";
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${MODAL_ID} {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(2, 6, 23, 0.78);
        backdrop-filter: blur(6px);
      }
      #${MODAL_ID}.open {
        display: flex;
      }
      #${MODAL_ID} .tm-dialog {
        width: min(680px, 100%);
        max-height: 85vh;
        overflow-y: auto;
        background: var(--bg-panel, #0f172a);
        color: var(--text-main, #f8fafc);
        border: 1px solid var(--border, rgba(148, 163, 184, 0.25));
        border-radius: 16px;
        padding: 22px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
      }
      #${MODAL_ID} .tm-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 16px;
      }
      #${MODAL_ID} .tm-title {
        font-size: 20px;
        font-weight: 800;
        margin: 0;
      }
      #${MODAL_ID} .tm-sub {
        font-size: 13px;
        color: var(--text-muted, #94a3b8);
        margin-top: 4px;
      }
      #${MODAL_ID} .tm-close {
        border: 1px solid var(--border, rgba(148, 163, 184, 0.25));
        background: var(--bg-input, #1e293b);
        color: inherit;
        border-radius: 10px;
        padding: 8px 12px;
        font-weight: 700;
        cursor: pointer;
      }
      #${MODAL_ID} .tm-list {
        display: grid;
        gap: 10px;
      }
      #${MODAL_ID} .tm-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        padding: 14px 16px;
        border-radius: 12px;
        background: var(--bg-input, #1e293b);
        border: 1px solid var(--border, rgba(148, 163, 184, 0.2));
      }
      #${MODAL_ID} .tm-card.is-here {
        border-color: var(--accent, #38bdf8);
      }
      #${MODAL_ID} .tm-badges {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 4px;
      }
      #${MODAL_ID} .tm-badge {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.06em;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.16);
        color: var(--accent, #38bdf8);
      }
      #${MODAL_ID} .tm-ver-title {
        font-weight: 700;
        font-size: 15px;
      }
      #${MODAL_ID} .tm-desc {
        font-size: 12.5px;
        color: var(--text-muted, #94a3b8);
      }
      #${MODAL_ID} .tm-link {
        flex-shrink: 0;
        text-decoration: none;
        padding: 9px 14px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 700;
        background: var(--accent, #38bdf8);
        color: #061220;
      }
      #${MODAL_ID} .tm-link.is-here {
        opacity: 0.65;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    injectStyles();
    let modal = document.getElementById(MODAL_ID);
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Pillow Chess Time Machine");
    modal.innerHTML = `
      <div class="tm-dialog">
        <div class="tm-header">
          <div>
            <h2 class="tm-title">🕰️ Time Machine</h2>
            <div class="tm-sub" id="tmSubtitle">Jump between archived Pillow Chess builds.</div>
          </div>
          <button type="button" class="tm-close" id="tmCloseBtn">✕</button>
        </div>
        <div class="tm-list" id="tmVersionList"></div>
      </div>
    `;

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeTimeMachine();
    });
    modal.querySelector("#tmCloseBtn").addEventListener("click", closeTimeMachine);
    document.body.appendChild(modal);
    return modal;
  }

  function renderVersions() {
    const list = document.getElementById("tmVersionList");
    if (!list) return;
    list.innerHTML = "";

    const activeId = getActiveVersionId();
    const activeEntry = TIME_MACHINE_VERSIONS.find((v) => v.id === activeId);
    const subtitle = document.getElementById("tmSubtitle");
    if (subtitle && activeEntry) {
      subtitle.textContent = `Viewing ${activeEntry.title} · Jump between Pillow Chess builds.`;
    }

    TIME_MACHINE_VERSIONS.forEach((ver) => {
      const isHere = ver.id === activeId;
      const card = document.createElement("div");
      card.className = "tm-card" + (isHere ? " is-here" : "");

      const info = document.createElement("div");
      const badges = document.createElement("div");
      badges.className = "tm-badges";

      const badge = document.createElement("span");
      badge.className = "tm-badge";
      badge.textContent = isHere ? "YOU ARE HERE" : ver.badge;

      const title = document.createElement("span");
      title.className = "tm-ver-title";
      title.textContent = ver.title;

      const desc = document.createElement("div");
      desc.className = "tm-desc";
      desc.textContent = ver.description;

      badges.append(badge, title);
      info.append(badges, desc);

      const link = document.createElement("a");
      link.className = "tm-link" + (isHere ? " is-here" : "");
      link.href = resolveHref(ver);
      if (isHere) {
        link.textContent = "Active";
        link.setAttribute("aria-disabled", "true");
      } else {
        link.textContent = ver.id === "current" ? "Latest" : "Launch";
      }
      if (ver.externalHref && !isHere) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      card.append(info, link);
      list.appendChild(card);
    });
  }

  function openTimeMachine() {
    const modal = ensureModal();
    renderVersions();
    modal.classList.add("open");
  }

  function closeTimeMachine() {
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.classList.remove("open");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTimeMachine();
  });

  window.openTimeMachine = openTimeMachine;
  window.closeTimeMachine = closeTimeMachine;
})();
