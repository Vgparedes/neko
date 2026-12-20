// =====================================================================
// NEKO · todos los textos y datos de la web.
// Para cambiar un texto, un teléfono o el nombre, se toca SOLO este archivo.
// =====================================================================

// Página de KRSp (los que hicimos la web). Mientras esté vacío, el logo del pie no lleva a ningún lado.
export const SITIO_KRSP = ""; // ej. "https://krsp.com.ar"

export const sitio = {
  nombre: "Neko",
  // URL final publicada (con la barra del final). Si después hay dominio propio, se cambia acá.
  url: "https://vgparedes.github.io/neko/",
  titulo: "Neko · Remeras, tazas y bolsas estampadas con tu diseño",
  descripcion:
    "Estampados a pedido en CABA y Avellaneda: remeras, tazas, bolsas y bases imantadas con tu diseño, en DTF y sublimación. Subí tu imagen y pedilo por WhatsApp.",
  // REEMPLAZAR: número de WhatsApp con 549 + característica, sin espacios ni guiones.
  // No se muestra escrito en la página: solo va adentro de los botones.
  whatsapp: "5491100000000",
};

/** Arma el link de WhatsApp con el mensaje ya escrito. */
export const linkWhatsapp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

// Menú de arriba: texto y a qué sección lleva
export const menu = [
  { texto: "Productos", href: "#productos" },
  { texto: "Personalizá", href: "#personaliza" },
  { texto: "Cómo funciona", href: "#como-funciona" },
  { texto: "Preguntas", href: "#preguntas" },
];

export const hero = {
  etiqueta: "Estampados a pedido",
  // El título va en dos partes: la segunda sale resaltada en itálica
  titulo: ["Tu diseño,", "estampado."],
  bajada:
    "Remeras, tazas y bolsas personalizadas, una por una. Subí tu imagen, mirá cómo queda y pedila por WhatsApp.",
  botonPrincipal: { texto: "Personalizá el tuyo", href: "#personaliza" },
  botonSecundario: { texto: "Ver productos", href: "#productos" },
  // Lo que se lee al lado de la remera, como en un plano técnico
  notas: [
    { titulo: "Estampado DTF", texto: "Colores que duran" },
    { titulo: "Algodón premium", texto: "Talles S al XXL" },
    { titulo: "Sublimación", texto: "Cerámica y polímero" },
  ],
  // Franja de abajo: tres datos cortos
  datos: [
    { titulo: "5 a 7 días hábiles", texto: "desde que elegís el diseño" },
    { titulo: "Una sola unidad", texto: "o packs para eventos" },
    { titulo: "Retiro o envío", texto: "Puerto Madero y Avellaneda" },
  ],
};

// =====================================================================
// PRODUCTOS · lo que se puede personalizar.
// Para sumar uno, copiá un bloque { ... } y cambiá los datos.
//   maqueta  → cómo se dibuja: "remera", "taza", "bolsa" o "base"
//   colores  → nombre y color para la vista previa (hex). "nota" se muestra al elegirlo.
//   talles   → opcional. "soloCon" = el talle existe solo con ese color.
//   pack     → si se vende de a varias unidades (ej: 6)
//   precio   → número sin puntos (ej: 12000). Si queda null dice "Consultá el precio".
// =====================================================================

export type Categoria = "remeras" | "tazas" | "bolsas" | "imanes";
export type Color = { nombre: string; hex: string; nota?: string; interior?: string };
export type Producto = {
  id: string;
  categoria: Categoria;
  nombre: string;
  bajada: string;
  maqueta: "remera" | "taza" | "bolsa" | "base";
  tipoTaza?: "recta" | "corazon" | "interior" | "plastico";
  colores: Color[];
  talles?: { nombre: string; soloCon?: string }[];
  ficha: [string, string][];
  pack?: number;
  dosLados?: boolean; // remeras: se puede estampar frente o espalda
  precio: number | null;
};

export const categorias: { id: Categoria | "todo"; nombre: string }[] = [
  { id: "todo", nombre: "Todo" },
  { id: "remeras", nombre: "Remeras" },
  { id: "tazas", nombre: "Tazas" },
  { id: "bolsas", nombre: "Bolsas" },
  { id: "imanes", nombre: "Imanes" },
];

const BLANCA = { nombre: "Blanca", hex: "#f4f2ec" };
const NEGRA = { nombre: "Negra", hex: "#141312" };

export const productos: Producto[] = [
  {
    id: "remera-hombre", categoria: "remeras", nombre: "Remera de hombre",
    bajada: "Algodón premium, escote redondo y manga corta.",
    maqueta: "remera", dosLados: true,
    colores: [BLANCA, NEGRA],
    talles: [{ nombre: "M" }, { nombre: "L" }, { nombre: "XL" }, { nombre: "XXL" }, { nombre: "Oversize", soloCon: "Blanca" }],
    ficha: [["Tela", "Algodón premium"], ["Talles", "M al XXL. En blanca, también oversize"], ["Estampado", "DTF, frente o espalda"]],
    precio: null,
  },
  {
    id: "remera-mujer", categoria: "remeras", nombre: "Remera de mujer",
    bajada: "Algodón premium y manga corta. En colores, con escote profundo.",
    maqueta: "remera", dosLados: true,
    colores: [BLANCA, NEGRA, { nombre: "De color", hex: "#8b9a7b", nota: "Escote profundo. Consultá los colores disponibles." }],
    talles: [{ nombre: "S" }, { nombre: "M" }, { nombre: "L" }, { nombre: "XL" }, { nombre: "XXL" }],
    ficha: [["Tela", "Algodón premium"], ["Talles", "S al XXL"], ["Escote", "Redondo. Las de color, profundo"], ["Estampado", "DTF, frente o espalda"]],
    precio: null,
  },
  {
    id: "remera-nino", categoria: "remeras", nombre: "Remera de niño",
    bajada: "Algodón premium, escote redondo y manga corta.",
    maqueta: "remera", dosLados: true,
    colores: [BLANCA],
    talles: [{ nombre: "6" }, { nombre: "8" }, { nombre: "10" }, { nombre: "12" }, { nombre: "14" }],
    ficha: [["Tela", "Algodón premium"], ["Talles", "6 al 14"], ["Estampado", "DTF, frente o espalda"]],
    precio: null,
  },
  {
    id: "remeras-publicitarias", categoria: "remeras", nombre: "Remeras publicitarias × 6",
    bajada: "Unisex, para eventos, equipos o tu emprendimiento.",
    maqueta: "remera", dosLados: true, pack: 6,
    colores: [BLANCA],
    talles: [{ nombre: "M" }, { nombre: "XL" }, { nombre: "XXL" }],
    ficha: [["Tela", "70 % poliéster y 30 % algodón"], ["Talles", "M, XL y XXL"], ["Estampado", "Sublimación"], ["Pack", "6 remeras"]],
    precio: null,
  },
  {
    id: "taza-ceramica", categoria: "tazas", nombre: "Taza de cerámica",
    bajada: "Recta y blanca, para tu foto, frase o diseño.",
    maqueta: "taza", tipoTaza: "recta",
    colores: [BLANCA],
    ficha: [["Material", "Cerámica importada"], ["Estampado", "Sublimación"]],
    precio: null,
  },
  {
    id: "taza-corazon", categoria: "tazas", nombre: "Tazas con asa de corazón × 2",
    bajada: "Un par para regalar.",
    maqueta: "taza", tipoTaza: "corazon", pack: 2,
    colores: [BLANCA],
    ficha: [["Material", "Cerámica importada"], ["Estampado", "Sublimación"], ["Pack", "2 tazas"]],
    precio: null,
  },
  {
    id: "taza-cucharita", categoria: "tazas", nombre: "Taza con interior de color y cucharita",
    bajada: "Blanca por fuera, de color por dentro, con su cucharita.",
    maqueta: "taza", tipoTaza: "interior",
    colores: [{ nombre: "Interior de color", hex: "#f4f2ec", interior: "#b94a2c", nota: "Consultá los colores disponibles." }],
    ficha: [["Material", "Cerámica importada"], ["Estampado", "A consultar"]],
    precio: null,
  },
  {
    id: "taza-nombre", categoria: "tazas", nombre: "Taza para chicos con nombre",
    bajada: "Irrompible, con su nombre y el dibujo que quieran.",
    maqueta: "taza", tipoTaza: "plastico",
    colores: [BLANCA],
    ficha: [["Material", "Polímero plástico"], ["Estampado", "Sublimación"]],
    precio: null,
  },
  {
    id: "tazas-souvenir", categoria: "tazas", nombre: "Tazas souvenir × 6",
    bajada: "Para cumpleaños y eventos de chicos.",
    maqueta: "taza", tipoTaza: "plastico", pack: 6,
    colores: [
      { nombre: "Polímero blanco", hex: "#f4f2ec", nota: "Estampado por sublimación." },
      { nombre: "Plástico de color", hex: "#6f9fc4", nota: "Estampado DTF. Consultá los colores disponibles." },
    ],
    ficha: [["Material", "Polímero blanco o plástico de color"], ["Estampado", "Sublimación (blanco) o DTF (color)"], ["Pack", "6 tazas"]],
    precio: null,
  },
  {
    id: "tote", categoria: "bolsas", nombre: "Bolsa tote con tiras",
    bajada: "Para todos los días, con tu diseño grande al frente.",
    maqueta: "bolsa",
    colores: [
      { nombre: "Cruda", hex: "#e8dcc4", nota: "Lienzo." },
      { nombre: "Negra", hex: "#141312", nota: "Gabardina." },
      { nombre: "De color", hex: "#3f5a7a", nota: "Gabardina. Consultá los colores disponibles." },
    ],
    ficha: [["Tela", "Lienzo (cruda) o gabardina (negra y de color)"], ["Estampado", "DTF"]],
    precio: null,
  },
  {
    id: "base-a4", categoria: "imanes", nombre: "Base A4 estampada",
    bajada: "Tu foto en tamaño A4, imantada o de metal.",
    maqueta: "base",
    colores: [{ nombre: "Imantada", hex: "#2a2623" }, { nombre: "De metal", hex: "#c9cac8" }],
    ficha: [["Tamaño", "A4"], ["Material", "Imán o metal"], ["Estampado", "Sublimación"]],
    precio: null,
  },
];

// Secciones de textos
export const textosProductos = {
  etiqueta: "Productos",
  titulo: "Elegí dónde va tu diseño.",
  bajada: "Todo se hace a pedido: de a una unidad o en packs para eventos.",
};

export const textosPersonaliza = {
  etiqueta: "Personalizá",
  titulo: "Mirá cómo queda antes de pedir.",
  bajada: "Subí tu imagen y la ves sobre el producto. Después sumalo al pedido y lo mandás todo junto por WhatsApp.",
  privacidad: "Tu imagen no se sube a ningún lado: queda en tu compu o tu celu hasta que la mandes por WhatsApp.",
};

export const pasos = {
  etiqueta: "Cómo funciona",
  titulo: "Así de simple.",
  lista: [
    { titulo: "Elegí el producto", texto: "Remera, taza, bolsa o base imantada, con su color y talle." },
    { titulo: "Subí tu diseño", texto: "Una foto, un dibujo o un logo. Lo ves sobre el producto antes de pedir." },
    { titulo: "Confirmá y pagá", texto: "Te respondemos por WhatsApp y arrancamos una vez acreditado el pago." },
    { titulo: "Retiralo o recibilo", texto: "En 5 a 7 días hábiles desde que elegís el diseño." },
  ],
  entrega: [
    { titulo: "Retiro en CABA", texto: "Zona Puerto Madero" },
    { titulo: "Retiro en zona sur", texto: "Avellaneda" },
    { titulo: "Envíos", texto: "A cargo del cliente, lo coordinamos por WhatsApp" },
  ],
};

export const preguntas = {
  etiqueta: "Preguntas",
  titulo: "Lo que más nos preguntan.",
  lista: [
    { p: "¿Puedo pedir una sola unidad?", r: "Sí. Todo se hace a pedido, así que podés pedir una sola remera o taza. Para eventos hay packs: remeras publicitarias de a 6 y tazas souvenir de a 6." },
    { p: "¿Cuánto tarda mi pedido?", r: "Entre 5 y 7 días hábiles, contando desde que elegís el diseño y se acredita el pago." },
    { p: "¿Cómo pago?", r: "Cuando confirmamos el pedido por WhatsApp te pasamos los datos para pagar. Empezamos a trabajar una vez acreditado el pago." },
    { p: "¿Qué imagen tengo que mandar?", r: "La de mejor calidad que tengas, en PNG o JPG (ideal de 2000 px o más). Si tiene fondo transparente, mejor. Mandala por WhatsApp como documento, así no pierde calidad." },
    { p: "¿Qué diferencia hay entre DTF y sublimación?", r: "El DTF es una lámina que se pega con calor: sirve en algodón y en telas oscuras. En la sublimación la tinta se mete en el material: es la que usamos en tazas, bases y remeras de poliéster claras." },
    { p: "¿Hacen envíos?", r: "Podés retirar en CABA (zona Puerto Madero) o en zona sur (Avellaneda). Si preferís envío, lo coordinamos por WhatsApp y el costo queda a cargo tuyo." },
    { p: "No tengo un diseño, ¿me ayudan?", r: "Sí. Contanos la idea (una frase, un nombre, un dibujo de referencia) y te ayudamos a armarlo." },
    { p: "¿Cómo cuido la remera?", r: "Lavala del revés, con agua fría y sin secarropas. No planches arriba del estampado." },
  ],
};

export const pie = {
  titulo: "¿Tenés una idea?",
  bajada: "Contanos qué querés estampar y te ayudamos a que quede como te lo imaginás.",
  boton: "Escribinos por WhatsApp",
  // REEMPLAZAR: link de Instagram real
  instagram: "https://instagram.com/",
};
