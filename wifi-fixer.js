/* Browser Buddy — Wi-Fi Fixer */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const PROBLEMS = [
    { icon: "✈️", title: "No internet at all", desc: "Your laptop shows no Wi-Fi networks. The airplane icon is lit up in the corner.", answer: "Turn off Airplane Mode", options: ["Turn off Airplane Mode", "Buy a new router", "Delete your browser", "Unplug the monitor"], why: "Airplane Mode turns off all wireless connections. Switching it off lets Wi-Fi work again." },
    { icon: "🔑", title: "Wrong password", desc: "You picked your home Wi-Fi but it says 'Incorrect password'.", answer: "Re-enter the Wi-Fi password carefully", options: ["Re-enter the Wi-Fi password carefully", "Turn off the screen", "Click 'Forget this device' and give up", "Move the laptop closer to the window"], why: "A typo is the most common cause. Check Caps Lock and try entering the password again." },
    { icon: "📡", title: "Weak signal", desc: "The Wi-Fi icon shows one bar and videos keep buffering.", answer: "Move closer to the router", options: ["Move closer to the router", "Change your wallpaper", "Turn up the volume", "Delete cookies"], why: "Wi-Fi signal gets weaker with distance and walls. Moving closer usually helps." },
    { icon: "🔌", title: "Router is off", desc: "No devices in the house can connect. The router has no lights on.", answer: "Check if the router is plugged in and turned on", options: ["Check if the router is plugged in and turned on", "Restart your computer 10 times", "Change your email password", "Download a new app"], why: "If the router has no power, nothing can connect. Check the plug and power button." },
    { icon: "🔄", title: "Connected but no internet", desc: "Wi-Fi shows connected, but websites won't load.", answer: "Restart the router and try again", options: ["Restart the router and try again", "Type faster", "Turn on dark mode", "Buy a new computer"], why: "Sometimes the router needs a fresh start. Unplug it for 10 seconds, then plug it back in." },
    { icon: "📱", title: "Too many devices", desc: "The internet is very slow and everyone at home is streaming.", answer: "Disconnect devices you're not using", options: ["Disconnect devices you're not using", "Make the screen brighter", "Close the curtains", "Rename your Wi-Fi"], why: "Too many devices sharing one connection can slow everyone down." },
    { icon: "🌐", title: "Wrong network", desc: "You're connected to 'Neighbor's Wi-Fi' instead of your own.", answer: "Switch to your own Wi-Fi network", options: ["Switch to your own Wi-Fi network", "Keep using it, it's fine", "Turn off Wi-Fi forever", "Delete the browser history"], why: "You should connect to your own trusted network. Pick your network from the Wi-Fi list." },
    { icon: "🛠️", title: "Wi-Fi is turned off", desc: "Your computer says 'Wi-Fi is off'. Other devices work fine.", answer: "Turn Wi-Fi back on in settings", options: ["Turn Wi-Fi back on in settings", "Shake the laptop", "Reinstall the operating system", "Call the internet police"], why: "Wi-Fi can be turned off accidentally. Turn it back on from the Wi-Fi menu or settings." }
  ];

  let round = 0, score = 0, streak = 0, answered = false;
  const total = PROBLEMS.length;

  function shuffle(a) { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }

  function render() {
    const p = PROBLEMS[round];
    answered = false;
    $("#wf-round").textContent = (round + 1) + " / " + total;
    $("#wf-scene").innerHTML = '<div style="text-align:center"><div style="font-size:3rem">' + p.icon + '</div><h2 style="margin:8px 0 4px">' + p.title + '</h2><p style="color:var(--muted);margin:0">' + p.desc + '</p></div>';
    const opts = shuffle(p.options);
    $("#wf-options").innerHTML = opts.map((o) => '<button class="im-opt" data-opt="' + o.replace(/"/g, "&quot;") + '">' + o + '</button>').join("");
    $$("#wf-options .im-opt").forEach((b) => b.addEventListener("click", () => answer(b.dataset.opt)));
    $("#wf-feedback").textContent = "";
    $("#wf-feedback").className = "id-quiz-feedback";
  }

  function answer(picked) {
    if (answered) return;
    answered = true;
    const p = PROBLEMS[round];
    const ok = picked === p.answer;
    $$("#wf-options .im-opt").forEach((b) => {
      b.classList.add("disabled");
      if (b.dataset.opt === p.answer) b.classList.add("correct");
      else if (b.dataset.opt === picked) b.classList.add("wrong");
    });
    if (ok) {
      score++; streak++;
      if (typeof Sound !== "undefined") Sound.success();
      $("#wf-feedback").textContent = "✓ Right! " + p.why;
      $("#wf-feedback").className = "id-quiz-feedback good";
    } else {
      streak = 0;
      if (typeof Sound !== "undefined") Sound.error();
      $("#wf-feedback").textContent = "✗ Best fix: " + p.answer + ". " + p.why;
      $("#wf-feedback").className = "id-quiz-feedback bad";
    }
    $("#wf-score").textContent = score;
    $("#wf-streak").textContent = streak;
    setTimeout(() => {
      round++;
      if (round >= total) return endGame();
      render();
    }, 1800);
  }

  function endGame() {
    if (typeof Sound !== "undefined") { Sound.complete(); Sound.confetti(); }
    $("#wf-card").style.display = "none";
    const over = $("#wf-over");
    over.style.display = "block";
    const pct = Math.round((score / total) * 100);
    let msg = "Keep practicing — Wi-Fi problems happen to everyone.";
    if (pct >= 88) msg = "Amazing! You're a Wi-Fi troubleshooter.";
    else if (pct >= 63) msg = "Nice work! You know the common fixes.";
    over.innerHTML = '<div class="big">📶</div><h2>All fixed!</h2><p>You solved <strong>' + score + ' of ' + total + '</strong> problems (' + pct + '%).</p><p>' + msg + '</p><div class="game-actions"><button class="btn btn-primary btn-big" id="wf-replay">Play again</button></div>';
    $("#wf-replay").addEventListener("click", () => { round = 0; score = 0; streak = 0; $("#wf-score").textContent = "0"; $("#wf-streak").textContent = "0"; over.style.display = "none"; $("#wf-card").style.display = "block"; render(); });
  }

  document.addEventListener("DOMContentLoaded", render);
})();