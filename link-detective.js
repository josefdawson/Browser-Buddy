/* Browser Buddy — Link Detective */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);

  const LINKS = [
    { ctx: "You got an email from your bank.", text: "Log in to your account", url: "https://yourbank-secure-login.xyz/verify", safe: false, why: "Real banks don't use weird domains like '.xyz' for logins. This is a trap." },
    { ctx: "A friend sent you a YouTube video.", text: "Watch the video", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", safe: true, why: "The URL starts with youtube.com — that's the real site." },
    { ctx: "A pop-up says you won a prize!", text: "Claim your free iPhone", url: "http://free-prize-winner.biz/claim-now", safe: false, why: "Suspicious domain, no https, and a prize you didn't enter for — trap." },
    { ctx: "You're on your school's website.", text: "View homework assignments", url: "https://school.edu/assignments", safe: true, why: "The .edu domain matches your school and uses https — safe." },
    { ctx: "An email says your package is delayed.", text: "Track your package", url: "https://amaz0n-delivery-track.com/pkg", safe: false, why: "It uses a zero instead of 'o' in 'amazon'. That's a fake lookalike URL." },
    { ctx: "You're shopping online.", text: "Go to checkout", url: "https://www.amazon.com/checkout", safe: true, why: "Correct spelling, https, and the real amazon.com domain." },
    { ctx: "A text message from an unknown number.", text: "Click here for a tax refund", url: "http://irs-refund-fast.ru/form", safe: false, why: "Government sites don't use .ru or ask for info via random texts — trap." },
    { ctx: "You searched for a recipe.", text: "Best chocolate cake recipe", url: "https://www.allrecipes.com/recipe/chocolate-cake", safe: true, why: "Known site, https, and the URL matches what you'd expect." }
  ];

  let round = 0, score = 0, streak = 0, answered = false;
  const total = LINKS.length;

  function render() {
    const l = LINKS[round];
    answered = false;
    $("#ld-round").textContent = (round + 1) + " / " + total;
    $("#ld-context").textContent = l.ctx;
    $("#ld-text").textContent = l.text;
    $("#ld-url").textContent = l.url;
    $("#ld-feedback").textContent = "";
    $("#ld-feedback").className = "id-quiz-feedback";
    $("#ld-safe").disabled = false;
    $("#ld-trap").disabled = false;
    $("#ld-safe").style.opacity = "1";
    $("#ld-trap").style.opacity = "1";
  }

  function answer(pickedSafe) {
    if (answered) return;
    answered = true;
    const l = LINKS[round];
    const ok = pickedSafe === l.safe;
    $("#ld-safe").disabled = true;
    $("#ld-trap").disabled = true;
    if (ok) {
      score++; streak++;
      if (typeof Sound !== "undefined") Sound.success();
      $("#ld-feedback").textContent = "✓ Correct! " + l.why;
      $("#ld-feedback").className = "id-quiz-feedback good";
    } else {
      streak = 0;
      if (typeof Sound !== "undefined") Sound.error();
      $("#ld-feedback").textContent = "✗ " + (l.safe ? "This one is safe. " : "This is a trap. ") + l.why;
      $("#ld-feedback").className = "id-quiz-feedback bad";
    }
    $("#ld-score").textContent = score;
    $("#ld-streak").textContent = streak;
    setTimeout(() => { round++; if (round >= total) return endGame(); render(); }, 1800);
  }

  function endGame() {
    if (typeof Sound !== "undefined") { Sound.complete(); Sound.confetti(); }
    $("#ld-card").style.display = "none";
    const over = $("#ld-over");
    over.style.display = "block";
    const pct = Math.round((score / total) * 100);
    let msg = "Keep practicing — checking links keeps you safe.";
    if (pct >= 88) msg = "Sharp eyes! You're a link detective.";
    else if (pct >= 63) msg = "Good work! You're learning the warning signs.";
    over.innerHTML = '<div class="big">🔗</div><h2>Case closed!</h2><p>You got <strong>' + score + ' of ' + total + '</strong> right (' + pct + '%).</p><p>' + msg + '</p><div class="game-actions"><button class="btn btn-primary btn-big" id="ld-replay">Play again</button></div>';
    $("#ld-replay").addEventListener("click", () => { round = 0; score = 0; streak = 0; $("#ld-score").textContent = "0"; $("#ld-streak").textContent = "0"; over.style.display = "none"; $("#ld-card").style.display = "block"; render(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#ld-safe").addEventListener("click", () => answer(true));
    $("#ld-trap").addEventListener("click", () => answer(false));
    render();
  });
})();