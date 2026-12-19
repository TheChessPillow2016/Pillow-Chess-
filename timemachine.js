/* Pillow Chess — Time Machine (timemachine.js) */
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
      if (event.target.id === "time-machine-modal") closeTimeMachine();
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
        <div class="tm-timeline">${itemsHtml}</div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  function initTimeMachine() {
    injectModal();
  }

  window.openTimeMachine = function () {
    initTimeMachine();
    const modal = document.getElementById("time-machine-modal");
    if (modal) modal.classList.add("active");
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
