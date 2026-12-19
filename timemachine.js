/* Pillow Chess — Time Machine (timemachine.js)
 * Self-contained modal, styles, and navigation for archived builds.
 * Usage in index.html:
 *   1. Add sidebar button: <button class="nav-btn" id="time-machine-btn" onclick="openTimeMachine()">🕰️ Time Machine</button>
 *   2. Before </body> add: <script src="timemachine.js"></script>
 */

(function () {
  const TIME_MACHINE_VERSIONS = [
    {
      badge: "CURRENT",
      isCurrent: true,
      title: "Alpha 1.0.1",
      description: "Added Export/Import Profile Save Codes (no Firebase required), plus Time Machine.",
      url: null
    },
    {
      badge: "ARCHIVED",
      isCurrent: false,
      title: "Alpha 1.0 (v2)",
      description: "Midnight Lavender redesign, sidebar UI, 20-move opening book & custom SVG pieces.",
      url: "./versions/alpha-1.0/"
    },
    {
      badge: "ARCHIVED",
      isCurrent: false,
      title: "Indev (v1)",
      description: "The original single-screen Slate Navy build with bot personalities & live chat.",
      url: "https://share.htmlput.com/p/04nhjwvz7h"
    },
    {
      badge: "EASTER EGG",
      isCurrent: false,
      title: "The Giant Knight Incident",
      description: "What happens when you forget to copy style.css into a new folder.",
      url: "./versions/giant-knight/"
    }
  ];

  function injectStyles() {
    if (document.getElementById("tm-styles")) return;
    const style = document.createElement("style");
    style.id = "tm-styles";
    style.textContent = `
      .tm-overlay {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(10, 10, 22, 0.78);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        z-index: 9999;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .tm-overlay.active {
        display: flex;
      }
      .tm-card {
        background: #1b1829;
        border: 1px solid rgba(167, 139, 250, 0.25);
        border-radius: 16px;
        width: 100%;
        max-width: 440px;
        padding: 20px;
        color: #f3f0ff;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .tm-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
      }
      .tm-header h2 {
        margin: 0;
        font-size: 1.25rem;
      }
      .tm-header p {
        margin: 4px 0 0;
        font-size: 0.85rem;
        color: #a19bb8;
      }
      .tm-close {
        background: transparent;
        border: none;
        color: #a19bb8;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 4px 8px;
        line-height: 1;
      }
      .tm-close:hover {
        color: #ffffff;
      }
      .tm-timeline {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .tm-item {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 14px;
      }
      .tm-item.tm-current {
        border-color: rgba(167, 139, 250, 0.45);
        background: rgba(139, 92, 246, 0.1);
      }
      .tm-badge {
        display: inline-block;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        padding: 2px 8px;
        border-radius: 999px;
        background: #8b5cf6;
        color: #ffffff;
        margin-bottom: 6px;
      }
      .tm-badge.tm-old {
        background: #475569;
      }
      .tm-title {
        font-size: 1.05rem;
        font-weight: 600;
        margin-bottom: 4px;
      }
      .tm-desc {
        font-size: 0.84rem;
        color: #b8b2cf;
        margin-bottom: 10px;
        line-height: 1.4;
      }
      .tm-status {
        font-size: 0.78rem;
        color: #c4b5fd;
        font-weight: 600;
      }
      .tm-launch {
        display: inline-block;
        padding: 7px 14px;
        border-radius: 8px;
        background: #7c3aed;
        color: #ffffff;
        text-decoration: none;
        font-size: 0.84rem;
        font-weight: 600;
      }
      .tm-launch:hover {
        background: #6d28d9;
      }
    `;
    document.head.appendChild(style);
  }

  function injectModal() {
    if (document.getElementById("time-machine-modal")) return;

    const itemsHtml = TIME_MACHINE_VERSIONS.map((v) => `
      <div class="tm-item ${v.isCurrent ? "tm-current" : ""}">
        <div class="tm-badge ${v.isCurrent ? "" : "tm-old"}">${v.badge}</div>
        <div class="tm-title">${v.title}</div>
        <div class="tm-desc">${v.description}</div>
        ${
          v.isCurrent
            ? `<span class="tm-status">You are here</span>`
            : `<a href="${v.url}" target="_blank" rel="noopener" class="tm-launch">▶ Launch ${v.title}</a>`
        }
      </div>
    `).join("");

    const overlay = document.createElement("div");
    overlay.id = "time-machine-modal";
    overlay.className = "tm-overlay";
    overlay.addEventListener("click", (event) => {
      if (event.target.id === "time-machine-modal") {
        closeTimeMachine();
      }
    });

    overlay.innerHTML = `
      <div class="tm-card" role="dialog" aria-modal="true" aria-labelledby="tm-heading">
        <div class="tm-header">
          <div>
            <h2 id="tm-heading">🕰️ Time Machine</h2>
            <p>Visit past builds of Pillow Chess</p>
          </div>
          <button class="tm-close" type="button" aria-label="Close Time Machine" onclick="closeTimeMachine()">✕</button>
        </div>
        <div class="tm-timeline">
          ${itemsHtml}
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  function initTimeMachine() {
    injectStyles();
    injectModal();
  }

  window.openTimeMachine = function () {
    initTimeMachine();
    document.getElementById("time-machine-modal").classList.add("active");
  };

  window.closeTimeMachine = function (event) {
    const modal = document.getElementById("time-machine-modal");
    if (!modal) return;
    if (!event || event.target.id === "time-machine-modal") {
      modal.classList.remove("active");
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTimeMachine);
  } else {
    initTimeMachine();
  }
})();
