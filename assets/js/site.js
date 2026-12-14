/* Shared by every page: header, footer, mobile menu and forms.
   Edit your details in data/site.js, not here. */
(function () {
  const S = window.SITE || {};
  const C = window.CHALLENGE;
  const page = document.body.dataset.page || "";

  window.$ = (s, r = document) => r.querySelector(s);
  window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Challenge day (used in the header pill) ---------- */
  function dayLabel() {
    if (!C) return "";
    const start = new Date(C.startDate + "T00:00:00");
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const diff = Math.floor((today - start) / 86400000);
    if (diff < 0) { const n = -diff; return `Challenge starts in ${n} day${n === 1 ? "" : "s"}`; }
    if (diff >= C.totalDays) return "Challenge complete";
    return `Challenge: day ${diff + 1} of ${C.totalDays}`;
  }
  window.challengeDiff = function () {
    const start = new Date(C.startDate + "T00:00:00");
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Math.floor((today - start) / 86400000);
  };

  /* ---------- Header ---------- */
  const links = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "about.html", label: "About", id: "about" },
    { href: "work.html", label: "Work", id: "work" },
    { href: "contact.html", label: "Contact", id: "contact" }
  ];
  const header = $("#site-header");
  if (header) {
    header.className = "topbar";
    header.innerHTML = `
      <div class="wrap topbar__inner">
        <a href="index.html" class="brand">${esc(S.name)}</a>
        ${C ? `<a href="index.html#route" class="daypill">${esc(dayLabel())}</a>` : ""}
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">
          <span class="menu-btn__bars" aria-hidden="true"></span><span class="sr">Menu</span>
        </button>
        <nav class="nav" id="site-nav" aria-label="Main">
          ${links.map((l) => `<a href="${l.href}"${l.id === page ? ' aria-current="page"' : ""}>${l.label}</a>`).join("")}
          <a href="contact.html#support" class="nav__cta">Support the challenge</a>
        </nav>
      </div>`;
    const btn = $(".menu-btn", header);
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      header.classList.toggle("is-open", !open);
    });
  }

  /* ---------- Footer ---------- */
  const footer = $("#site-footer");
  if (footer) {
    footer.className = "footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="footer__cta">
          <p class="footer__big">Got a project in mind?</p>
          <a class="btn btn--yellow" href="contact.html">Start a project</a>
        </div>
        <div class="footer__row">
          <div>
            <p class="footer__name">${esc(S.name)}</p>
            <p class="footer__meta">${esc(S.role)}, ${esc(S.city)}</p>
            <p class="footer__meta"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
          </div>
          <nav aria-label="Footer" class="footer__nav">
            ${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
          </nav>
          <ul class="socials">
            ${(S.socials || []).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("")}
          </ul>
        </div>
        <p class="footer__small">© ${new Date().getFullYear()} ${esc(S.name)}. Made in Abuja.</p>
      </div>`;
  }

  /* ---------- Forms ---------- */
  const okText = {
    luckyNumber: "Registered. Keep your card safe and watch the live draw.",
    ideas: "Idea sent. If I use it, I'll shout you out.",
    hire: "Thanks. I'll reply within two working days.",
    partner: "Message sent. I'll get back to you soon."
  };

  document.querySelectorAll("form[data-form]").forEach((form) => {
    const key = form.dataset.form;
    const msg = form.querySelector(".form__msg");
    const btn = form.querySelector("button[type=submit]");

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      msg.className = "form__msg";

      const missing = [...form.querySelectorAll("[required]")].find((i) => !i.value.trim());
      if (missing) {
        const label = form.querySelector(`label[for="${missing.id}"]`);
        msg.textContent = `Add ${label ? label.childNodes[0].textContent.trim().toLowerCase() : "this field"} to continue.`;
        msg.classList.add("is-err");
        missing.focus();
        return;
      }

      const endpoint = (S.forms || {})[key];
      if (!endpoint) {
        msg.textContent = `This form isn't connected yet. Email ${S.email} for now.`;
        msg.classList.add("is-err");
        return;
      }

      btn.disabled = true;
      const original = btn.textContent;
      btn.textContent = "Sending…";
      try {
        const res = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset();
        msg.textContent = okText[key] || "Sent.";
        msg.classList.add("is-ok");
      } catch {
        msg.textContent = "That didn't go through. Check your connection and try again.";
        msg.classList.add("is-err");
      } finally {
        btn.disabled = false;
        btn.textContent = original;
      }
    });
  });

  /* ---------- Shared: project card markup ---------- */
  window.projectCard = function (p, opts = {}) {
    return `
      <a class="pcard${opts.big ? " pcard--big" : ""}" href="project.html?p=${encodeURIComponent(p.slug)}">
        <div class="pcard__media"><img src="${esc(p.cover)}" alt="" loading="lazy"></div>
        <div class="pcard__text">
          <h3 class="pcard__title">${esc(p.title)}</h3>
          <p class="pcard__meta">${esc([(p.categories || []).join(", "), p.year].filter(Boolean).join(", "))}</p>
        </div>
      </a>`;
  };
})();
