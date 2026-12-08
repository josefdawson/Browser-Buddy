/* Browser Buddy — Inbox Sorter */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const EMAILS = [
    { from: "Mom", addr: "mom@email.com", time: "9:12 AM", subject: "Dinner Sunday?", body: "Hi! Are you coming to dinner this Sunday? Let me know so I can cook enough.", answer: "reply", why: "This is a personal message that needs your answer — Reply." },
    { from: "Bank Alert", addr: "security@paypa1-verify.com", time: "8:45 AM", subject: "URGENT: Verify your account now!!!", body: "Your account will be closed! Click here immediately to verify your password.", answer: "spam", why: "Urgent tone, weird address (paypa1 with a '1'), and asking for your password — Spam." },
    { from: "Library", addr: "noreply@citylibrary.org", time: "Yesterday", subject: "Book due tomorrow", body: "Your borrowed book 'Gardening Basics' is due tomorrow. Return or renew online.", answer: "keep", why: "Useful reminder you might need later — Keep." },
    { from: "Free Prize!!!", addr: "winner@lucky-deals.xyz", time: "7:30 AM", subject: "You won $1,000,000!!!", body: "Congratulations! Click to claim your million dollar prize now. Just enter your bank details.", answer: "spam", why: "Too good to be true, strange address, asks for bank details — Spam." },
    { from: "Dr. Smith's Office", addr: "office@drsmithclinic.com", time: "Yesterday", subject: "Appointment reminder", body: "Reminder: You have an appointment on Thursday at 2:00 PM. Reply to confirm or reschedule.", answer: "reply", why: "It asks you to confirm or reschedule — Reply." },
    { from: "Store Deals", addr: "deals@randomshop.com", time: "2 days ago", subject: "50% off everything!", body: "Big sale this weekend only. Visit our store for huge discounts.", answer: "delete", why: "A promo you don't need. No action required — Delete." },
    { from: "Boss", addr: "sarah@work.com", time: "10:05 AM", subject: "Meeting notes", body: "Here are the notes from today's meeting. Please review before Friday.", answer: "keep", why: "Work info you need to reference — Keep." },
    { from: "Unknown", addr: "gift@free-iphone-winner.net", time: "3:11 AM", subject: "Your iPhone is waiting", body: "You have been selected! Pay $5 shipping to receive your free iPhone.", answer: "spam", why: "Random prize, asks for money, suspicious address — Spam." },
    { from: "Friend Alex", addr: "alex@mail.com", time: "11:20 AM", subject: "Photo from trip", body: "Hey! Here's that photo from our trip. Thought you'd like it!", answer: "keep", why: "A nice personal message you may want to keep — Keep." },
    { from: "Newsletter", addr: "news@techdigest.com", time: "6:00 AM", subject: "This week's tech news", body: "Here are the top 5 tech stories this week. Click to read more.", answer: "delete", why: "Optional newsletter you've already seen — Delete (or unsubscribe later)." }
  ];

  let round = 0, score = 0, streak = 0, answered = false;
  const total = EMAILS.length;

  function render() {
    const e = EMAILS[round];
    answered = false;
    $("#is-round").textContent = (round + 1) + " / " + total;
    $("#is-from").textContent = e.from;
    $("#is-addr").textContent = "<" + e.addr + ">";
    $("#is-time").textContent = e.time;
    $("#is-subject").textContent = e.subject;
    $("#is-body").textContent = e.body;
    $("#is-feedback").textContent = "";
    $("#is-feedback").className = "id-quiz-feedback";
    $$("#is-actions .btn").forEach((b) => { b.disabled = false; b.style.opacity = "1"; });
  }

  function answer(act) {
    if (answered) return;
    answered = true;
    const e = EMAILS[round];
    const ok = act === e.answer;
    $$("#is-actions .btn").forEach((b) => { b.disabled = true; if (b.dataset.act !== e.answer && b.dataset.act !== act) b.style.opacity = ".45"; });
    if (ok) {
      score++; streak++;
      if (typeof Sound !== "undefined") Sound.success();
      $("#is-feedback").textContent = "✓ Correct! " + e.why;
      $("#is-feedback").className = "id-quiz-feedback good";
    } else {
      streak = 0;
      if (typeof Sound !== "undefined") Sound.error();
      $("#is-feedback").textContent = "✗ Better choice: " + e.answer.toUpperCase() + ". " + e.why;
      $("#is-feedback").className = "id-quiz-feedback bad";
    }
    $("#is-score").textContent = score;
    $("#is-streak").textContent = streak;
    setTimeout(() => { round++; if (round >= total) return endGame(); render(); }, 1700);
  }

  function endGame() {
    if (typeof Sound !== "undefined") { Sound.complete(); Sound.confetti(); }
    $("#is-card").style.display = "none";
    const over = $("#is-over");
    over.style.display = "block";
    const pct = Math.round((score / total) * 100);
    let msg = "Keep practicing — a tidy inbox saves time.";
    if (pct >= 90) msg = "Inbox master! You know exactly what to do.";
    else if (pct >= 70) msg = "Nice sorting! You're getting sharp.";
    over.innerHTML = '<div class="big">📬</div><h2>Inbox sorted!</h2><p>You got <strong>' + score + ' of ' + total + '</strong> right (' + pct + '%).</p><p>' + msg + '</p><div class="game-actions"><button class="btn btn-primary btn-big" id="is-replay">Play again</button></div>';
    $("#is-replay").addEventListener("click", () => { round = 0; score = 0; streak = 0; $("#is-score").textContent = "0"; $("#is-streak").textContent = "0"; over.style.display = "none"; $("#is-card").style.display = "block"; render(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    $$("#is-actions .btn").forEach((b) => b.addEventListener("click", () => answer(b.dataset.act)));
    render();
  });
})();