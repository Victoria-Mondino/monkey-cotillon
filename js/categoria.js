/* ==========================================================================
   MONKEY COTILLÓN — Listado de categoría / búsqueda
   URL: categoria.html?cat=globos | ?ocasion=navidad | ?q=velas
   En Woo: filtros con atributos (pa_ocasion, pa_color, pa_tematica) usando
   el widget de filtros de Elementor Pro o "Filter Everything".
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$ } = MC;
  const params = new URLSearchParams(location.search);
  const q = (params.get("q") || "").trim();
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  const state = {
    cat: new Set(params.get("cat") ? [params.get("cat")] : []),
    occ: new Set(params.get("ocasion") ? [params.get("ocasion")] : []),
    color: new Set(), theme: new Set(),
    price: 120000, sort: "rel", view: MC.store.get("mc-view", "grid")
  };

  /* --- Cabecera según contexto --- */
  const cat = MC.CATEGORIES.find((c) => state.cat.has(c.slug));
  const occ = MC.OCCASIONS.find((o) => state.occ.has(o.slug));
  const title = q ? `“${q}”` : cat ? cat.name : occ ? occ.name : "Catálogo";
  $("#cat-title").textContent = q ? "Resultados" : title;
  $("#cat-desc").textContent = q ? `Lo que encontramos para ${title}.` : cat ? cat.desc : occ ? `Todo para ${occ.name.toLowerCase()} en un solo lugar.` : "Todo para tu fiesta: cotillón, repostería, deco, globos y disfraces.";
  $("#crumb-current").textContent = q ? `Búsqueda: ${q}` : title;
  document.title = `${q ? "Búsqueda" : title} | Monkey Cotillón`;
  $$('input[name="q"]').forEach((i) => (i.value = q));

  /* --- Construcción de filtros --- */
  const countBy = (fn) => MC.PRODUCTS.filter(fn).length;
  $("#f-cat").innerHTML = MC.CATEGORIES.map((c) => `<label class="mc-check"><input type="checkbox" name="cat" value="${c.slug}" ${state.cat.has(c.slug) ? "checked" : ""}> ${c.name} <small>${countBy((p) => p.cat === c.slug)}</small></label>`).join("");
  $("#f-occ").innerHTML = MC.OCCASIONS.map((o) => `<label class="mc-check"><input type="checkbox" name="occ" value="${o.slug}" ${state.occ.has(o.slug) ? "checked" : ""}> <span aria-hidden="true">${o.emoji}</span> ${o.name} <small>${countBy((p) => p.occasions.includes(o.slug))}</small></label>`).join("");
  $("#f-color").innerHTML = MC.COLORS.map((c) => `<label class="mc-swatch" title="${c.name}"><input type="checkbox" name="color" value="${c.slug}"><span style="--sw:${c.hex}"></span><span class="mc-sr">${c.name}</span></label>`).join("");
  $("#f-theme").innerHTML = MC.THEMES.map((t) => `<label><input class="mc-sr" type="checkbox" name="theme" value="${t}"><span class="mc-chip">${t}</span></label>`).join("");

  const form = $("#filters-form");
  form.addEventListener("change", (e) => {
    const t = e.target;
    if (t.type === "checkbox") { state[t.name][t.checked ? "add" : "delete"](t.value); }
    render();
  });
  $("#f-price").addEventListener("input", (e) => { state.price = +e.target.value; $("#f-price-out").textContent = `Hasta ${MC.money(state.price)}`; render(); });
  form.addEventListener("reset", () => setTimeout(() => {
    ["cat", "occ", "color", "theme"].forEach((k) => state[k].clear()); state.price = 120000;
    $("#f-price-out").textContent = "Hasta $120.000"; render();
  }));
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $$("[data-view]").forEach((b) => b.addEventListener("click", () => { state.view = b.dataset.view; MC.store.set("mc-view", state.view); render(); }));

  /* Chips de filtros activos (se pueden quitar con un clic) */
  $("#active").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    const [k, v] = b.dataset.rm.split(":");
    state[k].delete(v);
    const input = form.querySelector(`input[name="${k}"][value="${v}"]`); input && (input.checked = false);
    render();
  });

  /* --- Filtrado + orden --- */
  function results() {
    let list = MC.PRODUCTS.filter((p) => {
      const price = p.prices ? Math.min(...Object.values(p.prices)) : p.price;
      if (q && !norm([p.name, p.desc, MC.catName(p.cat), p.theme].join(" ")).includes(norm(q))) return false;
      if (state.cat.size && !state.cat.has(p.cat)) return false;
      if (state.occ.size && !p.occasions.some((o) => state.occ.has(o))) return false;
      if (state.color.size && !p.colors.some((c) => state.color.has(c))) return false;
      if (state.theme.size && !state.theme.has(p.theme)) return false;
      return price <= state.price;
    });
    const pr = (p) => (p.prices ? Math.min(...Object.values(p.prices)) : p.price);
    const sorters = { asc: (a, b) => pr(a) - pr(b), desc: (a, b) => pr(b) - pr(a), az: (a, b) => a.name.localeCompare(b.name, "es"), best: (a, b) => b.reviews - a.reviews };
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  function render() {
    const list = results();
    $("#count").textContent = `${list.length} ${list.length === 1 ? "producto" : "productos"}`;
    $("#f-apply").textContent = `Ver ${list.length} resultados`;
    const grid = $("#results");
    grid.classList.toggle("is-list", state.view === "list");
    $$("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));

    const chips = [];
    state.cat.forEach((v) => chips.push(["cat", v, MC.catName(v)]));
    state.occ.forEach((v) => chips.push(["occ", v, (MC.OCCASIONS.find((o) => o.slug === v) || {}).name]));
    state.color.forEach((v) => chips.push(["color", v, (MC.COLORS.find((c) => c.slug === v) || {}).name]));
    state.theme.forEach((v) => chips.push(["theme", v, v]));
    $("#active").innerHTML = chips.map(([k, v, l]) => `<button type="button" data-rm="${k}:${v}" aria-label="Quitar filtro ${l}">${l} ✕</button>`).join("");

    grid.innerHTML = list.length ? list.map(MC.card).join("") : `
      <div class="mc-empty" style="grid-column:1/-1">${MC.mono()}
        <h3>¡Uh! El mono buscó por todos lados…</h3>
        <p>No encontramos productos${q ? ` para “${MC.esc(q)}”` : " con esos filtros"}. Probá con otra palabra o escribinos, seguro lo tenemos en el local.</p>
        <div class="mc-hero__ctas" style="justify-content:center">
          <a class="mc-btn" href="categoria.html">Ver todo el catálogo</a>
          <a class="mc-btn mc-btn--wa" href="${MC.waLink(`¡Hola! ¿Tienen ${q || "este producto"}?`)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
        </div>
      </div>`;
  }
  render();
})();
