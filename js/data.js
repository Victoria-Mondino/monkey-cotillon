/* ==========================================================================
   MONKEY COTILLÓN — Datos de ejemplo
   --------------------------------------------------------------------------
   Simula lo que en WooCommerce vendrá de la base de datos:
   - CATEGORIES  → categorías de producto (product_cat)
   - OCCASIONS   → atributo/etiqueta "Ocasión" (pa_ocasion)
   - COLORS      → atributo "Color" (pa_color)
   - PRODUCTS    → productos simples/variables
   - COMBOS      → productos "agrupados" o variables por cantidad de invitados
   Precios en ARS (números enteros, sin decimales).
   ========================================================================== */

window.MC = window.MC || {};

/* Datos del local (centralizados para cambiar en un solo lugar) */
MC.STORE = {
  name: "Monkey Cotillón",
  address: "Av. Mayo 450, Ceres, Santa Fe",
  whatsapp: "5493491000000", // TODO: reemplazar por el número real (formato internacional sin +)
  instagram: "monkey_cotillon",
  freeShippingFrom: 60000,    // monto para envío gratis
  transferDiscount: 0.10,     // 10% off pagando por transferencia o efectivo
  hours: "L a V, 8:30 a 12:30 y 16:30 a 20:30"
};

MC.CATEGORIES = [
  { slug: "cotillon", photo: "photo-1531956531700-dc0ee0f1f9a5",   name: "Cotillón",    emoji: "🎉", tint: "#E4157C", desc: "Vinchas, espuma loca, pitos, antifaces y todo para que la fiesta explote." },
  { slug: "reposteria", photo: "photo-1578922864601-79dcc7cbcea9", name: "Repostería",  emoji: "🧁", tint: "#0FA5A0", desc: "Moldes, colorantes, toppers, velas y descartables para tortas que se roban la foto." },
  { slug: "decoracion", photo: "photo-1763463608728-6eeb317023d2", name: "Decoración",  emoji: "✨", tint: "#7440D9", desc: "Guirnaldas, banderines, centros de mesa y árboles para ambientar cualquier evento." },
  { slug: "globos", photo: "photo-1757381133477-306ae6ccc640",     name: "Globos",      emoji: "🎈", tint: "#F47B20", desc: "Látex, metalizados, números, letras y arcos orgánicos. ¡Inflamos en el local!" },
  { slug: "disfraces", photo: "photo-1542000551557-3fd0ad0eb15f",  name: "Disfraces",   emoji: "🦸", tint: "#E0A100", desc: "Disfraces para chicos y grandes, accesorios, pelucas y maquillaje." }
];

MC.OCCASIONS = [
  { slug: "cumple-infantil", name: "Cumpleaños infantil", emoji: "🎂", color: "#E4157C" },
  { slug: "cumple-adulto",   name: "Cumple adulto",       emoji: "🥂", color: "#7440D9" },
  { slug: "egresados",       name: "Egresados",           emoji: "🎓", color: "#0FA5A0" },
  { slug: "baby-shower",     name: "Baby shower",         emoji: "🍼", color: "#5BA8E6" },
  { slug: "navidad",         name: "Navidad",             emoji: "🎄", color: "#1B7A3E" },
  { slug: "anio-nuevo",      name: "Año Nuevo",           emoji: "🎆", color: "#B8860B" },
  { slug: "pascuas",         name: "Pascuas",             emoji: "🐣", color: "#E0A100" },
  { slug: "casamiento-15",   name: "Casamiento o 15",     emoji: "💍", color: "#C2185B" }
];

MC.COLORS = [
  { slug: "rojo", name: "Rojo", hex: "#D62839" },
  { slug: "verde", name: "Verde", hex: "#1B7A3E" },
  { slug: "dorado", name: "Dorado", hex: "#D4A017" },
  { slug: "plateado", name: "Plateado", hex: "#B8BEC6" },
  { slug: "rosa", name: "Rosa", hex: "#F06BAA" },
  { slug: "celeste", name: "Celeste", hex: "#6EC1F0" },
  { slug: "violeta", name: "Violeta", hex: "#7440D9" },
  { slug: "naranja", name: "Naranja", hex: "#F47B20" },
  { slug: "negro", name: "Negro", hex: "#1B1410" },
  { slug: "blanco", name: "Blanco", hex: "#FFFFFF" },
  { slug: "multicolor", name: "Multicolor", hex: "conic-gradient(#E4157C, #F47B20, #FFC53D, #0FA5A0, #7440D9, #E4157C)" }
];

MC.THEMES = ["Navidad", "Clásico", "Unicornio", "Fútbol", "Superhéroes", "Princesas", "Dinosaurios", "Año Nuevo", "Egresados", "Baby"];

/* photo = id de foto (Unsplash, licencia libre de uso comercial) · gallery = fotos extra
   tint/emoji = respaldo si la foto no carga. En Woo se reemplazan por las fotos propias. */
MC.PRODUCTS = [
  { id: "arbol-navidad-150", photo: "photo-1607882602950-622c80fff04d", gallery: ["photo-1703278535051-963e0826ec60", "photo-1616486788371-62d930495c44"], name: "Árbol de Navidad Canadiense 1,50 m", cat: "decoracion", price: 85000, oldPrice: 98000, badge: "Temporada", emoji: "🎄", tint: "#1B7A3E", occasions: ["navidad"], colors: ["verde"], theme: "Navidad", rating: 4.9, reviews: 38, best: true,
    variants: { "Tamaño": ["1,20 m", "1,50 m", "1,80 m"] }, prices: { "1,20 m": 62000, "1,50 m": 85000, "1,80 m": 112000 },
    desc: "Árbol tupido de PVC con ramas abiertas y base metálica plegable. Ideal para decorar con esferas y luces." },
  { id: "esferas-x12", photo: "photo-1512474932049-78ac69ede12c", gallery: ["photo-1767741857489-b28dcaa531a4", "photo-1602521879046-b994fcd56190"], name: "Esferas navideñas brillantes x12", cat: "decoracion", price: 9800, badge: "Temporada", emoji: "🔴", tint: "#C8102E", occasions: ["navidad"], colors: ["rojo", "dorado", "plateado"], theme: "Navidad", rating: 4.8, reviews: 52, best: true,
    variants: { "Color": ["Rojo", "Dorado", "Plateado"], "Tamaño": ["6 cm", "8 cm"] },
    desc: "Set de 12 esferas irrompibles con terminación brillante, mate y glitter." },
  { id: "guirnalda-luces-100", photo: "photo-1573757747798-62adbde0f981", gallery: ["photo-1511461744085-90a4d1c66be3", "photo-1770085140346-9a2cfca85178"], name: "Guirnalda de luces LED 100 luces", cat: "decoracion", price: 12500, emoji: "💡", tint: "#D4A017", occasions: ["anio-nuevo", "navidad", "casamiento-15", "cumple-adulto"], colors: ["dorado", "multicolor"], theme: "Navidad", rating: 4.7, reviews: 41, best: true,
    variants: { "Color": ["Cálida", "Multicolor"] },
    desc: "10 metros de luces LED con 8 modos de encendido. Apta interior." },
  { id: "pinata-estrella", photo: "photo-1778472468507-335011815f7f", gallery: ["photo-1528185796833-c5827a298584"], name: "Piñata estrella artesanal", cat: "cotillon", price: 18500, badge: "Más vendido", emoji: "⭐", tint: "#FFC53D", occasions: ["cumple-infantil", "navidad"], colors: ["dorado", "multicolor"], theme: "Clásico", rating: 4.9, reviews: 64, best: true,
    variants: { "Temática": ["Clásica", "Unicornio", "Fútbol", "Navidad"] },
    desc: "Piñata de cartón y papel crepé hecha a mano en Ceres. Se rellena con golosinas y sorpresitas." },
  { id: "vinchas-x10", photo: "photo-1527269534026-c86f4009eace", gallery: ["photo-1784151100421-df2f1e19ee48"], name: "Vinchas luminosas surtidas x10", cat: "cotillon", price: 14900, emoji: "😎", tint: "#E4157C", occasions: ["anio-nuevo", "cumple-adulto", "egresados", "casamiento-15"], colors: ["multicolor"], theme: "Clásico", rating: 4.6, reviews: 29, best: true,
    variants: { "Modelo": ["Surtidas", "Orejitas", "Coronas"] },
    desc: "Pack de 10 vinchas con luz LED para la hora loca. Pilas incluidas." },
  { id: "espuma-loca", photo: "photo-1584890132374-d69d5d01483e", name: "Espuma loca 250 ml", cat: "cotillon", price: 3200, emoji: "🫧", tint: "#0FA5A0", occasions: ["cumple-infantil", "egresados", "cumple-adulto"], colors: ["blanco"], theme: "Clásico", rating: 4.5, reviews: 88,
    desc: "Lomo de la fiesta. No mancha, aroma frutal. Usar con supervisión de un adulto." },
  { id: "velas-bengala-x4", photo: "photo-1577998474517-7eeeed4e448a", gallery: ["photo-1634535462955-91cf1a97122e"], name: "Velas bengala para torta x4", cat: "reposteria", price: 2400, badge: "Más vendido", emoji: "✨", tint: "#D4A017", occasions: ["anio-nuevo", "cumple-adulto", "casamiento-15", "egresados"], colors: ["dorado"], theme: "Clásico", rating: 4.8, reviews: 120, best: true,
    desc: "Bengalas de 16 cm, sin humo, aptas para torta. Duración aproximada: 45 segundos." },
  { id: "globos-latex-50", photo: "photo-1530103862676-de8c9debad1d", gallery: ["photo-1757381133477-306ae6ccc640", "photo-1550850395-c17a8e90ad0a"], name: "Globos de látex perlados x50", cat: "globos", price: 6800, emoji: "🎈", tint: "#E4157C", occasions: ["anio-nuevo", "cumple-infantil", "cumple-adulto", "baby-shower", "casamiento-15", "egresados"], colors: ["rosa", "celeste", "dorado", "plateado", "rojo", "verde"], theme: "Clásico", rating: 4.7, reviews: 96, best: true,
    variants: { "Color": ["Rosa", "Celeste", "Dorado", "Plateado", "Rojo", "Verde"], "Tamaño": ["9\"", "12\""] },
    desc: "Látex natural de primera calidad. Aptos aire y helio. Flotación con helio: 8 a 12 horas." },
  { id: "globo-numero", photo: "photo-1795041236034-11511c6a9575", name: "Globo metalizado número 1 m", cat: "globos", price: 4500, emoji: "🔢", tint: "#D4A017", occasions: ["anio-nuevo", "cumple-infantil", "cumple-adulto", "casamiento-15"], colors: ["dorado", "plateado", "rosa"], theme: "Clásico", rating: 4.8, reviews: 74, best: true,
    variants: { "Número": ["0","1","2","3","4","5","6","7","8","9"], "Color": ["Dorado", "Plateado", "Rosa"] },
    desc: "Globo metalizado gigante de 1 metro. Lo inflamos con helio en el local (consultá precio)." },
  { id: "arco-organico", photo: "photo-1560128411-79892dd93bf8", gallery: ["photo-1602328790041-ee36d98e677c"], name: "Kit arco orgánico de globos", cat: "globos", price: 22000, badge: "Nuevo", emoji: "🌈", tint: "#7440D9", occasions: ["cumple-infantil", "baby-shower", "casamiento-15"], colors: ["multicolor", "rosa", "celeste"], theme: "Clásico", rating: 4.6, reviews: 18,
    variants: { "Paleta": ["Pastel", "Navidad", "Dorado y blanco"] },
    desc: "Incluye 100 globos de distintos tamaños, cinta para arco y puntos de pegamento." },
  { id: "toppers-feliz-cumple", photo: "photo-1617272949720-7f735c54a1bc", name: "Topper Feliz Cumple acrílico", cat: "reposteria", price: 5500, emoji: "🎂", tint: "#F06BAA", occasions: ["cumple-infantil", "cumple-adulto"], colors: ["dorado", "plateado", "rosa"], theme: "Clásico", rating: 4.7, reviews: 45, best: true,
    variants: { "Color": ["Dorado", "Plateado", "Rosa"] },
    desc: "Topper espejado de acrílico de 3 mm. Reutilizable." },
  { id: "moldes-silicona", photo: "photo-1512223792601-592a9809eed4", gallery: ["photo-1588467850695-a898367ce465"], name: "Molde de silicona para tortas 24 cm", cat: "reposteria", price: 8900, emoji: "🍰", tint: "#0FA5A0", occasions: ["cumple-infantil", "cumple-adulto", "pascuas"], colors: ["rosa", "celeste"], theme: "Clásico", rating: 4.6, reviews: 22,
    variants: { "Forma": ["Redondo", "Corazón", "Número"] },
    desc: "Silicona apta horno, freezer y microondas. Desmolde fácil." },
  { id: "colorantes-gel", photo: "photo-1516746924755-babd21844370", gallery: ["photo-1621303837174-89787a7d4729"], name: "Colorantes en gel x6", cat: "reposteria", price: 7600, emoji: "🎨", tint: "#7440D9", occasions: ["cumple-infantil", "pascuas", "navidad"], colors: ["multicolor"], theme: "Clásico", rating: 4.9, reviews: 57,
    desc: "Colorantes concentrados para fondant, buttercream y merengue. 6 colores de 20 g." },
  { id: "descartables-unicornio", photo: "photo-1555627144-0ebf745defd9", gallery: ["photo-1697157202877-622683269d7c"], name: "Set descartables Unicornio (10 inv.)", cat: "reposteria", price: 11900, emoji: "🦄", tint: "#F06BAA", occasions: ["cumple-infantil"], colors: ["rosa", "violeta"], theme: "Unicornio", rating: 4.8, reviews: 33, best: true,
    variants: { "Temática": ["Unicornio", "Fútbol", "Dinosaurios", "Superhéroes", "Princesas"] },
    desc: "Incluye 10 platos, 10 vasos, 20 servilletas y mantel temático." },
  { id: "banderines-feliz-navidad", photo: "photo-1763463608554-1a1d7ec7147b", name: "Banderín Feliz Navidad 3 m", cat: "decoracion", price: 4900, badge: "Temporada", emoji: "🎅", tint: "#C8102E", occasions: ["navidad"], colors: ["rojo", "verde", "dorado"], theme: "Navidad", rating: 4.5, reviews: 19,
    desc: "Banderín de cartulina con glitter. Cordón de 3 metros." },
  { id: "guirnalda-flecos", photo: "photo-1765147452147-fe2e91fd2ddb", gallery: ["photo-1576028215951-deafaf79b2f7"], name: "Cortina de flecos metalizada", cat: "decoracion", price: 3900, emoji: "🎊", tint: "#B8BEC6", occasions: ["anio-nuevo", "cumple-adulto", "egresados", "casamiento-15"], colors: ["dorado", "plateado", "rosa", "multicolor"], theme: "Clásico", rating: 4.6, reviews: 40,
    variants: { "Color": ["Dorado", "Plateado", "Rosa", "Multicolor"] },
    desc: "Cortina de 1 x 2 m, ideal para fondos de fotos." },
  { id: "disfraz-papa-noel", photo: "photo-1603793303277-ed67787545e5", name: "Disfraz Papá Noel adulto", cat: "disfraces", price: 28000, badge: "Temporada", emoji: "🎅", tint: "#C8102E", occasions: ["navidad"], colors: ["rojo"], theme: "Navidad", rating: 4.7, reviews: 16,
    variants: { "Talle": ["M", "L", "XL"] },
    desc: "Incluye saco, pantalón, gorro, cinturón y barba." },
  { id: "disfraz-superheroe", photo: "photo-1542000551557-3fd0ad0eb15f", name: "Disfraz superhéroe infantil con capa", cat: "disfraces", price: 21500, emoji: "🦸", tint: "#3355CC", occasions: ["cumple-infantil"], colors: ["rojo", "celeste"], theme: "Superhéroes", rating: 4.6, reviews: 27,
    variants: { "Talle": ["2-4 años", "4-6 años", "6-8 años"] },
    desc: "Mameluco estampado con capa desmontable y antifaz." },
  { id: "disfraz-bruja", photo: "photo-1754250635260-49127b2d328e", name: "Disfraz princesa con corona", cat: "disfraces", price: 19800, emoji: "👑", tint: "#7440D9", occasions: ["cumple-infantil"], colors: ["violeta", "negro"], theme: "Princesas", rating: 4.5, reviews: 21,
    variants: { "Talle": ["4-6 años", "6-8 años", "8-10 años"] },
    desc: "Vestido de tul con brillos y corona dorada. Ideal para cumples temáticos." },
  { id: "kit-anio-nuevo", photo: "photo-1577046848358-4623c0859b8a", gallery: ["photo-1768297087360-83ed077e8c3b"], name: "Kit cotillón Año Nuevo x10", cat: "cotillon", price: 16900, badge: "Temporada", emoji: "🎆", tint: "#D4AF37", occasions: ["anio-nuevo"], colors: ["dorado", "plateado", "negro"], theme: "Año Nuevo", rating: 4.8, reviews: 23, best: true,
    variants: { "Color": ["Dorado", "Plateado"] },
    desc: "Para 10 personas: vinchas 2027, galeras, antifaces, collares, pitos y lanzapapelitos." },
  { id: "huevos-pascua-decorar", photo: "photo-1711483667294-77be302059e3", gallery: ["photo-1762542530735-59c2eef1c09f"], name: "Kit para decorar huevos de Pascua", cat: "reposteria", price: 8400, emoji: "🐣", tint: "#E0A100", occasions: ["pascuas"], colors: ["multicolor"], theme: "Clásico", rating: 4.6, reviews: 9,
    desc: "Moldes para huevos de chocolate, papel celofán, moños y confites." },
  { id: "cotillon-egresados", photo: "photo-1758682016275-59c2dd2e0aee", name: "Pack cotillón Egresados x20", cat: "cotillon", price: 32000, badge: "Nuevo", emoji: "🎓", tint: "#0FA5A0", occasions: ["egresados"], colors: ["multicolor"], theme: "Egresados", rating: 4.8, reviews: 14,
    desc: "Galeras, anteojos, collares hawaianos, pulseras luminosas y pitos para 20 personas." },
  { id: "baby-shower-kit", photo: "photo-1788462810835-51fffad94026", name: "Kit Baby shower ¿Nene o nena?", cat: "decoracion", price: 24500, emoji: "🍼", tint: "#6EC1F0", occasions: ["baby-shower"], colors: ["celeste", "rosa"], theme: "Baby", rating: 4.7, reviews: 11,
    desc: "Banner, globo revelación con confetti, 20 globos y toppers." },
  { id: "velas-numero", photo: "photo-1545696563-af8f6ec2295a", name: "Vela número con glitter", cat: "reposteria", price: 1900, emoji: "🕯️", tint: "#F06BAA", occasions: ["cumple-infantil", "cumple-adulto"], colors: ["dorado", "plateado", "rosa", "celeste"], theme: "Clásico", rating: 4.7, reviews: 83,
    variants: { "Número": ["0","1","2","3","4","5","6","7","8","9"], "Color": ["Dorado", "Plateado", "Rosa", "Celeste"] },
    desc: "Vela de 8 cm con glitter. No gotea." },
  { id: "centro-mesa-15", photo: "photo-1676734629381-ecad774073b7", gallery: ["photo-1641835598222-b8059c5f8e2b"], name: "Centro de mesa espejado (15 y bodas)", cat: "decoracion", price: 15800, emoji: "💍", tint: "#C2185B", occasions: ["casamiento-15"], colors: ["dorado", "plateado"], theme: "Clásico", rating: 4.6, reviews: 8,
    desc: "Base espejo de 30 cm con portavela y florero de vidrio." },
  { id: "pitos-lengua-x20", photo: "photo-1513151233558-d860c5398176", name: "Pitos lengua de suegra x20", cat: "cotillon", price: 3500, emoji: "🥳", tint: "#FFC53D", occasions: ["anio-nuevo", "cumple-infantil", "cumple-adulto", "navidad"], colors: ["multicolor"], theme: "Clásico", rating: 4.4, reviews: 47,
    desc: "Clásicos pitos metalizados. Imposibles de tocar sin reírse." }
];

/* Combos destacados: precio según cantidad de invitados */
MC.COMBOS = [
  { id: "combo-navidad", photo: "photo-1601118964938-228a89955311", name: "Combo Navidad en familia", emoji: "🎄", tint: "#1B7A3E", badge: "Temporada",
    includes: ["Mantel y descartables", "Gorritos navideños", "Pitos y serpentinas", "Velas bengala", "Banderín"],
    prices: { 10: 39900, 20: 69900, 30: 96900 } },
  { id: "combo-cumple-unicornio", photo: "photo-1697157202877-622683269d7c", name: "Cumple Unicornio", emoji: "🦄", tint: "#F06BAA", badge: "Más pedido",
    includes: ["Descartables temáticos", "Piñata", "Globos pastel", "Topper", "Bolsitas sorpresa"],
    prices: { 10: 45000, 20: 78000, 30: 108000 } },
  { id: "combo-hora-loca", photo: "photo-1560987617-6de57e3d0574", name: "Hora loca total", emoji: "🕺", tint: "#7440D9",
    includes: ["Vinchas luminosas", "Anteojos", "Collares hawaianos", "Espuma loca", "Pulseras neón"],
    prices: { 10: 52000, 20: 94000, 30: 132000 } }
];

/* Temáticas disponibles en "Armá tu combo" */
MC.BUILDER_THEMES = [
  { slug: "navidad", photo: "photo-1544863308-ec385bbf5caa", name: "Navidad", emoji: "🎄", tint: "#1B7A3E" },
  { slug: "unicornio", photo: "photo-1555627144-0ebf745defd9", name: "Unicornio", emoji: "🦄", tint: "#F06BAA" },
  { slug: "futbol", photo: "photo-1579952363873-27f3bade9f55", name: "Fútbol", emoji: "⚽", tint: "#2E9E4F" },
  { slug: "superheroes", photo: "photo-1542000551557-3fd0ad0eb15f", name: "Superhéroes", emoji: "🦸", tint: "#3355CC" },
  { slug: "dinosaurios", photo: "photo-1645539346874-42b71fc5ffa6", name: "Dinosaurios", emoji: "🦖", tint: "#6B8E23" },
  { slug: "dorado", photo: "photo-1768297087360-83ed077e8c3b", name: "Elegante dorado", emoji: "🥂", tint: "#D4A017" }
];

/* Productos del armador: price = precio por invitado (perGuest) o fijo */
MC.BUILDER_ITEMS = [
  { id: "b-descartables", photo: "photo-1531956531700-dc0ee0f1f9a5", name: "Descartables temáticos", desc: "Plato, vaso y servilleta", emoji: "🍽️", tint: "#0FA5A0", perGuest: 950 },
  { id: "b-gorritos", photo: "photo-1759124650162-6bc71d025621", name: "Gorritos o vinchas", desc: "Uno por invitado", emoji: "🎉", tint: "#E4157C", perGuest: 600 },
  { id: "b-bolsitas", photo: "photo-1604118464816-5e2bd7b863c2", name: "Bolsitas sorpresa", desc: "Con golosinas y juguetitos", emoji: "🎁", tint: "#7440D9", perGuest: 1800 },
  { id: "b-globos", photo: "photo-1550850395-c17a8e90ad0a", name: "Globos temáticos", desc: "2 por invitado", emoji: "🎈", tint: "#F47B20", perGuest: 400 },
  { id: "b-pinata", photo: "photo-1528185796833-c5827a298584", name: "Piñata temática", desc: "Precio fijo", emoji: "⭐", tint: "#FFC53D", fixed: 18500 },
  { id: "b-topper", photo: "photo-1553135422-400ee5852b27", name: "Topper + velas", desc: "Precio fijo", emoji: "🎂", tint: "#F06BAA", fixed: 7400 },
  { id: "b-guirnalda", photo: "photo-1576028215951-deafaf79b2f7", name: "Guirnalda y banderín", desc: "Precio fijo", emoji: "🎊", tint: "#D4A017", fixed: 8800 },
  { id: "b-espuma", photo: "photo-1584890132374-d69d5d01483e", name: "Espuma loca", desc: "1 cada 5 invitados", emoji: "🫧", tint: "#6EC1F0", perGuest: 640 }
];
