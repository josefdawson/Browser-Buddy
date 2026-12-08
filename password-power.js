/* Browser Buddy — Password Power-Up */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const PASSWORDS = [
    { pw: "123456", rate: "weak", hint: "Used by millions of people.", why: "Way too common and short. Hackers guess this first." },
    { pw: "password", rate: "weak", hint: "It's a very common word.", why: "Common words are easy to guess. Never use 'password' as a password." },
    { pw: "Fluffy!Cat#42", rate: "strong", hint: "Mix of words, symbols, and numbers.", why: "Long, mixed characters, and not a common phrase. Great password." },
    { pw: "qwerty", rate: "weak", hint: "Look at your keyboard...", why: "Keyboard patterns are very easy to guess." },
    { pw: "MyDog$Barks2Loud", rate: "strong", hint: "A phrase you can remember.", why: "Long passphrase with a symbol and number — strong and memorable." },
    { pw: "letmein", rate: "weak", hint: "A common phrase.", why: "Common phrases are in every hacker's dictionary." },
    { pw: "Summer2024", rate: "okay", hint: "Has a word and number.", why: "Better than '123456', but predictable patterns like seasons + year are easy to guess." },
    { pw: "T7$mK!9pL@2x", rate: "strong", hint: "Random-looking mix.", why: "Long and random with upper, lower, numbers, and symbols — very strong." }
  ];

  let round = 0, score = 0, streak = 0, answered = false;
  const total = PASSWORDS.length;

  function render() {
    const p = PASSWORDS[round];
    answered = false;
    $("#pp-round").textContent = (round + 1) + " / " + total;
    $("#pp-password").textContent = p.pw;
    $("#pp-hint").textContent = "Hint: " + p.hint;
    $("#pp-feedback").textContent = "";
    $("#pp-feedback").className = "id-quiz-feedback";
    $$("#pp-actions .btn").forEach((b) => { b.disabled = false; b.style.opacity = "1"; });
  }

  function answer(rate) {
    if (answered) return;
    answered = true;
    const p = PASSWORDS[round];
    const ok = rate === p.rate;
    $$("#pp-actions .btn").forEach((b) => { b.disabled = true; if (b.dataset.rate !== p.rate && b.dataset.rate !== rate) b.style.opacity = ".5"; });
    if (ok) {
      score++; streak++;
      if (typeof Sound !== "undefined") Sound.success();
      $("#pp-feedback").textContent = "✓ Correct — " + p.rate.toUpperCase() + ". " + p.why;
      $("#pp-feedback").className = "id-quiz-feedback good";
    } else {
      streak = 0;
      if (typeof Sound !== "undefined") Sound.error();
      $("#pp-feedback").textContent = "✗ It's " + p.rate.toUpperCase() + ". " + p.why;
      $("#pp-feedback").className = "id-quiz-feedback bad";
    }
    $("#pp-score").textContent = score;
    $("#pp-streak").textContent = streak;
    setTimeout(() => { round++; if (round >= total) return endGame(); render(); }, 1800);
  }

  function endGame() {
    if (typeof Sound !== "undefined") { Sound.complete(); Sound.confetti(); }
    $("#pp-card").style.display = "none";
    const over = $("#pp-over");
    over.style.display = "block";
    const pct = Math.round((score / total) * 100);
    let msg = "Keep learning — strong passwords protect you.";
    if (pct >= 88) msg = "Password pro! You know what makes a password strong.";
    else if (pct >= 63) msg = "Good job! You're getting the hang of it.";
    over.innerHTML = '<div class="big">🔐</div><h2>Done!</h2><p>You got <strong>' + score + ' of ' + total + '</strong> right (' + pct + '%).</p><p>' + msg + '</p><div class="game-actions"><button class="btn btn-primary btn-big" id="pp-replay">Play again</button></div>';
    $("#pp-replay").addEventListener("click", () => { round = 0; score = 0; streak = 0; $("#pp-score").textContent = "0"; $("#pp-streak").textContent = "0"; over.style.display = "none"; $("#pp-card").style.display = "block"; render(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    $$("#pp-actions .btn").forEach((b) => b.addEventListener("click", () => answer(b.dataset.rate)));
    render();
  });
})();