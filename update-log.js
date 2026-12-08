/* =========================================================
   Browser Buddy — Update Log (shows on every visit)
   ========================================================= */
(function () {
  "use strict";

  const STORAGE_KEY = "bb-update-log-dismissed-v1.3";

  function isDismissed() {
    try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch (e) { return false; }
  }

  function setDismissed() {
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch (e) {}
  }

  function showUpdateLog() {
    // Only show on the home page
    const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (page !== "index.html" && page !== "") return;
    if (isDismissed()) return;

    const overlay = document.createElement("div");
    overlay.className = "ul-overlay";
    overlay.innerHTML = `
      <div class="ul-modal">
        <button class="ul-close" id="ul-close" aria-label="Close">×</button>
        <h2>What's New in Browser Buddy</h2>
        <div class="ul-version">Version 1.3 beta</div>
        <ul>
          <li>📶 <strong>Wi-Fi Fixer</strong> — diagnose common Wi-Fi problems and pick the right fix.</li>
          <li>🔐 <strong>Password Power-Up</strong> — learn what makes a password weak, okay, or strong.</li>
          <li>📬 <strong>Inbox Sorter</strong> — practice deciding when to keep, reply, delete, or mark as spam.</li>
          <li>🔗 <strong>Link Detective</strong> — inspect real URLs and spot suspicious traps.</li>
          <li>📖 <strong>Story Mode Chapter 2</strong> — new interactive stories are now playable.</li>
          <li>✨ <strong>UI polish</strong> — refreshed home look, smaller buttons, and cleaner icon dictionary.</li>
        </ul>
        <label class="ul-dontshow">
          <input type="checkbox" id="ul-dontshow">
          Don't show me this again
        </label>
      </div>
    </div>`;

    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector("#ul-close");
    const dontShow = overlay.querySelector("#ul-dontshow");

    function close() {
      // Always dismiss permanently (whether checkbox is checked or not)
      setDismissed();
      overlay.remove();
    }

    closeBtn.style.pointerEvents = "auto";
    closeBtn.style.zIndex = "10";
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      close();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    dontShow.addEventListener("change", () => {
      if (dontShow.checked) setDismissed();
    });
  }

  // Show on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showUpdateLog);
  } else {
    showUpdateLog();
  }
})();
