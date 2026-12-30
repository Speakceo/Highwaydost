(function () {
  const t = window.dostText;
  function localized(render) {
    render();
    window.addEventListener("dost:language", render);
  }
  // A status can be replaced repeatedly; only re-render its latest message.
  const messages = new Map();
  function message(node, render) {
    messages.set(node, render);
    render();
  }
  window.addEventListener("dost:language", () => messages.forEach(render => render()));

  const dhabas = [
    {
      id: "sai-prasad", state: "Maharashtra", image: "deccan", name: "Sai Prasad Dhaba", highway: "NH48", city: "Khed", km: 42,
      food: 4.7, washroom: 4.6, service: 4.5, thali: true, parking: "Car + truck",
      washroomTag: "Clean washroom", offer: "Free buttermilk with thali",
      hours: "6:00 am – 11:00 pm", landmark: "After the Khed toll, left side toward Satara",
      menu: ["Highway thali", "Misal pav", "Masala chai", "Buttermilk"]
    },
    {
      id: "datta", state: "Maharashtra", image: "truckstop", name: "Datta Dhaba", highway: "NH48", city: "Shirwal", km: 68,
      food: 4.5, washroom: 4.2, service: 4.4, thali: true, parking: "Truck parking",
      washroomTag: "Washroom", offer: "Highway Thali of the Day",
      hours: "5:30 am – 11:30 pm", landmark: "Shirwal bypass, truck bay on the Pune–Satara side",
      menu: ["Highway thali", "Dal fry", "Jeera rice", "Cutting chai"]
    },
    {
      id: "midway", state: "Maharashtra", image: "deccan", name: "Hotel Midway", highway: "NH48", city: "Satara", km: 112,
      food: 4.3, washroom: 4.8, service: 4.6, thali: false, parking: "Car + bus",
      washroomTag: "Family washroom", offer: "Filter coffee combo",
      hours: "7:00 am – 10:30 pm", landmark: "Satara entry, family parking near the bus bay",
      menu: ["Veg thali", "Poha", "Filter coffee", "Masala dosa"]
    },
    {
      id: "gtk", state: "Haryana", image: "north", name: "Grand Trunk Kitchen", highway: "NH44", city: "Murthal", km: 48,
      food: 4.8, washroom: 4.4, service: 4.7, thali: true, parking: "Car parking",
      washroomTag: "Clean washroom", offer: "Aloo paratha breakfast",
      hours: "5:00 am – midnight", landmark: "Murthal stretch, northbound after the food court lights",
      menu: ["Aloo paratha", "Curd", "Highway thali", "Lassi"]
    },
    {
      id: "krishna", state: "Telangana", image: "south", name: "Krishna Dhaba", highway: "NH65", city: "Suryapet", km: 136,
      food: 4.4, washroom: 4.1, service: 4.3, thali: true, parking: "Truck parking",
      washroomTag: "Washroom", offer: "Andhra highway meals",
      hours: "6:00 am – 11:00 pm", landmark: "Suryapet highway, truck parking behind the kitchen",
      menu: ["Andhra meals", "Gongura pappu", "Curd rice", "Filter coffee"]
    }
  ];

  const network = window.dostData || { states: {}, dhabas: [], routes: [] };
  // Spread the original stops through the first page so neighbouring cards differ.
  const originals = dhabas.splice(0);
  dhabas.push(...network.dhabas);
  originals.forEach((d, i) => dhabas.splice(i * 3, 0, d));
  const routes = network.routes;
  const stateNames = Object.keys(network.states);
  const roadOrder = (a, b) => a.localeCompare(b, "en", { numeric: true });

  function roadsIn(state) {
    const entry = network.states[state];
    if (!entry) return [];
    return entry[2].split(" ").filter(Boolean).concat(entry[3]);
  }

  // "nh 48", "NH-48" and "48" all become NH48; other roads keep the owner's wording.
  function normalizeRoad(value) {
    const text = String(value || "").trim().replace(/\s+/g, " ");
    const match = text.match(/^(?:(n\.?\s?h|s\.?\s?h|ne)\.?\s*[-–]?\s*)?(\d{1,4})\s*([a-z]{0,3})$/i);
    if (!match) return text;
    return (match[1] || "NH").replace(/[.\s]/g, "").toUpperCase() + Number(match[2]) + match[3].toUpperCase();
  }

  const sampleComplaints = [
    { id: "c1", text: "Washroom soap was empty after lunch.", open: true },
    { id: "c2", text: "Thali arrived cooler than the last visit.", open: true },
    { id: "c3", text: "Truck bay was full around 1 pm.", open: true }
  ];

  const walletKey = "highwayDostWallet";
  const ownerKey = "highwayDostOwner";
  const guideKey = "highwayDostGuide";

  function wallet() {
    try {
      const data = JSON.parse(localStorage.getItem(walletKey)) || {};
      return {
        stamps: Array.isArray(data.stamps) ? data.stamps : [],
        points: Number(data.points) || 0,
        chai: Number(data.chai) || 0,
        ratings: Array.isArray(data.ratings) ? data.ratings : [],
        redeemed: Boolean(data.redeemed)
      };
    } catch (e) {
      return { stamps: [], points: 0, chai: 0, ratings: [], redeemed: false };
    }
  }

  function saveWallet(data) {
    localStorage.setItem(walletKey, JSON.stringify(data));
  }

  function owner() {
    try {
      return JSON.parse(localStorage.getItem(ownerKey)) || null;
    } catch (e) {
      return null;
    }
  }

  function saveOwner(data) {
    localStorage.setItem(ownerKey, JSON.stringify(data));
  }

  function guide() {
    try {
      return JSON.parse(sessionStorage.getItem(guideKey)) || { role: "", done: [] };
    } catch (e) {
      return { role: "", done: [] };
    }
  }

  function saveGuide(data) {
    sessionStorage.setItem(guideKey, JSON.stringify(data));
  }

  // An application saved on this device becomes its own listing on the chosen road.
  const applied = owner();
  if (applied && applied.listingId === "my-dhaba" && applied.dhaba) {
    const entry = network.states[applied.state];
    dhabas.unshift({
      id: "my-dhaba", own: true, name: applied.dhaba, highway: applied.highway, city: applied.city,
      state: applied.state || "", km: 40, food: 0, washroom: 0, service: 0, thali: Boolean(applied.thali),
      parking: applied.parking, washroomTag: applied.washroom, offer: "No offer posted yet",
      hours: "To be confirmed", landmark: "On {road} near {town}", menu: ["Highway thali", "Masala chai"],
      image: entry ? entry[1] : "north"
    });
  }
  const rated = dhabas.filter(d => !d.own);
  const index = new Map(dhabas.map(d => [d.id, d]));

  function score(d) {
    return ((d.food + d.washroom + d.service) / 3).toFixed(1);
  }

  function scoreLabel(d) {
    return d.own ? t("New") : score(d);
  }

  function byId(id) {
    return index.get(id);
  }

  function liveName(d) {
    const saved = owner();
    if (saved && saved.listingId === d.id && saved.dhaba) return saved.dhaba;
    return d.name;
  }

  function liveOffer(d) {
    const saved = owner();
    if (saved && saved.listingId === d.id && saved.offer) return t(saved.offer);
    return t(d.offer, d.offerDish ? { dish: t(d.offerDish) } : undefined);
  }

  function liveMenu(d) {
    const saved = owner();
    if (saved && saved.listingId === d.id && Array.isArray(saved.menu) && saved.menu.length) return saved.menu;
    return d.menu;
  }

  function photo(d, small) {
    return `assets/img/dhabas/${d.image || "north"}${small ? "-sm" : ""}.webp`;
  }

  function place(d) {
    return [t(d.city), d.state && d.state !== d.city ? t(d.state) : ""].filter(Boolean).join(", ");
  }

  function fillSelect(select, first, values, keep) {
    const chosen = keep === undefined ? select.value : keep;
    select.innerHTML = `<option value="${first[0]}">${escapeHtml(t(first[1]))}</option>`
      + values.map(v => `<option value="${escapeHtml(v)}">${escapeHtml(t(v))}</option>`).join("");
    select.value = values.includes(chosen) ? chosen : first[0];
  }

  function byLabel(a, b) {
    return t(a).localeCompare(t(b), document.documentElement.lang);
  }

  function icon(name) {
    return `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function mapsUrl(d) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(["dhaba", d.city, d.state, d.highway].filter(Boolean).join(" "));
  }

  const params = new URLSearchParams(location.search);

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const screens = document.querySelector(".screen-switch");
  if (screens) {
    const controls = screens.querySelectorAll("button");
    controls.forEach(function (button) {
      button.addEventListener("click", function () {
        controls.forEach(function (control) {
          const selected = control === button;
          control.setAttribute("aria-pressed", String(selected));
          document.getElementById(control.getAttribute("aria-controls")).hidden = !selected;
        });
      });
    });
    screens.hidden = false;
  }

  const header = document.querySelector(".top");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSelector = ".close, .feature-columns article, .paths article, .dhaba-card, .passport, .panel, .board-wrap, .journey article, .desk-preview, .faq-item, .role-card, .feature-tile, .kit-step, .menu-list li, .note-card";
  let revealObserver = null;
  function revealIfVisible(el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 40) {
      el.classList.add("is-in");
      if (revealObserver) revealObserver.unobserve(el);
      return true;
    }
    return false;
  }
  function observeReveals(root) {
    const scope = root || document;
    const nodes = scope.querySelectorAll(revealSelector);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) { el.classList.add("reveal", "is-in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    }
    nodes.forEach(function (el, i) {
      if (el.classList.contains("is-in")) return;
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      if (!revealIfVisible(el)) revealObserver.observe(el);
    });
  }
  observeReveals();
  window.addEventListener("scroll", function () {
    document.querySelectorAll(".reveal:not(.is-in)").forEach(revealIfVisible);
  }, { passive: true });

  function renderPassport(root) {
    if (!root) return;
    const data = wallet();
    const remaining = 5 - data.stamps.length;
    root.querySelector("[data-points]").textContent = String(data.points);
    root.querySelector("[data-chai]").textContent = remaining <= 0
      ? t(data.redeemed ? "Preview chai marked as used" : "Free chai unlocked")
      : t(remaining === 1 ? "1 stop to free chai" : "{n} stops to free chai", {n: remaining});
    const stamps = root.querySelector("[data-stamps]");
    stamps.innerHTML = [0, 1, 2, 3, 4].map(function (i) {
      const id = data.stamps[i];
      const dhaba = id ? byId(id) : null;
      return dhaba
        ? `<div class="stamp on" role="img" title="${t(dhaba.name)}" aria-label="${t("Stamp from {name}", {name: t(dhaba.name)})}">${icon("shield")}</div>`
        : `<div class="stamp">${i + 1}</div>`;
    }).join("");
    const cities = data.stamps.slice(0, 5).map(byId).filter(Boolean).map(d => t(d.city));
    if (cities.length) {
      const route = document.createElement("span");
      route.className = "stamp-route";
      route.textContent = cities.join(" · ");
      stamps.appendChild(route);
    }
  }

  localized(() => document.querySelectorAll("[data-passport]").forEach(renderPassport));

  function cardHtml(d, extra) {
    return `<article class="dhaba-card">
      <a class="stop-cover" href="dhaba.html?id=${d.id}" tabindex="-1" aria-hidden="true">
        <img src="${photo(d, true)}" width="640" height="480" loading="lazy" alt="">
        <span>${icon("pin")}${escapeHtml(t(d.city))} · ${escapeHtml(t(d.highway))}${extra || ""}</span>
        <b class="score">${icon("star")}${scoreLabel(d)}</b>
      </a>
      <div class="stop-info">
        <h3><a href="dhaba.html?id=${d.id}">${escapeHtml(t(liveName(d)))}</a>${icon("shield")}</h3>
        <small>${escapeHtml(t(d.state))}</small>
        <div class="chips">
          <span class="chip good">${t(d.washroomTag)}</span>
          <span class="chip">${t(d.parking)}</span>
          ${d.thali ? '<span class="chip award">' + t("Highway thali") + '</span>' : ""}
        </div>
        <p>${icon("meal")}${escapeHtml(liveOffer(d))}</p>
        <a class="text-link" href="dhaba.html?id=${d.id}">${t("Open listing")} ${icon("arrow")}</a>
      </div>
    </article>`;
  }

  const discover = document.querySelector("[data-discover]");
  if (discover) {
    const list = discover.querySelector("[data-dhaba-list]");
    const filters = discover.querySelector(".filters");
    const highway = filters.querySelector("[name='highway']");
    const state = filters.querySelector("[name='state']");
    const thali = filters.querySelector("[name='thali']");
    const truck = filters.querySelector("[name='truck']");
    const clean = filters.querySelector("[name='clean']");
    const query = filters.querySelector("[name='q']");
    const from = discover.querySelector("[name='from']");
    const to = discover.querySelector("[name='to']");
    const routeNote = discover.querySelector("[data-route-note]");
    const more = discover.querySelector("[data-more]");
    const pageSize = 12;
    let shown = pageSize;
    let rows = [];
    let current = null;

    const starts = [...new Set(routes.flatMap(r => [r.from, r.to]))];
    function ends(start) {
      if (!start) return starts;
      return [...new Set(routes.flatMap(r => r.from === start ? [r.to] : r.to === start ? [r.from] : []))];
    }
    function fillRoutes(a, b) {
      fillSelect(from, ["", "Any start"], starts.slice().sort(byLabel), a);
      fillSelect(to, ["", "Any end"], ends(from.value).slice().sort(byLabel), b);
    }
    function fillFilters(st, road) {
      fillSelect(state, ["all", "All states"], stateNames.slice().sort(byLabel), st);
      const roads = [...new Set(dhabas.filter(d => state.value === "all" || d.state === state.value).map(d => d.highway))];
      if (road && road !== "all" && !roads.includes(road)) roads.push(road);
      fillSelect(highway, ["all", "All highways"], roads.sort(roadOrder), road);
    }

    thali.checked = params.get("thali") === "1";
    if (params.get("q")) query.value = params.get("q");
    fillRoutes(params.get("from") || "", params.get("to") || "");
    fillFilters(params.get("state") || "all", params.get("highway") ? normalizeRoad(params.get("highway")) : "all");

    function activeRoute() {
      if (!from.value || !to.value) return null;
      return routes.find(function (route) {
        return (route.from === from.value && route.to === to.value)
          || (route.from === to.value && route.to === from.value);
      }) || null;
    }

    function distance(d) {
      return " · " + t("{n} km", { n: from.value === current.to ? current.km - d.km : d.km });
    }

    function render(start) {
      const html = rows.slice(start, shown).map(d => cardHtml(d, current ? distance(d) : "")).join("");
      if (start) list.insertAdjacentHTML("beforeend", html);
      else list.innerHTML = html;
      more.hidden = shown >= rows.length;
      more.textContent = t("Show more stops ({n} left)", { n: rows.length - shown });
      observeReveals(list);
    }

    function joinLink() {
      const link = new URLSearchParams();
      if (state.value !== "all") link.set("state", state.value);
      const typed = normalizeRoad(query.value);
      if (highway.value !== "all") link.set("highway", highway.value);
      else if (/^(NH|SH|NE)\d/.test(typed)) link.set("highway", typed);
      else if (query.value.trim()) link.set("city", query.value.trim());
      return "join.html" + (link.toString() ? "?" + link : "");
    }

    function paint() {
      current = activeRoute();
      const q = query.value.trim().toLowerCase();
      const road = normalizeRoad(q).toLowerCase();
      const exactRoad = /^(nh|sh|ne)\d/.test(road);
      const matches = d => (state.value === "all" || d.state === state.value)
        && (current || highway.value === "all" || d.highway === highway.value)
        && (!thali.checked || d.thali)
        && (!truck.checked || /truck/i.test(d.parking))
        && (!clean.checked || d.washroomTag === "Clean washroom")
        && (!q || (exactRoad ? d.highway.toLowerCase() === road
          : [d.name, liveName(d), d.city, d.state, d.highway, t(d.city), t(d.state), t(d.highway), t(liveName(d)),
            ...d.menu, ...d.menu.map(m => t(m))].join(" ").toLowerCase().includes(q)));
      if (current) {
        const order = current.stops.slice();
        if (from.value === current.to) order.reverse();
        rows = order.map(byId).filter(matches);
      } else {
        rows = dhabas.filter(matches);
      }
      routeNote.textContent = current
        ? t("Preview stops ahead from {from} to {to} on {road}.", {from: t(from.value), to: t(to.value), road: t(current.highway)})
        : t("Choose a sample route to see stops ahead, or browse every preview listing.");
      discover.querySelector("[data-result-count]").textContent = t(rows.length === 1 ? "1 preview stop" : "{n} preview stops", {n: rows.length});
      if (revealObserver) list.querySelectorAll(".dhaba-card").forEach(el => revealObserver.unobserve(el));
      render(0);
      if (!rows.length) {
        list.innerHTML = `<div class="empty"><p>${t("No preview stops match. Choose another highway, route or clear the filters.")}</p>
          <a class="btn" href="${escapeHtml(joinLink())}">${t("List a dhaba here")} ${icon("arrow")}</a></div>`;
      }
    }
    function refresh() { shown = pageSize; paint(); }
    function leaveRoute() { fillRoutes("", ""); }

    more.addEventListener("click", () => {
      const start = shown;
      shown += pageSize;
      render(start);
      list.children[start]?.querySelector("h3 a")?.focus({ preventScroll: true });
    });
    filters.addEventListener("change", event => {
      // The search field already renders on input. Replacing its results on
      // blur would remove the listing link between pointerdown and click.
      if (event.target === query) return;
      if (event.target === state) { leaveRoute(); fillFilters(state.value, "all"); }
      if (event.target === highway) leaveRoute();
      refresh();
    });
    query.addEventListener("input", refresh);
    function routeChanged() {
      fillFilters("all", activeRoute()?.highway || "all");
      refresh();
    }
    discover.querySelector("[data-route]").addEventListener("submit", function (event) {
      event.preventDefault();
      refresh();
    });
    from.addEventListener("change", () => {
      const options = ends(from.value);
      fillRoutes(from.value, from.value && options.length === 1 ? options[0] : to.value);
      routeChanged();
    });
    to.addEventListener("change", () => {
      if (!from.value && to.value) {
        const options = ends(to.value);
        if (options.length === 1) fillRoutes(options[0], to.value);
      }
      routeChanged();
    });
    filters.querySelector("[data-clear]").addEventListener("click", function () {
      thali.checked = truck.checked = clean.checked = false;
      query.value = "";
      leaveRoute();
      fillFilters("all", "all");
      refresh();
    });
    localized(() => {
      fillRoutes(from.value, to.value);
      fillFilters(state.value, highway.value);
      paint();
    });
  }

  const board = document.querySelector("[data-leaderboard]");
  if (board) {
    const sort = document.querySelector("[name='sort']");
    const state = document.querySelector("[name='state']");
    const more = document.querySelector("[data-more]");
    const categories = ["food", "washroom", "service"];
    let shown = 20;
    if (categories.includes(params.get("sort"))) sort.value = params.get("sort");
    function rankStops() {
      const key = sort.value;
      const value = d => key === "score" ? Number(score(d)) : d[key];
      const rows = rated.filter(d => state.value === "all" || d.state === state.value).sort((a,b) => value(b) - value(a));
      let rank = 1;
      board.innerHTML = rows.slice(0, shown).map(function (d, i) {
        if (i && value(d) !== value(rows[i - 1])) rank = i + 1;
        const cells = categories.map(category =>
          `<td class="${category === key ? "selected" : ""}" data-label="${t(category[0].toUpperCase() + category.slice(1))}">${d[category].toFixed(1)}</td>`
        ).join("");
        return `<tr>
          <td><span class="rank" data-rank="${rank}">${rank}</span></td>
          <td><a href="dhaba.html?id=${d.id}">${escapeHtml(t(liveName(d)))}</a><small>${place(d)} · ${t(d.highway)}</small></td>
          ${cells}
          <td><span class="score">${icon("star")}${score(d)}</span></td>
        </tr>`;
      }).join("");
      more.hidden = shown >= rows.length;
      more.textContent = t("Show more stops ({n} left)", { n: rows.length - shown });
    }
    [sort, state].forEach(el => el.addEventListener("change", () => { shown = 20; rankStops(); }));
    more.addEventListener("click", () => { shown += 20; rankStops(); });
    localized(() => {
      fillSelect(state, ["all", "All states"], stateNames.slice().sort(byLabel));
      rankStops();
    });
    const cleanest = rated.slice().sort(function (a, b) { return b.washroom - a.washroom; })[0];
    const cleanEl = document.querySelector("[data-cleanest]");
    localized(() => { cleanEl.textContent = t(cleanest.name) + " · " + t("washroom") + " " + cleanest.washroom.toFixed(1); });
  }

  const listing = document.querySelector("[data-listing]");
  if (listing) {
    const dhaba = byId(params.get("id") || "sai-prasad") || byId("sai-prasad");
    const savedOwner = owner();
    const named = savedOwner && savedOwner.listingId === dhaba.id && savedOwner.dhaba ? savedOwner : null;
    localized(() => {
      listing.querySelector("[data-name]").textContent = named ? t(named.dhaba) : t(dhaba.name);
      listing.querySelector("[data-meta]").textContent = (named && !dhaba.own ? named.highway + " · " + t(named.city) : t(dhaba.highway) + " · " + place(dhaba)) + " · " + t("Sample listing");
      listing.querySelector("[data-score]").innerHTML = icon("star") + scoreLabel(dhaba);
      listing.querySelector("[data-offer]").textContent = liveOffer(dhaba);
      listing.querySelector("[data-hours]").textContent = t(dhaba.hours);
      listing.querySelector("[data-landmark]").textContent = t(dhaba.landmark, { road: t(dhaba.highway), town: t(dhaba.city) });
      listing.querySelector("[data-food]").textContent = dhaba.own ? "–" : dhaba.food.toFixed(1);
      listing.querySelector("[data-wash]").textContent = dhaba.own ? "–" : dhaba.washroom.toFixed(1);
      listing.querySelector("[data-service]").textContent = dhaba.own ? "–" : dhaba.service.toFixed(1);
      listing.querySelector("[data-chips]").innerHTML =
        `<span class="chip good">${t(dhaba.washroomTag)}</span><span class="chip">${t(dhaba.parking)}</span>`
        + (dhaba.thali ? '<span class="chip award">' + t("Highway thali") + '</span>' : "");
      listing.querySelector("[data-menu]").innerHTML = liveMenu(dhaba).map(function (item) {
        return `<li>${icon("meal")}<span>${escapeHtml(t(item))}</span></li>`;
      }).join("");
    });
    listing.querySelectorAll("[data-qr]").forEach(function (link) {
      link.href = "scan.html?dhaba=" + dhaba.id;
    });
    listing.querySelector("[data-map]").href = mapsUrl(dhaba);
    const cover = listing.querySelector("[data-cover] img");
    if (cover) cover.src = photo(dhaba);
    const nearby = listing.querySelector("[data-nearby]");
    if (nearby) {
      const others = rated.filter(d => d.id !== dhaba.id && d.state === dhaba.state)
        .sort((a, b) => (b.highway === dhaba.highway) - (a.highway === dhaba.highway)).slice(0, 3);
      nearby.hidden = !others.length;
      nearby.querySelector("[data-nearby-all]").href = "discover.html?state=" + encodeURIComponent(dhaba.state);
      localized(() => {
        nearby.querySelector("[data-nearby-list]").innerHTML = others.map(d => cardHtml(d)).join("");
        observeReveals(nearby);
      });
    }
    const alertBtn = listing.querySelector("[data-alert]");
    const alertBox = listing.querySelector("[data-alert-box]");
    if (alertBtn && alertBox) {
      alertBtn.addEventListener("click", function () {
        alertBox.hidden = false;
        message(alertBox, () => {
          alertBox.textContent = t("Preview alert: {name} is about {n} km ahead on {road}.", {
            name: t(liveName(dhaba)), n: Math.min(12, Math.max(4, Math.round(dhaba.km / 10))), road: t(dhaba.highway)
          }) + " " + t(dhaba.washroomTag) + " · " + t(dhaba.parking) + ".";
        });
      });
    }
  }

  const scan = document.querySelector("[data-scan]");
  if (scan) {
    const dhaba = byId(params.get("dhaba") || "sai-prasad") || byId("sai-prasad");
    localized(() => {
      scan.querySelector("[data-dhaba-name]").textContent = t(liveName(dhaba));
      scan.querySelector("[data-dhaba-meta]").textContent = t(dhaba.highway) + " · " + place(dhaba) + " · " + t("Sample listing");
      const snap = scan.querySelector("[data-scan-offer]");
      if (snap) snap.textContent = liveOffer(dhaba);
    });
    const listingLink = scan.querySelector("[data-listing-link]");
    if (listingLink) listingLink.href = "dhaba.html?id=" + dhaba.id;
    const ratings = { food: 0, washroom: 0, service: 0 };
    scan.querySelectorAll("[data-rate]").forEach(function (group) {
      const key = group.getAttribute("data-rate");
      group.querySelectorAll("button").forEach(function (button) {
        button.addEventListener("click", function () {
          ratings[key] = Number(button.getAttribute("data-value"));
          group.querySelectorAll("button").forEach(function (other) {
            other.setAttribute("aria-pressed", other === button ? "true" : "false");
            other.classList.toggle("filled", Number(other.dataset.value) <= ratings[key]);
          });
        });
      });
    });
    scan.querySelector("[data-scan-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      const status = scan.querySelector("[data-scan-status]");
      if (!ratings.food || !ratings.washroom || !ratings.service) {
        status.hidden = false;
        status.className = "status error";
        message(status, () => { status.textContent = t("Rate food, washroom, and service before you collect the stamp."); });
        return;
      }
      const data = wallet();
      const newStamp = !data.stamps.includes(dhaba.id);
      if (newStamp) data.stamps.push(dhaba.id);
      data.points += 20;
      const noteField = scan.querySelector("[name='note']");
      data.ratings.push({ id: dhaba.id, food: ratings.food, washroom: ratings.washroom, service: ratings.service, note: noteField ? noteField.value.trim() : "" });
      if (data.stamps.length >= 5 && data.chai === 0) data.chai = 1;
      saveWallet(data);
      const open = rated.filter(d => !data.stamps.includes(d.id));
      const next = open.find(d => d.highway === dhaba.highway && d.state === dhaba.state) || open.find(d => d.state === dhaba.state) || open[0];
      status.hidden = false;
      status.className = "status ok";
      message(status, () => {
        status.innerHTML = (newStamp ? t("Stamp collected at {name}.", {name: escapeHtml(t(liveName(dhaba)))}) : t("Rating saved. You already have this stamp."))
          + " " + t("+20 points.") + (data.chai && !data.redeemed ? " " + t("Free chai unlocked in your preview wallet.") : "")
          + " " + (next ? `${t("Next preview stop:")} <a href="dhaba.html?id=${next.id}">${t(next.name)}</a>.` : t("You have visited every preview stop."));
      });
      renderPassport(scan.querySelector("[data-passport]"));
    });
  }

  const walletPage = document.querySelector("[data-wallet-page]");
  if (walletPage) {
    const data = wallet();
    const history = walletPage.querySelector("[data-history]");
    if (history) localized(() => {
      history.innerHTML = data.ratings.length
        ? data.ratings.slice().reverse().map(function (row) {
          const dhaba = byId(row.id);
          return `<li><strong>${t(dhaba ? dhaba.name : "Preview stop")}</strong><span>${t("Food")} ${row.food} · ${t("Washroom")} ${row.washroom} · ${t("Service")} ${row.service}</span>${row.note ? "<em>" + escapeHtml(row.note) + "</em>" : ""}</li>`;
        }).join("")
        : `<li>${t("No preview ratings yet. Scan a table QR to start your wallet.")}</li>`;
    });
    const redeem = walletPage.querySelector("[data-redeem]");
    const redeemStatus = walletPage.querySelector("[data-redeem-status]");
    if (redeem) {
      redeem.hidden = data.chai < 1 || data.redeemed;
      redeem.addEventListener("click", function () {
        const next = wallet();
        next.redeemed = true;
        saveWallet(next);
        redeem.hidden = true;
        if (redeemStatus) {
          redeemStatus.hidden = false;
          redeemStatus.className = "status ok";
          message(redeemStatus, () => { redeemStatus.textContent = t("Preview chai marked as used on this device. It cannot be redeemed at a real dhaba."); });
        }
        document.querySelectorAll("[data-passport]").forEach(renderPassport);
      });
    }
  }

  function showStep(form, step) {
    form.querySelectorAll("[data-step]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-step") !== String(step);
    });
    form.querySelectorAll("[data-step-label]").forEach(function (label) {
      label.classList.toggle("on", label.getAttribute("data-step-label") === String(step));
    });
  }

  document.querySelectorAll("[data-join-form]").forEach(function (form) {
    const plan = new URLSearchParams(location.search).get("plan");
    if (Array.from(form.plan.options).some(option => option.value === plan)) {
      form.plan.value = plan;
    }
    // Use the localized validation messages even when the browser UI is English.
    form.noValidate = true;
    form.phone.addEventListener("input", () => {
      form.phone.value = form.phone.value.replace(/[०-९૦-૯]/g, digit =>
        String(digit.charCodeAt(0) - (digit >= "૦" ? 0x0ae6 : 0x0966)));
    });
    const roadList = form.querySelector("#road-options");
    const roadHelp = form.querySelector("[data-road-help]");
    const roadMap = new Map();
    function fillRoads() {
      const roads = form.state.value ? roadsIn(form.state.value)
        : [...new Set(stateNames.flatMap(roadsIn).filter(r => r.startsWith("NH")))].sort(roadOrder);
      roadMap.clear();
      roadList.innerHTML = roads.map(r => {
        roadMap.set(t(r).toLowerCase(), r);
        return `<option value="${escapeHtml(t(r))}"></option>`;
      }).join("");
      roadHelp.textContent = form.state.value && !roads.length
        ? t("Type the name of the road your dhaba is on.")
        : t("Pick a national highway or expressway, or type any state highway or road.");
    }
    function chosenRoad() {
      const text = form.highway.value.trim();
      return roadMap.get(text.toLowerCase()) || normalizeRoad(text);
    }
    localized(() => {
      const road = chosenRoad();
      fillSelect(form.state, ["", "Choose state"], stateNames.slice().sort(byLabel));
      fillRoads();
      form.highway.value = t(road);
    });
    if (stateNames.includes(params.get("state"))) { form.state.value = params.get("state"); fillRoads(); }
    if (params.get("highway")) form.highway.value = t(normalizeRoad(params.get("highway"))).slice(0, 80);
    if (params.get("city")) form.city.value = params.get("city").slice(0, 80);
    form.state.addEventListener("change", fillRoads);
    let step = 1;
    showStep(form, step);
    form.querySelectorAll("[data-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        const status = form.querySelector("[data-form-status]");
        const errors = [];
        if (step === 1) {
          if (!form.dhaba.value.trim()) errors.push("Enter the dhaba name.");
          if (!form.state.value) errors.push("Choose your state.");
      if (!form.highway.value.trim()) errors.push("Enter your highway or road.");
          if (!/^[6-9]\d{9}$/.test(form.phone.value.trim())) errors.push("Enter a 10-digit Indian mobile number.");
        }
        if (errors.length) {
          status.hidden = false;
          status.className = "status error";
          message(status, () => { status.textContent = errors.map(key => t(key)).join(" "); });
          return;
        }
        status.hidden = true;
        step += 1;
        if (step === 3) {
          const review = form.querySelector("[data-review]");
          message(review, () => {
            const facilities = [form.parking.value, form.washroom.value];
            if (form.thali.checked) facilities.push("Highway thali");
            review.innerHTML =
              "<p><strong>" + escapeHtml(form.dhaba.value.trim()) + "</strong></p>"
              + "<p>" + [t(chosenRoad()), form.city.value.trim(), t(form.state.value)].filter(Boolean).map(escapeHtml).join(" · ") + "</p>"
              + "<p>" + escapeHtml(form.phone.value.trim()) + "</p>"
              + "<p>" + facilities.map(key => escapeHtml(t(key))).join(" · ") + "</p>"
              + "<p>" + escapeHtml(form.plan.selectedOptions[0].text) + "</p>";
          });
        }
        showStep(form, step);
      });
    });
    form.querySelectorAll("[data-back]").forEach(function (button) {
      button.addEventListener("click", function () {
        step = Math.max(1, step - 1);
        showStep(form, step);
      });
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (step < 3) {
        form.querySelector(`[data-step="${step}"] [data-next]`).click();
        return;
      }
      const status = form.querySelector("[data-form-status]");
      const errors = [];
      if (!form.dhaba.value.trim()) errors.push("Enter the dhaba name.");
      if (!form.state.value) errors.push("Choose your state.");
      if (!form.highway.value.trim()) errors.push("Enter your highway or road.");
      if (!/^[6-9]\d{9}$/.test(form.phone.value.trim())) errors.push("Enter a 10-digit Indian mobile number.");
      if (!form.agree.checked) errors.push("Confirm Highway Dost membership for this dhaba.");
      if (errors.length) {
        status.hidden = false;
        status.className = "status error";
        message(status, () => { status.textContent = errors.map(key => t(key)).join(" "); });
        return;
      }
      saveOwner({
        listingId: "my-dhaba",
        plan: form.plan.value,
        dhaba: form.dhaba.value.trim(),
        highway: chosenRoad(),
        state: form.state.value,
        city: form.city.value.trim() || "Highway stop",
        phone: form.phone.value.trim(),
        parking: form.parking.value,
        washroom: form.washroom.value,
        thali: form.thali.checked,
        offer: "",
        menu: ["Highway thali", "Masala chai"],
        kit: { badge: false, menu: false, qr: false, offer: false },
        geofence: true,
        complaints: sampleComplaints.map(function (item) { return Object.assign({}, item); }),
        verified: false
      });
      status.hidden = false;
      status.className = "status ok";
      message(status, () => {
        status.innerHTML = t("Your details look complete. This preview saved them on this device and hasn’t sent an application or taken payment.")
          + ` <a href="kit.html">${t("Continue to kit setup")}</a>`;
      });
    });
  });

  const contact = document.querySelector("[data-contact-form]");
  if (contact) {
    contact.noValidate = true;
    contact.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = contact.querySelector("[data-contact-status]");
      const fields = new FormData(contact);
      if (!fields.get("name").trim() || !fields.get("role") || !fields.get("message").trim()) {
        status.hidden = false;
        status.className = "status error";
        message(status, () => { status.textContent = t("Add your name, role, and message."); });
        return;
      }
      status.hidden = false;
      status.className = "status ok";
      message(status, () => { status.textContent = fields.get("name").trim() + " · " + t(fields.get("role")) + " — " + fields.get("message").trim() + " " + t("(Preview only, not sent.)"); });
    });
  }

  function currentOwner() {
    const saved = owner();
    if (saved) return saved;
    return {
      listingId: "sai-prasad",
      dhaba: "Sai Prasad Dhaba",
      highway: "NH48",
      city: "Khed, Maharashtra",
      parking: "Car + truck parking",
      washroom: "Clean washroom",
      thali: true,
      offer: "Free buttermilk with thali",
      menu: byId("sai-prasad").menu.slice(),
      kit: { badge: true, menu: true, qr: true, offer: true },
      geofence: true,
      complaints: sampleComplaints.map(function (item) { return Object.assign({}, item); }),
      verified: true,
      sample: true
    };
  }

  const ownerListing = currentOwner().listingId || "sai-prasad";
  document.querySelectorAll("[data-kit] a[href*='sai-prasad'], [data-dashboard] a[href*='sai-prasad']").forEach(link => {
    link.href = link.getAttribute("href").replace("sai-prasad", ownerListing);
  });

  const kit = document.querySelector("[data-kit]");
  if (kit) {
    const data = currentOwner();
    function paintKit() {
      kit.querySelector("[data-kit-name]").textContent = t(data.dhaba);
      const latest = currentOwner();
      kit.querySelectorAll("[data-kit-item]").forEach(function (box) {
        const key = box.getAttribute("data-kit-item");
        box.checked = Boolean(latest.kit && latest.kit[key]);
      });
      const done = ["badge", "menu", "qr", "offer"].filter(function (key) { return latest.kit && latest.kit[key]; }).length;
      kit.querySelector("[data-kit-progress]").textContent = t("{n} of 4 kit steps ready", {n: done});
    }
    kit.querySelectorAll("[data-kit-item]").forEach(function (box) {
      box.addEventListener("change", function () {
        const latest = owner() || currentOwner();
        latest.kit = latest.kit || {};
        latest.kit[box.getAttribute("data-kit-item")] = box.checked;
        latest.sample = false;
        saveOwner(latest);
        paintKit();
      });
    });
    localized(paintKit);
  }

  const dash = document.querySelector("[data-dashboard]");
  if (dash) {
    let data = currentOwner();
    const banner = dash.querySelector(".listing-banner");
    if (banner && byId(data.listingId)) banner.style.backgroundImage = `linear-gradient(90deg,#1d0f07e8,#21100450), url("${photo(byId(data.listingId), true)}")`;
    function persist() {
      data.sample = false;
      saveOwner(data);
    }
    function paintDash() {
      dash.querySelector("[data-dash-name]").textContent = t(data.dhaba);
      dash.querySelector("[data-dash-meta]").textContent = [t(data.highway), t(data.city), data.state ? t(data.state) : ""].filter(Boolean).join(" · ");
      dash.querySelector("[data-dash-chips]").innerHTML = `<span class="chip good">${escapeHtml(t(data.washroom))}</span><span class="chip">${escapeHtml(t(data.parking))}</span>`
        + (data.thali ? `<span class="chip award">${t("Highway thali")}</span>` : "");
      dash.querySelector("[data-offer-text]").textContent = t(data.offer || "No offer posted yet");
      const input = dash.querySelector("[name='offer']");
      if (input.value === (input.defaultValue || "")) input.value = t(data.offer || "");
      input.defaultValue = t(data.offer || "");
      dash.querySelector("[data-listing-name]").textContent = t(data.dhaba);
      const open = (data.complaints || []).filter(function (item) { return item.open; }).length;
      dash.querySelector("[data-open-count]").textContent = String(open);
      dash.querySelector("[data-menu-list]").innerHTML = (data.menu || []).map(function (item, i) {
        return `<li><span>${escapeHtml(t(item))}</span><button type="button" data-remove="${i}">${t("Remove")}</button></li>`;
      }).join("") || `<li>${t("No dishes on the preview menu yet.")}</li>`;
      dash.querySelector("[data-notes]").innerHTML = (data.complaints || []).map(function (item) {
        return `<article class="note-card ${item.open ? "" : "done"}"><p>${escapeHtml(t(item.text))}</p><button type="button" data-resolve="${item.id}">${t(item.open ? "Mark resolved" : "Resolved")}</button></article>`;
      }).join("");
      const geo = dash.querySelector("[name='geofence']");
      if (geo) geo.checked = Boolean(data.geofence);
      dash.querySelector("[data-geo-copy]").textContent = data.geofence
        ? t("Preview alerts are on. Travelers would see this stop before the turn.")
        : t("Preview alerts are off for this sample listing.");
    }
    dash.querySelectorAll("[data-tab]").forEach(function (button) {
      button.addEventListener("click", function () {
        dash.querySelectorAll("[data-tab]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        dash.querySelectorAll("[data-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-panel") !== button.getAttribute("data-tab");
        });
      });
    });
    dash.querySelector("[data-offer-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      const status = dash.querySelector("[data-offer-status]");
      const text = dash.querySelector("[name='offer']").value.trim();
      if (!text) {
        status.hidden = false;
        status.className = "status error";
        message(status, () => { status.textContent = t("Write the offer travelers should see today."); });
        return;
      }
      // Saving an unchanged translated sample should not freeze its language.
      if (text !== t(data.offer)) data.offer = text;
      if (data.kit) data.kit.offer = true;
      persist();
      paintDash();
      status.hidden = false;
      status.className = "status ok";
      message(status, () => { status.textContent = t("Offer updated on the sample listing."); });
    });
    dash.querySelector("[data-menu-form]").addEventListener("submit", function (event) {
      event.preventDefault();
      const field = dash.querySelector("[name='dish']");
      const dish = field.value.trim();
      if (!dish) return;
      data.menu = data.menu || [];
      data.menu.push(dish);
      if (data.kit) data.kit.menu = true;
      persist();
      field.value = "";
      paintDash();
    });
    dash.addEventListener("click", function (event) {
      const remove = event.target.closest("[data-remove]");
      if (remove) {
        data.menu.splice(Number(remove.getAttribute("data-remove")), 1);
        persist();
        paintDash();
      }
      const resolve = event.target.closest("[data-resolve]");
      if (resolve) {
        const note = (data.complaints || []).find(function (item) { return item.id === resolve.getAttribute("data-resolve"); });
        if (note) note.open = false;
        persist();
        paintDash();
      }
    });
    const geo = dash.querySelector("[name='geofence']");
    if (geo) {
      geo.addEventListener("change", function () {
        data.geofence = geo.checked;
        persist();
        paintDash();
      });
    }
    localized(paintDash);
  }

  const start = document.querySelector("[data-start]");
  if (start) {
    const state = guide();
    function paintGuide() {
      start.querySelectorAll("[data-role]").forEach(function (card) {
        card.classList.toggle("on", card.getAttribute("data-role") === state.role);
      });
      start.querySelectorAll("[data-guide]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-guide") !== state.role;
      });
      start.querySelectorAll("[data-guide-step]").forEach(function (item) {
        item.classList.toggle("done", state.done.includes(item.getAttribute("data-guide-step")));
      });
    }
    start.querySelectorAll("[data-role]").forEach(function (card) {
      card.addEventListener("click", function () {
        state.role = card.getAttribute("data-role");
        saveGuide(state);
        paintGuide();
      });
    });
    start.querySelectorAll("[data-mark]").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.getAttribute("data-mark");
        if (!state.done.includes(id)) state.done.push(id);
        saveGuide(state);
        paintGuide();
      });
    });
    if (params.get("role") === "owner" || params.get("role") === "traveler") {
      state.role = params.get("role");
      saveGuide(state);
    }
    paintGuide();
  }

  // Genuine testimonials appear only once approved entries are added to js/testimonials.js.
  const voices = document.querySelector("[data-testimonials]");
  const approved = (window.dostTestimonials || []).filter(v => v && v.approved === true && v.quote && v.name);
  if (voices && approved.length) {
    const pick = v => typeof v === "string" ? v : (v && (v[document.documentElement.lang] || v.en)) || "";
    voices.hidden = false;
    localized(() => {
      voices.querySelector("[data-testimonial-list]").innerHTML = approved.map(v => `<figure>
        ${v.photo ? `<img src="${escapeHtml(v.photo)}" loading="lazy" alt="">` : ""}
        <blockquote>“${escapeHtml(pick(v.quote))}”</blockquote>
        <figcaption><strong>${escapeHtml(pick(v.name))}</strong><span>${escapeHtml([pick(v.dhaba), pick(v.place)].filter(Boolean).join(" · "))}</span></figcaption>
      </figure>`).join("");
    });
  }

  const featureDemo = document.querySelector("[data-feature-demo]");
  if (featureDemo) {
    featureDemo.querySelector("[data-alert]").addEventListener("click", function () {
      const box = featureDemo.querySelector("[data-alert-box]");
      box.hidden = false;
      message(box, () => { box.textContent = t("Preview alert: Sai Prasad Dhaba is 4 km ahead on NH48. Clean washroom · Car + truck parking."); });
    });
  }
})();
