/* About, Work, Project and Contact pages.
   Content lives in data/portfolio.js and data/site.js */
(function () {
  const S = window.SITE || {};
  const P = window.PORTFOLIO || { projects: [], about: {} };
  const A = P.about || {};
  const page = document.body.dataset.page;
  const initials = (S.name || "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  /* ---------- About ---------- */
  if (page === "about") {
    $("#aboutHeadline").textContent = A.headline || "";
    $("#aboutName").textContent = (S.name || "").split(" ")[0];
    $("#portrait").innerHTML = A.portrait
      ? `<img src="${esc(A.portrait)}" alt="Portrait of ${esc(S.name)}">`
      : `<div class="portrait__ph" aria-hidden="true">${esc(initials)}</div>`;
    $("#aboutIntro").innerHTML = (A.intro || []).map((p) => `<p>${esc(p)}</p>`).join("");
    $("#services").innerHTML = (A.services || []).map((s) =>
      `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
    $("#process").innerHTML = (A.process || []).map((s) =>
      `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
    const tl = (list) => (list || []).map((e) =>
      `<li><p class="timeline__dates">${esc(e.dates)}</p><h3>${esc(e.role)}</h3><p>${esc(e.org)}</p></li>`).join("");
    $("#experience").innerHTML = tl(A.experience);
    $("#education").innerHTML = tl(A.education);
    if (S.cvLink) $("#cvWrap").innerHTML = `<a class="btn btn--yellow" href="${esc(S.cvLink)}" target="_blank" rel="noopener">Download my CV</a>`;
    $("#tools").innerHTML = (A.tools || []).map((t) => `<li>${esc(t)}</li>`).join("");
    $("#clients").innerHTML = (A.clients || []).map((c) => `<li>${esc(c)}</li>`).join("");
  }

  /* ---------- Work ---------- */
  if (page === "work" && $("#workGrid")) {
    const grid = $("#workGrid");
    const n = P.projects.length;
    $("#workCount").textContent = `${n} project${n === 1 ? "" : "s"} so far.`;
    const cats = ["All", ...(P.categories || [])];
    $("#filters").innerHTML = cats.map((c, i) =>
      `<button type="button" class="filter" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");

    function render(cat) {
      const list = cat === "All" ? P.projects : P.projects.filter((p) => (p.categories || []).includes(cat));
      // Featured projects run full width on "All". If an odd card would be
      // left alone on the last row, it runs full width too.
      const big = list.map((p) => cat === "All" && !!p.featured);
      const small = big.filter((b) => !b).length;
      if (small % 2 === 1) big[big.lastIndexOf(false)] = true;
      grid.innerHTML = list.length
        ? list.map((p, k) => projectCard(p, { big: big[k] })).join("")
        : `<p class="empty"><strong>Nothing in ${esc(cat)} yet.</strong>New work is on the way. Try another filter.</p>`;
    }
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      document.querySelectorAll(".filter").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render(b.dataset.cat);
    });
    render("All");
  }

  /* ---------- Project ---------- */
  if ($("#project")) {
    const slug = new URLSearchParams(location.search).get("p");
    const i = Math.max(0, P.projects.findIndex((p) => p.slug === slug));
    const p = P.projects[i];
    if (!p) return;
    document.title = `${p.title} | ${S.name}`;
    $("#pTitle").textContent = p.title;
    $("#pSummary").textContent = p.summary || "";
    const facts = [["Client", p.client], ["Year", p.year], ["Role", p.role], ["Services", (p.services || []).join(", ")]]
      .filter(([, v]) => v);
    $("#pFacts").innerHTML = facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const cover = $("#pCover");
    cover.src = p.cover; cover.alt = `${p.title} cover`;
    $("#pOverview").innerHTML = (p.overview || []).map((t) => `<p>${esc(t)}</p>`).join("") +
      (p.link ? `<p><a class="btn btn--green" href="${esc(p.link)}" target="_blank" rel="noopener">View the live project</a></p>` : "");

    const extra = (p.images || []).filter((src) => src !== p.cover);
    $("#pMedia").classList.toggle("p-media--grid", p.layout === "grid");
    $("#pMedia").innerHTML =
      (p.video ? `<div class="p-video"><iframe src="${esc(p.video)}" title="${esc(p.title)} video" loading="lazy" allowfullscreen></iframe></div>` : "") +
      extra.map((src, k) => `<figure><img src="${esc(src)}" alt="${esc(p.title)} image ${k + 2}" loading="lazy"></figure>`).join("");

    const next = P.projects[(i + 1) % P.projects.length];
    if (next && next !== p) {
      $("#pNext").innerHTML = `<p class="next__label">Next project</p>
        <a class="next__link" href="project.html?p=${encodeURIComponent(next.slug)}">${esc(next.title)}</a>`;
    }
  }

  /* ---------- Contact ---------- */
  if (page === "contact") {
    $("#serviceChecks").innerHTML = (A.services || []).map((s, k) =>
      `<label class="check"><input type="checkbox" name="services" value="${esc(s.title)}"><span>${esc(s.title)}</span></label>`).join("");

    const rows = [];
    if (S.email) rows.push(`<li><span>Email</span><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>`);
    if (S.phone) rows.push(`<li><span>Phone</span><a href="tel:${esc(S.phone.replace(/\s/g, ""))}">${esc(S.phone)}</a></li>`);
    if (S.whatsapp) rows.push(`<li><span>WhatsApp</span><a href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>`);
    if (S.city) rows.push(`<li><span>Based in</span>${esc(S.city)}</li>`);
    $("#direct").innerHTML = rows.join("");
    $("#contactSocials").innerHTML = (S.socials || []).map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("");

    const sup = S.support || {};
    $("#supportNote").textContent = sup.note || "";
    const parts = [];
    if (sup.accountNumber) {
      parts.push(`<dl class="bank">
        ${sup.bankName ? `<div><dt>Bank</dt><dd>${esc(sup.bankName)}</dd></div>` : ""}
        ${sup.accountName ? `<div><dt>Account name</dt><dd>${esc(sup.accountName)}</dd></div>` : ""}
        <div><dt>Account number</dt><dd><span id="acct">${esc(sup.accountNumber)}</span>
          <button type="button" class="copy" id="copyAcct">Copy</button></dd></div>
      </dl>`);
    }
    if (sup.payLink) parts.push(`<a class="btn btn--yellow" href="${esc(sup.payLink)}" target="_blank" rel="noopener">Support with card or transfer</a>`);
    if (!parts.length) parts.push(`<p class="lucky__text lucky__text--muted">Support details are coming soon. For now, following and sharing the challenge helps the most.</p>`);
    $("#supportBox").innerHTML = parts.join("");
    const cb = $("#copyAcct");
    if (cb) cb.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(sup.accountNumber); cb.textContent = "Copied"; }
      catch { cb.textContent = "Select and copy"; }
      setTimeout(() => (cb.textContent = "Copy"), 2000);
    });
  }
})();
