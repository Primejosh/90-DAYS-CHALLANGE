/* The traffic light on the home page.
   The light follows the time in Abuja:
     morning (5:00–11:59)  yellow
     day     (12:00–17:59) green
     night   (18:00–4:59)  red
   Change the hours or the status lines in MODES / modeForHour below. */
(function () {
  const hero = document.querySelector(".tl-hero");
  if (!hero) return;
  const S = window.SITE || {};

  const MODES = {
    morning: { lamp: "yellow", label: "Yellow light", text: "Morning in Abuja. Stocking up and getting ready to move." },
    day:     { lamp: "green",  label: "Green light",  text: "Daytime in Abuja. I'm out on the street, selling." },
    night:   { lamp: "red",    label: "Red light",    text: "Night in Abuja. Counting the money and chasing remote work." }
  };
  const modeForHour = (h) => (h >= 5 && h < 12 ? "morning" : h >= 12 && h < 18 ? "day" : "night");

  /* Neon-tube icons drawn inside each lamp */
  const ICONS = {
    red:    '<path d="M62 22a30 30 0 1 0 22 50A26 26 0 0 1 62 22z"/><path d="M80 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',          // moon + star
    yellow: '<path d="M22 70h76"/><path d="M36 70a24 24 0 0 1 48 0"/><path d="M60 30v8M33 42l6 6M87 42l-6 6M24 58h6M90 58h6"/>', // sunrise
    green:  '<circle cx="60" cy="60" r="16"/><path d="M60 22v10M60 88v10M22 60h10M88 60h10M33 33l7 7M80 80l7 7M87 33l-7 7M40 80l-7 7"/>' // sun
  };
  const lampHTML = () => ["red", "yellow", "green"].map((c) => `
      <div class="lamp lamp--${c}" data-lamp="${c}">
        <div class="lamp__hood"></div>
        <div class="lamp__glass">
          <svg viewBox="0 0 120 120" class="lamp__icon">${ICONS[c]}</svg>
        </div>
      </div>`).join("");
  hero.querySelector(".face--front").innerHTML = lampHTML();
  hero.querySelector(".face--back").innerHTML = lampHTML();

  const name = document.getElementById("tlName");
  if (name && S.name) name.textContent = S.name;
  const role = document.getElementById("tlRole");
  if (role && S.role) role.innerHTML = `${esc(S.role)}<br>${esc(S.city || "")}`;

  /* Abuja clock */
  const timeFmt = new Intl.DateTimeFormat("en-NG", { timeZone: "Africa/Lagos", hour: "numeric", minute: "2-digit", hour12: true });
  const hourFmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "numeric", hour12: false });

  let preview = null;
  const status = document.getElementById("tlStatus");
  const clock = document.getElementById("abujaTime");
  const buttons = hero.querySelectorAll(".tl-mode");

  function apply() {
    const now = new Date();
    clock.textContent = timeFmt.format(now);
    const live = modeForHour(parseInt(hourFmt.format(now), 10) % 24);
    const mode = preview || live;
    const m = MODES[mode];
    hero.dataset.mode = mode;
    hero.querySelectorAll(".lamp").forEach((l) => l.classList.toggle("is-on", l.dataset.lamp === m.lamp));
    status.innerHTML = `<strong>${m.label}.</strong> ${preview ? "Preview: " + m.text.replace(/^[^.]+\. /, "") : m.text}`;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === (preview || "live"))));
  }

  buttons.forEach((b) => b.addEventListener("click", () => {
    preview = b.dataset.set === "live" ? null : b.dataset.set;
    apply();
  }));

  apply();
  setInterval(apply, 30000);
})();
