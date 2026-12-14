/* Home page (the challenge). Content lives in data/challenge.js */
(function () {
  const C = window.CHALLENGE;
  const P = window.PORTFOLIO;
  if (!C) return;

  const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const ngn = (n) => "₦" + Math.round(n).toLocaleString("en-US");

  document.title = `${C.challengeName}: ${usd(C.startUSD)} to ${usd(C.goalUSD)}`;
  $("#heroStart").textContent = usd(C.startUSD);
  $("#heroGoal").textContent = usd(C.goalUSD);
  $("#heroDays").textContent = C.totalDays;
  $("#goalAgain").textContent = usd(C.goalUSD);
  $("#heroLine").textContent = C.heroLine;
  $("#whyBody").innerHTML = (C.why || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#chips").innerHTML = (C.ideasSoFar || []).map((i) => `<li>${esc(i)}</li>`).join("");

  /* Days */
  const diff = challengeDiff();
  const currentDay = Math.max(0, Math.min(C.totalDays, diff + 1));
  const done = diff >= C.totalDays;
  $("#daysLeft").textContent = done ? 0 : C.totalDays - Math.max(0, currentDay - 1);

  /* Money */
  const days = (C.days || []).slice().sort((a, b) => a.day - b.day);
  const byDay = Object.fromEntries(days.map((d) => [d.day, d]));
  const totalNGN = C.totalRaisedNGNOverride ?? days.reduce((s, d) => s + (Number(d.amountNGN) || 0), 0);
  const totalUSD = totalNGN / (C.nairaPerDollar || 1);
  const pct = Math.max(0, Math.min(100, (totalUSD / C.goalUSD) * 100));
  $("#raisedUSD").textContent = usd(totalUSD);
  $("#raisedNGN").textContent = ngn(totalNGN);
  $("#pct").textContent = (pct < 10 && pct > 0 ? pct.toFixed(1) : Math.round(pct)) + "%";
  $("#bar").setAttribute("aria-valuenow", pct.toFixed(1));
  requestAnimationFrame(() => requestAnimationFrame(() => { $("#barFill").style.width = pct + "%"; }));

  /* Route */
  const stops = $("#stops"), detail = $("#stopDetail");
  let pressed = null;
  for (let d = 1; d <= C.totalDays; d++) {
    let state = "next";
    if (done || (currentDay > 0 && d < currentDay)) state = "done";
    else if (currentDay > 0 && d === currentDay) state = "today";
    if (byDay[d] && state === "next") state = "done";

    const li = document.createElement("li");
    li.className = `stop stop--${state}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = d;
    btn.setAttribute("aria-label", `Day ${d}, ${state === "next" ? "coming up" : state}`);
    if (state === "next") btn.disabled = true;
    else {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        if (pressed) pressed.setAttribute("aria-pressed", "false");
        if (pressed === btn) { pressed = null; detail.hidden = true; return; }
        pressed = btn; btn.setAttribute("aria-pressed", "true");
        const e = byDay[d];
        detail.innerHTML = e
          ? `<h3>Day ${d}: ${esc(e.title)}</h3><p><strong>${ngn(e.amountNGN || 0)}</strong> made</p>
             ${e.note ? `<p>${esc(e.note)}</p>` : ""}
             ${e.link ? `<p><a href="${esc(e.link)}" target="_blank" rel="noopener">Watch the video</a></p>` : ""}`
          : `<h3>Day ${d}</h3><p>${state === "today" ? "Today's story is still being written. Check back tonight." : "The recap for this day is on its way."}</p>`;
        detail.hidden = false;
      });
    }
    li.appendChild(btn);
    stops.appendChild(li);
  }

  /* Log */
  $("#logList").innerHTML = !days.length
    ? `<div class="empty"><strong>Day 1 hasn't happened yet.</strong>Follow ${esc((window.SITE || {}).handle)} so you see the first sale, then come back here for the numbers.</div>`
    : days.slice().reverse().map((e) => `
      <article class="entry">
        <div class="entry__day">Day ${e.day}</div>
        <div>
          <h3 class="entry__title">${esc(e.title)}</h3>
          ${e.note ? `<p class="entry__note">${esc(e.note)}</p>` : ""}
          ${e.link ? `<a class="entry__link" href="${esc(e.link)}" target="_blank" rel="noopener">Watch the video</a>` : ""}
        </div>
        <div class="entry__amt">${ngn(e.amountNGN || 0)}</div>
      </article>`).join("");

  /* Lucky */
  const L = C.luckyNumbers || {};
  if (L.share) $("#luckyShare").textContent = L.share;
  if (L.winners) $("#luckyWinners").textContent = L.winners;
  if (L.drawWhere) $("#luckyWhere").textContent = L.drawWhere;

  /* Selected work */
  if (P) {
    // Featured projects first, then the rest, three in total
    const list = [...P.projects.filter((p) => p.featured), ...P.projects.filter((p) => !p.featured)].slice(0, 3);
    $("#selectedWork").innerHTML = list.map((p) => projectCard(p)).join("");
  }
})();
