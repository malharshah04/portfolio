{
  const $ = (q) => document.querySelector(q);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const repo = (name) => `https://github.com/malharshah04/${name}`;
  const byId = Object.fromEntries(SITE.projects.map((p) => [p.id, p]));

  /* Theme */
  const root = document.documentElement, button = $("#theme");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const label = () => { button.textContent = isDark() ? "Light" : "Dark"; button.setAttribute("aria-label", `Use the ${isDark() ? "light" : "dark"} theme`); };
  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    label();
  });
  label();

  /* Map. Two drawings of the same network: one for wide screens, one for phones. */
  const stop = (id, x, y, lx, ly, anchor, shape) => {
    const name = esc(byId[id].name), wide = byId[id].name.length * 11 + 16;
    const left = Math.min(x - 22, anchor === "middle" ? lx - wide / 2 : lx - 8), right = Math.max(x + 22, anchor === "middle" ? lx + wide / 2 : lx + wide);
    const top = Math.min(y - 22, ly - 24), bottom = Math.max(y + 22, ly + 10);
    return `<a href="#${id}"><title>${name}</title><rect class="hit" x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/>${shape || `<circle class="stop" cx="${x}" cy="${y}" r="13"/>`}<text x="${lx}" y="${ly}" text-anchor="${anchor}">${name}</text></a>`;
  };
  const line = (name, d) => `<path class="line" style="stroke:var(--${name})" d="${d}"/>`;
  const below = (id, x, y) => stop(id, x, y, x, y + 42, "middle");
  const track = "M70 80H380L510 210H800L930 80H1110";
  const wide = `<svg class="wide" viewBox="0 0 1200 420" role="group" aria-label="Map of my projects">
    ${line("desktop", "M70 350H590")}${line("hardware", "M590 210V350")}${line("ai", "M670 80L800 210L940 350H1130")}${line("web", track)}
    <g class="key"><text class="key" x="62" y="52">Web</text><text class="key" x="62" y="322">Desktop</text><text class="key" x="612" y="286">Hardware</text><text class="key" x="1136" y="322" text-anchor="end">AI and vision</text></g>
    ${below("skillex", 200, 80)}${below("rail-games", 1040, 80)}
    ${stop("smart-parking", 590, 210, 590, 180, "middle")}${stop("cybersentinel", 800, 210, 832, 217, "start")}
    ${stop("students", 670, 80, 696, 87, "start")}${below("blades", 950, 350)}${below("plates", 1110, 350)}
    ${below("store", 130, 350)}${below("library", 300, 350)}${below("car-rental", 440, 350)}${below("parking-board", 590, 350)}
    <g><path class="train" d="M-36 -10H27Q38 -10 38 0T27 10H-36Z"/><path class="glass" d="M-29 -5h12v6h-12zM-11 -5h12v6h-12zM7 -5h12v6h-12z"/><animateMotion dur="16s" repeatCount="indefinite" rotate="auto" calcMode="linear" keyPoints="0;1;1;0;0" keyTimes="0;.46;.5;.96;1" path="${track}"/></g></svg>`;
  const X = { ai: 20, web: 46, hardware: 72, desktop: 98 };
  const order = ["students", "blades", "plates", "cybersentinel", "skillex", "rail-games", "smart-parking", "parking-board", "store", "library", "car-rental"];
  const joins = { "parking-board": ["hardware", "desktop"] };
  const rows = order.map((id, i) => {
    const on = (joins[id] || byId[id].lines).map((l) => X[l]), a = Math.min(...on), b = Math.max(...on), y = 24 + i * 50;
    return stop(id, a, y, 128, y + 7, "start", `<rect class="stop" x="${a - 12}" y="${y - 12}" width="${b - a + 24}" height="24" rx="12"/>`);
  });
  const span = (l) => { const at = order.flatMap((id, i) => (joins[id] || byId[id].lines).includes(l) ? [24 + i * 50] : []); return line(l, `M${X[l]} ${at[0]}V${at.at(-1)}`); };
  const tall = `<svg class="tall" viewBox="0 0 340 550" role="group" aria-label="Map of my projects">${Object.keys(X).map(span).join("")}${rows.join("")}</svg>`;
  $("#map").innerHTML = wide + tall;

  /* Projects */
  $("#cards").innerHTML = SITE.projects.map((p, i) => `<article id="${p.id}" data-lines="${p.lines.join(" ")}" class="${p.image ? "pic" : ""}${i ? "" : " big"}" style="--c:var(--${p.lines[0]})">
    ${p.image ? `<img src="images/${p.image}.webp" alt="Screen from ${esc(p.name)}" loading="lazy">` : ""}
    <h3>${esc(p.name)}</h3><p>${esc(p.about)}</p><p class="tools">${p.tools.map(esc).join(", ")}</p>
    <div class="go">${p.live ? `<a href="${esc(p.live)}">Open it</a>` : ""}<a href="${repo(p.code)}">See the code</a></div></article>`).join("");
  const filters = $("#filters");
  filters.innerHTML = `<button type="button" data-line="" aria-pressed="true">All</button>` + Object.entries(SITE.lines).map(([id, name]) =>
    `<button type="button" data-line="${id}" aria-pressed="false"><span class="dot" style="--c:var(--${id})"></span>${esc(name)}</button>`).join("");
  const show = (chosen) => {
    for (const b of filters.children) b.setAttribute("aria-pressed", b.dataset.line === chosen);
    for (const c of $("#cards").children) c.hidden = Boolean(chosen) && !c.dataset.lines.split(" ").includes(chosen);
  };
  filters.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.line); });
  $("#map").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    show("");
    document.querySelectorAll(".seen").forEach((c) => c.classList.remove("seen"));
    const card = document.getElementById(a.getAttribute("href").slice(1));
    card.classList.add("seen");
    card.scrollIntoView();
    card.querySelector(".go a").focus({ preventScroll: true });
  });

  /* Sections that stay hidden until they have something to say */
  const fill = (id, make) => {
    if (!SITE[id].length) return;
    $(`#${id} .rows`).innerHTML = SITE[id].map(make).join("");
    $(`#${id}`).hidden = false;
  };
  const list = (points) => points?.length ? `<ul>${points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  fill("experience", (e) => `<div><small>${esc(e.dates)}<br>${esc(e.place || "")}</small><div><h3>${esc(e.role)}, ${esc(e.company)}</h3>${list(e.points)}</div></div>`);
  fill("hackathons", (h) => `<div><small>${esc(h.date)}</small><div><h3>${esc(h.event)}: ${esc(h.result)}</h3><p>${esc(h.about || "")}</p></div></div>`);
  fill("certificates", (c) => `<div><small>${esc(c.date)}</small><div><h3>${c.link ? `<a href="${esc(c.link)}">${esc(c.name)}</a>` : esc(c.name)}</h3><p>${esc(c.from)}</p></div></div>`);

  /* Tools, GitHub card, contact, menu */
  $("#tools").innerHTML = Object.entries(SITE.tools).map(([group, all]) => `<div><h3>${esc(group)}</h3><ul>${all.map((t) => {
    const [name, file = name.toLowerCase()] = t.split(":");
    return `<li><img src="images/icons/${file}.svg" alt="${esc(name)}" title="${esc(name)}"></li>`;
  }).join("")}</ul></div>`).join("");
  const stats = $("#stats");
  stats.addEventListener("error", () => { stats.src = "images/stats.svg"; }, { once: true });
  stats.src = SITE.stats;
  const mail = $("#mail");
  mail.textContent = SITE.email; mail.href = `mailto:${SITE.email}`;
  $("#copy").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(SITE.email); e.target.textContent = "Copied"; }
    catch { getSelection().selectAllChildren(mail); e.target.textContent = "Selected, now copy"; }
    setTimeout(() => { e.target.textContent = "Copy address"; }, 2500);
  });
  $("#links").innerHTML = SITE.links.map(([name, url]) => `<li><a href="${esc(url)}">${esc(name)}</a></li>`).join("") + (SITE.resume ? `<li><a href="${esc(SITE.resume)}">Resume</a></li>` : "");
  $("#nav").innerHTML = ["experience", "projects", "hackathons", "certificates", "about", "contact"].filter((id) => !$(`#${id}`).hidden)
    .map((id) => `<a href="#${id}">${id[0].toUpperCase() + id.slice(1)}</a>`).join("") + (SITE.resume ? `<a href="${esc(SITE.resume)}">Resume</a>` : "");
}
