/* ==========================================================================
   MONKEY COTILLÓN — Armá tu combo (paso a paso)
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$ } = MC;
  const DISCOUNT_FROM = 4, DISCOUNT = 0.10;
  const state = { step: 1, theme: null, guests: 10, items: new Set(["b-descartables", "b-gorritos", "b-globos"]) };

  /* Paso 1: temáticas */
  $("#themes").innerHTML = MC.BUILDER_THEMES.map((t, i) => `
    <div class="mc-theme-opt">
      <input type="radio" id="t-${t.slug}" name="theme" value="${t.slug}">
      <label for="t-${t.slug}"><img src="${MC.img(t.photo, 400, 300)}" alt="" width="400" height="300"><span>${t.name}</span></label>
    </div>`).join("");

  /* Paso 3: productos */
  const itemPrice = (it) => (it.fixed ? it.fixed : it.perGuest * state.guests);
  function paintPick() {
    $("#pick").innerHTML = MC.BUILDER_ITEMS.map((it) => {
      const on = state.items.has(it.id);
      return `<li class="mc-pick__item ${on ? "is-on" : ""}">
        <img src="${MC.img(it.photo, 160, 160)}" alt="" width="64" height="64">
        <div><h3>${it.name}</h3><p>${it.desc} · ${MC.money(itemPrice(it))}</p></div>
        <button class="mc-btn mc-btn--sm ${on ? "mc-btn--dark" : "mc-btn--ghost"}" type="button" data-toggle="${it.id}" aria-pressed="${on}">
          ${on ? "✓ Sumado" : "Sumar"}<span class="mc-sr"> ${it.name}</span></button>
      </li>`;
    }).join("");
  }

  /* Resumen y total */
  function totals() {
    const list = MC.BUILDER_ITEMS.filter((it) => state.items.has(it.id));
    const sub = list.reduce((a, it) => a + itemPrice(it), 0);
    const disc = list.length >= DISCOUNT_FROM ? Math.round(sub * DISCOUNT) : 0;
    return { list, sub, disc, total: sub - disc };
  }
  function paintSummary() {
    const th = MC.BUILDER_THEMES.find((t) => t.slug === state.theme);
    const { list, disc, total } = totals();
    $("#sum-theme").textContent = th ? `${th.emoji} ${th.name}` : "—";
    $("#sum-guests").textContent = state.guests;
    $$("[data-guests]").forEach((el) => (el.textContent = state.guests));
    $("#sum-items").innerHTML = list.length ? list.map((it) => `<li><span>${it.name}</span><strong>${MC.money(itemPrice(it))}</strong></li>`).join("") : `<li class="is-empty">Todavía no sumaste productos.</li>`;
    $("#sum-disc").textContent = disc ? `🎉 Descuento combo 10%: −${MC.money(disc)}` : list.length ? `Sumá ${DISCOUNT_FROM - list.length} producto${DISCOUNT_FROM - list.length > 1 ? "s" : ""} más y tenés 10% off` : "";
    $("#sum-total").textContent = MC.money(total);
    $("#sum-per").textContent = list.length ? `${MC.money(total / state.guests)} por invitado` : "";
    const ready = th && list.length;
    $("#sum-add").disabled = !ready;
    $("#sum-wa").href = MC.waLink(`¡Hola Monkey! Quiero este combo:\nTemática: ${th ? th.name : "a definir"}\nInvitados: ${state.guests}\n${list.map((it) => "• " + it.name).join("\n")}\nTotal: ${MC.money(total)}`);
  }

  /* Navegación entre pasos */
  function go(step, focus = true) {
    if (step > 1 && !state.theme) { step = 1; MC.toast("Primero elegí una temática 🐵"); }
    state.step = step;
    $$("[data-step]").forEach((s) => (s.hidden = +s.dataset.step !== step));
    $$("[data-goto]").forEach((b) => {
      const n = +b.dataset.goto;
      b.classList.toggle("is-done", n < step);
      n === step ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current");
    });
    $("#prev").style.visibility = step === 1 ? "hidden" : "visible";
    $("#next").textContent = step === 3 ? "Agregar al carrito 🎁" : "Siguiente →";
    if (focus) $(`#s${step}-title`).focus();
  }

  $("#builder").addEventListener("change", (e) => {
    if (e.target.name === "theme") { state.theme = e.target.value; }
    if (e.target.name === "guests") { state.guests = +e.target.value; paintPick(); }
    paintSummary();
  });
  $("#pick").addEventListener("click", (e) => {
    const b = e.target.closest("[data-toggle]"); if (!b) return;
    const id = b.dataset.toggle;
    state.items.has(id) ? state.items.delete(id) : state.items.add(id);
    paintPick(); paintSummary();
    const again = $(`[data-toggle="${id}"]`); again && again.focus(); // mantiene el foco al re-renderizar
  });
  $$("[data-goto]").forEach((b) => b.addEventListener("click", () => go(+b.dataset.goto)));
  $("#prev").addEventListener("click", () => go(Math.max(1, state.step - 1)));
  $("#next").addEventListener("click", () => (state.step < 3 ? go(state.step + 1) : addToCart()));
  $("#sum-add").addEventListener("click", addToCart);

  function addToCart() {
    const th = MC.BUILDER_THEMES.find((t) => t.slug === state.theme);
    const { list, total } = totals();
    if (!th) return go(1);
    if (!list.length) return MC.toast("Sumá al menos un producto");
    MC.cart.add({ id: "combo-custom-" + th.slug, name: `Combo a medida ${th.name}`, price: total, variant: `${state.guests} invitados · ${list.length} productos`, emoji: th.emoji, tint: th.tint, photo: th.photo });
  }

  paintPick(); paintSummary(); go(1, false);
})();
