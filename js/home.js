/* ==========================================================================
   MONKEY COTILLÓN — Home
   Cada bloque renderiza una sección independiente (en Elementor: un widget
   "Productos", "Categorías", "Loop Grid", etc. por sección).
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$ } = MC;

  /* --- Hero: textos por temporada --- */
  const SEASON_HERO = {
    navidad: { eyebrow: "Colección Navidad 2026", title: "Armá tu <em>Navidad</em> más linda", sub: "Árboles, esferas, luces y todo para la mesa de las fiestas. Retirá gratis en el local o te lo llevamos a casa.", cta: ["Ver colección", "categoria.html?ocasion=navidad"], stickA: "-15%" },
    "anio-nuevo": { eyebrow: "Fin de año 2026", title: "Brindá por un <em>2027</em> a lo grande", sub: "Cotillón de Año Nuevo, globos dorados, vinchas, cortinas metalizadas y todo para recibir el año con tu gente.", cta: ["Ver Año Nuevo", "categoria.html?ocasion=anio-nuevo"], stickA: "-20%" },
    base: { eyebrow: "Cotillón · Repostería · Deco", title: "Armá tu <em>fiesta</em> con Monkey", sub: "Cumples, egresados, baby showers y casamientos: todo lo que necesitás en un solo lugar de Ceres.", cta: ["Ver catálogo", "categoria.html?cat=cotillon"], stickA: "-10%" }
  };
  function paintHero(season) {
    const h = SEASON_HERO[season] || SEASON_HERO.base;
    $('[data-hero="eyebrow"]').textContent = h.eyebrow;
    $('[data-hero="title"]').innerHTML = h.title;
    $('[data-hero="sub"]').textContent = h.sub;
    const cta = $('[data-hero="cta"]'); cta.textContent = h.cta[0]; cta.href = h.cta[1];
    $('[data-hero="stickA"]').textContent = h.stickA;
    $('[data-hero="stickA"]').parentElement.lastChild.textContent = season === "navidad" ? "en árboles" : season === "anio-nuevo" ? "en cotillón" : "1ª compra";
  }
  paintHero(document.documentElement.dataset.season);
  document.addEventListener("mc:season", (e) => paintHero(e.detail));
  MC.party($("[data-party]"), { balloons: 7, confetti: 22 });

  /* --- ¿Qué festejás? --- */
  $("#occasions").innerHTML = MC.OCCASIONS.map((o) => {
    const n = MC.PRODUCTS.filter((p) => p.occasions.includes(o.slug)).length;
    return `<li class="mc-reveal"><a class="mc-occasion" href="categoria.html?ocasion=${o.slug}" style="--o:${o.color}">
      <span class="mc-occasion__icon" aria-hidden="true">${o.emoji}</span>
      <span class="mc-occasion__name">${o.name}</span>
      <span class="mc-occasion__count">${n} productos</span></a></li>`;
  }).join("");

  /* --- Categorías (foto + título de brocha) --- */
  $("#cats").innerHTML = MC.CATEGORIES.map((c, i) => `
    <a class="mc-cat mc-reveal" href="categoria.html?cat=${c.slug}">
      <img src="${MC.img(c.photo, i === 0 ? 1200 : 800, i === 0 ? 1000 : 600)}" alt="Productos de ${c.name.toLowerCase()} de Monkey Cotillón" loading="lazy" width="${i === 0 ? 1200 : 800}" height="${i === 0 ? 1000 : 800}">
      <span class="mc-cat__label"><span class="mc-cat__title">${c.name}</span><br><span class="mc-cat__more">Ver productos →</span></span>
    </a>`).join("");

  /* --- Combos con selector de invitados --- */
  $("#combos-grid").innerHTML = MC.COMBOS.map((c) => `
    <article class="mc-combo mc-reveal" data-combo="${c.id}">
      <div class="mc-combo__media">
        ${c.badge ? `<span class="mc-badge mc-badge--hot">${c.badge}</span>` : ""}
        <img src="${MC.img(c.photo, 800, 500)}" alt="Kit ${c.name} armado" width="800" height="500" loading="lazy">
      </div>
      <div class="mc-combo__body">
        <h3 class="mc-combo__title">${c.name}</h3>
        <ul class="mc-combo__includes" aria-label="Incluye">${c.includes.map((x) => `<li>${x}</li>`).join("")}</ul>
        <fieldset class="mc-guests">
          <legend>¿Cuántos invitados?</legend>
          <div class="mc-guests__opts">
            ${[10, 20, 30].map((g, i) => `<label><input type="radio" name="g-${c.id}" value="${g}" ${i === 0 ? "checked" : ""}><span class="mc-chip">${g}</span></label>`).join("")}
          </div>
        </fieldset>
        <div class="mc-combo__foot">
          <p style="margin:0"><span class="mc-combo__price" aria-live="polite">${MC.money(c.prices[10])}</span><span class="mc-price__note">Para <span data-g>10</span> invitados</span></p>
          <button class="mc-btn mc-btn--sm" type="button" data-add-combo="${c.id}">Agregar</button>
        </div>
      </div>
    </article>`).join("");

  $("#combos-grid").addEventListener("change", (e) => {
    const card = e.target.closest("[data-combo]"); if (!card) return;
    const c = MC.COMBOS.find((x) => x.id === card.dataset.combo), g = +e.target.value;
    const price = $(".mc-combo__price", card);
    price.textContent = MC.money(c.prices[g]); $("[data-g]", card).textContent = g;
    price.classList.remove("is-bump"); void price.offsetWidth; price.classList.add("is-bump");
  });
  $("#combos-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add-combo]"); if (!b) return;
    const card = b.closest("[data-combo]"), c = MC.COMBOS.find((x) => x.id === card.dataset.combo);
    const g = +$("input:checked", card).value;
    MC.cart.add({ id: c.id, name: c.name, price: c.prices[g], variant: `${g} invitados`, emoji: c.emoji, tint: c.tint, photo: c.photo });
  });

  /* --- Más vendidos --- */
  $("#best-track").innerHTML = MC.PRODUCTS.filter((p) => p.best).map(MC.card).join("");
  MC.carousel($("#best"));

  /* --- Banner repostería --- */
  $("#bakery-art").innerHTML = [["photo-1778904912387-f9d856a8526a", "Cupcakes con frosting pastel y granas de colores"], ["photo-1664032655802-ef0a6895619a", "Torta de cumpleaños con velas"], ["photo-1577222960414-17797ba82e98", "Galletitas decoradas"]]
    .map(([ph, a]) => `<img src="${MC.img(ph, 600, 800)}" alt="${a}" width="600" height="800" loading="lazy">`).join("");

  /* --- Clientes creando (IG) --- */
  const IG = [["photo-1555276831-f5996bfbb1cc", "Mesa de cumpleaños temática unicornio"], ["photo-1781444852470-6ca76fc97354", "Arco de globos de colores"], ["photo-1642335911245-238e13dcabf2", "Living decorado para Navidad"], ["photo-1778867722098-11f09f78eeda", "Festejo de egresados con globos"], ["photo-1767070805821-60c701885151", "Mesa de baby shower con deco rosa"], ["photo-1645539346874-42b71fc5ffa6", "Cumple de dinosaurios"], ["photo-1641835598222-b8059c5f8e2b", "Centro de mesa para fiesta de 15"], ["photo-1768297087596-c4c0e6e1f542", "Brindis de Año Nuevo con confetti"], ["photo-1760085161088-1fd24d5f2501", "Copas doradas para cumple adulto"]];
  $("#ig").innerHTML = IG.map(([ph, a], i) => `<a href="https://instagram.com/monkey_cotillon" target="_blank" rel="noopener" data-likes="${120 + i * 37}" class="mc-reveal" aria-label="${a} (ver en Instagram)">
    <img src="${MC.img(ph, i === 0 ? 900 : 500, i === 0 ? 900 : 500)}" alt="${a}" width="600" height="600" loading="lazy"></a>`).join("");

  /* --- Newsletter --- */
  $("#news-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#news-email"), msg = $("#news-msg");
    if (!input.checkValidity()) { msg.textContent = "Revisá el email, parece que le falta algo 🙈"; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
    input.removeAttribute("aria-invalid");
    msg.textContent = "¡Listo! Te mandamos el cupón MONO10 a tu email 🎉";
    e.target.reset();
  });
})();
