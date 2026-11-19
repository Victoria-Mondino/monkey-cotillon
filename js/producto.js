/* ==========================================================================
   MONKEY COTILLÓN — Página de producto
   URL: producto.html?id=pinata-estrella
   En Woo: producto variable con atributos (Color, Tamaño, Temática…)
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$ } = MC;
  const id = new URLSearchParams(location.search).get("id");
  const p = id ? MC.byId(id) : MC.PRODUCTS[0];
  if (!p) { location.replace("404.html"); return; }

  const cat = MC.CATEGORIES.find((c) => c.slug === p.cat);
  document.title = `${p.name} | Monkey Cotillón`;
  $("#crumbs").innerHTML = `<li><a href="index.html">Inicio</a></li><li><a href="categoria.html?cat=${cat.slug}">${cat.name}</a></li><li aria-current="page">${MC.esc(p.name)}</li>`;
  $("#p-cat").textContent = cat.name;
  $("#p-title").textContent = p.name;
  $("#p-rating").innerHTML = `<span aria-hidden="true">★★★★★</span><span>${p.rating} · ${p.reviews} opiniones</span>`;
  $("#p-desc").textContent = p.desc;

  /* --- Galería --- */
  const list = MC.photos(p);
  const shots = list.length ? list.map((ph) => MC.img(ph, 1000, 1000)) : [MC.productImg(p)];
  const alts = shots.map((_, i) => (i === 0 ? p.name : `${p.name}, foto ${i + 1}`));
  if (shots.length < 2) $("#g-thumbs").hidden = true;
  const setShot = (i) => {
    $("#g-main").innerHTML = `${p.badge ? `<span class="mc-badge">${p.badge}</span>` : ""}<img src="${shots[i]}" data-fb="${MC.ph({ emoji: p.emoji, tint: p.tint })}" alt="${MC.esc(alts[i])}" width="1000" height="1000">`;
    $$("#g-thumbs button").forEach((b, j) => b.setAttribute("aria-current", String(i === j)));
  };
  $("#g-thumbs").innerHTML = shots.map((s, i) => `<button type="button" aria-label="Ver foto ${i + 1} de ${shots.length}"><img src="${s.replace("w=1000&h=1000", "w=160&h=160")}" alt="" width="72" height="72"></button>`).join("");
  $$("#g-thumbs button").forEach((b, i) => b.addEventListener("click", () => setShot(i)));
  setShot(0);

  /* --- Variantes --- */
  const variants = p.variants || {};
  $("#p-variants").innerHTML = Object.entries(variants).map(([name, opts], vi) => `
    <fieldset class="mc-variant">
      <legend>${name}: <span data-vlabel="${vi}">${opts[0]}</span></legend>
      <div class="mc-variant__opts">
        ${opts.map((o, i) => {
          const col = MC.COLORS.find((c) => c.name.toLowerCase() === o.toLowerCase());
          return `<label><input type="radio" name="v${vi}" value="${MC.esc(o)}" ${i === 0 ? "checked" : ""}><span class="mc-chip">${col ? `<i style="width:16px;height:16px;border-radius:50%;background:${col.hex};box-shadow:inset 0 0 0 1px #0002" aria-hidden="true"></i>` : ""}${MC.esc(o)}</span></label>`;
        }).join("")}
      </div>
    </fieldset>`).join("");

  const selected = () => Object.keys(variants).map((name, vi) => [name, $(`input[name="v${vi}"]:checked`).value]);
  const currentPrice = () => {
    if (!p.prices) return p.price;
    const hit = selected().map(([, v]) => p.prices[v]).find(Boolean);
    return hit || p.price;
  };
  const paintPrice = () => {
    const price = currentPrice(), qty = +$("#p-qty").value || 1;
    $("#p-price").innerHTML = `${MC.money(price)}${p.oldPrice && price === p.price ? `<del><span class="mc-sr">Antes </span>${MC.money(p.oldPrice)}</del>` : ""}`;
    $("#p-transfer").innerHTML = `<strong>${MC.money(price * (1 - MC.STORE.transferDiscount))}</strong> con transferencia o efectivo · 3 cuotas sin interés de ${MC.money(price / 3)}`;
    $("#sticky-price").textContent = MC.money(price * qty);
    const v = selected().map(([k, val]) => `${k}: ${val}`).join(", ");
    $("#p-wa").href = MC.waLink(`¡Hola Monkey! Quiero consultar por: ${p.name}${v ? " (" + v + ")" : ""} x${qty}. ¿Tienen stock?`);
  };
  $("#p-variants").addEventListener("change", (e) => {
    const vi = e.target.name.slice(1);
    $(`[data-vlabel="${vi}"]`).textContent = e.target.value;
    paintPrice();
  });

  /* --- Cantidad + agregar --- */
  const qty = $("#p-qty");
  $$("[data-q]").forEach((b) => b.addEventListener("click", () => { qty.value = Math.min(99, Math.max(1, (+qty.value || 1) + +b.dataset.q)); paintPrice(); }));
  qty.addEventListener("change", () => { qty.value = Math.min(99, Math.max(1, +qty.value || 1)); paintPrice(); });
  const add = () => MC.cart.add({ id: p.id, name: p.name, price: currentPrice(), qty: +qty.value || 1, variant: selected().map(([k, v]) => `${k}: ${v}`).join(" · "), emoji: p.emoji, tint: p.tint, photo: p.photo });
  $("#buy-form").addEventListener("submit", (e) => { e.preventDefault(); add(); });
  $("#sticky-add").addEventListener("click", add);
  paintPrice();

  /* Barra fija en mobile cuando el botón principal sale de vista */
  if ("IntersectionObserver" in window) {
    const sticky = $("#sticky-buy");
    new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting && en.boundingClientRect.top < 0;
      sticky.classList.toggle("is-visible", show);
      sticky.setAttribute("aria-hidden", String(!show));
      $("#sticky-add").tabIndex = show ? 0 : -1;
    }).observe($("#p-add"));
  }

  /* --- Ideal para --- */
  $("#p-ideal").innerHTML = p.occasions.map((slug) => {
    const o = MC.OCCASIONS.find((x) => x.slug === slug);
    return `<li><a href="categoria.html?ocasion=${o.slug}"><span aria-hidden="true">${o.emoji}</span>${o.name}</a></li>`;
  }).join("");

  /* --- Completá tu fiesta: comparte ocasión, distinta categoría primero --- */
  const related = MC.PRODUCTS.filter((x) => x.id !== p.id && x.occasions.some((o) => p.occasions.includes(o)))
    .sort((a, b) => (a.cat === p.cat) - (b.cat === p.cat)).slice(0, 8);
  $("#rel-track").innerHTML = related.map(MC.card).join("");
  MC.carousel($("#related"));
})();
