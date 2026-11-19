/* ==========================================================================
   MONKEY COTILLÓN — JS compartido (todas las páginas)
   --------------------------------------------------------------------------
   - Sprite de íconos y mascota (SVG <symbol>)
   - Partes globales: topbar, header, menú móvil, carrito, footer, WhatsApp
     (en WordPress estos bloques pasan a Elementor Theme Builder:
      Header / Footer / Popup "Mini cart"; acá se inyectan para no repetir HTML)
   - Carrito con localStorage (en Woo: fragments de wc-cart / Store API)
   - Helpers: precio ARS, placeholders de imagen, tarjeta de producto, toast
   - Temas de temporada y animaciones con prefers-reduced-motion
   Sin dependencias. Funciona abriendo los .html directo o con un servidor.
   ========================================================================== */
(function () {
  "use strict";
  const MC = window.MC;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  MC.$ = $; MC.$$ = $$;
  MC.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helpers ---------- */
  /** Formato ARS: 12500 → "$12.500" */
  MC.money = (n) => "$" + Math.round(n).toLocaleString("es-AR");
  MC.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  MC.byId = (id) => MC.PRODUCTS.find((p) => p.id === id);
  MC.catName = (slug) => (MC.CATEGORIES.find((c) => c.slug === slug) || {}).name || "";
  MC.waLink = (text) => `https://wa.me/${MC.STORE.whatsapp}?text=${encodeURIComponent(text)}`;

  /* Storage seguro (puede fallar en modo privado) */
  MC.store = {
    get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin storage: sigue en memoria */ } }
  };

  /**
   * Placeholder de imagen (SVG en data URI) con las proporciones finales.
   * Reemplazar por fotos reales: en Woo, la imagen destacada del producto.
   */
  MC.ph = ({ emoji = "🎉", tint = "#F47B20", w = 800, h = 800, seed = 0 }) => {
    const r = (n) => ((Math.sin(seed * 99 + n * 13.7) + 1) / 2);
    const dots = Array.from({ length: 14 }, (_, i) => {
      const cols = ["#ffffff", "#FFC53D", "#E4157C", "#0FA5A0", "#7440D9"];
      return `<rect x="${(r(i) * w).toFixed(0)}" y="${(r(i + 40) * h).toFixed(0)}" width="${(w * .018).toFixed(0)}" height="${(w * .034).toFixed(0)}" rx="3" fill="${cols[i % 5]}" opacity=".55" transform="rotate(${(r(i + 9) * 180).toFixed(0)} ${(r(i) * w).toFixed(0)} ${(r(i + 40) * h).toFixed(0)})"/>`;
    }).join("");
    const m = Math.min(w, h);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tint}" stop-opacity=".95"/><stop offset="1" stop-color="${tint}" stop-opacity=".55"/></linearGradient></defs><rect width="${w}" height="${h}" fill="#FFF1DE"/><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${w * .82}" cy="${h * .18}" r="${m * .28}" fill="#fff" opacity=".12"/><circle cx="${w * .1}" cy="${h * .92}" r="${m * .22}" fill="#fff" opacity=".1"/>${dots}<circle cx="${w / 2}" cy="${h / 2}" r="${m * .26}" fill="#fff" opacity=".9"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="${m * .26}" transform="rotate(${(seed % 3 - 1) * 8} ${w / 2} ${h / 2})">${emoji}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  /** Foto real (Unsplash CDN, recortada al tamaño pedido). En Woo: imagen destacada / galería. */
  MC.img = (photo, w = 800, h = 800) => `https://images.unsplash.com/${photo}?w=${w}&h=${h}&fit=crop&crop=entropy&auto=format&q=70`;
  MC.photos = (p) => [p.photo, ...(p.gallery || [])].filter(Boolean);
  MC.productImg = (p, seed = 0, w = 800, h = 800) => {
    const list = MC.photos(p);
    return list.length ? MC.img(list[seed % list.length], w, h) : MC.ph({ emoji: p.emoji, tint: p.tint, w, h, seed: seed + p.id.length });
  };
  /* Si una foto no carga, se reemplaza por el placeholder ilustrado (data-fb) */
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t.tagName === "IMG" && t.dataset.fb && t.src !== t.dataset.fb) t.src = t.dataset.fb;
  }, true);

  /* ---------- Sprite SVG (íconos + mascota) ---------- */
  const SPRITE = `
  <svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 20.5c1.4-3.6 4.4-5.5 8-5.5s6.6 1.9 8 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h11M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></symbol>
    <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".18"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6" cy="17.5" r="2" fill="var(--mc-surface)" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="17.5" r="2" fill="var(--mc-surface)" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
    <symbol id="i-card" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 10h19" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="i-grid" viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="currentColor"/></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M4 5h5v5H4zM4 14h5v5H4zM11 6.5h9M11 15.5h9" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.4A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></symbol>
    <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></symbol>
    <symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/></symbol>
    <symbol id="i-tt" viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></symbol>

    <!-- Mascota: monito (versión vectorial simplificada del logo; reemplazable) -->
    <symbol id="mc-mono" viewBox="0 0 200 220">
      <ellipse cx="38" cy="130" rx="26" ry="31" style="fill:var(--mono-ink)"/>
      <ellipse cx="162" cy="130" rx="26" ry="31" style="fill:var(--mono-ink)"/>
      <ellipse cx="41" cy="132" rx="12" ry="18" style="fill:var(--mono-face)"/>
      <ellipse cx="159" cy="132" rx="12" ry="18" style="fill:var(--mono-face)"/>
      <path d="M77 70 L83 46 L94 62 L101 40 L109 62 L119 48 L122 72 Z" style="fill:var(--mono-ink)"/>
      <ellipse cx="100" cy="124" rx="63" ry="64" style="fill:var(--mono-ink)"/>
      <path d="M78 178 Q100 206 122 178 Z" style="fill:var(--mono-ink)"/>
      <circle cx="79" cy="114" r="26" style="fill:var(--mono-face)"/>
      <circle cx="121" cy="114" r="26" style="fill:var(--mono-face)"/>
      <ellipse cx="100" cy="128" rx="30" ry="20" style="fill:var(--mono-face)"/>
      <ellipse cx="100" cy="154" rx="41" ry="29" style="fill:var(--mono-face)"/>
      <ellipse cx="62" cy="134" rx="9" ry="6" fill="#E4157C" opacity=".28"/>
      <ellipse cx="138" cy="134" rx="9" ry="6" fill="#E4157C" opacity=".28"/>
      <path d="M67 115 Q78 103 90 115 M110 115 Q122 103 133 115" fill="none" style="stroke:var(--mono-ink)" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="93" cy="140" rx="5" ry="3.8" style="fill:var(--mono-ink)"/>
      <ellipse cx="107" cy="140" rx="5" ry="3.8" style="fill:var(--mono-ink)"/>
      <path d="M81 158 Q100 175 123 153" fill="none" style="stroke:var(--mono-ink)" stroke-width="5" stroke-linecap="round"/>
    </symbol>
    <symbol id="mc-hat-navidad" viewBox="0 0 200 220">
      <path d="M46 84 Q58 30 110 26 Q152 24 176 60 L162 70 Q146 50 126 52 Q152 68 154 84 Z" fill="#D62839"/>
      <rect x="38" y="74" width="124" height="22" rx="11" fill="#fff"/>
      <circle cx="174" cy="66" r="13" fill="#fff"/>
    </symbol>
    <symbol id="mc-hat-anio-nuevo" viewBox="0 0 200 220">
      <path d="M70 76 L118 2 L138 70 Z" fill="#D4AF37"/>
      <path d="M86 52 L126 40 M78 66 L134 54 M100 26 L120 20" stroke="#1B1410" stroke-width="5" stroke-linecap="round" opacity=".35"/>
      <path d="M66 74 Q104 90 142 68 L140 80 Q104 100 64 84 Z" fill="#E8C766"/>
      <circle cx="118" cy="6" r="11" fill="#F3E3A6"/>
      <path d="M40 40 l6 -4 M30 58 l8 0 M168 34 l-6 -4 M176 54 l-8 0" stroke="#D4AF37" stroke-width="4" stroke-linecap="round"/>
    </symbol>
  </svg>`;

  /** Mascota inline con sombrero de temporada */
  MC.mono = (cls = "") => `<svg class="mc-mono ${cls}" viewBox="0 0 200 220" aria-hidden="true" focusable="false"><use href="#mc-mono"/><use class="mc-mono__hat mc-mono__hat--navidad" href="#mc-hat-navidad"/><use class="mc-mono__hat mc-mono__hat--anio-nuevo" href="#mc-hat-anio-nuevo"/></svg>`;
  MC.icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;

  /* ---------- Partes globales ---------- */
  const page = document.body.dataset.page || "";
  const NAV = [
    { href: "categoria.html?cat=cotillon", label: "Cotillón", key: "cotillon", color: "#E4157C" },
    { href: "categoria.html?cat=reposteria", label: "Repostería", key: "reposteria", color: "#0FA5A0" },
    { href: "categoria.html?cat=decoracion", label: "Decoración", key: "decoracion", color: "#7440D9" },
    { href: "categoria.html?cat=globos", label: "Globos", key: "globos", color: "#F47B20" },
    { href: "categoria.html?cat=disfraces", label: "Disfraces", key: "disfraces", color: "#E0A100" }
  ];
  const currentCat = new URLSearchParams(location.search).get("cat");

  function renderChrome() {
    document.body.insertAdjacentHTML("afterbegin", SPRITE + `<a class="mc-skip" href="#main">Saltar al contenido</a>`);

    /* Topbar + header (Elementor: Theme Builder › Header) */
    const header = $("#mc-header-slot");
    if (header) header.outerHTML = `
    <div class="mc-topbar" role="region" aria-label="Novedades">
      <div class="mc-container mc-topbar__inner" aria-live="polite">
        <p class="mc-topbar__msg is-active" style="margin:0"><span aria-hidden="true">★</span> Retiro gratis en Av. Mayo 450, Ceres</p>
        <p class="mc-topbar__msg" style="margin:0"><span aria-hidden="true">★</span> Envíos a toda la zona</p>
        <a class="mc-topbar__msg" href="${MC.waLink("¡Hola Monkey! Quiero hacer un pedido 🐵")}" target="_blank" rel="noopener"><span aria-hidden="true">★</span> Pedí por WhatsApp</a>
      </div>
    </div>
    <header class="mc-header" id="mc-header">
      <div class="mc-container">
        <div class="mc-header__row">
          <button class="mc-icon-btn mc-header__menu-btn" type="button" aria-label="Abrir menú" aria-controls="mc-menu" aria-expanded="false" data-open="mc-menu">${MC.icon("menu")}</button>
          <a class="mc-logo" href="index.html" aria-label="Monkey Cotillón, ir al inicio">
            <!-- LOGO PLACEHOLDER: reemplazar assets/logo-monkey.png por el logo oficial -->
            <img class="mc-logo__img" src="assets/logo-monkey.png" alt="" width="52" height="52">
            <span class="mc-logo__text">Monkey<small>Cotillón · Ceres</small></span>
          </a>
          <form class="mc-search mc-header__desk-search" role="search" action="categoria.html">
            <label class="mc-sr" for="mc-q-desk">Buscar productos</label>
            ${MC.icon("search")}
            <input class="mc-input" id="mc-q-desk" type="search" name="q" placeholder="Buscá globos, velas, piñatas…" autocomplete="off">
          </form>
          <div class="mc-header__actions">
            <a class="mc-icon-btn" href="#" aria-label="Mi cuenta">${MC.icon("user")}</a>
            <button class="mc-icon-btn" type="button" aria-label="Abrir carrito" aria-controls="mc-cart" aria-expanded="false" data-open="mc-cart">
              ${MC.icon("bag")}<span class="mc-cart-count" aria-hidden="true">0</span>
            </button>
          </div>
        </div>
        <div class="mc-header__search-row">
          <form class="mc-search" role="search" action="categoria.html">
            <label class="mc-sr" for="mc-q">Buscar productos</label>
            ${MC.icon("search")}
            <input class="mc-input" id="mc-q" type="search" name="q" placeholder="¿Qué estás buscando?" autocomplete="off">
          </form>
        </div>
      </div>
      <nav class="mc-nav" aria-label="Categorías">
        <ul class="mc-nav__list mc-container">
          ${NAV.map((n) => `<li><a class="mc-nav__link" href="${n.href}"${currentCat === n.key ? ' aria-current="page"' : ""}><i style="background:${n.color}" aria-hidden="true"></i>${n.label}</a></li>`).join("")}
          <li><a class="mc-nav__link mc-nav__link--combo" href="combo.html"${page === "combo" ? ' aria-current="page"' : ""}>Combos 🎁</a></li>
        </ul>
      </nav>
    </header>`;

    /* Footer (Elementor: Theme Builder › Footer) */
    const footer = $("#mc-footer-slot");
    if (footer) footer.outerHTML = `
    <footer class="mc-footer">
      <div class="mc-container">
        <div class="mc-footer__grid">
          <div class="mc-footer__brand">
            <a class="mc-logo" href="index.html" aria-label="Monkey Cotillón, inicio" style="margin-bottom:16px">
              <img class="mc-logo__img" src="assets/logo-monkey.png" alt="" width="52" height="52">
              <span class="mc-logo__text">Monkey<small>Cotillón · Repostería · Deco</small></span>
            </a>
            <p>Todo para tu fiesta en Ceres y la zona: cotillón, repostería, globos, disfraces y decoración.</p>
            <div class="mc-socials">
              <a href="https://instagram.com/${MC.STORE.instagram}" target="_blank" rel="noopener" aria-label="Instagram de Monkey Cotillón">${MC.icon("ig")}</a>
              <a href="#" aria-label="Facebook de Monkey Cotillón">${MC.icon("fb")}</a>
              <a href="#" aria-label="TikTok de Monkey Cotillón">${MC.icon("tt")}</a>
              <a href="${MC.waLink("¡Hola Monkey! 🐵")}" target="_blank" rel="noopener" aria-label="WhatsApp de Monkey Cotillón">${MC.icon("wa")}</a>
            </div>
          </div>
          <div>
            <h3>Visitanos</h3>
            <ul>
              <li><strong>Av. Mayo 450</strong><br>Ceres, Santa Fe</li>
              <li class="mc-hours"><span><strong>Lunes a viernes</strong>8:30 a 12:30 y 16:30 a 20:30</span></li>
            </ul>
          </div>
          <div>
            <h3>Comprá fácil</h3>
            <ul>
              <li><a href="combo.html">Armá tu combo</a></li>
              <li><a href="index.html#como-comprar">Cómo comprar</a></li>
              <li><a href="#">Envíos y retiros</a></li>
              <li><a href="#">Cambios y devoluciones</a></li>
            </ul>
            <h3 style="margin-top:24px">Medios de pago</h3>
            <ul class="mc-pay" aria-label="Medios de pago">
              <li>Mercado Pago</li><li>Transferencia</li><li>Efectivo</li><li>Visa</li><li>Mastercard</li>
            </ul>
          </div>
          <div>
            <h3>Cómo llegar</h3>
            <div class="mc-map">
              <iframe title="Mapa: Monkey Cotillón, Av. Mayo 450, Ceres" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=${encodeURIComponent("Av. Mayo 450, Ceres, Santa Fe, Argentina")}&output=embed"></iframe>
            </div>
          </div>
        </div>
        <div class="mc-footer__bottom">
          <p style="margin:0">© ${new Date().getFullYear()} Monkey Cotillón · Ceres, Santa Fe</p>
          <div class="mc-season-switch" role="group" aria-label="Vista previa de temporada">
            <span>Temporada:</span>
            <button type="button" data-season-btn="base">Base</button>
            <button type="button" data-season-btn="navidad">Navidad</button>
            <button type="button" data-season-btn="anio-nuevo">Año Nuevo</button>
          </div>
        </div>
      </div>
    </footer>

    <!-- WhatsApp flotante -->
    <a class="mc-wa-float" href="${MC.waLink("¡Hola Monkey! Quiero hacer una consulta 🐵")}" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
      ${MC.icon("wa")}<span class="mc-wa-float__tip" aria-hidden="true">¿Te ayudamos?</span>
    </a>

    <div class="mc-overlay" data-close></div>

    <!-- Menú móvil -->
    <aside class="mc-drawer mc-drawer--left" id="mc-menu" aria-label="Menú" aria-hidden="true">
      <div class="mc-drawer__head">
        <span class="mc-logo__text">Monkey<small>¿Qué festejás?</small></span>
        <button class="mc-icon-btn" type="button" aria-label="Cerrar menú" data-close>${MC.icon("close")}</button>
      </div>
      <nav class="mc-drawer__body mc-mnav" aria-label="Menú principal">
        ${NAV.map((n) => `<a href="${n.href}"><span style="background:${n.color}22" aria-hidden="true">${(MC.CATEGORIES.find((c) => c.slug === n.key) || {}).emoji}</span>${n.label}</a>`).join("")}
        <a href="combo.html"><span style="background:#FFC53D44" aria-hidden="true">🎁</span>Combos</a>
        <a href="#"><span style="background:#0001" aria-hidden="true">👤</span>Mi cuenta</a>
      </nav>
      <div class="mc-drawer__foot">
        <a class="mc-btn mc-btn--wa mc-btn--block" href="${MC.waLink("¡Hola Monkey! 🐵")}" target="_blank" rel="noopener">${MC.icon("wa")} Pedí por WhatsApp</a>
      </div>
    </aside>

    <!-- Carrito lateral (Elementor: Popup / Woo mini-cart) -->
    <aside class="mc-drawer mc-drawer--right" id="mc-cart" aria-label="Carrito" aria-hidden="true">
      <div class="mc-drawer__head">
        <h2>Tu carrito <span class="mc-cart-title-count"></span></h2>
        <button class="mc-icon-btn" type="button" aria-label="Cerrar carrito" data-close>${MC.icon("close")}</button>
      </div>
      <div class="mc-drawer__body" id="mc-cart-body"></div>
      <div class="mc-drawer__foot" id="mc-cart-foot"></div>
    </aside>

    <div class="mc-toast" role="status" aria-live="polite"></div>`;
  }

  /* ---------- Drawers accesibles (menú, carrito, filtros) ---------- */
  let lastFocus = null;
  MC.openDrawer = (id) => {
    const d = document.getElementById(id); if (!d) return;
    lastFocus = document.activeElement;
    MC.closeDrawers(false);
    d.classList.add("is-open"); d.setAttribute("aria-hidden", "false");
    $(".mc-overlay").classList.add("is-open");
    $$(`[aria-controls="${id}"]`).forEach((b) => b.setAttribute("aria-expanded", "true"));
    document.body.style.overflow = "hidden";
    setTimeout(() => { const f = d.querySelector("button, a, input, select"); f && f.focus(); }, 60);
  };
  MC.closeDrawers = (restore = true) => {
    $$(".mc-drawer.is-open").forEach((d) => { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); });
    $$("[aria-expanded='true'][aria-controls]").forEach((b) => b.setAttribute("aria-expanded", "false"));
    const o = $(".mc-overlay"); o && o.classList.remove("is-open");
    document.body.style.overflow = "";
    if (restore && lastFocus) lastFocus.focus();
  };
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) { e.preventDefault(); MC.openDrawer(open.dataset.open); return; }
    if (e.target.closest("[data-close]")) MC.closeDrawers();
  });
  document.addEventListener("keydown", (e) => {
    const d = $(".mc-drawer.is-open"); if (!d) return;
    if (e.key === "Escape") return MC.closeDrawers();
    if (e.key === "Tab") { // trampa de foco dentro del drawer
      const f = $$("a[href], button:not([disabled]), input, select", d).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Toast ---------- */
  let toastT;
  MC.toast = (msg) => {
    const t = $(".mc-toast"); if (!t) return;
    t.innerHTML = MC.mono() + `<span>${MC.esc(msg)}</span>`;
    t.classList.add("is-visible");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-visible"), 2600);
  };

  /* ---------- Carrito ---------- */
  MC.cart = {
    items: MC.store.get("mc-cart", []),
    save() { MC.store.set("mc-cart", this.items); this.render(); },
    count() { return this.items.reduce((a, i) => a + i.qty, 0); },
    total() { return this.items.reduce((a, i) => a + i.qty * i.price, 0); },
    /** item: { id, name, price, qty, variant, emoji, tint } */
    add(item, { open = true } = {}) {
      const key = item.id + "|" + (item.variant || "");
      const ex = this.items.find((i) => i.key === key);
      if (ex) ex.qty += item.qty || 1; else this.items.push({ ...item, key, qty: item.qty || 1 });
      this.save();
      const c = $(".mc-cart-count"); c && (c.classList.remove("is-pop"), void c.offsetWidth, c.classList.add("is-pop"));
      if (open) MC.openDrawer("mc-cart"); else MC.toast(`¡${item.name} al carrito!`);
    },
    setQty(key, qty) { const i = this.items.find((x) => x.key === key); if (!i) return; i.qty = Math.max(0, qty); if (!i.qty) this.remove(key); else this.save(); },
    remove(key) { this.items = this.items.filter((i) => i.key !== key); this.save(); },
    render() {
      const n = this.count(), total = this.total(), goal = MC.STORE.freeShippingFrom;
      $$(".mc-cart-count").forEach((c) => { c.textContent = n; c.classList.toggle("has-items", n > 0); });
      const btn = $('[data-open="mc-cart"]'); btn && btn.setAttribute("aria-label", `Abrir carrito, ${n} ${n === 1 ? "producto" : "productos"}`);
      const tc = $(".mc-cart-title-count"); tc && (tc.textContent = n ? `(${n})` : "");
      const body = $("#mc-cart-body"), foot = $("#mc-cart-foot"); if (!body) return;

      if (!this.items.length) {
        body.innerHTML = `<div class="mc-empty">${MC.mono()}<h3>Tu carrito está vacío</h3><p>¡El mono está esperando la fiesta! Sumá globos, velas o un combo armado.</p><a class="mc-btn" href="categoria.html?cat=cotillon">Armá tu fiesta</a></div>`;
        foot.innerHTML = ""; foot.hidden = true; return;
      }
      foot.hidden = false;
      const pct = Math.min(100, (total / goal) * 100), left = goal - total;
      body.innerHTML = `
        <div class="mc-ship ${left <= 0 ? "is-done" : ""}">
          <p style="margin:0" aria-live="polite">${left > 0 ? `Te faltan <strong>${MC.money(left)}</strong> para el <strong>envío gratis</strong> 🚚` : "¡Genial! Tenés <strong>envío gratis</strong> en la zona 🎉"}</p>
          <div class="mc-ship__bar" role="progressbar" aria-label="Progreso hacia el envío gratis" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
            <div class="mc-ship__fill" style="width:${pct}%"></div>
            <span class="mc-ship__mono" style="left:${pct}%">${MC.mono()}</span>
          </div>
        </div>
        <ul>${this.items.map((i) => `
          <li class="mc-line">
            <img src="${i.photo ? MC.img(i.photo, 160, 160) : MC.ph({ emoji: i.emoji, tint: i.tint, w: 200, h: 200, seed: 1 })}" alt="" width="72" height="72">
            <div>
              <p class="mc-line__title">${MC.esc(i.name)}</p>
              ${i.variant ? `<p class="mc-line__meta">${MC.esc(i.variant)}</p>` : ""}
              <div class="mc-qty mc-qty--sm" role="group" aria-label="Cantidad de ${MC.esc(i.name)}">
                <button type="button" data-cart-dec="${MC.esc(i.key)}" aria-label="Restar uno">−</button>
                <input type="number" value="${i.qty}" min="0" aria-label="Cantidad" data-cart-qty="${MC.esc(i.key)}">
                <button type="button" data-cart-inc="${MC.esc(i.key)}" aria-label="Sumar uno">+</button>
              </div>
            </div>
            <div class="mc-line__side">
              <strong class="mc-price">${MC.money(i.price * i.qty)}</strong>
              <button class="mc-line__remove" type="button" data-cart-rm="${MC.esc(i.key)}">Quitar<span class="mc-sr"> ${MC.esc(i.name)}</span></button>
            </div>
          </li>`).join("")}
        </ul>`;
      foot.innerHTML = `
        <div class="mc-totals"><span>Subtotal</span><strong>${MC.money(total)}</strong></div>
        <p class="mc-totals__note">o <strong>${MC.money(total * (1 - MC.STORE.transferDiscount))}</strong> con transferencia o efectivo (10% off)</p>
        <a class="mc-btn mc-btn--block" href="#">Finalizar compra</a>
        <a class="mc-btn mc-btn--wa mc-btn--block" target="_blank" rel="noopener" href="${MC.waLink("¡Hola Monkey! Quiero este pedido:\n" + this.items.map((i) => `• ${i.qty} x ${i.name}${i.variant ? " (" + i.variant + ")" : ""}`).join("\n") + `\nTotal: ${MC.money(total)}`)}">${MC.icon("wa")} Enviar pedido por WhatsApp</a>`;
    }
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-cart-inc],[data-cart-dec],[data-cart-rm],[data-quick-add]");
    if (!t) return;
    const c = MC.cart, d = t.dataset;
    if (d.cartInc) c.setQty(d.cartInc, c.items.find((i) => i.key === d.cartInc).qty + 1);
    if (d.cartDec) c.setQty(d.cartDec, c.items.find((i) => i.key === d.cartDec).qty - 1);
    if (d.cartRm) c.remove(d.cartRm);
    if (d.quickAdd) { // "+" de las tarjetas: agrega con la primera variante
      e.preventDefault();
      const p = MC.byId(d.quickAdd); if (!p) return;
      const v = p.variants ? Object.entries(p.variants).map(([k, o]) => `${k}: ${o[0]}`).join(" · ") : "";
      const price = p.prices ? p.prices[Object.values(p.variants)[0][0]] : p.price;
      c.add({ id: p.id, name: p.name, price, variant: v, emoji: p.emoji, tint: p.tint, photo: p.photo }, { open: false });
    }
  });
  document.addEventListener("change", (e) => {
    const k = e.target.dataset && e.target.dataset.cartQty;
    if (k) MC.cart.setQty(k, parseInt(e.target.value, 10) || 0);
  });

  /* ---------- Tarjeta de producto ---------- */
  MC.card = (p) => `
    <article class="mc-card">
      <div class="mc-card__media">
        ${p.badge ? `<span class="mc-badge ${p.badge === "Nuevo" ? "mc-badge--new" : p.badge === "Más vendido" ? "mc-badge--hot" : ""}">${p.badge}</span>` : ""}
        <img src="${MC.productImg(p, 0, 600, 600)}" data-fb="${MC.ph({ emoji: p.emoji, tint: p.tint, w: 600, h: 600 })}" alt="${MC.esc(p.name)}" width="600" height="600" loading="lazy">
      </div>
      <div class="mc-card__body">
        <span class="mc-card__cat">${MC.catName(p.cat)}</span>
        <h3 class="mc-card__title"><a href="producto.html?id=${p.id}">${MC.esc(p.name)}</a></h3>
        <div class="mc-card__foot">
          <p class="mc-price" style="margin:0">${p.prices ? '<small style="font-size:.7em;font-weight:600">desde </small>' + MC.money(Math.min(...Object.values(p.prices))) : MC.money(p.price)}${p.oldPrice ? `<del><span class="mc-sr">Antes </span>${MC.money(p.oldPrice)}</del>` : ""}</p>
          <button class="mc-card__add" type="button" data-quick-add="${p.id}" aria-label="Agregar ${MC.esc(p.name)} al carrito">${MC.icon("plus")}</button>
        </div>
      </div>
    </article>`;

  /* ---------- Carrusel con scroll-snap ---------- */
  MC.carousel = (root) => {
    const track = $(".mc-carousel__track", root), prev = $("[data-prev]", root), next = $("[data-next]", root);
    if (!track) return;
    const step = () => track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 16 : 300;
    const update = () => {
      prev && (prev.disabled = track.scrollLeft < 8);
      next && (next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8);
    };
    prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: MC.reducedMotion ? "auto" : "smooth" }));
    next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: MC.reducedMotion ? "auto" : "smooth" }));
    track.addEventListener("scroll", update, { passive: true }); update();
  };

  /* ---------- Temporadas ---------- */
  MC.SEASONS = ["base", "navidad", "anio-nuevo"];
  MC.setSeason = (s) => {
    if (!MC.SEASONS.includes(s)) s = "navidad"; // valor viejo guardado (ej. halloween)
    document.documentElement.dataset.season = s;
    MC.store.set("mc-season", s);
    $$("[data-season-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.seasonBtn === s)));
    document.dispatchEvent(new CustomEvent("mc:season", { detail: s }));
  };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-season-btn]"); if (b) MC.setSeason(b.dataset.seasonBtn); });

  /* ---------- Globos y confetti (decorativos) ---------- */
  MC.party = (el, { balloons = 6, confetti = 18 } = {}) => {
    if (!el || MC.reducedMotion) return;
    const cols = ["var(--mc-accent-1)", "var(--mc-accent-2)", "var(--mc-accent-3)", "var(--mc-accent-4)", "var(--mc-primary)"];
    let html = "";
    for (let i = 0; i < balloons; i++) html += `<span class="mc-balloon" style="left:${5 + (i * 90 / balloons) + Math.random() * 6}%;--b:${cols[i % 5]};--d:${12 + Math.random() * 8}s;--delay:${-Math.random() * 14}s;scale:${.7 + Math.random() * .5}"></span>`;
    for (let i = 0; i < confetti; i++) html += `<span class="mc-confetti" style="left:${Math.random() * 100}%;--c:${cols[i % 5]};--d:${7 + Math.random() * 6}s;--delay:${-Math.random() * 10}s"></span>`;
    el.innerHTML = html;
  };

  /* ---------- Init ---------- */
  renderChrome();
  MC.setSeason(MC.store.get("mc-season", document.documentElement.dataset.season || "navidad"));
  MC.cart.render();

  // Topbar rotativa (pausa al pasar el mouse / con foco)
  const msgs = $$(".mc-topbar__msg"); let mi = 0, paused = false;
  const bar = $(".mc-topbar");
  if (bar) { ["mouseenter", "focusin"].forEach((ev) => bar.addEventListener(ev, () => (paused = true))); ["mouseleave", "focusout"].forEach((ev) => bar.addEventListener(ev, () => (paused = false))); }
  if (msgs.length > 1) setInterval(() => { if (paused) return; msgs[mi].classList.remove("is-active"); mi = (mi + 1) % msgs.length; msgs[mi].classList.add("is-active"); }, 3800);

  // Sombra del header al scrollear
  const hd = $("#mc-header");
  window.addEventListener("scroll", () => hd && hd.classList.toggle("is-scrolled", scrollY > 8), { passive: true });

  // Reveal on scroll
  MC.observeReveal = () => {
    const els = $$(".mc-reveal:not(.is-in)");
    if (MC.reducedMotion || !("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-in"));
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  };
  window.addEventListener("DOMContentLoaded", MC.observeReveal);
})();
